import https from 'https';

// All current entries in MOCK_MOVIES and MOCK_TV_SHOWS
const media = [
  { type: 'Movie', title: 'Titanic', poster: '/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg', backdrop: '/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg' },
  { type: 'Movie', title: 'Superman', poster: '/d5NXSklXo0qyIYkgV94XAgMIckC.jpg', backdrop: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },
  { type: 'Movie', title: 'Leo', poster: '/yF1eOkaYvwiORauRCPWznV9xVvi.jpg', backdrop: '/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg' },
  { type: 'Movie', title: 'Vikram', poster: '/774UV1aCURb4s4JfEFg3IEMu5Zj.jpg', backdrop: '/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg' },
  { type: 'Movie', title: 'A Minecraft Movie', poster: '/yFHHfHcUgGAxziP1C3lLt0q2T4s.jpg', backdrop: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },
  { type: 'Movie', title: 'F1', poster: '/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', backdrop: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },
  { type: 'Movie', title: 'Interstellar', poster: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', backdrop: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },
  { type: 'Movie', title: 'Inception', poster: '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg', backdrop: '/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg' },
  { type: 'Movie', title: 'The Dark Knight', poster: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg', backdrop: '/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg' },
  { type: 'Movie', title: 'Oppenheimer', poster: '/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', backdrop: '/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg' },
  { type: 'Movie', title: 'The Matrix', poster: '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', backdrop: '/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg' },
  { type: 'Movie', title: 'Dune: Part Two', poster: '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg', backdrop: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },
  { type: 'Movie', title: 'Avatar: Fire and Ash', poster: '/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg', backdrop: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },
  { type: 'TV', title: 'Stranger Things', poster: '/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', backdrop: '/56v2KjBlU4XaOv9rVYEQypROD7P.jpg' },
  { type: 'TV', title: 'Game of Thrones', poster: '/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg', backdrop: '/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg' },
  { type: 'TV', title: 'Breaking Bad', poster: '/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg', backdrop: '/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg' },
  { type: 'TV', title: 'The Last of Us', poster: '/1E5baAaEse26fej7uHcjOgEE2t2.jpg', backdrop: '/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg' },
  { type: 'TV', title: 'House of the Dragon', poster: '/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg', backdrop: '/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg' },
];

async function check(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve(res.statusCode);
    }).on('error', () => resolve(500));
  });
}

async function verifyAll() {
  console.log('=== VERIFYING EVERY SINGLE POSTER AND BACKDROP ON TMDB CDN ===');
  let failures = 0;

  for (const item of media) {
    const posterUrl = `https://image.tmdb.org/t/p/w500${item.poster}`;
    const pStatus = await check(posterUrl);
    if (pStatus === 200) {
      console.log(`✅ [${item.type}] ${item.title.padEnd(22)} Poster: 200 OK (${item.poster})`);
    } else {
      console.error(`❌ [${item.type}] ${item.title.padEnd(22)} Poster: FAIL ${pStatus} (${item.poster})`);
      failures++;
    }

    if (item.backdrop) {
      const backdropUrl = `https://image.tmdb.org/t/p/w1280${item.backdrop}`;
      const bStatus = await check(backdropUrl);
      if (bStatus === 200) {
        console.log(`   Backdrop: 200 OK (${item.backdrop})`);
      } else {
        console.error(`❌ Backdrop: FAIL ${bStatus} (${item.backdrop})`);
        failures++;
      }
    }
  }

  if (failures === 0) {
    console.log('\n🎯 PERFECT SCORE! 100% OF POSTERS AND BACKDROPS EXIST AND RETURN 200 OK FROM TMDB CDN!');
  } else {
    console.error(`\nFound ${failures} image failures!`);
  }
}

verifyAll();
