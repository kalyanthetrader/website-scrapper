const fs = require('fs');
const path = require('path');
const { fork } = require('child_process');

console.log('========================================================');
20;console.log('       LOCAL SCRAPER TEST SUITE: PHASE 1 DISCOVERY       ');
console.log('========================================================');

const rootDir = path.join(__dirname, '..');
const configPath = path.join(rootDir, 'config.json');
const cookiesPath = path.join(rootDir, 'cookies.json');

// 1. Backups if files exist
let configBackup = null;
let cookiesBackup = null;

if (fs.existsSync(configPath)) {
  configBackup = fs.readFileSync(configPath, 'utf8');
}
if (fs.existsSync(cookiesPath)) {
  cookiesBackup = fs.readFileSync(cookiesPath, 'utf8');
}

// 2. Write Test Configurations
const testConfig = {
  seedUrl: "http://localhost:8080/docs/intro",
  maxDepth: 3,
  maxPagesToScrape: 3,
  discoveryMethod: "static",
  concurrencyLimit: 1,
  requestDelayMs: 200,
  excludeWords: [
    "/exclude-me",
    "/logout"
  ],
  outputDir: "./scraped_pages_test",
  maxAgeDays: 7
};

const testCookies = [
  {
    name: "session_id",
    value: "mock_session_123",
    domain: "localhost",
    path: "/"
  }
];

fs.writeFileSync(configPath, JSON.stringify(testConfig, null, 2), 'utf8');
fs.writeFileSync(cookiesPath, JSON.stringify(testCookies, null, 2), 'utf8');

console.log('✓ Wrote test config.json and cookies.json configured for mock server.');

// 3. Start Mock Server
console.log('✓ Starting local authenticated mock server...');
const mockServerProc = fork(path.join(__dirname, 'mock-server.js'), [], { silent: true });

mockServerProc.stdout.on('data', (data) => {
  console.log(`[Server] ${data.toString().trim()}`);
});

mockServerProc.stderr.on('data', (data) => {
  console.error(`[Server Error] ${data.toString().trim()}`);
});

// Give the server a moment to spin up
setTimeout(() => {
  console.log('\n✓ Launching website scraper in discovery mode...');
  
  const scraperProc = fork(path.join(__dirname, 'scraper.js'), [], {
    stdio: 'inherit' // inherit stdin/out so the user can interactively approve!
  });

  scraperProc.on('exit', (code) => {
    console.log(`\nScraper process exited with code ${code}`);
    
    // 4. Restore original backups
    console.log('\n✓ Cleaning up and restoring original configuration backups...');
    if (configBackup) {
      fs.writeFileSync(configPath, configBackup, 'utf8');
    } else {
      fs.unlinkSync(configPath);
    }

    if (cookiesBackup) {
      fs.writeFileSync(cookiesPath, cookiesBackup, 'utf8');
    } else {
      fs.unlinkSync(cookiesPath);
    }

    console.log('✓ Restored configuration files.');
    
    // Shut down mock server
    mockServerProc.kill();
    console.log('✓ Mock server stopped.');
    console.log('\nTest suite completed.');
    process.exit(code);
  });
}, 1000);
