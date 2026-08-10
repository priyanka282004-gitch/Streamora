import https from 'https';

const candidateImages = [
  // Leo (945729)
  '/bOGkgRGdhrBYJSLpMumOHRStSrF.jpg',
  '/yF1eOkaYvwiORauRCPWznV9xVvi.jpg',
  '/7nr0sL3f260qS43a8c6GgZ1f4y.jpg',
  '/b6q2g8t603b5n5c8e2f1a.jpg',
  '/1QdXdRYfDR7j0g0dKkL8b.jpg',
  '/n0X8wKjL7yF3p9q2m5.jpg',
  '/iws3G6g3r8n2v9k1.jpg',
  
  // Vikram (899445)
  '/1pC1xU9d6S7r0m8b9f.jpg',
  '/nym17QW4B0e2n8m2p5q6.jpg',
  '/vTuxARc0y620s88z6p9k.jpg',
  '/v2P0w7r0m8b9fL38n7oN.jpg',
  '/bL7p0q9r1s2t3u4v5w6x.jpg',
  '/899445.jpg',

  // Jailer (1035923)
  '/qMwHkG9kS6m4L7y9f0.jpg',
  '/j0A1b2c3d4e5f6g7h8.jpg',
  '/1035923.jpg',

  // Minecraft (939243)
  '/iW7x8P2m3k4l5n6o7.jpg',
  '/p4w0sL3f260qS43a8.jpg',

  // F1 (974950)
  '/8q0m8b9fL38n7oN7n.jpg',
  '/f1_2025.jpg',

  // Verified working TMDB posters:
  '/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg', // Titanic
  '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', // Interstellar
  '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg', // Inception
  '/qJ2tW6WMUDux911r6m7haRef0WH.jpg', // The Dark Knight
  '/d5NXSklXo0qyIYkgV94XAgMIckC.jpg', // Superman
  '/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', // Oppenheimer
  '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', // The Matrix
  '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg', // Fight Club
  '/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg', // Harry Potter
  '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg', // Dune 2
  '/kyeqWdyUXW608qlYkRqosgbbJyK.jpg', // Avatar
  '/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', // Pulp Fiction
  '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', // The Godfather
  '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', // Shawshank Redemption
  '/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', // Stranger Things
  '/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg', // Game of Thrones / The Last of Us
  '/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg', // Breaking Bad
  '/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg', // House of the Dragon
];

async function check(path) {
  return new Promise((resolve) => {
    https.get(`https://image.tmdb.org/t/p/w500${path}`, (res) => {
      resolve({ path, status: res.statusCode });
    }).on('error', () => resolve({ path, status: 500 }));
  });
}

async function run() {
  for (const p of candidateImages) {
    const res = await check(p);
    console.log(`${p} -> ${res.status}`);
  }
}

run();
