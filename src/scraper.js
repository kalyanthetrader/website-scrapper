require('dotenv').config();
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const CrawlerQueue = require('./crawler-queue');
const { processMarkdownAssets } = require('./utils');
const FirecrawlModule = require('@mendable/firecrawl-js');

// Safely resolve constructor shape across all Firecrawl SDK versions
const FirecrawlApp = FirecrawlModule.FirecrawlApp || FirecrawlModule.default || FirecrawlModule;

// Check CLI arguments
const args = process.argv.slice(2);
const forceUpdate = args.includes('--force') || args.includes('-f');

async function main() {
  console.log('========================================================');
  console.log('   AUTHENTICATED WEBSITE SCRAPER (FIRECRAWL & NODE.JS)  ');
  console.log('========================================================');

  // 1. Verify Configuration files
  const configPath = path.join(__dirname, '../config.json');
  const cookiesPath = path.join(__dirname, '../cookies.json');
  
  if (!fs.existsSync(configPath)) {
    console.error('Error: config.json file is missing in the root directory!');
    process.exit(1);
  }

  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  console.log(`Targeting Website: ${config.seedUrl}`);
  console.log(`Max Crawl Depth: ${config.maxDepth}`);
  console.log(`Scraping Budget (Max Pages): ${config.maxPagesToScrape}`);

  // 2. Initialize Queue Manager
  const queue = new CrawlerQueue(config, cookiesPath);

  // 3. Phase 1: Lightweight Link Discovery & Sitemap Import (Dry-Run mapping)
  // Downloads sitemap.xml first to load the absolute fresh sitemapLastMod dates from the server!
  await queue.discoverLinks();

  // 4. Step A: Check previously crawled pages for updates using our newly loaded sitemap data
  await queue.checkForUpdates(forceUpdate);

  const totalDiscovered = Object.keys(queue.sitemap.pages).length;
  const queuedUrls = queue.getQueuedUrls();

  if (queuedUrls.length === 0) {
    console.log('\nAll discovered pages are already crawled and up-to-date! No work to do.');
    process.exit(0);
  }

  // 5. CLI Pause & Interactive Approval
  console.log('\n--------------------------------------------------------');
  console.log(`📊 CRAWL BUDGET SUMMARY:`);
  console.log(`  - Discovered Links: ${totalDiscovered}`);
  console.log(`  - Queued to Scrape: ${queuedUrls.length} pages (Highlighted in sitemap.html)`);
  console.log(`--------------------------------------------------------`);
  console.log(`👉 Please open the visual sitemap in your browser to review:`);
  console.log(`   ${path.resolve(queue.sitemapHtmlPath)}`);
  console.log('--------------------------------------------------------');

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const answer = await new Promise(resolve => {
    rl.question('\n🚀 Ready to start scraping? Press [Enter] to approve, or type "q" to quit: ', resolve);
  });

  rl.close();

  if (answer.trim().toLowerCase() === 'q') {
    console.log('\nScraping aborted by user. Goodbye!');
    process.exit(0);
  }

  // 6. Verify Firecrawl API Key for Phase 2
  const apiKey = process.env.FIRECRAWL_API_KEY;
  if (!apiKey || apiKey === 'fc-YOUR_API_KEY_HERE') {
    console.error('\n❌ ERROR: Firecrawl API Key is required for Phase 2 (Content Scraping)!');
    console.error('Please add your valid FIRECRAWL_API_KEY to the .env file in the project root.');
    process.exit(1);
  }

  // Initialize Firecrawl App
  let firecrawl;
  try {
    firecrawl = new FirecrawlApp({ apiKey });
  } catch (err) {
    console.error('Failed to initialize Firecrawl SDK:', err.message);
    process.exit(1);
  }

  // 7. Phase 2: Content Scraping & Local Asset Isolation
  console.log('\n--- PHASE 2: CRAWLING QUEUED PAGES WITH FIRECRAWL ---');
  console.log(`Configured Concurrency: ${config.concurrencyLimit || 2}`);
  console.log(`Request Delay: ${config.requestDelayMs || 1000}ms\n`);

  const concurrency = config.concurrencyLimit || 2;
  const delayMs = config.requestDelayMs || 1000;
  const urlsToProcess = [...queuedUrls];
  let processedCount = 0;
  let activeCount = 0;
  let cursor = 0;

  const runScrapeTask = async () => {
    if (cursor >= urlsToProcess.length) return;
    const url = urlsToProcess[cursor++];
    activeCount++;

    console.log(`[${++processedCount}/${urlsToProcess.length}] Scraping: ${url}`);
    
    try {
      // Update page status to in_progress
      queue.sitemap.pages[url].status = 'pending';
      queue.saveSitemap();

      // Call Firecrawl Scrape API
      const response = await firecrawl.scrapeUrl(url, {
        formats: ['markdown'],
        headers: {
          'Cookie': queue.cookieHeader,
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      });

      if (response.success && response.markdown) {
        console.log(`  ✓ Content fetched successfully. Processing local assets...`);
        
        const localPath = queue.sitemap.pages[url].localPath;
        
        // Ensure destination folder exists
        fs.mkdirSync(path.dirname(localPath), { recursive: true });

        // Download images, rewrite relative paths
        const processed = await processMarkdownAssets(
          response.markdown,
          url,
          config.seedUrl,
          config.outputDir,
          queue.cookieHeader
        );

        // Write clean markdown to disk
        fs.writeFileSync(localPath, processed.markdown, 'utf8');

        // Update sitemap entry
        const entry = queue.sitemap.pages[url];
        entry.status = 'crawled';
        entry.lastScraped = new Date().toISOString();
        entry.images = processed.images;
        
        console.log(`  ✓ Saved Markdown and isolation assets for: ${path.basename(localPath)}`);
      } else {
        console.error(`  ✗ Firecrawl failed to scrape: ${response.error || 'Unknown error'}`);
        queue.sitemap.pages[url].status = 'failed';
      }
    } catch (err) {
      console.error(`  ✗ Error scraping ${url}:`, err.message);
      queue.sitemap.pages[url].status = 'failed';
    } finally {
      activeCount--;
      queue.saveSitemap();

      // Inject configurable request delay
      if (delayMs > 0 && cursor < urlsToProcess.length) {
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
      
      // Pull next item
      await runScrapeTask();
    }
  };

  const poolPromises = [];
  const initialTasksCount = Math.min(concurrency, urlsToProcess.length);
  for (let i = 0; i < initialTasksCount; i++) {
    poolPromises.push(runScrapeTask());
  }

  await Promise.all(poolPromises);

  console.log('\n========================================================');
  console.log('🎉 CRAWL COMPLETE! All queued pages processed successfully.');
  console.log(`📁 Local Files Saved in: ${path.resolve(config.outputDir)}`);
  console.log(`📊 Final sitemap visual dashboard updated at:`);
  console.log(`   ${path.resolve(queue.sitemapHtmlPath)}`);
  console.log('========================================================\n');
}

main().catch(err => {
  console.error('Fatal Exception occurred during crawl execution:', err.message);
  process.exit(1);
});
