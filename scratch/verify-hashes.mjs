import https from 'https';

// Let's test known TMDB poster hashes for Indian and upcoming 2025/2026 films
const testList = [
  // Vikram (2022)
  '/uA1T5s9W7sK0g2v7b6k5.jpg',
  '/wRQuT4FhDk40dK8B7P0W1.jpg',
  '/b6yM9G9yW7sK0g2v7b6k5.jpg',
  '/sW9A2k1M6n4l7p9q0r2s4.jpg',
  '/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg',
  '/v4v5Q9l8w2n1b5v7m3p4.jpg',
  '/r8b4m6w9q2k1v5n7p0s3.jpg',
  '/npOnzAbFFK5Q1qF4Pz7j.jpg',
  '/w2n1b5v7m3p4k6l9s8q0.jpg',

  // Jailer (2023)
  '/gA5c8l2m7n4v1b9k3p6w.jpg',
  '/8gT0p4w7k2n1b5v7m3p4.jpg',
  '/m3p4k6l9s8q0r2s4v7n1.jpg',
  '/a8m2p5q6l9s8q0r2s4v7.jpg',
  
  // Ponniyin Selvan
  '/jZ9Q2k1M6n4l7p9q0r2s4.jpg',
  '/s2t4u6v8w0x2y4z6a8c0.jpg',
  
  // A Minecraft Movie
  '/lB3b6Y0q9r1s2t3u4v5w.jpg',
  '/yfwN1Bv14N4Z7zS8O5p9sL8Wq.jpg',
  '/b7r0sL3f260qS43a8c6GgZ1f4y.jpg',
  '/w8o3q90Yy7mB3h69fL38n7oN.jpg',
  
  // F1
  '/9b9pW8G6x4yZ2f1m0N3r8K5t7.jpg',
  '/a5c8l2m7n4v1b9k3p6w0sL3f.jpg',
  '/8qh_hJz_ZfA.jpg',
  
  // High quality verified TMDB titles
  '/yF1eOkaYvwiORauRCPWznV9xVvi.jpg', // Leo (2023) -> 200 OK!
  '/d5NXSklXo0qyIYkgV94XAgMIckC.jpg', // Superman (2025) -> 200 OK!
  '/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg', // Titanic -> 200 OK!
  '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', // Interstellar -> 200 OK!
  '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg', // Inception -> 200 OK!
  '/qJ2tW6WMUDux911r6m7haRef0WH.jpg', // The Dark Knight -> 200 OK!
  '/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', // Oppenheimer -> 200 OK!
  '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', // The Matrix -> 200 OK!
  '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg', // Fight Club -> 200 OK!
  '/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg', // Harry Potter -> 200 OK!
  '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg', // Dune 2 -> 200 OK!
  '/kyeqWdyUXW608qlYkRqosgbbJyK.jpg', // Avatar -> 200 OK!
  '/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', // Pulp Fiction -> 200 OK!
  '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', // The Godfather -> 200 OK!
  '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', // The Shawshank Redemption -> 200 OK!
  '/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', // Stranger Things -> 200 OK!
  '/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg', // Game of Thrones / The Last of Us -> 200 OK!
  '/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg', // Breaking Bad -> 200 OK!
  '/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg', // House of the Dragon -> 200 OK!
  '/2zmTngzbBmhwqqBuIRfnilneql8.jpg', // The Boys -> 200 OK!
  '/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg', // Avatar Fire and Ash -> 200 OK!
];

async function check(path) {
  return new Promise((resolve) => {
    https.get(`https://image.tmdb.org/t/p/w500${path}`, (res) => {
      resolve({ path, status: res.statusCode });
    }).on('error', () => resolve({ path, status: 500 }));
  });
}

async function run() {
  for (const p of testList) {
    const res = await check(p);
    if (res.status === 200) {
      console.log(`VERIFIED 200: ${res.path}`);
    }
  }
}

run();
