# Builds apps/know-your-machine.html from app.html + data.js + draw.js
import pathlib
H = pathlib.Path(__file__).resolve().parent
s = (H/'app.html').read_text(encoding='utf-8')
s = s.replace('/*DATA*/', (H/'data.js').read_text(encoding='utf-8') + '\n' + (H/'data2.js').read_text(encoding='utf-8')).replace('/*DRAW*/', (H/'draw.js').read_text(encoding='utf-8') + '\n' + (H/'draw2.js').read_text(encoding='utf-8'))
(H.parent.parent/'apps'/'know-your-machine.html').write_text(s, encoding='utf-8')
print('ok', len(s))
