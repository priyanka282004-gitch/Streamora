import https from 'https';

const testPaths = [
  // Jailer & Suzhal & others
  '/eU1i6eHXlzMOlEq0ku1R07YOnFe.jpg',
  '/wRQuT4FhDk40dK8B7P0W1.jpg',
  '/yF1eOkaYvwiORauRCPWznV9xVvi.jpg',
  '/774UV1aCURb4s4JfEFg3IEMu5Zj.jpg',
  '/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
  '/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg',
  '/yFHHfHcUgGAxziP1C3lLt0q2T4s.jpg',
  '/1E5baAaEse26fej7uHcjOgEE2t2.jpg',
  '/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
  '/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg',
  '/1X4h40fcB4WWUmIBK0auT4zRBAV.jpg',
  '/2zmTngzbBmhwqqBuIRfnilneql8.jpg',
  '/kyeqWdyUXW608qlYkRqosgbbJyK.jpg',
  '/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
  '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
  '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
  '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
  '/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg',
  '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
  '/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
  '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
  '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
  '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  '/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg',
  '/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
  '/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg',
  '/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg',
];

async function check() {
  for (const p of testPaths) {
    await new Promise((res) => {
      https.get(`https://image.tmdb.org/t/p/w500${p}`, (r) => {
        if (r.statusCode === 200) console.log(`200 OK: ${p}`);
        res();
      }).on('error', () => res());
    });
  }
}

check();
