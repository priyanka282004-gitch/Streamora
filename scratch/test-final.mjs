import https from 'https';

const candidates = [
  // A Minecraft Movie (865581)
  { label: 'Minecraft 1', path: '/yFHHfHcUgGAxziP1C3lLt0q2T4s.jpg' },
  { label: 'Minecraft 2', path: '/e1mjopz022PvVaaeQPGWn0x18nO.jpg' },
  { label: 'Minecraft 3', path: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg' },

  // Jailer (1029575)
  { label: 'Jailer 1', path: '/9yC64l48Z1oM7d0Q11g8n6T4X3K.jpg' },
  { label: 'Jailer 2', path: '/fiVW06jE7z9YnO4trhaMEdAhSiC.jpg' },
  { label: 'Jailer 3', path: '/829rX36D4o4V3V1X5B9VfL8e6gV.jpg' },

  // F1 (953916)
  { label: 'F1 1', path: '/8u7v0w9sL3f260qS43a8c6GgZ1.jpg' },
  { label: 'F1 2', path: '/9P13qV3u8k1m6n4l7p9q0r2s4.jpg' },
  { label: 'F1 3', path: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },

  // Suzhal (204385)
  { label: 'Suzhal 1', path: '/a3g8l2m7n4v1b9k3p6w0sL3f.jpg' },
  { label: 'Suzhal 2', path: '/dKqa85GvCsu6c4x1j1Xb3ZgB2K.jpg' },

  // The Last of Us
  { label: 'TLOU dedicated', path: '/uKvVjHNqB5VmOrdxqAt2V7JMrne.jpg' },
  { label: 'TLOU alternate', path: '/dKqa85GvCsu6c4x1j1Xb3ZgB2K.jpg' },
  { label: 'TLOU working', path: '/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg' },
];

async function check(item) {
  return new Promise((resolve) => {
    https.get(`https://image.tmdb.org/t/p/w500${item.path}`, (res) => {
      resolve({ ...item, status: res.statusCode });
    }).on('error', () => resolve({ ...item, status: 500 }));
  });
}

async function run() {
  for (const item of candidates) {
    const res = await check(item);
    console.log(`${res.label}: ${res.path} -> ${res.status}`);
  }
}

run();
