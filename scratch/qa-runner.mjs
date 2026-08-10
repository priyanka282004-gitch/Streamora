import http from 'http';

const BASE_URL = 'http://localhost:3001';

const testUrls = [
  '/',
  '/movies',
  '/tv-shows',
  '/discover',
  '/discover?language=ta',
  '/discover?language=en',
  '/discover?year=2025',
  '/discover?genre=28',
  '/search',
  '/search?q=Titanic',
  '/search?q=Interstellar',
  '/search?q=Superman',
  '/search?q=Leo',
  '/search?q=Vikram&language=ta',
  '/movie/597',
  '/movie/1061474',
  '/movie/974576',
  '/tv/66732',
  '/watchlist',
  '/favorites',
  '/profile',
  '/about',
  '/non-existent-page-404',
];

async function checkUrl(path) {
  return new Promise((resolve) => {
    const url = `${BASE_URL}${path}`;
    http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({
          path,
          status: res.statusCode,
          hasHtml: data.includes('<!DOCTYPE html>') || data.includes('<html'),
          hasRoot: data.includes('id="root"'),
        });
      });
    }).on('error', (err) => {
      resolve({ path, error: err.message });
    });
  });
}

async function run() {
  console.log('--- STREAMORA LOCAL DEV SERVER E2E URL AUDIT ---');
  for (const path of testUrls) {
    const result = await checkUrl(path);
    if (result.error) {
      console.error(`FAIL: ${path} -> Error: ${result.error}`);
    } else if (result.status === 200 && result.hasRoot) {
      console.log(`PASS: ${path} -> HTTP ${result.status} (SPA Shell Delivered)`);
    } else {
      console.warn(`WARN: ${path} -> HTTP ${result.status}`);
    }
  }
  console.log('--- AUDIT COMPLETE ---');
}

run();
