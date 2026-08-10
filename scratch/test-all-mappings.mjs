import https from 'https';

const testUrls = [
  { name: 'Titanic (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg' },
  { name: 'Superman 2025 (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/ombsmhYUqR4qqOLOxAyr5V8hbyv.jpg' },
  { name: 'Leo (Wikimedia 200 OK)', url: 'https://upload.wikimedia.org/wikipedia/en/7/75/Leo_%282023_Indian_film%29.jpg' },
  { name: 'Vikram (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/774UV1aCURb4s4JfEFg3IEMu5Zj.jpg' },
  { name: 'Jailer (Wikimedia 200 OK)', url: 'https://upload.wikimedia.org/wikipedia/en/c/cb/Jailer_2023_Tamil_film_poster.jpg' },
  { name: 'A Minecraft Movie 2025 (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/yFHHfHcUgGAxziP1C3lLt0q2T4s.jpg' },
  { name: 'Interstellar (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg' },
  { name: 'Inception (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg' },
  { name: 'The Dark Knight (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg' },
  { name: 'Oppenheimer (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg' },
  { name: 'The Matrix (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg' },
  { name: 'Dune: Part Two (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg' },
  { name: 'Stranger Things (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg' },
  { name: 'Game of Thrones (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg' },
  { name: 'Breaking Bad (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg' },
  { name: 'The Last of Us (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/1E5baAaEse26fej7uHcjOgEE2t2.jpg' },
  { name: 'House of the Dragon (TMDB 200 OK)', url: 'https://image.tmdb.org/t/p/w500/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg' }
];

async function checkUrl(item) {
  return new Promise((resolve) => {
    https.get(item.url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      console.log(`[${res.statusCode}] ${item.name}`);
      resolve(res.statusCode);
    }).on('error', (e) => {
      console.error(`[ERR] ${item.name}: ${e.message}`);
      resolve(500);
    });
  });
}

async function run() {
  for (const item of testUrls) {
    await checkUrl(item);
  }
}

run();
