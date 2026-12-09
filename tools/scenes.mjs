// usage: node tools/scenes.mjs <id>  — scene ids with start / duration (for picking still times)
import { loadStory } from './load-story.mjs';
const { S } = loadStory(process.argv[2]);
for (const s of S.scenes) console.log(s.id.padEnd(12), (s.start || 0).toFixed(2).padStart(7), (s.dur || 0).toFixed(2).padStart(6));
console.log('total', S.duration.toFixed(2));
