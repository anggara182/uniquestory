# Builds vo/cues.json (subtitle cues, hand-grouped) from vo/words.json. OFF = VO start offset in the film.
import json
OFF = 0.3
W = json.load(open('vo/words.json'))
GROUPS = """Kamu ngebut di jalan tol? Santai.
Cheetah bisa nyalip kamu. Tanpa bensin.
Dia hewan darat paling cepat di dunia.
Bisa tembus seratus kilometer per jam.
Rahasianya? Badannya kayak mobil balap.
Tulang punggungnya lentur kayak per.
Satu langkah, tujuh meter.
Hidung gede, paru-paru gede,
jantung gede. Mesinnya turbo.
Kukunya nggak bisa ditarik penuh.
Kayak pul sepatu bola, nyengkram tanah.
Ekornya? Setir. Buat belok tajam pas ngejar mangsa.
Garis hitam di matanya, diduga buat nahan silau.
Kacamata hitam bawaan lahir.
Tapi tunggu. Larinya cuma kuat sebentar.
Jarang lebih dari tiga ratus meter.
Habis itu ngos-ngosan. Dan pas lagi capek,
makanannya sering dirampas singa sama hyena.
Kesel nggak? Oh iya.
Cheetah nggak bisa mengaum. Dia...
mencicit. Kayak burung.
Di alam liar, sekarang tinggal sekitar tujuh ribu ekor.
Jadi, yang paling cepat...
belum tentu yang menang.""".split('\n')
i, out = 0, []
for g in GROUPS:
    n = len(g.split()); ws = W[i:i + n]; i += n
    assert ' '.join(w['w'] for w in ws) == g, (g, ws)
    out.append({'t0': ws[0]['t0'] + OFF - .05, 'end': ws[-1]['t1'] + OFF, 'text': g})
assert i == len(W)
for k, c in enumerate(out):
    c['t1'] = out[k + 1]['t0'] if k + 1 < len(out) else c['end'] + 1.5
    c['t0'], c['t1'], c['end'] = round(c['t0'], 3), round(c['t1'], 3), round(c['end'], 3)
    print(f"{c['t0']:6.2f}-{c['t1']:6.2f} {c['t1']-c['t0']:4.1f}s  {c['text']}")
json.dump(out, open('vo/cues.json', 'w'), ensure_ascii=False, indent=0)
