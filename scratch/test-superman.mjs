import https from 'https';

const url = 'https://image.tmdb.org/t/p/w500/ombsmhYUqR4qqOLOxAyr5V8hbyv.jpg';

https.get(url, (res) => {
  console.log(`Superman 2025 poster: ${url} -> Status ${res.statusCode}`);
});
