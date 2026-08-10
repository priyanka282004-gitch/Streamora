import fs from 'fs';

const content = fs.readFileSync('./src/services/tmdb/mockData.ts', 'utf8');

// Parse movie objects
const moviesSection = content.substring(content.indexOf('export const MOCK_MOVIES: MovieDetails[] = ['), content.indexOf('export const MOCK_TV_SHOWS'));

const regex = /{\s*id:\s*([0-9]+),\s*title:\s*['"]([^'"]+)['"],[\s\S]*?poster_path:\s*['"]([^'"]*)['"],\s*backdrop_path:\s*['"]([^'"]*)['"]/g;

let m;
while ((m = regex.exec(moviesSection)) !== null) {
  console.log(`ID: ${m[1]} | Title: ${m[2]} | Poster: ${m[3]} | Backdrop: ${m[4]}`);
}
