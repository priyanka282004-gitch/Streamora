import https from 'https';

const url = 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg';

https.get(url, (res) => {
  console.log(`Titanic poster /9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg -> Status ${res.statusCode}`);
});
