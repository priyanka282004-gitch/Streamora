import https from 'https';

const backdrops = [
  { name: 'Titanic (/rzdPqYx7Um4FUZeD8wpXqjAUcEm.jpg)', url: 'https://image.tmdb.org/t/p/w1280/rzdPqYx7Um4FUZeD8wpXqjAUcEm.jpg' },
  { name: 'Interstellar (/xJHokMbljvjADYdit5fK5VQsXEG.jpg)', url: 'https://image.tmdb.org/t/p/w1280/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },
  { name: 'Inception (/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg)', url: 'https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg' },
  { name: 'The Dark Knight (/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg)', url: 'https://image.tmdb.org/t/p/w1280/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg' },
  { name: 'Oppenheimer (/nb3xI8XI3w4pMVZ38VijbsyBqP4.jpg)', url: 'https://image.tmdb.org/t/p/w1280/nb3xI8XI3w4pMVZ38VijbsyBqP4.jpg' },
  { name: 'The Matrix (/ncEsesgOJDNrTUED89hYbA117wo.jpg)', url: 'https://image.tmdb.org/t/p/w1280/ncEsesgOJDNrTUED89hYbA117wo.jpg' },
  { name: 'Breaking Bad (/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg)', url: 'https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg' },
  { name: 'Stranger Things (/56v2KjBlU4XaOv9rVYEQypROD7P.jpg)', url: 'https://image.tmdb.org/t/p/w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg' },
  { name: 'The Last of Us (/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg)', url: 'https://image.tmdb.org/t/p/w1280/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg' },
  { name: 'Game of Thrones (/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg)', url: 'https://image.tmdb.org/t/p/w1280/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg' },
  { name: 'House of the Dragon (/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg)', url: 'https://image.tmdb.org/t/p/w1280/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg' }
];

async function check(b) {
  return new Promise((resolve) => {
    https.get(b.url, (res) => {
      console.log(`[${res.statusCode}] ${b.name}`);
      resolve(res.statusCode);
    }).on('error', () => resolve(500));
  });
}

async function run() {
  for (const b of backdrops) {
    await check(b);
  }
}

run();
