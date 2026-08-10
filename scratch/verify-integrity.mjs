import https from 'https';

// Import from mockData
import { MOCK_MOVIES, MOCK_TV_SHOWS, getMockMediaList } from '../src/services/tmdb/mockData.ts';
import { getImageUrl, normalizeMediaItem } from '../src/utils/tmdbHelpers.ts';

const expectedMappings = [
  { title: 'Titanic', expectedPosterSubstring: '9xjZS2rlVxm8SFx8kPC3aIGCOYQ' },
  { title: 'Superman', expectedPosterSubstring: 'ombsmhYUqR4qqOLOxAyr5V8hbyv' },
  { title: 'Leo', expectedPosterSubstring: 'Leo_%282023_Indian_film%29' },
  { title: 'Vikram', expectedPosterSubstring: '774UV1aCURb4s4JfEFg3IEMu5Zj' },
  { title: 'Jailer', expectedPosterSubstring: 'Jailer_2023_Tamil_film_poster' },
  { title: 'A Minecraft Movie', expectedPosterSubstring: 'yFHHfHcUgGAxziP1C3lLt0q2T4s' },
  { title: 'Interstellar', expectedPosterSubstring: 'gEU2QniE6E77NI6lCU6MxlNBvIx' },
  { title: 'Inception', expectedPosterSubstring: 'oYuLEt3zVCKq57qu2F8dT7NIa6f' },
  { title: 'The Dark Knight', expectedPosterSubstring: 'qJ2tW6WMUDux911r6m7haRef0WH' },
  { title: 'Oppenheimer', expectedPosterSubstring: '8Gxv8gSFCU0XGDykEGv7zR1n2ua' },
  { title: 'The Matrix', expectedPosterSubstring: 'f89U3ADr1oiB1s9GkdPOEpXUk5H' },
  { title: 'Dune: Part Two', expectedPosterSubstring: '1pdfLvkbY9ohJlCjQH2CZjjYVvJ' },
  { title: 'Avatar: Fire and Ash', expectedPosterSubstring: '7WsyChQLEftFiDOVTGkv3hFpyyt' },
  { title: 'Stranger Things', expectedPosterSubstring: '49WJfeN0moxb9IPfGn8AIqMGskD' },
  { title: 'Game of Thrones', expectedPosterSubstring: 'u3bZgnGQ9T01sWNhyveQz0wH0Hl' },
  { title: 'Breaking Bad', expectedPosterSubstring: 'ztkUQFLlC19CCMYHW9o1zWhJRNq' },
  { title: 'The Last of Us', expectedPosterSubstring: '1E5baAaEse26fej7uHcjOgEE2t2' },
  { title: 'House of the Dragon', expectedPosterSubstring: '1X4h40fcB4WWUmIBK0auT4zRBAV' }
];

async function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      resolve(res.statusCode);
    }).on('error', () => resolve(500));
  });
}

async function verifyTitleToPosterIntegrity() {
  console.log('================================================================');
  console.log('🔍 VERIFYING TITLE -> POSTER DATA INTEGRITY & NETWORK STATUS');
  console.log('================================================================\n');

  let passed = 0;
  let failed = 0;

  const allItems = getMockMediaList();

  for (const expected of expectedMappings) {
    const item = allItems.find(i => i.title.toLowerCase() === expected.title.toLowerCase());
    if (!item) {
      console.error(`❌ Item "${expected.title}" NOT FOUND in mock catalog!`);
      failed++;
      continue;
    }

    // Check poster path matches
    if (!item.poster_path?.includes(expected.expectedPosterSubstring)) {
      console.error(`❌ Mismatch for "${expected.title}": expected path containing "${expected.expectedPosterSubstring}", got "${item.poster_path}"`);
      failed++;
      continue;
    }

    // Normalize and construct poster URL
    const normalized = normalizeMediaItem(item);
    const posterUrl = getImageUrl(normalized.poster_path, 'poster');
    const status = await checkUrl(posterUrl);

    if (status === 200) {
      console.log(`✅ [${status}] ${expected.title.padEnd(20)} -> ${posterUrl.slice(0, 65)}...`);
      passed++;
    } else {
      console.error(`❌ [${status}] ${expected.title.padEnd(20)} -> Network failed on ${posterUrl}`);
      failed++;
    }
  }

  console.log('\n================================================================');
  console.log(`SUMMARY: ${passed} passed, ${failed} failed.`);
  console.log('================================================================');

  if (failed > 0) process.exit(1);
}

verifyTitleToPosterIntegrity();
