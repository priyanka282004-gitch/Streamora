import https from 'https';

const url = 'https://upload.wikimedia.org/wikipedia/en/7/75/Leo_%282023_Indian_film%29.jpg';

const req = https.get(url, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    'Referer': 'http://localhost:3000/'
  }
}, (res) => {
  console.log('Status with localhost Referer:', res.statusCode);
});
