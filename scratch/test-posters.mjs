import https from 'https';

const candidatePosters = {
  Titanic: ['/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg', '/kHXEpyfl6zqn8a6YuozPtcr7n86.jpg'],
  Interstellar: ['/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg'],
  Inception: ['/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg'],
  TheDarkKnight: ['/qJ2tW6WMUDux911r6m7haRef0WH.jpg', '/1hRoyzDtpgMU7Dz4JF22RANzQO7.jpg'],
  Oppenheimer: ['/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', '/ptpr0kGAckfQkJeJIt8st5dglvd.jpg'],
  TheMatrix: ['/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', '/p9SIzb7VloJKAwl1D0iBhEIhK2M.jpg'],
  FightClub: ['/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg', '/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg'],
  HarryPotter: ['/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg'],
  StrangerThings: ['/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', '/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg'],
  GameOfThrones: ['/1XS1oqL89opfnbLl8WnZY1qv13m.jpg', '/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg'],
  BreakingBad: ['/ggFHVNu6YYI5L9pCfO0Flam7tQf.jpg', '/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg'],
  TheLastOfUs: ['/uKvVjHNqB5VmOrdxqAt2V7JMrne.jpg'],
  Superman: [
    '/kI83jP0wS7rL9L73sA87fQ14.jpg',
    '/7O4iVfL9svPa3Qx1u5xK2bE3.jpg',
    '/m4jhg4Yh7gS5mR5W3X0s3b9.jpg',
  ],
  Leo: [
    '/pNoG1t1eYJ89vN1lF2z5T0xQ9.jpg',
    '/1w0S0k1Y9h7Yg9c1.jpg',
    '/bOGkgRGdhrBYJSLpMumOHRStSrF.jpg',
  ],
  Vikram: [
    '/vTuxARc0y620s88z6p9k.jpg',
    '/nym17QW4B0e2n8m2p5q6.jpg',
    '/6t0S0c5bVf4b1d6x8z0w.jpg',
  ],
  Jailer: [
    '/qMwHkG9kS6m4L7y9f0.jpg',
    '/m0p1a2b3c4d5e6f7.jpg',
  ],
};

async function testUrl(path) {
  return new Promise((resolve) => {
    const url = `https://image.tmdb.org/t/p/w500${path}`;
    https.get(url, (res) => {
      resolve({ path, status: res.statusCode });
    }).on('error', (err) => {
      resolve({ path, error: err.message });
    });
  });
}

async function run() {
  console.log('Testing candidate TMDB poster paths:');
  for (const [title, paths] of Object.entries(candidatePosters)) {
    for (const p of paths) {
      const res = await testUrl(p);
      console.log(`${title}: ${p} -> Status: ${res.status}`);
    }
  }
}

run();
