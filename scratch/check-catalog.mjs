import fs from 'fs';

const content = fs.readFileSync('./src/services/tmdb/mockData.ts', 'utf8');

// Match all movie titles and IDs in MOCK_MOVIES
const moviesBlock = content.split('export const MOCK_TV_SHOWS')[0];
const tvBlock = content.split('export const MOCK_TV_SHOWS')[1];

const titleRegex = /title:\s*['"]([^'"]+)['"]/g;
const idRegex = /id:\s*([0-9]+)/g;

console.log('--- MOVIES ---');
let match;
while ((match = titleRegex.exec(moviesBlock)) !== null) {
  console.log('Movie title:', match[1]);
}

console.log('--- TV SHOWS ---');
const nameRegex = /name:\s*['"]([^'"]+)['"]/g;
while ((match = nameRegex.exec(tvBlock)) !== null) {
  console.log('TV show name:', match[1]);
}
