import https from 'https';

const testPaths = [
  // Leo (2023)
  '/yF1eOkaYvwiORauRCPWznV9xVvi.jpg',
  '/wRQuT4FhDk40dK8B7P0W1.jpg',
  
  // Vikram (2022)
  '/774UV1aCURb4s4JfEFg3IEMu5Zj.jpg',
  
  // Ponniyin Selvan
  '/jZ9Q2k1M6n4l7p9q0r2s4.jpg',
  '/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg',
  
  // Superman (2025/2026)
  '/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
  '/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg',
  
  // F1 (2025/2026)
  '/8qh_hJz_ZfA.jpg',
  '/xOMo8BRK7PfcJv9JCnx7s520b2.jpg',
  '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
  
  // Dune 2
  '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
  
  // Titanic
  '/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg',
  
  // Interstellar
  '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  
  // Inception
  '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
  
  // The Dark Knight
  '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
  
  // Oppenheimer
  '/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
  
  // The Matrix
  '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
  
  // Fight Club
  '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
  
  // Harry Potter
  '/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg',
  
  // Avatar
  '/kyeqWdyUXW608qlYkRqosgbbJyK.jpg',
  
  // Pulp Fiction
  '/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
  
  // The Godfather
  '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
  
  // The Shawshank Redemption
  '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
  
  // Stranger Things
  '/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
  
  // Game of Thrones
  '/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg',
  
  // Breaking Bad
  '/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg',
  
  // The Last of Us
  '/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg',
];

async function check(path) {
  return new Promise((resolve) => {
    https.get(`https://image.tmdb.org/t/p/w500${path}`, (res) => {
      resolve({ path, status: res.statusCode });
    }).on('error', () => resolve({ path, status: 500 }));
  });
}

async function run() {
  for (const p of testPaths) {
    const res = await check(p);
    console.log(`${res.status === 200 ? 'OK 200' : 'FAIL ' + res.status}: ${res.path}`);
  }
}

run();
