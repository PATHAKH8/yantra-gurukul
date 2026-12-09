/* Know Your Machine: drawings. Each returns SVG content for viewBox 0 0 800 500. Parts are <g data-p="key">. */
const DEFS = `<defs>
<linearGradient id="gMv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5f7fa"/><stop offset=".45" stop-color="#c4cbd6"/><stop offset="1" stop-color="#78828f"/></linearGradient>
<linearGradient id="gMh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7c8693"/><stop offset=".35" stop-color="#eef1f5"/><stop offset=".7" stop-color="#b5bdc8"/><stop offset="1" stop-color="#6f7986"/></linearGradient>
<linearGradient id="gN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa58d"/><stop offset="1" stop-color="#3a6f5b"/></linearGradient>
<linearGradient id="gNd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f8a73"/><stop offset="1" stop-color="#2c5747"/></linearGradient>
<linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a86d6"/><stop offset="1" stop-color="#1d4f95"/></linearGradient>
<linearGradient id="gBd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e64b0"/><stop offset="1" stop-color="#173e78"/></linearGradient>
<linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa4b2"/><stop offset="1" stop-color="#5e6877"/></linearGradient>
<linearGradient id="gK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a525f"/><stop offset="1" stop-color="#1e232b"/></linearGradient>
<linearGradient id="gY" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd24a"/><stop offset="1" stop-color="#e39b00"/></linearGradient>
<linearGradient id="gO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9d3c"/><stop offset="1" stop-color="#c9620a"/></linearGradient>
<linearGradient id="gR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef5a4f"/><stop offset="1" stop-color="#b3241c"/></linearGradient>
<radialGradient id="gBall" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c8cfd9"/><stop offset="1" stop-color="#6c7684"/></radialGradient>
<radialGradient id="gBallR" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#ff9a92"/><stop offset="1" stop-color="#b3241c"/></radialGradient>
<radialGradient id="gBallG" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#8ef0a8"/><stop offset="1" stop-color="#14833a"/></radialGradient>
<pattern id="pSpin" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 14L14 0" stroke="#fff" stroke-width="2" opacity=".35"/></pattern>
<pattern id="pThread" width="5" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L5 0" stroke="#5d6672" stroke-width="1.2"/></pattern>
<pattern id="pTeeth" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0L8 0L0 6z" fill="#2b3038"/></pattern>
<pattern id="pGear" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="4" fill="#9aa4b2"/></pattern>
<pattern id="pGrit" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#8d8474" opacity=".6"/><circle cx="4" cy="4" r=".8" fill="#fff" opacity=".6"/></pattern>
<filter id="fSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".25"/></filter>
</defs>`;
const S = 'stroke="#1b2230" stroke-width="1.6" stroke-linejoin="round"';
const P = (k, inner) => `<g data-p="${k}">${inner}</g>`;
const ball = (x, y, r = 6, g = 'gBall') => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})" ${S}/>`;
const floor = (y, x1 = 60, x2 = 740) => `<ellipse cx="${(x1 + x2) / 2}" cy="${y + 4}" rx="${(x2 - x1) / 2}" ry="10" fill="#0b1a33" opacity=".12"/>`;
const wheel = (x, y, r, spokes = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#c4cbd6" stroke-width="5"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" ${S}/>` +
  Array.from({length: spokes}, (_, i) => { const a = i * Math.PI * 2 / spokes; return `<line x1="${x}" y1="${y}" x2="${(x + Math.cos(a) * r).toFixed(1)}" y2="${(y + Math.sin(a) * r).toFixed(1)}" stroke="#9aa4b2" stroke-width="3"/>`; }).join('') + `<circle cx="${x}" cy="${y}" r="${r * .25}" fill="url(#gBall)" ${S}/>`;

const DRAW = {
/* ---------------- LATHE ---------------- */
lathe: () => `${floor(470, 70, 730)}
<rect x="92" y="330" width="138" height="140" rx="4" fill="url(#gNd)" ${S}/><rect x="560" y="330" width="138" height="140" rx="4" fill="url(#gNd)" ${S}/>
<rect x="110" y="350" width="100" height="90" rx="3" fill="none" stroke="#1b2230" opacity=".35"/><rect x="578" y="350" width="100" height="90" rx="3" fill="none" stroke="#1b2230" opacity=".35"/>
<rect x="80" y="318" width="630" height="14" rx="3" fill="#59616d" ${S}/>
${P('bed', `<rect x="70" y="280" width="660" height="40" rx="3" fill="url(#gN)" ${S}/><rect x="70" y="280" width="660" height="9" fill="url(#gMv)" ${S}/><line x1="70" y1="300" x2="730" y2="300" stroke="#1b2230" opacity=".3"/>`)}
${P('leadscrew', `<rect x="228" y="356" width="490" height="7" fill="url(#gMv)" ${S}/><rect x="228" y="356" width="490" height="7" fill="url(#pThread)"/><rect x="228" y="369" width="490" height="6" fill="url(#gMv)" ${S}/><rect x="710" y="348" width="16" height="34" rx="3" fill="url(#gNd)" ${S}/>`)}
${P('gearbox', `<rect x="78" y="292" width="154" height="66" rx="5" fill="url(#gNd)" ${S}/><rect x="92" y="300" width="70" height="18" rx="2" fill="#e8edf3" ${S}/><path d="M98 309h58M98 304h40M98 314h50" stroke="#8a94a3" stroke-width="1.2"/>${ball(110, 338, 7)}${ball(150, 338, 7)}${ball(195, 330, 8)}<line x1="195" y1="330" x2="210" y2="312" stroke="#2b3038" stroke-width="4" stroke-linecap="round"/>${ball(210, 312, 5)}`)}
${P('headstock', `<path d="M70 282V158q0-18 18-18h144q18 0 18 18v124z" fill="url(#gN)" ${S}/><rect x="90" y="160" width="90" height="26" rx="3" fill="#e8edf3" ${S}/><text x="135" y="178" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4f95">TL PATHAK</text>
<line x1="110" y1="236" x2="96" y2="206" stroke="#2b3038" stroke-width="5" stroke-linecap="round"/>${ball(96, 206, 8, 'gBallR')}<line x1="160" y1="236" x2="178" y2="208" stroke="#2b3038" stroke-width="5" stroke-linecap="round"/>${ball(178, 208, 8, 'gBallR')}
<circle cx="110" cy="240" r="9" fill="url(#gG)" ${S}/><circle cx="160" cy="240" r="9" fill="url(#gG)" ${S}/><rect x="200" y="250" width="34" height="18" rx="3" fill="#2b3038"/><circle cx="210" cy="259" r="5" fill="#2ecc71"/><circle cx="224" cy="259" r="5" fill="#e74c3c"/>
<rect x="250" y="186" width="10" height="48" fill="url(#gMv)" ${S}/>`)}
${P('chuck', `<rect x="258" y="158" width="34" height="104" rx="6" fill="url(#gMv)" ${S}/><rect x="292" y="182" width="12" height="12" fill="#2b3038" ${S}/><rect x="292" y="226" width="12" height="12" fill="#2b3038" ${S}/><line x1="262" y1="178" x2="288" y2="178" stroke="#6f7986"/><line x1="262" y1="242" x2="288" y2="242" stroke="#6f7986"/>`)}
${P('job', `<rect x="292" y="193" width="254" height="34" fill="url(#gMv)" ${S}/><rect class="spin" x="292" y="193" width="254" height="34" fill="url(#pSpin)"/>`)}
${P('tailstock', `<path d="M598 282l6-104q2-8 10-8h62q8 0 10 8l10 104z" fill="url(#gN)" ${S}/><rect x="552" y="200" width="52" height="20" fill="url(#gMv)" ${S}/><path d="M546 210l8-7v14z" fill="#9aa4b2" ${S}/><rect x="696" y="204" width="14" height="12" fill="url(#gMv)" ${S}/>
<line x1="634" y1="186" x2="650" y2="160" stroke="#2b3038" stroke-width="4" stroke-linecap="round"/>${ball(650, 160, 6, 'gBallR')}${wheel(722, 210, 24, 3)}`)}
<g class="mv" data-a="carr">
${P('saddle', `<rect x="368" y="262" width="154" height="20" rx="2" fill="url(#gN)" ${S}/>`)}
${P('cross', `<rect x="384" y="247" width="122" height="15" rx="2" fill="url(#gN)" ${S}/><circle cx="398" cy="254" r="4" fill="#e8edf3" ${S}/>`)}
${P('compound', `<path d="M400 247h92l-8-12h-76z" fill="url(#gNd)" ${S}/>`)}
${P('toolpost', `<rect x="420" y="199" width="40" height="36" rx="2" fill="url(#gK)" ${S}/><circle cx="430" cy="207" r="3.5" fill="#c4cbd6"/><circle cx="450" cy="207" r="3.5" fill="#c4cbd6"/><path d="M420 218h-18l-6 6h24z" fill="#8a94a3" ${S}/><line x1="452" y1="199" x2="470" y2="186" stroke="#2b3038" stroke-width="4" stroke-linecap="round"/>${ball(470, 186, 5)}`)}
${P('apron', `<rect x="384" y="282" width="122" height="106" rx="3" fill="url(#gN)" ${S}/>${wheel(420, 334, 24, 3)}<line x1="420" y1="334" x2="444" y2="334" stroke="#2b3038" stroke-width="3"/><line x1="480" y1="310" x2="494" y2="296" stroke="#2b3038" stroke-width="4" stroke-linecap="round"/>${ball(494, 296, 5)}<line x1="480" y1="360" x2="496" y2="372" stroke="#2b3038" stroke-width="4" stroke-linecap="round"/>${ball(496, 372, 5)}`)}
<g class="chips" opacity="0"><path d="M398 214q-10-8-4-16t12-2" fill="none" stroke="#b78a3a" stroke-width="2.5"/><path d="M392 222q-14 0-12-10" fill="none" stroke="#c99a46" stroke-width="2"/></g>
</g>`,

/* ---------------- PILLAR DRILL ---------------- */
drill: () => `${floor(480, 230, 600)}
${P('motor', `<rect x="515" y="86" width="86" height="78" rx="10" fill="url(#gK)" ${S}/><path d="M528 96v58M542 96v58M556 96v58M570 96v58M584 96v58" stroke="#5e6877" stroke-width="2"/>`)}
${P('column', `<rect x="455" y="92" width="32" height="352" fill="url(#gMh)" ${S}/>`)}
${P('base', `<path d="M242 446h330l10 34H232z" fill="url(#gB)" ${S}/><rect x="250" y="440" width="316" height="8" fill="url(#gMv)" ${S}/><path d="M300 444v-4M360 444v-4M420 444v-4" stroke="#1b2230" stroke-width="3"/>`)}
${P('table', `<rect x="430" y="330" width="74" height="52" rx="6" fill="url(#gBd)" ${S}/><rect x="238" y="346" width="214" height="20" rx="3" fill="url(#gB)" ${S}/><rect x="238" y="346" width="214" height="6" fill="url(#gMv)" ${S}/><line x1="504" y1="364" x2="522" y2="364" stroke="#2b3038" stroke-width="4"/><line x1="522" y1="364" x2="522" y2="382" stroke="#2b3038" stroke-width="4" stroke-linecap="round"/>${ball(522, 384, 5)}`)}
${P('vice', `<rect x="282" y="328" width="148" height="18" rx="2" fill="url(#gK)" ${S}/><rect x="300" y="300" width="13" height="30" fill="url(#gG)" ${S}/><rect x="397" y="300" width="13" height="30" fill="url(#gG)" ${S}/><line x1="410" y1="318" x2="444" y2="318" stroke="#9aa4b2" stroke-width="4"/><line x1="444" y1="304" x2="444" y2="332" stroke="#2b3038" stroke-width="4" stroke-linecap="round"/>`)}
<rect x="313" y="306" width="84" height="22" fill="url(#gMv)" ${S}/>
${P('belt', `<path d="M288 96V74q0-20 22-20h200q22 0 22 20v22z" fill="url(#gB)" ${S}/><path d="M300 64h220" stroke="#fff" opacity=".25" stroke-width="3"/>`)}
${P('head', `<path d="M300 96h220v84q0 26-26 26H326q-26 0-26-26z" fill="url(#gB)" ${S}/><rect x="335" y="196" width="34" height="14" rx="3" fill="url(#gBd)" ${S}/>`)}
${P('switch', `<rect x="470" y="122" width="34" height="56" rx="4" fill="url(#gK)" ${S}/>${ball(487, 138, 6, 'gBallG')}${ball(487, 162, 8, 'gBallR')}`)}
${P('feed', `<circle cx="296" cy="150" r="10" fill="url(#gG)" ${S}/><line x1="296" y1="150" x2="262" y2="122" stroke="#9aa4b2" stroke-width="4"/><line x1="296" y1="150" x2="258" y2="168" stroke="#9aa4b2" stroke-width="4"/><line x1="296" y1="150" x2="290" y2="192" stroke="#9aa4b2" stroke-width="4"/>${ball(262, 122, 7, 'gBallR')}${ball(258, 168, 7, 'gBallR')}${ball(290, 192, 7, 'gBallR')}`)}
<g class="mv" data-a="quill">
${P('depth', `<rect x="400" y="140" width="5" height="96" fill="url(#gMh)" ${S}/><rect x="395" y="198" width="15" height="8" fill="#5e6877" ${S}/><rect x="395" y="208" width="15" height="8" fill="#5e6877" ${S}/><rect x="362" y="230" width="48" height="7" fill="url(#gG)" ${S}/>`)}
${P('quill', `<rect x="341" y="204" width="22" height="34" fill="url(#gMh)" ${S}/>`)}
${P('chuck', `<path d="M335 238h34l-5 26h-24z" fill="url(#gMh)" ${S}/><line x1="338" y1="250" x2="366" y2="250" stroke="#5e6877"/>`)}
${P('bit', `<rect x="347" y="264" width="10" height="32" fill="url(#gMh)" ${S}/><rect class="spin" x="347" y="264" width="10" height="32" fill="url(#pSpin)"/><path d="M347 296h10l-5 7z" fill="#9aa4b2" ${S}/>`)}
<g class="chips" opacity="0"><path d="M340 306q-10-4-6-12" fill="none" stroke="#b78a3a" stroke-width="2.5"/><path d="M366 306q12-2 8-12" fill="none" stroke="#c99a46" stroke-width="2.5"/></g>
</g>`,

/* ---------------- MILLING ---------------- */
milling: () => `${floor(485, 200, 600)}
${P('base', `<path d="M226 446h348l8 38H218z" fill="url(#gG)" ${S}/>`)}
${P('column', `<rect x="318" y="112" width="164" height="336" rx="4" fill="url(#gB)" ${S}/><path d="M330 120v320M470 120v320" stroke="#fff" opacity=".18" stroke-width="3"/>`)}
${P('knee', `<path d="M290 332h220v114H290z" fill="url(#gB)" ${S}/><path d="M300 344h200M300 434h200" stroke="#1b2230" opacity=".25"/><rect x="368" y="372" width="64" height="40" rx="4" fill="url(#gBd)" ${S}/>`)}
${P('kneecrank', `<line x1="510" y1="374" x2="532" y2="374" stroke="#9aa4b2" stroke-width="5"/><line x1="532" y1="374" x2="532" y2="398" stroke="#2b3038" stroke-width="5" stroke-linecap="round"/>${ball(532, 400, 6, 'gBallR')}`)}
${P('saddle', `<rect x="280" y="305" width="240" height="27" rx="2" fill="url(#gBd)" ${S}/>`)}
<g class="mv" data-a="table">
${P('table', `<rect x="146" y="283" width="508" height="22" rx="2" fill="url(#gG)" ${S}/><rect x="146" y="283" width="508" height="6" fill="url(#gMv)" ${S}/><path d="M190 295h420" stroke="#1b2230" stroke-width="2" stroke-dasharray="30 10" opacity=".5"/><rect x="654" y="289" width="14" height="10" fill="url(#gMv)" ${S}/>${wheel(680, 294, 15, 3)}`)}
${P('handwheel', `<rect x="132" y="289" width="14" height="10" fill="url(#gMv)" ${S}/>${wheel(120, 294, 15, 3)}<line x1="120" y1="294" x2="108" y2="282" stroke="#2b3038" stroke-width="3"/>${ball(108, 282, 4)}`)}
${P('vice', `<rect x="338" y="268" width="124" height="15" rx="2" fill="url(#gK)" ${S}/><rect x="346" y="250" width="12" height="20" fill="url(#gG)" ${S}/><rect x="442" y="250" width="12" height="20" fill="url(#gG)" ${S}/>`)}
<rect x="358" y="252" width="84" height="16" fill="url(#gMv)" ${S}/>
</g>
${P('ram', `<rect x="345" y="104" width="110" height="12" rx="2" fill="url(#gG)" ${S}/><rect x="326" y="78" width="148" height="30" rx="4" fill="url(#gB)" ${S}/>`)}
${P('head', `<path d="M356 96h88v96q0 22-22 22h-44q-22 0-22-22z" fill="url(#gB)" ${S}/><rect x="372" y="120" width="56" height="22" rx="3" fill="#e8edf3" ${S}/><path d="M380 131h40" stroke="#8a94a3" stroke-width="2"/>`)}
${P('motor', `<rect x="372" y="34" width="56" height="64" rx="8" fill="url(#gK)" ${S}/><path d="M382 42v48M392 42v48M402 42v48M412 42v48M422 42v48" stroke="#5e6877" stroke-width="2"/>`)}
${P('quillfeed', `<circle cx="456" cy="176" r="8" fill="url(#gG)" ${S}/><line x1="456" y1="176" x2="486" y2="160" stroke="#9aa4b2" stroke-width="4"/><line x1="456" y1="176" x2="484" y2="196" stroke="#9aa4b2" stroke-width="4"/><line x1="456" y1="176" x2="452" y2="206" stroke="#9aa4b2" stroke-width="4"/>${ball(486, 160, 6, 'gBallR')}${ball(484, 196, 6, 'gBallR')}${ball(452, 206, 6, 'gBallR')}`)}
${P('cutter', `<rect x="392" y="214" width="16" height="16" fill="url(#gMh)" ${S}/><rect x="390" y="230" width="20" height="21" fill="url(#gMh)" ${S}/><rect class="spin" x="390" y="230" width="20" height="21" fill="url(#pSpin)"/>`)}
<g class="chips" opacity="0"><path d="M386 248q-12-2-10-12" fill="none" stroke="#b78a3a" stroke-width="2.5"/><path d="M414 246q12 2 12-10" fill="none" stroke="#c99a46" stroke-width="2.5"/></g>`,

/* ---------------- HYDRAULIC PRESS ---------------- */
hpress: () => `${floor(485, 60, 740)}
${P('control', `<rect x="127" y="338" width="12" height="146" fill="url(#gMh)" ${S}/><rect x="110" y="478" width="46" height="8" fill="url(#gK)" ${S}/><rect x="70" y="300" width="126" height="40" rx="6" fill="url(#gY)" ${S}/>${ball(94, 320, 9, 'gBallG')}${ball(172, 320, 9, 'gBallG')}${ball(133, 316, 11, 'gBallR')}`)}
<g class="mv" data-a="ram">
${P('ram', `<rect x="385" y="56" width="30" height="148" fill="url(#gMh)" ${S}/>`)}
</g>
${P('cylinder', `<rect x="360" y="10" width="80" height="62" rx="6" fill="url(#gK)" ${S}/><rect x="352" y="60" width="96" height="12" rx="2" fill="url(#gG)" ${S}/><circle cx="440" cy="26" r="5" fill="#c4cbd6" ${S}/><circle cx="440" cy="52" r="5" fill="#c4cbd6" ${S}/>`)}
${P('pillars', `<rect x="248" y="118" width="20" height="274" fill="url(#gMh)" ${S}/><rect x="532" y="118" width="20" height="274" fill="url(#gMh)" ${S}/>`)}
${P('crown', `<rect x="214" y="68" width="372" height="58" rx="5" fill="url(#gB)" ${S}/><circle cx="258" cy="97" r="11" fill="url(#gG)" ${S}/><circle cx="542" cy="97" r="11" fill="url(#gG)" ${S}/><text x="400" y="104" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" opacity=".9">TL PATHAK</text>`)}
${P('bed', `<rect x="214" y="388" width="372" height="52" rx="3" fill="url(#gB)" ${S}/><rect x="214" y="388" width="372" height="8" fill="url(#gMv)" ${S}/><rect x="232" y="440" width="336" height="44" fill="url(#gBd)" ${S}/>`)}
<g class="mv" data-a="slide">
${P('platen', `<rect x="236" y="200" width="328" height="36" rx="3" fill="url(#gB)" ${S}/><rect x="238" y="196" width="40" height="44" rx="4" fill="url(#gBd)" ${S}/><rect x="522" y="196" width="40" height="44" rx="4" fill="url(#gBd)" ${S}/>`)}
${P('dies', `<path d="M364 236h72v14l-14 8h-44l-14-8z" fill="url(#gK)" ${S}/>`)}
</g>
<g data-p="dies"><path d="M350 388v-18h22l6 6h44l6-6h22v18z" fill="url(#gK)" ${S}/></g>
<rect x="374" y="360" width="52" height="10" rx="2" fill="url(#gMv)" ${S}/>
<path d="M718 300C718 120 620 26 444 30" fill="none" stroke="#1b2230" stroke-width="7"/><path d="M706 300C706 140 620 52 444 50" fill="none" stroke="#2c3440" stroke-width="7"/>
${P('pack', `<rect x="606" y="350" width="128" height="134" rx="5" fill="url(#gB)" ${S}/><rect x="620" y="440" width="100" height="10" rx="3" fill="#fff" opacity=".25"/><rect x="606" y="340" width="128" height="12" rx="3" fill="url(#gBd)" ${S}/>`)}
${P('motor', `<rect x="612" y="282" width="78" height="54" rx="8" fill="url(#gK)" ${S}/><path d="M624 290v38M636 290v38M648 290v38M660 290v38M672 290v38" stroke="#5e6877" stroke-width="2"/>`)}
${P('valve', `<rect x="696" y="300" width="36" height="40" rx="3" fill="url(#gG)" ${S}/><line x1="704" y1="300" x2="704" y2="286" stroke="#2b3038" stroke-width="4"/>${ball(704, 284, 5, 'gBallR')}<rect x="716" y="292" width="10" height="8" fill="#5e6877" ${S}/>`)}
${P('gauge', `<circle cx="650" cy="398" r="20" fill="#fff" ${S} stroke-width="3"/><path d="M637 405a14 14 0 1 1 26 0" fill="none" stroke="#9aa4b2" stroke-width="2"/><line class="needle" x1="650" y1="398" x2="640" y2="406" stroke="#d92f35" stroke-width="2.5"/>`)}`,

/* ---------------- BANDSAW ---------------- */
bandsaw: () => `${floor(485, 120, 760)}
${P('base', `<rect x="150" y="330" width="500" height="154" rx="4" fill="url(#gO)" ${S}/><rect x="290" y="352" width="300" height="110" rx="4" fill="none" stroke="#1b2230" opacity=".3"/><rect x="420" y="446" width="60" height="10" rx="2" fill="#1b2230" opacity=".3"/>`)}
<rect x="138" y="316" width="526" height="16" rx="2" fill="url(#gG)" ${S}/><rect x="664" y="320" width="96" height="6" fill="url(#gMv)" ${S}/><rect x="744" y="300" width="8" height="22" fill="url(#gK)" ${S}/>
${P('switch', `<rect x="188" y="356" width="64" height="56" rx="5" fill="url(#gK)" ${S}/>${ball(206, 384, 7, 'gBallG')}${ball(232, 384, 9, 'gBallR')}`)}
${P('cylinder', `<rect x="545" y="258" width="16" height="60" rx="3" fill="url(#gMh)" ${S}/><rect x="540" y="332" width="28" height="12" rx="3" fill="url(#gK)" ${S}/>${ball(554, 352, 6, 'gBallR')}`)}
${P('vice', `<rect x="366" y="270" width="13" height="48" fill="url(#gK)" ${S}/><rect x="423" y="270" width="13" height="48" fill="url(#gK)" ${S}/><rect x="436" y="291" width="70" height="7" fill="url(#gMv)" ${S}/>${wheel(514, 294, 13, 3)}`)}
<circle cx="401" cy="298" r="20" fill="url(#gBall)" ${S}/><circle cx="401" cy="298" r="12" fill="none" stroke="#8a94a3" opacity=".6"/>
<g class="mv" data-a="bow">
<rect x="551" y="226" width="4" height="40" fill="url(#gMh)"/>
${P('motor', `<rect x="148" y="116" width="92" height="46" rx="8" fill="url(#gK)" ${S}/><path d="M160 122v34M172 122v34M184 122v34M196 122v34M208 122v34" stroke="#5e6877" stroke-width="2"/><rect x="240" y="122" width="40" height="52" rx="4" fill="url(#gG)" ${S}/>`)}
${P('bow', `<path d="M205 150h393v40H205z" fill="url(#gO)" ${S}/><rect x="250" y="190" width="300" height="20" rx="3" fill="url(#gO)" ${S}/><rect x="380" y="132" width="44" height="18" rx="6" fill="url(#gK)" ${S}/>`)}
${P('drive', `<circle cx="205" cy="210" r="62" fill="url(#gO)" ${S}/><circle cx="205" cy="210" r="44" fill="none" stroke="#1b2230" opacity=".3"/><circle cx="205" cy="210" r="11" fill="url(#gBall)" ${S}/>`)}
${P('idler', `<circle cx="598" cy="210" r="62" fill="url(#gO)" ${S}/><circle cx="598" cy="210" r="44" fill="none" stroke="#1b2230" opacity=".3"/><circle cx="598" cy="210" r="11" fill="url(#gBall)" ${S}/>`)}
${P('tension', `<rect x="660" y="205" width="16" height="10" fill="url(#gMv)" ${S}/><rect x="676" y="190" width="8" height="40" rx="3" fill="url(#gK)" ${S}/>${ball(680, 186, 6, 'gBallR')}`)}
${P('blade', `<rect x="205" y="267" width="393" height="6" fill="#d7dce3" ${S}/><rect class="teeth" x="205" y="272" width="393" height="6" fill="url(#pTeeth)"/>`)}
${P('guides', `<rect x="330" y="218" width="24" height="64" rx="3" fill="url(#gK)" ${S}/><rect x="448" y="218" width="24" height="64" rx="3" fill="url(#gK)" ${S}/><circle cx="342" cy="270" r="5" fill="#c4cbd6"/><circle cx="460" cy="270" r="5" fill="#c4cbd6"/>`)}
${P('coolant', `<path d="M490 206q22 10 4 34l-10 22" fill="none" stroke="#1e7bd6" stroke-width="5" stroke-linecap="round"/><circle cx="484" cy="264" r="3.5" fill="#1e7bd6"/>`)}
</g>`,

/* ---------------- CONCRETE MIXER ---------------- */
mixer: () => `${floor(485, 40, 760)}
<rect x="396" y="132" width="10" height="266" fill="url(#gK)"/><rect x="546" y="132" width="10" height="266" fill="url(#gK)"/>
${P('water', `<rect x="380" y="90" width="190" height="50" rx="20" fill="url(#gB)" ${S}/><rect x="460" y="80" width="30" height="12" rx="3" fill="url(#gBd)" ${S}/><path d="M392 140q0 40-34 70" fill="none" stroke="#1d4f95" stroke-width="5"/><circle cx="430" cy="115" r="9" fill="#fff" ${S}/>`)}
${P('chute', `<path d="M372 230l12 16-70 76-20-10z" fill="url(#gG)" ${S}/><path d="M376 238l-70 72" stroke="#1b2230" opacity=".35"/>`)}
${P('drum', `<path d="M430 160v170l-66-36v-98z" fill="url(#gY)" ${S}/><path d="M514 160v170l66-36v-98z" fill="url(#gY)" ${S}/><rect x="430" y="160" width="84" height="170" fill="url(#gY)" ${S}/><ellipse cx="364" cy="245" rx="10" ry="49" fill="#3b4250" ${S}/><ellipse cx="580" cy="245" rx="10" ry="49" fill="#3b4250" ${S}/><path d="M440 176v138M504 176v138" stroke="#fff" opacity=".25" stroke-width="3"/>`)}
${P('blades', `<clipPath id="cw"><ellipse cx="420" cy="248" rx="28" ry="54"/></clipPath><ellipse cx="420" cy="248" rx="28" ry="54" fill="#2b2f36" ${S}/><g clip-path="url(#cw)"><g class="rot" data-c="420,248"><rect x="414" y="190" width="12" height="116" fill="#8a94a3"/><rect x="364" y="242" width="112" height="12" fill="#a8b0bc"/></g></g><ellipse cx="420" cy="248" rx="28" ry="54" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/>`)}
${P('gear', `<rect x="463" y="150" width="18" height="190" rx="3" fill="url(#gK)" ${S}/><rect class="teeth" x="465" y="150" width="14" height="190" fill="url(#pGear)" opacity=".7"/>`)}
${P('chassis', `<rect x="150" y="396" width="490" height="16" rx="3" fill="url(#gK)" ${S}/><rect x="174" y="412" width="12" height="66" fill="url(#gMh)" ${S}/><rect x="164" y="476" width="32" height="8" rx="2" fill="url(#gK)" ${S}/><circle cx="500" cy="440" r="40" fill="#1e232b" ${S}/><circle cx="500" cy="440" r="22" fill="url(#gBall)" ${S}/><circle cx="500" cy="440" r="6" fill="#4a525f"/><path d="M450 412h100" stroke="#1b2230" stroke-width="2"/>`)}
${P('hitch', `<path d="M152 398L70 380l2-8 82 16z" fill="url(#gK)" ${S}/><circle cx="62" cy="377" r="10" fill="none" stroke="#2b3038" stroke-width="5"/>`)}
${P('engine', `<rect x="286" y="334" width="128" height="62" rx="6" fill="url(#gR)" ${S}/><path d="M300 344v40M312 344v40M324 344v40" stroke="#7a130e" stroke-width="2.5"/><rect x="340" y="346" width="60" height="24" rx="3" fill="#e8edf3" ${S}/><text x="370" y="362" text-anchor="middle" font-size="10" font-weight="800" fill="#b3241c">DIESEL</text><rect x="300" y="296" width="9" height="40" fill="url(#gK)" ${S}/><rect x="294" y="292" width="21" height="8" rx="2" fill="url(#gK)" ${S}/>`)}
${P('gearbox', `<rect x="466" y="336" width="56" height="60" rx="5" fill="url(#gG)" ${S}/><circle cx="494" cy="352" r="10" fill="url(#gBall)" ${S}/>`)}
${P('levers', `<line x1="536" y1="396" x2="528" y2="352" stroke="#2b3038" stroke-width="5" stroke-linecap="round"/>${ball(528, 350, 6, 'gBallR')}<line x1="552" y1="396" x2="558" y2="356" stroke="#2b3038" stroke-width="5" stroke-linecap="round"/>${ball(558, 354, 6, 'gBallR')}`)}
<path d="M612 478L588 232M664 478L640 232" stroke="#5e6877" stroke-width="7" stroke-linecap="round"/>
${P('lift', `<path d="M628 412L604 300" stroke="#8a94a3" stroke-width="12" stroke-linecap="round"/><path class="rod" d="M604 300L596 262" stroke="#e8edf3" stroke-width="6" stroke-linecap="round"/>`)}
<g class="mv" data-a="hopper">
${P('hopper', `<path d="M606 420h112l-14 58h-84z" fill="url(#gG)" ${S}/><path d="M612 428h100" stroke="#1b2230" opacity=".35"/><path d="M620 434l10 6 14-4 12 6 14-5 12 5 14-6" fill="none" stroke="#7d6a4f" stroke-width="3"/>`)}
</g>`
};

/* running sound: hum = motor (Hz), cut = cutting/noise band (Hz), thump = engine beat per second */
const SPROF = {
 lathe:{wave:'sawtooth',hum:50,humVol:.22,cut:2600,q:3,cutVol:.35},
 drill:{wave:'sawtooth',hum:60,humVol:.2,cut:3200,q:4,cutVol:.4},
 milling:{wave:'sawtooth',hum:55,humVol:.22,cut:1800,q:2,cutVol:.4},
 hpress:{wave:'triangle',hum:110,humVol:.28,cut:700,q:1,cutVol:.25},
 bandsaw:{wave:'sawtooth',hum:48,humVol:.18,cut:4200,q:5,cutVol:.35},
 mixer:{wave:'square',hum:32,humVol:.18,cut:350,q:.8,cutVol:.45,thump:9}
};
/* animation: t = seconds since run start, returns nothing; el = svg root */
const ANIM = {
 lathe: (sv, t) => { const x = -((t * 22) % 130); mv(sv, 'carr', `translate(${x} 0)`); spin(sv, t * 60); chips(sv, 1); return [1, 1]; },
 drill: (sv, t) => { const c = (t % 4) / 4, y = c < .6 ? c / .6 * 16 : (1 - c) / .4 * 16; mv(sv, 'quill', `translate(0 ${y.toFixed(1)})`); spin(sv, t * 80); chips(sv, c > .25 && c < .6 ? 1 : 0); return [c > .25 && c < .6 ? 1 : .05, c > .25 && c < .6 ? .93 : 1]; },
 milling: (sv, t) => { mv(sv, 'table', `translate(${(Math.sin(t * .8) * 70).toFixed(1)} 0)`); spin(sv, t * 90); chips(sv, 1); return [.75 + .25 * Math.sin(t * 9), 1]; },
 hpress: (sv, t) => { const c = (t % 5) / 5, y = c < .45 ? c / .45 * 104 : c < .6 ? 104 : (1 - c) / .4 * 104; mv(sv, 'ram', `translate(0 ${y.toFixed(1)})`); mv(sv, 'slide', `translate(0 ${y.toFixed(1)})`); const n = sv.querySelector('.needle'); if (n) { const a = c > .38 && c < .62 ? 150 : 20; n.setAttribute('transform', `rotate(${a} 650 398)`); } return [c < .45 || c > .6 ? .5 : 1, c > .38 && c < .62 ? 1.35 : 1]; },
 bandsaw: (sv, t) => { const c = (t % 6) / 6, y = c < .8 ? c / .8 * 40 : (1 - c) / .2 * 40; mv(sv, 'bow', `translate(0 ${y.toFixed(1)})`); pat('pTeeth', `translate(${(-t * 40) % 8} 0)`); return [c < .8 && c > .08 ? 1 : .1, 1]; },
 mixer: (sv, t) => { const r = sv.querySelector('.rot'); if (r) r.setAttribute('transform', `rotate(${(t * 90) % 360} 420 248)`); pat('pGear', `translate(0 ${(t * 18) % 9})`);
   const c = (t % 8) / 8, u = c < .3 ? c / .3 : c < .55 ? 1 : c < .8 ? 1 - (c - .55) / .25 : 0, e = u * u * (3 - 2 * u);
   mv(sv, 'hopper', `translate(${(-52 * e).toFixed(1)} ${(-210 * e).toFixed(1)}) rotate(${(-62 * e).toFixed(1)} 662 449)`); return [.7 + .3 * Math.abs(Math.sin(t * 3)), u > 0 && u < 1 ? 1.15 : 1]; }
};
function mv(sv, a, tr) { const g = sv.querySelector(`[data-a="${a}"]`); if (g) g.setAttribute('transform', tr); }
function pat(id, tr) { const p = document.getElementById(id); if (p) p.setAttribute('patternTransform', tr); }
function spin(sv, d) { pat('pSpin', `translate(0 ${(d % 14).toFixed(1)})`); }
function chips(sv, o) { sv.querySelectorAll('.chips').forEach(c => c.setAttribute('opacity', o)); }
