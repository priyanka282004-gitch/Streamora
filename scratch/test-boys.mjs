import https from 'https';

const boysCandidates = [
  '/stTEycfG9928HYGEISBFaG1g9XZ.jpg',
  '/2zmTngzbBmhwqqBuIRfnilneql8.jpg',
  '/nGo0e0Mszl2Z3mZlY1v3hFpyyt.jpg',
  '/7cqKGQMnBP49vlG53FpAtPUqaIx.jpg',
  '/9PFonBhoJU2mCU51cRVM31Obe4Q.jpg',
  '/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg',
  '/mY7SeH4LoRSxVOcyN1M7254PqF2.jpg',
];

for (const p of boysCandidates) {
  https.get(`https://image.tmdb.org/t/p/w500${p}`, (res) => {
    console.log(`${p} -> ${res.statusCode}`);
  });
}
