import https from 'https';
import { MOCK_MOVIES, MOCK_TV_SHOWS } from './src/services/tmdb/mockData.ts';

async function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', (err) => {
      resolve({ url, error: err.message });
    });
  });
}

async function run() {
  console.log('=== AUDITING ALL MOCK POSTERS & BACKDROPS ===');
  let hasError = false;

  for (const m of MOCK_MOVIES) {
    const posterUrl = `https://image.tmdb.org/t/p/w500${m.poster_path}`;
    const pRes = await checkUrl(posterUrl);
    if (pRes.status !== 200) {
      console.error(`❌ MOVIE POSTER FAIL [${m.title}]: ${posterUrl} -> Status ${pRes.status}`);
      hasError = true;
    } else {
      console.log(`✅ MOVIE POSTER OK [${m.title}]: ${m.poster_path}`);
    }

    if (m.backdrop_path) {
      const backdropUrl = `https://image.tmdb.org/t/p/w1280${m.backdrop_path}`;
      const bRes = await checkUrl(backdropUrl);
      if (bRes.status !== 200) {
        console.error(`❌ MOVIE BACKDROP FAIL [${m.title}]: ${backdropUrl} -> Status ${bRes.status}`);
        hasError = true;
      } else {
        console.log(`✅ MOVIE BACKDROP OK [${m.title}]: ${m.backdrop_path}`);
      }
    }
  }

  for (const t of MOCK_TV_SHOWS) {
    const posterUrl = `https://image.tmdb.org/t/p/w500${t.poster_path}`;
    const pRes = await checkUrl(posterUrl);
    if (pRes.status !== 200) {
      console.error(`❌ TV POSTER FAIL [${t.name}]: ${posterUrl} -> Status ${pRes.status}`);
      hasError = true;
    } else {
      console.log(`✅ TV POSTER OK [${t.name}]: ${t.poster_path}`);
    }

    if (t.backdrop_path) {
      const backdropUrl = `https://image.tmdb.org/t/p/w1280${t.backdrop_path}`;
      const bRes = await checkUrl(backdropUrl);
      if (bRes.status !== 200) {
        console.error(`❌ TV BACKDROP FAIL [${t.name}]: ${backdropUrl} -> Status ${bRes.status}`);
        hasError = true;
      } else {
        console.log(`✅ TV BACKDROP OK [${t.name}]: ${t.backdrop_path}`);
      }
    }
  }

  if (!hasError) {
    console.log('\n🎉 ALL MOCK POSTERS & BACKDROPS RETURN 200 OK ON TMDB CDN! ZERO MISSING POSTERS!');
  } else {
    console.error('\n⚠️ SOME IMAGES FAILED!');
  }
}

run();
