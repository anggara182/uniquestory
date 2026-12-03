// ai33 TTS adapter — the only file that talks to ai33 (ai33.pro).
// API (from ai33's own docs): async jobs
//   POST {BASE}/v3/text-to-speech   multipart: text, voice_id, speed, with_transcript, language → { task_id }
//   GET  {BASE}/v1/task/:id         poll every 3 s: status doing | done | error
//        done → metadata.audio_url (mp3), metadata.json_url (word-level transcript)
// Auth: header xi-api-key = $AI33_API_KEY.
//
// HTTP goes through curl (honours HTTPS_PROXY, no npm deps). The key is passed on
// curl's stdin config, never on the command line, so it can't leak into logs,
// error messages or `ps`.
import { spawnSync, execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const BASE = process.env.AI33_BASE || 'https://api.ai33.pro';
const PROVIDERS = ['elevenlabs_', 'minimax_', 'clone_', 'edge_', 'kokoro_', 'vbee_', 'fishaudio_'];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TRANSIENT = new Set([429, 500, 502, 503, 504]);

/** one HTTP call → { status, body } (body parsed as JSON when possible) */
function call(args) {
  const key = process.env.AI33_API_KEY;
  if (!key) throw new Error('AI33_API_KEY is not set');
  const r = spawnSync('curl', ['-sS', '-m', '120', '-K', '-', '-w', '\n%{http_code}', ...args], {
    input: `header = "xi-api-key: ${key}"\n`, encoding: 'utf8', maxBuffer: 1 << 26,
  });
  if (r.status !== 0) return { status: 0, body: (r.stderr || '').trim() }; // network error
  const i = r.stdout.lastIndexOf('\n');
  const status = parseInt(r.stdout.slice(i + 1), 10), text = r.stdout.slice(0, i);
  let body = text;
  try { body = JSON.parse(text); } catch {}
  return { status, body };
}

/** retries transient failures (429/5xx; network errors only when `idempotent`) with backoff */
async function request(args, { idempotent = true, what = 'request' } = {}) {
  const waits = [2, 4, 8, 15, 30, 30, 30];
  for (let attempt = 0; ; attempt++) {
    const { status, body } = call(args);
    if (status >= 200 && status < 300) return body;
    const retry = TRANSIENT.has(status) || (status === 0 && idempotent);
    if (!retry || attempt >= waits.length) throw new Error(`ai33 ${what} failed (HTTP ${status || 'network'}): ${typeof body === 'string' ? body.slice(0, 200) : JSON.stringify(body).slice(0, 200)}`);
    await sleep(waits[attempt] * 1000);
  }
}

const download = (url, file) => writeFileSync(file, execFileSync('curl', ['-sS', '--fail', '-L', '--retry', '4', '-m', '300', url], { maxBuffer: 1 << 28 }));

/** voice id as ai33 expects it: "<provider>_<id>" (bare ids are ElevenLabs voices) */
export const voiceId = (v) => (PROVIDERS.some((p) => v.startsWith(p)) ? v : `elevenlabs_${v}`);

export async function credits() {
  return (await request([`${BASE}/v1/credits`], { what: 'credits' })).credits;
}

/**
 * Synthesise `text` → outFile (mp3); optional word-level transcript → transcriptFile.
 * onTask(taskId) is called as soon as the job exists (persist it!); pass
 * resumeTaskId to keep polling an already-paid job instead of creating a new one.
 * Returns { taskId, credits }.
 */
export async function synthesize({ text, voice, outFile, transcriptFile, speed = 1, language = 'auto', onTask, resumeTaskId }) {
  let taskId = resumeTaskId;
  if (!taskId) {
    if (!voice) throw new Error('no voice: pass --voice <id> or set it in the story/style');
    // not idempotent: never retry on a network error (the job may already exist)
    const res = await request(['-X', 'POST', `${BASE}/v3/text-to-speech`,
      '-F', `text=${text}`, '-F', `voice_id=${voiceId(voice)}`, '-F', `speed=${speed}`,
      '-F', `with_transcript=${transcriptFile ? 'true' : 'false'}`, '-F', `language=${language}`], { idempotent: false, what: 'create task' });
    if (!res.success || !res.task_id) throw new Error(`ai33: task not created: ${JSON.stringify(res).slice(0, 200)}`);
    taskId = res.task_id;
    if (onTask) onTask(taskId);
  }
  const t0 = Date.now();
  for (;;) {
    await sleep(3000);
    const task = await request([`${BASE}/v1/task/${taskId}`], { what: `poll ${taskId}` });
    if (task.status === 'error') throw new Error(`ai33 task ${taskId} failed: ${task.error_message}`);
    if (task.status === 'done') {
      const m = task.metadata || {};
      if (!m.audio_url) throw new Error(`ai33 task ${taskId}: done but no audio_url`);
      download(m.audio_url, outFile);
      if (transcriptFile && m.json_url) download(m.json_url, transcriptFile);
      return { taskId, credits: (task.credit_cost || 0) + (m.transcript_credit_cost || 0) };
    }
    if (Date.now() - t0 > 10 * 60 * 1000) throw new Error(`ai33 task ${taskId}: still not done after 10 min (re-run to resume)`);
  }
}
