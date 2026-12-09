// usage: node tools/tts/eleven.mjs <story-id> <text-file> [atempo=1.1]
// ElevenLabs API direct (ELEVENLABS_API_KEY, passed to curl via stdin config, never argv):
// ONE take (user rule) with voice Adrianleoh / eleven_v4 → vo/<id>/raw/take1_orig.mp3, sped up with atempo →
// full.mp3, then Scribe STT (word timestamps) on full.mp3 → full.transcript.json. Skips steps whose output exists
// (an interrupted run never pays twice for the take).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const [id, txtFile, tempo = '1.1'] = process.argv.slice(2);
const VOICE = 'c7qhpQfip2KUutIXYbRI', MODEL = 'eleven_v4', dir = `vo/${id}/raw`; mkdirSync(dir, { recursive: true });
const key = process.env.ELEVENLABS_API_KEY; if (!key) throw new Error('ELEVENLABS_API_KEY missing');
const curl = (args, input = '') => execFileSync('curl', ['-sS', '--fail-with-body', '-K', '-', ...args], { input: `header = "xi-api-key: ${key}"\n` + input, maxBuffer: 1 << 28 });
const orig = `${dir}/take1_orig.mp3`;
if (!existsSync(orig)) {
  const body = JSON.stringify({ text: readFileSync(txtFile, 'utf8').trim(), model_id: MODEL, language_code: 'id' });
  writeFileSync(`${dir}/req.json`, body);
  curl(['-X', 'POST', `https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, '-H', 'Content-Type: application/json', '--data-binary', `@${dir}/req.json`, '-o', orig]);
  console.log(id, 'take ok');
}
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', orig, '-filter:a', `atempo=${tempo}`, '-b:a', '160k', `${dir}/full.mp3`]);
const tr = `${dir}/full.transcript.json`;
if (!existsSync(tr)) {
  const out = curl(['-X', 'POST', 'https://api.elevenlabs.io/v1/speech-to-text', '-F', 'model_id=scribe_v1', '-F', 'language_code=ind', '-F', 'timestamps_granularity=word', '-F', `file=@${dir}/full.mp3`]);
  const j = JSON.parse(out.toString()); writeFileSync(tr, JSON.stringify([j], null, 2)); console.log(id, 'stt ok', j.words.length, 'words');
}
const dur = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${dir}/full.mp3`]).toString().trim();
console.log(id, 'duration', dur);
