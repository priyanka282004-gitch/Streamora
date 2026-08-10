import https from 'https';

const url = 'https://image.tmdb.org/t/p/w1280/rzdPqYx7Um4FUZeD8wpXqjAUcEm.jpg';

https.get(url, (res) => {
  console.log(`Titanic backdrop: ${url} -> Status ${res.statusCode}`);
});
