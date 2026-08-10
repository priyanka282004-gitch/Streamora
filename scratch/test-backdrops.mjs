import https from 'https';

const backdrops = [
  // Titanic
  { name: 'Titanic', path: '/6MmG2KzN08w9yXpL8Gk19sY7Wk5.jpg' },
  { name: 'Titanic alt', path: '/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg' },
  // Superman
  { name: 'Superman', path: '/fm6K9vYQ7jSS3mOhIvxuh9vFcp4.jpg' },
  { name: 'Superman alt', path: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },
  // Leo
  { name: 'Leo', path: '/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg' },
  { name: 'Leo alt', path: '/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg' },
  // Vikram
  { name: 'Vikram', path: '/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg' },
  { name: 'Vikram alt', path: '/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg' },
  // Interstellar
  { name: 'Interstellar', path: '/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },
  // Inception
  { name: 'Inception', path: '/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg' },
  // The Dark Knight
  { name: 'The Dark Knight', path: '/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg' },
  // Stranger Things
  { name: 'Stranger Things', path: '/56v2KjBlU4XaOv9rVYEQypROD7P.jpg' },
  // Game of Thrones
  { name: 'Game of Thrones', path: '/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg' },
  // Breaking Bad
  { name: 'Breaking Bad', path: '/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg' },
  // The Last of Us
  { name: 'The Last of Us', path: '/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg' },
  // The Matrix
  { name: 'The Matrix', path: '/7c9UVPPiTPltouxShY9f59vLOKq.jpg' },
];

async function checkBackdrops() {
  for (const b of backdrops) {
    await new Promise((resolve) => {
      https.get(`https://image.tmdb.org/t/p/w1280${b.path}`, (res) => {
        console.log(`${b.name}: ${b.path} -> ${res.statusCode}`);
        resolve();
      }).on('error', () => resolve());
    });
  }
}

checkBackdrops();
