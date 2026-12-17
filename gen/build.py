# usage: build.py <sid> <spec.py>  — rewrites stories/<sid>.js keeping the exact VO texts from scripts.json
import json,sys,re
sid,spec=sys.argv[1],sys.argv[2]
d=json.load(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'scripts.json')))[sid]
ns={}; exec(open(spec).read(),ns)
# format v3 hook card: spec HOOKCARD wins, else the cover title from tools/thumbs.d/<sid>.json
_os=__import__('os'); _td=_os.path.join(_os.path.dirname(_os.path.abspath(__file__)),'..','tools','thumbs.d',sid+'.json')
HC=ns.get('HOOKCARD')
if HC is None and _os.path.exists(_td):
    _c=json.load(open(_td)); HC={'text':_c['text']}
    if _c.get('tag'): HC['tag']=_c['tag']
HCJS=json.dumps(HC,ensure_ascii=False) if HC else 'null'
W=ns['WORLD']; OV=ns.get('OVER',{})
texts=dict(d['scenes'])
lines=[]
for i,t in d['scenes']:
    w=W.get(i, "W.cam(cam, [k(0, [0, 2, 10], [0, 1, 0], 45)], lt);"); o=OV.get(i)
    tt="'"+t.replace("\\","\\\\").replace("'","\\'")+"'"
    s=f"  sc3({{ id: '{i}', text: {tt},\n    world(W, lt, tg, sc, cam) {{ {w} }}"
    if o: s+=f",\n    overlay(ctx, lt, p, sc) {{ {o} }}"
    s+=" });"
    lines.append(s)
js=f"""/* =========================================================================
 * stories/{sid}.js — "{d['title']}" (3D, format v3: 35–50 s) · set {d['set']}
{ns['FACTS']}
 * ========================================================================= */
(function (root) {{
  'use strict';
  const {{ clamp }} = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {{
    ...root.STYLE.base(), id: '{sid}', lang: 'id', title: '{d['title']}',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['{sid}'],
    world3d: {{ set: '{d['set']}', res: 0.667, bloom: 0.32, opts: {ns.get('OPTS','{}')}{ns.get('W3D','')} }},
    caption: {{ mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 }},
    transition: {{ type: 'cut' }}, autoWhoosh: false, fadeIn: 0, fadeOut: 0, vignette: 0.12, pacing: {{ voOffset: 0.05, cutLead: 0.08, endTail: 0.3 }}, light: null,
    hookCard: {HCJS},
    post: {ns['POST']},
  }};
  S.hype = {{ ...root.STYLE.hype, tempo: 1.0 }}; S.voice = {{ ...S.voice, speed: 1.15 }}; S.music = {{ ...S.music, ...root.STYLE.music.{d['music']} }}; S.mix = {{ ...S.mix, compress: true, threshold: 0.2, ratio: 3 }};
  const sc3 = (o) => S.scenes.push({{ ...o, draw(ctx, lt, p, sc) {{ root.W3D.draw(ctx, sc, lt); }} }});
{ns['HELPERS']}

{chr(10).join(lines)}

  S.sfx = {ns['SFX']};
  S.music.mood = {ns['MOOD']};
  root.ENG.buildTimeline(S); root.STORY = S;
}})(typeof window !== 'undefined' ? window : globalThis);
"""
open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','stories',f'{sid}.js'),'w').write(js); print('wrote',sid)
