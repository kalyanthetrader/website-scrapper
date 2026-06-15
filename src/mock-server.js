const http = require('http');
const url = require('url');

const PORT = 8080;

// Tiny 1x1 transparent PNG image data
const MOCK_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
  'base64'
);

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  
  // Get cookie header
  const cookieHeader = req.headers.cookie || '';
  const isAuthenticated = cookieHeader.includes('session_id=mock_session_123');

  console.log(`[Mock Server] Received request: ${req.method} ${pathname} | Auth: ${isAuthenticated}`);

  // 1. Static asset server (unauthenticated or authenticated depending on asset)
  if (pathname === '/assets/logo.png') {
    res.writeHead(200, { 'Content-Type': 'image/png' });
    res.end(MOCK_PNG);
    return;
  }
  
  if (pathname === '/assets/features.png') {
    if (!isAuthenticated) {
      res.writeHead(403, { 'Content-Type': 'text/plain' });
      res.end('403 Forbidden: Image requires authentication');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'image/png' });
    res.end(MOCK_PNG);
    return;
  }

  // 2. Authentication Check for HTML pages
  if (!isAuthenticated) {
    res.writeHead(401, { 'Content-Type': 'text/html' });
    res.end(`
      <html>
        <head><title>Login Required</title></head>
        <body>
          <h1>401 Unauthorized</h1>
          <p>Please provide the session cookie (session_id=mock_session_123) to access the docs.</p>
        </body>
      </html>
    `);
    return;
  }

  // 3. Authenticated sitemap.xml endpoint
  if (pathname === '/sitemap.xml') {
    res.writeHead(200, { 'Content-Type': 'application/xml' });
    res.end(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>http://localhost:8080/docs/intro</loc>
    <lastmod>2026-05-31T12:00:00.000Z</lastmod>
  </url>
  <url>
    <loc>http://localhost:8080/docs/getting-started</loc>
    <lastmod>2026-05-31T12:00:00.000Z</lastmod>
  </url>
  <url>
    <loc>http://localhost:8080/docs/about</loc>
    <lastmod>2026-05-31T12:00:00.000Z</lastmod>
  </url>
  <url>
    <loc>http://localhost:8080/docs/features/auth</loc>
    <lastmod>2026-05-31T12:00:00.000Z</lastmod>
  </url>
  <url>
    <loc>http://localhost:8080/docs/exclude-me</loc>
    <lastmod>2026-05-31T12:00:00.000Z</lastmod>
  </url>
</urlset>`);
    return;
  }

  // 4. Authenticated HTML Pages
  res.writeHead(200, { 'Content-Type': 'text/html', 'Last-Modified': 'Sun, 31 May 2026 12:00:00 GMT' });

  if (pathname === '/docs/intro' || pathname === '/') {
    res.end(`
      <html>
        <head><title>Mock Docs - Intro</title></head>
        <body>
          <h1>Welcome to the Docs</h1>
          <p>This is the introduction page of our authenticated documentation.</p>
          <img src="/assets/logo.png" alt="Company Logo" />
          <hr />
          <nav>
            <ul>
              <li><a href="/docs/getting-started">Getting Started Guide</a></li>
              <li><a href="/docs/about">About Us</a></li>
              <li><a href="/docs/exclude-me">Sign Out Link (Should be excluded)</a></li>
            </ul>
          </nav>
        </body>
      </html>
    `);
  } else if (pathname === '/docs/getting-started') {
    res.end(`
      <html>
        <head><title>Mock Docs - Getting Started</title></head>
        <body>
          <h1>Getting Started</h1>
          <p>Follow these quick steps to get up and running.</p>
          <img src="/assets/features.png" alt="Features Map" />
          <hr />
          <nav>
            <ul>
              <li><a href="/docs/intro">Back to Intro</a></li>
              <li><a href="/docs/features/auth">Authentication Details</a></li>
            </ul>
          </nav>
        </body>
      </html>
    `);
  } else if (pathname === '/docs/about') {
    res.end(`
      <html>
        <head><title>Mock Docs - About</title></head>
        <body>
          <h1>About Mock Corp</h1>
          <p>We build secure, authenticated documentation websites.</p>
          <hr />
          <nav>
            <ul>
              <li><a href="/docs/intro">Back to Intro</a></li>
            </ul>
          </nav>
        </body>
      </html>
    `);
  } else if (pathname === '/docs/features/auth') {
    res.end(`
      <html>
        <head><title>Mock Docs - Auth Features</title></head>
        <body>
          <h1>Feature: Authentication</h1>
          <p>Our authentication uses highly secure HTTPOnly session cookies.</p>
          <hr />
          <nav>
            <ul>
              <li><a href="/docs/getting-started">Back to Getting Started</a></li>
            </ul>
          </nav>
        </body>
      </html>
    `);
  } else if (pathname === '/docs/exclude-me') {
    res.end(`
      <html>
        <head><title>Mock Docs - Exclude Me</title></head>
        <body>
          <h1>Exclude Me Page</h1>
          <p>If you see this page, the exclusion filter did not work!</p>
        </body>
      </html>
    `);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<html><body><h1>404 Not Found</h1></body></html>');
  }
});

server.listen(PORT, () => {
  console.log(`========================================================`);
  console.log(`🔓 authenticated mock website server listening on port ${PORT}`);
  console.log(`   URL: http://localhost:${PORT}/docs/intro`);
  console.log(`========================================================`);
});
