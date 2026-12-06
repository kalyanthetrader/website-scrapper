const fs = require('fs');
const path = require('path');
const axios = require('axios');
const mime = require('mime-types');

/**
 * Formats a cookies JSON array into a standard Cookie header string.
 * @param {Array|string} cookies - Array of cookie objects or path to cookies.json
 * @returns {string} Cookie header string
 */
function formatCookieHeader(cookies) {
  try {
    let cookieList = [];
    if (typeof cookies === 'string') {
      if (!fs.existsSync(cookies)) return '';
      const content = fs.readFileSync(cookies, 'utf8');
      cookieList = JSON.parse(content);
    } else if (Array.isArray(cookies)) {
      cookieList = cookies;
    }

    if (!Array.isArray(cookieList)) return '';
    return cookieList
      .filter(c => c && c.name && c.value)
      .map(c => `${c.name}=${c.value}`)
      .join('; ');
  } catch (err) {
    console.error('Warning: Failed to format cookie header:', err.message);
    return '';
  }
}

/**
 * Resolves a URL to a local absolute or relative file path.
 * @param {string} targetUrl - The URL to map
 * @param {string} seedUrl - The starting crawler seed URL
 * @param {string} outputDir - Output directory
 * @returns {string} The resolved local file path
 */
function urlToLocalPath(targetUrl, seedUrl, outputDir) {
  try {
    const seed = new URL(seedUrl);
    const url = new URL(targetUrl);
    
    // Ensure we only process paths within the same host
    if (url.host !== seed.host) {
      return '';
    }

    let pathname = url.pathname;
    
    // Custom mapping: merge category/renko-chart and renko-chart
    if (pathname === '/category/renko-chart') {
      pathname = '/renko-chart';
    } else if (pathname.startsWith('/category/renko-chart/')) {
      pathname = pathname.replace('/category/renko-chart/', '/renko-chart/');
    }
    
    // Normalize index/empty paths
    if (pathname === '/' || pathname === '') {
      pathname = '/index.md';
    } else {
      // If it doesn't end with a file extension, treat it as a markdown file
      const ext = path.extname(pathname);
      if (!ext) {
        // If pathname ends with slash, map to index.md inside it, else .md file
        if (pathname.endsWith('/')) {
          pathname += 'index.md';
        } else {
          pathname += '.md';
        }
      } else if (ext === '.html' || ext === '.htm') {
        pathname = pathname.substring(0, pathname.lastIndexOf('.')) + '.md';
      }
    }

    // Join with output directory and normalize
    return path.normalize(path.join(outputDir, pathname));
  } catch (err) {
    return '';
  }
}

/**
 * Downloads an image using authentication headers and saves it locally.
 * Determines the file extension from Content-Type if necessary.
 * @param {string} imageUrl - The image URL
 * @param {string} targetDir - Directory where the image should be saved
 * @param {string} cookieHeader - Authenticated Cookie header
 * @returns {Promise<string>} The filename of the saved image relative to targetDir
 */
async function downloadImage(imageUrl, targetDir, cookieHeader) {
  try {
    fs.mkdirSync(targetDir, { recursive: true });
    
    const headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    };
    if (cookieHeader) {
      headers['Cookie'] = cookieHeader;
    }

    const response = await axios({
      method: 'GET',
      url: imageUrl,
      headers: headers,
      responseType: 'stream',
      timeout: 10000
    });

    const contentType = response.headers['content-type'];
    let ext = mime.extension(contentType) || 'png';
    // Clean up extensions
    if (ext === 'jpeg') ext = 'jpg';

    // Build a unique but human-readable filename based on URL hash or slug
    const urlObj = new URL(imageUrl);
    let baseName = path.basename(urlObj.pathname);
    if (!baseName || baseName.includes('.') === false) {
      baseName = 'img_' + Math.random().toString(36).substring(2, 8);
    } else {
      baseName = baseName.substring(0, baseName.lastIndexOf('.'));
    }
    // Clean filename
    baseName = baseName.replace(/[^a-zA-Z0-9_\-]/g, '_');
    
    const filename = `${baseName}.${ext}`;
    const fullSavePath = path.join(targetDir, filename);

    const writer = fs.createWriteStream(fullSavePath);
    response.data.pipe(writer);

    return new Promise((resolve, reject) => {
      writer.on('finish', () => resolve(filename));
      writer.on('error', (err) => reject(err));
    });
  } catch (err) {
    console.error(`Failed to download image ${imageUrl}:`, err.message);
    throw err;
  }
}

/**
 * Check if a URL should be excluded based on exclusion list.
 * @param {string} urlStr - URL to check
 * @param {Array<string>} excludeWords - Array of exclusion strings
 * @returns {boolean} True if excluded
 */
function isExcluded(urlStr, excludeWords) {
  if (!excludeWords || !Array.isArray(excludeWords)) return false;
  const lowercaseUrl = urlStr.toLowerCase();
  return excludeWords.some(word => lowercaseUrl.includes(word.toLowerCase()));
}

/**
 * Rewrites image and document links in Markdown to refer to local paths relatively.
 * @param {string} markdown - The markdown content
 * @param {string} currentPageUrl - URL of the current page
 * @param {string} seedUrl - Starting crawler seed URL
 * @param {string} outputDir - Scraper output directory
 * @param {string} cookieHeader - Cookie header for downloading images
 * @returns {Promise<{markdown: string, images: Array<string>}>} Rewritten markdown and list of image URLs
 */
async function processMarkdownAssets(markdown, currentPageUrl, seedUrl, outputDir, cookieHeader) {
  const currentLocalPath = urlToLocalPath(currentPageUrl, seedUrl, outputDir);
  const currentDir = path.dirname(currentLocalPath);
  const localImagesDir = path.join(currentDir, 'images');

  let updatedMarkdown = markdown;
  const imageLinks = [];
  const downloadedImageUrls = new Set();

  // 1. Process Images
  // Matches markdown images: ![alt](url)
  const imageRegex = /!\[(.*?)\]\((.*?)\)/g;
  let match;
  const imageMatches = [];
  while ((match = imageRegex.exec(markdown)) !== null) {
    imageMatches.push({ full: match[0], alt: match[1], url: match[2] });
  }

  for (const img of imageMatches) {
    try {
      // Resolve image absolute URL relative to current page
      const absoluteImgUrl = new URL(img.url, currentPageUrl).toString();
      imageLinks.push(absoluteImgUrl);

      if (!downloadedImageUrls.has(absoluteImgUrl)) {
        console.log(`  Downloading image: ${absoluteImgUrl}`);
        const localFilename = await downloadImage(absoluteImgUrl, localImagesDir, cookieHeader);
        downloadedImageUrls.add(absoluteImgUrl);
        
        // Rewrite image link to be relative
        const relativeImgPath = `./images/${localFilename}`;
        updatedMarkdown = updatedMarkdown.replace(img.full, `![${img.alt}](${relativeImgPath})`);
      } else {
        // Find existing local filename
        const urlObj = new URL(absoluteImgUrl);
        let baseName = path.basename(urlObj.pathname);
        baseName = baseName.replace(/[^a-zA-Z0-9_\-.]/g, '_');
        const relativeImgPath = `./images/${baseName}`;
        updatedMarkdown = updatedMarkdown.replace(img.full, `![${img.alt}](${relativeImgPath})`);
      }
    } catch (err) {
      console.warn(`  Skipping image rewrite for ${img.url} due to error.`);
    }
  }

  // 2. Process Hyperlinks (excluding images)
  // Matches markdown links: [text](url) where it's not preceded by !
  const linkRegex = /(?<!\!)\[([^\]]+)\]\(([^)]+)\)/g;
  const linkMatches = [];
  while ((match = linkRegex.exec(updatedMarkdown)) !== null) {
    linkMatches.push({ full: match[0], text: match[1], url: match[2] });
  }

  for (const l of linkMatches) {
    try {
      // Skip email, telephone, hash links or absolute external links
      if (l.url.startsWith('mailto:') || l.url.startsWith('tel:') || l.url.startsWith('#')) {
        continue;
      }

      const absoluteLinkUrl = new URL(l.url, currentPageUrl).toString();
      const targetLocalPath = urlToLocalPath(absoluteLinkUrl, seedUrl, outputDir);
      
      if (targetLocalPath) {
        // Calculate relative path from current page's directory to the target page's local path
        let relativeLink = path.relative(currentDir, targetLocalPath);
        // Replace Windows backslashes with forward slashes for cross-platform compliance
        relativeLink = relativeLink.replace(/\\/g, '/');
        
        updatedMarkdown = updatedMarkdown.replace(l.full, `[${l.text}](${relativeLink})`);
      }
    } catch (err) {
      // Leave link unmodified if resolution fails
    }
  }

  return {
    markdown: updatedMarkdown,
    images: imageLinks
  };
}

/**
 * Generates the beautiful, modern sitemap.html dashboard file.
 * @param {Object} sitemapJson - The sitemap state object
 * @param {string} savePath - Where to save the HTML sitemap
 */
function generateSitemapHtml(sitemapJson, savePath) {
  try {
    const pages = Object.values(sitemapJson.pages || {});
    
    // Calculate metrics
    const totalDiscovered = pages.length;
    const queuedCount = pages.filter(p => p.status === 'queued_for_scrape').length;
    const crawledCount = pages.filter(p => p.status === 'crawled').length;
    const pendingCount = pages.filter(p => p.status === 'pending').length;
    const failedCount = pages.filter(p => p.status === 'failed').length;
    
    const pageRowsHtml = pages.map(p => {
      let statusClass = 'status-discovered';
      let statusText = 'Discovered';
      
      if (p.status === 'queued_for_scrape') {
        statusClass = 'status-queued';
        statusText = 'Queued to Scrape';
      } else if (p.status === 'crawled') {
        statusClass = 'status-crawled';
        statusText = 'Crawled';
      } else if (p.status === 'pending') {
        statusClass = 'status-pending';
        statusText = 'Pending Check';
      } else if (p.status === 'failed') {
        statusClass = 'status-failed';
        statusText = 'Failed';
      }

      const lastScrapedStr = p.lastScraped ? new Date(p.lastScraped).toLocaleString() : 'Never';
      
      // Build a clickable file link if it exists
      let localPathHtml = '<span class="muted">N/A</span>';
      if (p.localPath && fs.existsSync(p.localPath)) {
        // Resolve absolute path to make clickable file:// URL
        const absoluteLocalPath = path.resolve(p.localPath);
        const fileUrl = `file:///${absoluteLocalPath.replace(/\\/g, '/')}`;
        localPathHtml = `<a href="${fileUrl}" class="local-link" target="_blank">${path.basename(p.localPath)}</a>`;
      } else if (p.localPath) {
        localPathHtml = `<span class="muted">${path.basename(p.localPath)} (Not Scraped)</span>`;
      }

      const isQueued = p.status === 'queued_for_scrape';
      const rowHighlightClass = isQueued ? 'row-highlight' : '';

      return `
        <tr class="${rowHighlightClass}">
          <td>
            <div class="url-cell">
              <a href="${p.url}" class="web-link" target="_blank">${p.url}</a>
            </div>
          </td>
          <td>${localPathHtml}</td>
          <td><span class="badge ${statusClass}">${statusText}</span></td>
          <td>${lastScrapedStr}</td>
          <td>${p.images ? p.images.length : 0}</td>
          <td>${p.links ? p.links.length : 0}</td>
        </tr>
      `;
    }).join('\n');

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Scraper Sitemap Dashboard</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-dark: #0a0c10;
      --panel-dark: #121620;
      --border-color: #232a3d;
      --text-main: #f0f4f8;
      --text-muted: #8b9bb4;
      --primary: #4f46e5;
      --primary-hover: #6366f1;
      --accent: #0ea5e9;
      --success: #10b981;
      --warning: #f59e0b;
      --danger: #ef4444;
      
      --gradient-brand: linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%);
      --gradient-queued: linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(239, 68, 68, 0.05) 100%);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      background-color: var(--bg-dark);
      color: var(--text-main);
      font-family: 'Plus Jakarta Sans', sans-serif;
      line-height: 1.6;
      padding: 2rem;
    }

    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 1.5rem;
    }

    .brand h1 {
      font-family: 'Outfit', sans-serif;
      font-weight: 700;
      font-size: 2.2rem;
      background: var(--gradient-brand);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 0.25rem;
    }

    .brand p {
      color: var(--text-muted);
      font-size: 0.95rem;
    }

    .meta-info {
      text-align: right;
    }

    .meta-info .time {
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-top: 0.25rem;
    }

    .meta-info a.seed {
      color: var(--accent);
      text-decoration: none;
      font-size: 0.95rem;
      font-weight: 500;
    }

    .meta-info a.seed:hover {
      text-decoration: underline;
    }

    /* Metrics Cards */
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2.5rem;
    }

    .card {
      background-color: var(--panel-dark);
      border: 1px solid var(--border-color);
      border-radius: 16px;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    }

    .card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 4px;
      height: 100%;
      background: var(--border-color);
    }

    .card.crawled::before { background: var(--success); }
    .card.queued::before { background: var(--warning); }
    .card.pending::before { background: var(--accent); }
    .card.total::before { background: var(--primary); }

    .card-title {
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
      margin-bottom: 0.5rem;
      font-weight: 600;
    }

    .card-value {
      font-family: 'Outfit', sans-serif;
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--text-main);
    }

    /* Queue Instruction Bar */
    .approval-banner {
      background: var(--gradient-queued);
      border: 1px solid rgba(245, 158, 11, 0.3);
      border-radius: 12px;
      padding: 1.25rem 1.5rem;
      margin-bottom: 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .approval-text h3 {
      color: var(--warning);
      font-family: 'Outfit', sans-serif;
      font-weight: 600;
      font-size: 1.15rem;
      margin-bottom: 0.25rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .approval-text p {
      font-size: 0.9rem;
      color: var(--text-main);
    }

    .approval-text .muted {
      color: var(--text-muted);
      font-size: 0.8rem;
    }

    /* Dashboard Panel */
    .panel {
      background-color: var(--panel-dark);
      border: 1px solid var(--border-color);
      border-radius: 16px;
      padding: 1.5rem;
      margin-bottom: 2rem;
    }

    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .panel-title {
      font-family: 'Outfit', sans-serif;
      font-size: 1.3rem;
      font-weight: 600;
    }

    .search-container {
      position: relative;
      width: 320px;
    }

    .search-input {
      width: 100%;
      background-color: var(--bg-dark);
      border: 1px solid var(--border-color);
      color: var(--text-main);
      padding: 0.6rem 1rem;
      border-radius: 8px;
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s;
    }

    .search-input:focus {
      border-color: var(--accent);
    }

    /* Table styles */
    .table-container {
      overflow-x: auto;
      border-radius: 10px;
      border: 1px solid var(--border-color);
    }

    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 0.9rem;
    }

    th {
      background-color: rgba(35, 42, 61, 0.5);
      color: var(--text-muted);
      font-weight: 600;
      padding: 1rem 1.25rem;
      border-bottom: 1px solid var(--border-color);
    }

    td {
      padding: 1rem 1.25rem;
      border-bottom: 1px solid var(--border-color);
      vertical-align: middle;
    }

    tr:last-child td {
      border-bottom: none;
    }

    tr.row-highlight {
      background-color: rgba(245, 158, 11, 0.04);
    }

    tr.row-highlight td {
      border-top: 1px solid rgba(245, 158, 11, 0.1);
      border-bottom: 1px solid rgba(245, 158, 11, 0.1);
    }

    .url-cell {
      max-width: 400px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    a.web-link {
      color: var(--text-main);
      text-decoration: none;
      font-weight: 500;
    }

    a.web-link:hover {
      color: var(--accent);
      text-decoration: underline;
    }

    a.local-link {
      color: var(--accent);
      text-decoration: none;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
    }

    a.local-link:hover {
      color: var(--primary-hover);
      text-decoration: underline;
    }

    .muted {
      color: var(--text-muted);
    }

    /* Badges */
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 0.25rem 0.6rem;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }

    .status-discovered {
      background-color: rgba(139, 155, 180, 0.1);
      color: var(--text-muted);
    }

    .status-queued {
      background-color: rgba(245, 158, 11, 0.15);
      color: var(--warning);
      border: 1px solid rgba(245, 158, 11, 0.3);
      box-shadow: 0 0 10px rgba(245, 158, 11, 0.1);
    }

    .status-crawled {
      background-color: rgba(16, 185, 129, 0.15);
      color: var(--success);
    }

    .status-pending {
      background-color: rgba(14, 165, 233, 0.15);
      color: var(--accent);
    }

    .status-failed {
      background-color: rgba(239, 108, 108, 0.15);
      color: var(--danger);
    }
  </style>
</head>
<body>

  <header>
    <div class="brand">
      <h1>Website Crawler SSOT Dashboard</h1>
      <p>Local sitemap index & live status center</p>
    </div>
    <div class="meta-info">
      <div>Seed Site: <a href="${sitemapJson.seedUrl}" class="seed" target="_blank">${sitemapJson.seedUrl}</a></div>
      <div class="time">Last Synced: ${new Date(sitemapJson.lastUpdated).toLocaleString()}</div>
    </div>
  </header>

  <!-- Metrics Grid -->
  <div class="metrics-grid">
    <div class="card total">
      <span class="card-title">Discovered Pages</span>
      <span class="card-value">${totalDiscovered}</span>
    </div>
    <div class="card queued">
      <span class="card-title">Queued for Scrape</span>
      <span class="card-value">${queuedCount}</span>
    </div>
    <div class="card crawled">
      <span class="card-title">Successfully Crawled</span>
      <span class="card-value">${crawledCount}</span>
    </div>
    <div class="card pending">
      <span class="card-title">Pending Check</span>
      <span class="card-value">${pendingCount + failedCount}</span>
    </div>
  </div>

  ${queuedCount > 0 ? `
  <!-- Approval Highlight Banner -->
  <div class="approval-banner">
    <div class="approval-text">
      <h3>⚠️ Budget Approval Pending</h3>
      <p>First <strong>${queuedCount}</strong> pages have been marked as <strong>ready to scrape</strong> and are highlighted below.</p>
      <p class="muted">Please review the URLs. Hit [Enter] in the CLI terminal to approve and execute, or edit cookies.json / config.json before executing.</p>
    </div>
  </div>
  ` : ''}

  <!-- Data Panel -->
  <div class="panel">
    <div class="panel-header">
      <span class="panel-title">Sitemap Link Registry</span>
      <div class="search-container">
        <input type="text" id="searchInput" class="search-input" placeholder="Filter by URL or Path..." onkeyup="filterTable()">
      </div>
    </div>

    <div class="table-container">
      <table id="sitemapTable">
        <thead>
          <tr>
            <th>Target URL</th>
            <th>Local Output File</th>
            <th>Scrape Status</th>
            <th>Last Scraped</th>
            <th>Local Images</th>
            <th>Outbound Links</th>
          </tr>
        </thead>
        <tbody>
          ${pageRowsHtml}
        </tbody>
      </table>
    </div>
  </div>

  <script>
    function filterTable() {
      const input = document.getElementById('searchInput');
      const filter = input.value.toLowerCase();
      const table = document.getElementById('sitemapTable');
      const tr = table.getElementsByTagName('tr');

      // Loop through all table rows (excluding header)
      for (let i = 1; i < tr.length; i++) {
        let matchFound = false;
        const tds = tr[i].getElementsByTagName('td');
        
        // Search in URL (col 0) and Local File (col 1)
        for (let j = 0; j < 3; j++) {
          if (tds[j]) {
            const txtValue = tds[j].textContent || tds[j].innerText;
            if (txtValue.toLowerCase().indexOf(filter) > -1) {
              matchFound = true;
              break;
            }
          }
        }
        
        if (matchFound) {
          tr[i].style.display = '';
        } else {
          tr[i].style.display = 'none';
        }
      }
    }
  </script>
</body>
</html>
    `;

    // Ensure save path parent directories exist
    fs.mkdirSync(path.dirname(savePath), { recursive: true });
    fs.writeFileSync(savePath, htmlContent, 'utf8');
  } catch (err) {
    console.error('Failed to generate sitemap.html:', err.message);
  }
}

module.exports = {
  formatCookieHeader,
  urlToLocalPath,
  downloadImage,
  isExcluded,
  processMarkdownAssets,
  generateSitemapHtml
};
