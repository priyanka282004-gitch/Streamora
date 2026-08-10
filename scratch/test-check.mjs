import https from 'https';

const checkList = [
  // F1
  '/7CQKGQMnBP49vlG53FpAtPUqaIx.jpg',
  '/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg',
  '/z1p34vh7dEOnLDmyCrlUVLuoDzd.jpg',
  '/xOMo8BRK7PfcJv9JCnx7s520b2.jpg',

  // Jailer
  '/fiVW06jE7z9YnO4trhaMEdAhSiC.jpg',
  '/yF1eOkaYvwiORauRCPWznV9xVvi.jpg',
  '/bOGkgRGdhrBYJSLpMumOHRStSrF.jpg',
  '/eU1i6eHXlzMOlEq0ku1R07YOnFe.jpg',
  '/f0m3p4q6k9s8l7w2n1b5v.jpg',
  '/9yC64l48Z1oM7d0Q11g8n6T4X3K.jpg',

  // Suzhal
  '/dKqa85GvCsu6c4x1j1Xb3ZgB2K.jpg',
  '/aDcljV5bJ7q.jpg',
  '/jB1M0p9w.jpg',
  '/w9hM4_Q_z4s.jpg',
];

async function testAll() {
  for (const p of checkList) {
    await new Promise((resolve) => {
      https.get(`https://image.tmdb.org/t/p/w500${p}`, (res) => {
        if (res.statusCode === 200) {
          console.log(`FOUND 200: ${p}`);
        }
        resolve();
      }).on('error', () => resolve());
    });
  }
}

testAll();
