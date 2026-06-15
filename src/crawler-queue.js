const fs = require('fs');
const path = require('path');
const axios = require('axios');
const cheerio = require('cheerio');
const { 
  formatCookieHeader, 
  urlToLocalPath, 
  isExcluded, 
  generateSitemapHtml 
} = require('./utils');

class CrawlerQueue {
  constructor(config, cookieFilePath) {
    this.config = config;
    this.cookieFilePath = cookieFilePath;
    this.cookieHeader = formatCookieHeader(cookieFilePath);
    this.sitemapPath = path.join(this.config.outputDir || './scraped_pages', 'sitemap.json');
    this.sitemapHtmlPath = path.join(this.config.outputDir || './scraped_pages', 'sitemap.html');
    this.sitemap = this.loadSitemap();
  }

  /**
   * Loads the existing sitemap from disk or initializes a new one.
   */
  loadSitemap() {
    try {
      if (fs.existsSync(this.sitemapPath)) {
        const content = fs.readFileSync(this.sitemapPath, 'utf8');
        return JSON.parse(content);
      }
    } catch (err) {
      console.warn('Warning: Failed to load existing sitemap, creating new one:', err.message);
    }

    return {
      seedUrl: this.config.seedUrl,
      lastUpdated: new Date().toISOString(),
      pages: {}
    };
  }

  /**
   * Saves the sitemap.json state to disk and updates sitemap.html.
   */
  saveSitemap() {
    try {
      this.sitemap.lastUpdated = new Date().toISOString();
      fs.mkdirSync(path.dirname(this.sitemapPath), { recursive: true });
      fs.writeFileSync(this.sitemapPath, JSON.stringify(this.sitemap, null, 2), 'utf8');
      
      // Update sitemap.html dashboard
      generateSitemapHtml(this.sitemap, this.sitemapHtmlPath);
    } catch (err) {
      console.error('Failed to save sitemap:', err.message);
    }
  }

  /**
   * Phase 1: Lightweight link discovery (mapping out the site).
   * Parses pages using Axios + Cheerio and populates sitemap.json.
   */
  /**
   * Helper to recursively fetch and parse sitemap.xml files (handling sitemap indexes).
   * @param {string} sitemapUrl - The URL of the sitemap XML
   * @param {Object} headers - Axios HTTP headers
   * @param {URL} seedObj - The parsed seed URL object
   * @returns {Promise<Array<{url: string, lastmod: string|null}>>} Discovered pages list
   */
  async parseSitemapXml(sitemapUrl, headers, seedObj) {
    try {
      const response = await axios.get(sitemapUrl, { headers, timeout: 10000 });
      if (response.status !== 200 || !response.data) return [];

      const xml = response.data.toString().trim();
      const $ = cheerio.load(xml, { xmlMode: true });
      let discoveredPages = [];

      // 1. If it's a sitemap index, recursively fetch and parse sub-sitemaps
      if ($('sitemapindex').length > 0 || $('sitemap').length > 0) {
        const subSitemaps = [];
        $('sitemap loc').each((_, el) => {
          const subUrl = $(el).text().trim();
          if (subUrl) subSitemaps.push(subUrl);
        });

        console.log(`  Found sitemap index with ${subSitemaps.length} sub-sitemaps. Parsing them...`);
        for (const subUrl of subSitemaps) {
          try {
            console.log(`  Fetching sub-sitemap: ${subUrl}`);
            const subPages = await this.parseSitemapXml(subUrl, headers, seedObj);
            discoveredPages = discoveredPages.concat(subPages);
          } catch (e) {
            console.warn(`  Failed to fetch sub-sitemap ${subUrl}: ${e.message}`);
          }
        }
      } else {
        // 2. It's a standard urlset sitemap, extract page URLs
        $('url').each((_, el) => {
          const loc = $(el).find('loc').text().trim();
          if (!loc) return;

          try {
            const urlObj = new URL(loc);
            // Must match domain and not be excluded
            if (urlObj.host === seedObj.host && !isExcluded(loc, this.config.excludeWords)) {
              const lastmod = $(el).find('lastmod').text().trim() || null;
              discoveredPages.push({ url: loc, lastmod });
            }
          } catch (e) {
            // skip invalid URLs
          }
        });
      }

      return discoveredPages;
    } catch (err) {
      console.warn(`  Failed to fetch or parse sitemap XML ${sitemapUrl}: ${err.message}`);
      return [];
    }
  }

  async discoverLinks() {
    console.log('\n--- PHASE 1: DISCOVERING WEBSITE STRUCTURE (DRY-RUN) ---');
    const seedUrl = this.config.seedUrl;
    const seedObj = new URL(seedUrl);
    const maxDepth = this.config.maxDepth || 3;
    const requestDelay = this.config.requestDelayMs || 500;

    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    };
    if (this.cookieHeader) {
      headers['Cookie'] = this.cookieHeader;
    }

    // Try directly downloading sitemap.xml first to save time and API credits
    let sitemapXmlUrl = this.config.sitemapXmlUrl;
    if (!sitemapXmlUrl) {
      sitemapXmlUrl = `${seedObj.origin}/sitemap.xml`;
    }

    console.log(`Checking for domain sitemap.xml at: ${sitemapXmlUrl}`);
    let sitemapXmlParsed = false;

    try {
      const discoveredPages = await this.parseSitemapXml(sitemapXmlUrl, headers, seedObj);
      if (discoveredPages.length > 0) {
        console.log(`✓ Directly imported page links from sitemap XML!`);
        
        let parsedUrlsCount = 0;
        for (const page of discoveredPages) {
          if (!this.sitemap.pages[page.url]) {
            this.sitemap.pages[page.url] = this.createPageEntry(page.url);
          }
          if (page.lastmod) {
            this.sitemap.pages[page.url].sitemapLastMod = page.lastmod;
            this.sitemap.pages[page.url].lastModifiedHeader = page.lastmod;
          }
          parsedUrlsCount++;
        }

        if (parsedUrlsCount > 0) {
          sitemapXmlParsed = true;
          console.log(`✓ Successfully imported ${parsedUrlsCount} links from sitemap!`);
        }
      }
    } catch (err) {
      console.log(`Sitemap.xml was not found or failed to parse: ${err.message}`);
    }

    if (sitemapXmlParsed) {
      this.saveSitemap();
      this.highlightAndLimitQueue();
      return;
    }

    console.log(`Falling back to recursive page crawling/discovery...`);

    // Initialize/sync existing pages
    const visited = new Set();
    const discoveryQueue = [];

    // Seed URL queue insertion
    discoveryQueue.push({ url: seedUrl, depth: 0 });
    
    // Register seed page in sitemap if not exists
    if (!this.sitemap.pages[seedUrl]) {
      this.sitemap.pages[seedUrl] = this.createPageEntry(seedUrl);
    }

    let discoveryCount = 0;

    while (discoveryQueue.length > 0) {
      const { url: currentUrl, depth } = discoveryQueue.shift();

      if (visited.has(currentUrl)) continue;
      visited.add(currentUrl);

      // Skip URLs matching exclusion lists
      if (isExcluded(currentUrl, this.config.excludeWords)) {
        continue;
      }

      console.log(`Mapping [Depth ${depth}]: ${currentUrl}`);
      discoveryCount++;

      try {
        // Wait delay before request
        if (discoveryCount > 1 && requestDelay > 0) {
          await new Promise(resolve => setTimeout(resolve, requestDelay));
        }

        const response = await axios.get(currentUrl, {
          headers: headers,
          timeout: 10000
        });

        // Store last-modified headers if present
        const pageEntry = this.sitemap.pages[currentUrl];
        if (pageEntry) {
          pageEntry.lastModifiedHeader = response.headers['last-modified'] || null;
          pageEntry.etagHeader = response.headers['etag'] || null;
        }

        // Only parse HTML for links if we haven't reached max depth
        if (depth < maxDepth) {
          const $ = cheerio.load(response.data);
          const foundLinks = [];

          $('a').each((_, el) => {
            const href = $(el).attr('href');
            if (!href) return;

            try {
              // Resolve absolute URL
              let absoluteUrl = new URL(href, currentUrl).toString();
              // Strip hashes
              absoluteUrl = absoluteUrl.split('#')[0];

              const linkObj = new URL(absoluteUrl);
              // Must be same host and not excluded
              if (linkObj.host === seedObj.host && !isExcluded(absoluteUrl, this.config.excludeWords)) {
                foundLinks.push(absoluteUrl);

                if (!this.sitemap.pages[absoluteUrl]) {
                  this.sitemap.pages[absoluteUrl] = this.createPageEntry(absoluteUrl);
                  console.log(`  Discovered new link: ${absoluteUrl}`);
                }

                if (!visited.has(absoluteUrl) && !discoveryQueue.some(q => q.url === absoluteUrl)) {
                  discoveryQueue.push({ url: absoluteUrl, depth: depth + 1 });
                }
              }
            } catch (e) {
              // Invalid URL, skip
            }
          });

          // Save links inside page entry
          if (pageEntry) {
            pageEntry.links = [...new Set(foundLinks)];
          }
        }
      } catch (err) {
        console.error(`  Error mapping page ${currentUrl}:`, err.message);
        if (this.sitemap.pages[currentUrl] && this.sitemap.pages[currentUrl].status !== 'crawled') {
          this.sitemap.pages[currentUrl].status = 'failed';
        }
      }

      // Save sitemap state regularly during discovery
      this.saveSitemap();
    }

    console.log(`Discovery complete. Discovered ${Object.keys(this.sitemap.pages).length} pages.`);
    this.highlightAndLimitQueue();
  }

  /**
   * Checks crawled pages for updates using HTTP HEAD requests.
   * Compares Last-Modified or ETag headers.
   */
  async checkForUpdates(force = false) {
    console.log('\n--- CHECKING PREVIOUSLY CRAWLED PAGES FOR MODIFICATIONS ---');
    const pages = Object.values(this.sitemap.pages);
    const crawledPages = pages.filter(p => p.status === 'crawled');
    
    if (crawledPages.length === 0) {
      console.log('No previously crawled pages found.');
      return;
    }

    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    };
    if (this.cookieHeader) {
      headers['Cookie'] = this.cookieHeader;
    }

    const maxAgeMs = (this.config.maxAgeDays || 7) * 24 * 60 * 60 * 1000;
    const now = Date.now();

    for (const p of crawledPages) {
      try {
        if (force) {
          console.log(`Force updating: ${p.url}`);
          p.status = 'queued_for_scrape';
          continue;
        }

        // 1. Sitemap lastmod check (instant O(1) comparison, no network requests!)
        if (p.sitemapLastMod) {
          if (p.lastScraped) {
            const sitemapTime = new Date(p.sitemapLastMod).getTime();
            const scrapedTime = new Date(p.lastScraped).getTime();
            if (sitemapTime > scrapedTime) {
              console.log(`✓ Sitemap lastmod (${p.sitemapLastMod}) is newer than last scraped time (${p.lastScraped}). Queueing for recheck: ${p.url}`);
              p.status = 'queued_for_scrape';
            } else {
              console.log(`✓ Sitemap lastmod (${p.sitemapLastMod}) is up-to-date. Skipping: ${p.url}`);
            }
          } else {
            console.log(`Page has sitemap timestamp but was never scraped. Queueing: ${p.url}`);
            p.status = 'queued_for_scrape';
          }
          continue; // Instantly skip HEAD/age checks since sitemap is our absolute server source of truth!
        }

        // 2. Age check: If older than threshold, queue immediately (otherwise skip HEAD requests!)
        if (p.lastScraped) {
          const ageMs = now - new Date(p.lastScraped).getTime();
          if (ageMs > maxAgeMs) {
            console.log(`Page exceeded maximum age limit (${this.config.maxAgeDays} days). Queueing for re-scrape: ${p.url}`);
            p.status = 'queued_for_scrape';
          } else {
            console.log(`✓ Page is within fresh age limit (${this.config.maxAgeDays} days). Skipping: ${p.url}`);
          }
          continue; // Instantly skip further checks (HEAD requests) since cache is within fresh age limit!
        }

        console.log(`Sending HEAD check: ${p.url}`);
        const response = await axios.head(p.url, {
          headers: headers,
          timeout: 5000
        }).catch(err => {
          // If HEAD fails, fallback to GET (some servers block HEAD)
          return axios.get(p.url, {
            headers: headers,
            timeout: 5000
          });
        });

        const newLastModified = response.headers['last-modified'] || null;
        const newEtag = response.headers['etag'] || null;

        let modified = false;

        if (newLastModified && p.lastModifiedHeader && newLastModified !== p.lastModifiedHeader) {
          modified = true;
          console.log(`  -> Modified (Last-Modified changed from "${p.lastModifiedHeader}" to "${newLastModified}")`);
        } else if (newEtag && p.etagHeader && newEtag !== p.etagHeader) {
          modified = true;
          console.log(`  -> Modified (ETag changed from "${p.etagHeader}" to "${newEtag}")`);
        }

        if (modified) {
          p.status = 'queued_for_scrape';
          p.lastModifiedHeader = newLastModified;
          p.etagHeader = newEtag;
        }
      } catch (err) {
        console.warn(`  Warning: Failed to check updates for ${p.url}:`, err.message);
      }
    }

    this.saveSitemap();
  }

  /**
   * Highlights the first N pages ready for scraping based on maxPagesToScrape configuration.
   */
  highlightAndLimitQueue() {
    const pages = Object.entries(this.sitemap.pages);
    const limit = this.config.maxPagesToScrape || 10;
    
    // Reset any previous "queued_for_scrape" back to "discovered" or "pending"
    for (const [_, p] of pages) {
      if (p.status === 'queued_for_scrape') {
        p.status = 'discovered';
      }
    }

    // Filter pages that are not crawled yet (exclude failed/crawled/excluded)
    const pendingScrape = pages
      .filter(([_, p]) => p.status === 'discovered' || p.status === 'failed')
      .map(([url, p]) => ({ url, entry: p }));

    // Take the first N pages (BFS discovery order)
    const targetQueue = pendingScrape.slice(0, limit);

    for (const p of targetQueue) {
      p.entry.status = 'queued_for_scrape';
    }

    this.saveSitemap();
    
    console.log(`\nHighlighted first ${targetQueue.length} pages in sitemap.html as 'queued_for_scrape'.`);
    console.log(`Sitemap HTML dashboard saved at: ${path.resolve(this.sitemapHtmlPath)}`);
  }

  /**
   * Creates a default page entry object for sitemap.json
   */
  createPageEntry(url) {
    const localPath = urlToLocalPath(url, this.config.seedUrl, this.config.outputDir);
    return {
      url: url,
      localPath: localPath,
      status: 'discovered',
      lastScraped: null,
      lastModifiedHeader: null,
      etagHeader: null,
      images: [],
      links: []
    };
  }

  /**
   * Returns list of URLs ready to be scraped in Phase 2.
   */
  getQueuedUrls() {
    return Object.entries(this.sitemap.pages)
      .filter(([_, p]) => p.status === 'queued_for_scrape')
      .map(([url, _]) => url);
  }
}

module.exports = CrawlerQueue;
