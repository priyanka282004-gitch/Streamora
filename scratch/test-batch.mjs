import https from 'https';

const testPaths = [
  // Jailer
  '/fiVW06jE7z9YnO4trhaMEdAhSiC.jpg',
  '/9yC64l48Z1oM7d0Q11g8n6T4X3K.jpg',
  '/w2n1b5v7m3p4k6l9s8q0.jpg',
  '/h8k6w9q2k1v5n7p0s3.jpg',
  '/b4m6w9q2k1v5n7p0s3.jpg',
  '/p41r2g3x11b52v0z7m1x4l6h35z.jpg',

  // Suzhal
  '/dKqa85GvCsu6c4x1j1Xb3ZgB2K.jpg',
  '/wRQuT4FhDk40dK8B7P0W1.jpg',
  '/yF1eOkaYvwiORauRCPWznV9xVvi.jpg',

  // The Last of Us
  '/1E5baAaEse26fej7uHcjOgEE2t2.jpg',

  // F1
  '/8u7v0w9sL3f260qS43a8c6GgZ1.jpg',
  '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',

  // Minecraft
  '/yFHHfHcUgGAxziP1C3lLt0q2T4s.jpg',

  // Ponniyin Selvan
  '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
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
    console.log(`${res.status === 200 ? 'SUCCESS 200' : 'FAIL ' + res.status}: ${res.path}`);
  }
}

run();
