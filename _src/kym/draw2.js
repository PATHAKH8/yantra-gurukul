/* Know Your Machine: drawings for the second set */
const spokes = (cx, cy, r, n, cls = 'rot') => `<g class="${cls}" data-c="${cx},${cy}">${Array.from({length: n}, (_, i) => { const a = i * Math.PI * 2 / n; return `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * r).toFixed(1)}" y2="${(cy + Math.sin(a) * r).toFixed(1)}" stroke="#5e6877" stroke-width="4"/>`; }).join('')}</g>`;
Object.assign(DRAW, {
/* ---------------- SURFACE GRINDER ---------------- */
grinder: () => `${floor(470, 120, 690)}
${P('column', `<rect x="530" y="92" width="96" height="244" rx="5" fill="url(#gB)" ${S}/><path d="M542 100v228" stroke="#fff" opacity=".2" stroke-width="3"/>`)}
${P('base', `<rect x="160" y="330" width="480" height="140" rx="5" fill="url(#gB)" ${S}/><rect x="300" y="420" width="200" height="12" rx="3" fill="#1b2230" opacity=".25"/>`)}
${P('saddle', `<rect x="232" y="304" width="330" height="27" rx="2" fill="url(#gBd)" ${S}/>`)}
${P('tablewheel', `<rect x="196" y="360" width="10" height="16" fill="url(#gMv)" ${S}/>${wheel(201, 386, 20, 3)}`)}
${P('crosswheel', `<rect x="395" y="342" width="10" height="16" fill="url(#gMv)" ${S}/>${wheel(400, 372, 22, 3)}<line x1="400" y1="372" x2="420" y2="388" stroke="#2b3038" stroke-width="3"/>${ball(420, 388, 4)}`)}
<g class="mv" data-a="table">
${P('table', `<rect x="116" y="280" width="568" height="24" rx="2" fill="url(#gG)" ${S}/><rect x="116" y="280" width="568" height="6" fill="url(#gMv)" ${S}/><path d="M140 296h520" stroke="#1b2230" opacity=".3"/>`)}
${P('dogs', `<rect x="176" y="292" width="16" height="16" rx="2" fill="url(#gR)" ${S}/><rect x="608" y="292" width="16" height="16" rx="2" fill="url(#gR)" ${S}/>`)}
${P('chuck', `<rect x="226" y="260" width="348" height="20" rx="2" fill="url(#gK)" ${S}/><path d="M236 264v12M250 264v12M264 264v12M278 264v12M292 264v12M306 264v12M320 264v12M334 264v12M348 264v12M362 264v12M376 264v12M390 264v12M404 264v12M418 264v12M432 264v12M446 264v12M460 264v12M474 264v12M488 264v12M502 264v12M516 264v12M530 264v12M544 264v12M558 264v12" stroke="#c4cbd6" stroke-width="2" opacity=".55"/><rect x="574" y="264" width="10" height="6" fill="#d92f35" ${S}/>`)}
<rect x="330" y="250" width="140" height="10" fill="url(#gMv)" ${S}/>
</g>
${P('head', `<rect x="350" y="94" width="186" height="66" rx="8" fill="url(#gB)" ${S}/><rect x="384" y="56" width="110" height="40" rx="8" fill="url(#gK)" ${S}/><path d="M396 62v28M408 62v28M420 62v28M432 62v28M444 62v28M456 62v28M468 62v28M480 62v28" stroke="#5e6877" stroke-width="2"/>`)}
${P('downfeed', `<rect x="626" y="120" width="12" height="12" fill="url(#gMv)" ${S}/>${wheel(652, 126, 22, 3)}`)}
${P('wheel', `<circle cx="400" cy="200" r="50" fill="#cfc6b4" ${S}/><circle cx="400" cy="200" r="50" fill="url(#pGrit)"/><circle cx="400" cy="200" r="16" fill="url(#gBall)" ${S}/><g class="rot" data-c="400,200"><path d="M400 162v76M362 200h76" stroke="#8d8474" stroke-width="3" opacity=".6"/></g>`)}
${P('guard', `<path d="M342 206a58 58 0 0 1 116 0h-10a48 48 0 0 0-96 0z" fill="url(#gG)" ${S}/><rect x="392" y="140" width="16" height="12" fill="url(#gG)" ${S}/>`)}
${P('coolant', `<path d="M470 156q16 30-4 74" fill="none" stroke="#1e7bd6" stroke-width="5" stroke-linecap="round"/><circle cx="465" cy="234" r="3.5" fill="#1e7bd6"/>`)}
<g class="sparks" opacity="0"><path d="M358 246l-22-10M362 250l-26 2M356 242l-14-18M366 252l-20 12" stroke="#ffb020" stroke-width="2.5" stroke-linecap="round"/></g>`,

/* ---------------- POWER PRESS ---------------- */
ppress: () => `${floor(470, 140, 640)}
${P('frame', `<path d="M228 62H540V460H228V306H436V170H228Z" fill="url(#gB)" ${S}/><path d="M436 172v132" stroke="#1b2230" opacity=".35"/><rect x="220" y="440" width="332" height="24" rx="3" fill="url(#gBd)" ${S}/>`)}
${P('motor', `<rect x="556" y="262" width="96" height="56" rx="8" fill="url(#gK)" ${S}/><path d="M570 270v40M582 270v40M594 270v40M606 270v40M618 270v40" stroke="#5e6877" stroke-width="2"/><circle cx="604" cy="258" r="14" fill="url(#gG)" ${S}/><path d="M592 254L540 150M616 252L630 112" stroke="#1b2230" stroke-width="5"/>`)}
${P('stroke', `<rect x="376" y="84" width="54" height="40" rx="4" fill="#e8edf3" ${S}/><text x="403" y="109" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4f95" font-family="monospace">0128</text>`)}
${P('flywheel', `<circle cx="560" cy="96" r="72" fill="url(#gG)" ${S}/><circle cx="560" cy="96" r="58" fill="none" stroke="#1b2230" opacity=".35"/>${spokes(560, 96, 56, 6)}`)}
${P('clutch', `<circle cx="560" cy="96" r="22" fill="url(#gR)" ${S}/><circle cx="560" cy="96" r="8" fill="url(#gBall)" ${S}/>`)}
${P('crank', `<circle cx="300" cy="104" r="26" fill="url(#gMv)" ${S}/><circle class="cpin" cx="300" cy="86" r="7" fill="url(#gK)" ${S}/>`)}
<g class="mv" data-a="ram" transform="translate(0 -18)">
${P('conrod', `<rect class="rod" x="292" y="104" width="16" height="72" rx="6" fill="url(#gMh)" ${S}/><rect x="286" y="160" width="28" height="12" rx="2" fill="url(#gK)" ${S}/>`)}
${P('ram', `<rect x="256" y="172" width="88" height="54" rx="3" fill="url(#gBd)" ${S}/><path d="M262 180v40M338 180v40" stroke="#fff" opacity=".2" stroke-width="3"/>`)}
<g data-p="die"><rect x="278" y="226" width="44" height="16" fill="url(#gK)" ${S}/><rect x="292" y="242" width="16" height="22" fill="url(#gMh)" ${S}/></g>
</g>
${P('bolster', `<rect x="236" y="290" width="128" height="16" rx="2" fill="url(#gG)" ${S}/>`)}
<g data-p="die"><rect x="262" y="270" width="76" height="20" fill="url(#gK)" ${S}/><rect x="292" y="270" width="16" height="6" fill="#0d1117"/></g>
<rect x="246" y="264" width="108" height="5" fill="url(#gMv)" ${S}/>
${P('guard', `<rect x="196" y="190" width="40" height="104" rx="4" fill="#ffd400" opacity=".9" ${S}/><path d="M204 200v84M212 200v84M220 200v84M228 200v84" stroke="#d92f35" stroke-width="2" stroke-dasharray="6 6"/>`)}
${P('pedal', `<rect x="180" y="440" width="64" height="24" rx="5" fill="url(#gY)" ${S}/><rect x="186" y="430" width="52" height="12" rx="3" fill="url(#gK)" ${S}/><path d="M238 444q40 6 30-60" fill="none" stroke="#1b2230" stroke-width="3"/>`)}`,

/* ---------------- SHEARING MACHINE ---------------- */
shear: () => `${floor(470, 60, 760)}
${P('pack', `<rect x="170" y="44" width="460" height="40" rx="6" fill="url(#gBd)" ${S}/><rect x="370" y="16" width="70" height="30" rx="6" fill="url(#gK)" ${S}/><path d="M380 22v18M392 22v18M404 22v18M416 22v18M428 22v18" stroke="#5e6877" stroke-width="2"/>`)}
${P('cyl', `<rect x="122" y="36" width="36" height="108" rx="5" fill="url(#gK)" ${S}/><rect x="642" y="36" width="36" height="108" rx="5" fill="url(#gK)" ${S}/>`)}
<g class="mv" data-a="beam">
${P('beam', `<path d="M140 132h520v66H140z" fill="url(#gB)" ${S}/><path d="M150 142h500" stroke="#fff" opacity=".2" stroke-width="3"/><rect x="132" y="118" width="16" height="20" fill="url(#gMh)" ${S}/><rect x="652" y="118" width="16" height="20" fill="url(#gMh)" ${S}/>`)}
${P('upper', `<path d="M150 198h500v10l-500 18z" fill="#3b4250" ${S}/>`)}
</g>
<g class="mv" data-a="hold">
${P('holddown', Array.from({length: 9}, (_, i) => `<rect x="${186 + i * 52}" y="236" width="20" height="34" rx="3" fill="url(#gMh)" ${S}/>`).join('') + `<rect x="176" y="226" width="448" height="12" rx="3" fill="url(#gG)" ${S}/>`)}
</g>
${P('fguard', `<rect x="166" y="240" width="468" height="34" rx="4" fill="#ffd400" opacity=".35" ${S}/><path d="M166 257h468" stroke="#1b2230" stroke-dasharray="8 6" opacity=".5"/>`)}
${P('frame', `<path d="M96 120h58v344H96z" fill="url(#gB)" ${S}/><path d="M646 120h58v344h-58z" fill="url(#gB)" ${S}/>`)}
<rect x="60" y="282" width="680" height="6" fill="url(#gMv)" ${S}/>
${P('lower', `<rect x="150" y="288" width="500" height="8" fill="#3b4250" ${S}/>`)}
${P('bed', `<rect x="140" y="296" width="520" height="34" rx="2" fill="url(#gBd)" ${S}/><path d="M150 312h500" stroke="#fff" opacity=".15" stroke-width="3"/>`)}
${P('arms', `<rect x="240" y="330" width="44" height="16" rx="2" fill="url(#gG)" ${S}/><rect x="516" y="330" width="44" height="16" rx="2" fill="url(#gG)" ${S}/><path d="M246 338h32M522 338h32" stroke="#1b2230" stroke-dasharray="2 3"/>`)}
${P('gauge', `<rect x="708" y="132" width="16" height="110" fill="url(#gMh)" ${S}/><rect x="694" y="140" width="76" height="70" rx="6" fill="url(#gK)" ${S}/><rect x="702" y="148" width="60" height="22" rx="3" fill="#0c3b1d"/><text x="732" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#5bff8f" font-family="monospace">1250.0</text>${ball(714, 190, 5, 'gBallG')}${ball(746, 190, 6, 'gBallR')}`)}
${P('pedal', `<rect x="376" y="446" width="70" height="20" rx="5" fill="url(#gY)" ${S}/><path d="M384 446v-12h54v12" fill="url(#gK)" ${S}/><path d="M446 456q120 10 230-120" fill="none" stroke="#1b2230" stroke-width="3"/>`)}`,

/* ---------------- AIR COMPRESSOR ---------------- */
compressor: () => `${floor(470, 90, 720)}
${P('tank', `<rect x="110" y="300" width="560" height="130" rx="65" fill="url(#gR)" ${S}/><path d="M180 312h420" stroke="#fff" opacity=".3" stroke-width="5"/><rect x="250" y="340" width="120" height="44" rx="6" fill="#e8edf3" ${S}/><text x="310" y="360" text-anchor="middle" font-size="12" font-weight="800" fill="#b3241c">TL PATHAK</text><text x="310" y="376" text-anchor="middle" font-size="10" fill="#14213d">12 bar · 200 L</text>`)}
<rect x="600" y="430" width="14" height="36" fill="url(#gK)" ${S}/><rect x="588" y="462" width="40" height="8" rx="2" fill="url(#gK)" ${S}/>
<circle cx="200" cy="448" r="24" fill="#1e232b" ${S}/><circle cx="200" cy="448" r="10" fill="url(#gBall)" ${S}/>
${P('drain', `<rect x="394" y="430" width="12" height="16" fill="#c9a227" ${S}/>${ball(400, 450, 5)}`)}
${P('pump', `<rect x="186" y="240" width="110" height="60" rx="6" fill="url(#gK)" ${S}/><path d="M196 236h40v-80h-40zM250 236h40v-80h-40z" fill="url(#gG)" ${S}/><path d="M196 172h40M196 186h40M196 200h40M196 214h40M250 172h40M250 186h40M250 200h40M250 214h40" stroke="#3b4250" stroke-width="2"/><rect x="192" y="148" width="48" height="12" rx="3" fill="url(#gK)" ${S}/><rect x="246" y="148" width="48" height="12" rx="3" fill="url(#gK)" ${S}/>`)}
${P('filter', `<rect x="200" y="128" width="32" height="20" rx="8" fill="url(#gK)" ${S}/><rect x="254" y="128" width="32" height="20" rx="8" fill="url(#gK)" ${S}/>`)}
${P('pipe', `<path d="M294 156q40 0 30 70t-24 76" fill="none" stroke="#c77d3a" stroke-width="7"/><rect x="292" y="290" width="18" height="14" rx="2" fill="#c9a227" ${S}/>`)}
${P('flywheel', `<circle cx="360" cy="230" r="56" fill="url(#gG)" ${S}/><circle cx="360" cy="230" r="46" fill="none" stroke="#1b2230" opacity=".3"/>${spokes(360, 230, 44, 4)}<circle cx="360" cy="230" r="9" fill="url(#gBall)" ${S}/>`)}
${P('motor', `<rect x="500" y="236" width="112" height="62" rx="10" fill="url(#gB)" ${S}/><path d="M514 244v46M528 244v46M542 244v46M556 244v46M570 244v46" stroke="#173e78" stroke-width="2"/>`)}
${P('guard', `<path d="M352 186h160v68H352z" fill="#ffd400" opacity=".45" ${S}/><path d="M362 196h140M362 210h140M362 224h140M362 238h140" stroke="#1b2230" opacity=".3"/>`)}
${P('safety', `<rect x="464" y="282" width="14" height="20" fill="#c9a227" ${S}/><circle cx="471" cy="276" r="7" fill="none" stroke="#c9a227" stroke-width="3"/>`)}
${P('pswitch', `<rect x="628" y="244" width="40" height="40" rx="4" fill="url(#gK)" ${S}/><rect x="640" y="284" width="16" height="16" fill="url(#gMh)" ${S}/>${ball(648, 256, 5, 'gBallR')}`)}
${P('gauge', `<rect x="696" y="244" width="8" height="58" fill="url(#gMh)" ${S}/><circle cx="700" cy="226" r="20" fill="#fff" ${S} stroke-width="3"/><path d="M687 233a14 14 0 1 1 26 0" fill="none" stroke="#9aa4b2" stroke-width="2"/><line class="needle" x1="700" y1="226" x2="690" y2="234" stroke="#d92f35" stroke-width="2.5"/>`)}
${P('outlet', `<rect x="668" y="296" width="80" height="10" fill="url(#gMv)" ${S}/><rect x="726" y="272" width="22" height="30" rx="4" fill="url(#gK)" ${S}/><path d="M748 300q30 10 20 50" fill="none" stroke="#e6a800" stroke-width="5"/>`)}`,

/* ---------------- ARC WELDING ---------------- */
welding: () => `${floor(470, 40, 760)}
${P('input', `<path d="M70 300q-40 10-40 80t30 80" fill="none" stroke="#2b3038" stroke-width="6"/><rect x="18" y="236" width="40" height="28" rx="6" fill="url(#gK)" ${S}/><path d="M26 236v-10M50 236v-10" stroke="#9aa4b2" stroke-width="4"/>`)}
${P('body', `<rect x="72" y="240" width="220" height="170" rx="10" fill="url(#gB)" ${S}/><rect x="140" y="222" width="84" height="18" rx="6" fill="url(#gK)" ${S}/><text x="182" y="400" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" opacity=".85">ARC 250</text>`)}
${P('fan', `<path d="M84 340h14M84 352h14M84 364h14M84 376h14M84 388h14" stroke="#0e2850" stroke-width="4" stroke-linecap="round"/>`)}
${P('display', `<rect x="116" y="284" width="66" height="34" rx="4" fill="#200" ${S}/><text x="149" y="309" text-anchor="middle" font-size="20" font-weight="800" fill="#ff4d3d" font-family="monospace">120</text>`)}
${P('knob', `<circle cx="232" cy="302" r="20" fill="url(#gK)" ${S}/><line x1="232" y1="302" x2="246" y2="290" stroke="#fff" stroke-width="3"/>`)}
${P('switch', `<rect x="254" y="258" width="26" height="22" rx="3" fill="url(#gR)" ${S}/>`)}
<circle cx="134" cy="362" r="12" fill="#d92f35" ${S}/><text x="134" y="367" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">+</text><circle cx="230" cy="362" r="12" fill="#1b2230" ${S}/><text x="230" y="367" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">−</text>
${P('job', `<rect x="420" y="368" width="330" height="14" rx="2" fill="url(#gG)" ${S}/><rect x="440" y="382" width="10" height="84" fill="url(#gK)"/><rect x="720" y="382" width="10" height="84" fill="url(#gK)"/><rect x="462" y="350" width="130" height="18" fill="url(#gMv)" ${S}/><rect x="594" y="350" width="120" height="18" fill="url(#gMv)" ${S}/><path class="bead" d="M592 350h0" stroke="#8a6a3a" stroke-width="7" stroke-linecap="round"/>`)}
${P('earth', `<path d="M230 374q80 100 300 70t170-60" fill="none" stroke="#1b2230" stroke-width="7"/><path d="M696 372l22-14 10 8-18 18z" fill="#c9a227" ${S}/><path d="M700 386l26-4" stroke="#c9a227" stroke-width="6"/>`)}
${P('cable', `<path class="wcab" d="M134 374q60 110 220 30t180-120" fill="none" stroke="#d92f35" stroke-width="7"/>`)}
<g class="mv" data-a="torch">
${P('holder', `<path d="M512 250l48 30-10 14-48-30z" fill="url(#gK)" ${S}/><path d="M556 282l12 8-6 8-12-8z" fill="#c9a227" ${S}/>`)}
${P('electrode', `<path d="M566 292l26 52" stroke="#8a94a3" stroke-width="5" stroke-linecap="round"/><path d="M566 292l14 28" stroke="#c4cbd6" stroke-width="5" stroke-linecap="round"/>`)}
<g class="arc" opacity="0"><circle cx="594" cy="348" r="16" fill="#fff6c2" opacity=".85"/><circle cx="594" cy="348" r="7" fill="#fff"/><path d="M594 348l-18-20M594 348l22-18M594 348l-24 2M594 348l26 6" stroke="#ffd34d" stroke-width="2.5" stroke-linecap="round"/></g>
</g>
${P('helmet', `<path d="M650 200q0-56 44-56t44 56v24q0 12-12 12h-64q-12 0-12-12z" fill="url(#gK)" ${S}/><rect x="672" y="182" width="44" height="22" rx="3" fill="#2a5d3a" ${S}/>`)}`,

/* ---------------- FORKLIFT ---------------- */
forklift: () => `${floor(470, 30, 640)}
${P('counter', `<path d="M520 240h56q28 0 28 28v120q0 26-26 26h-58z" fill="url(#gK)" ${S}/>`)}
${P('engine', `<path d="M230 256h300v150H230z" fill="url(#gY)" ${S}/><path d="M340 256q0-16 16-16h160q14 0 14 16z" fill="url(#gY)" ${S}/><path d="M350 280h160M350 292h160" stroke="#8a5a00" opacity=".35" stroke-width="3"/><text x="300" y="350" font-size="14" font-weight="800" fill="#7a3f00" opacity=".8">INDIE-LIFT</text>`)}
${P('seat', `<path d="M404 246h60v-6h-46q-4-56 20-62h14l8 68z" fill="url(#gK)" ${S}/>`)}
${P('guard', `<path d="M258 256l14-154h10l-12 154zM478 252l8-150h10l-6 150z" fill="url(#gK)" ${S}/><rect x="240" y="92" width="270" height="12" rx="3" fill="url(#gK)" ${S}/><path d="M262 98h236" stroke="#5e6877" stroke-width="3" stroke-dasharray="14 8"/>`)}
${P('steer', `<path d="M300 250l18-60" stroke="#2b3038" stroke-width="6"/><ellipse cx="318" cy="186" rx="26" ry="8" fill="none" stroke="#1b2230" stroke-width="6"/>`)}
${P('levers', `<path d="M262 252l6-42M272 252l10-40" stroke="#2b3038" stroke-width="4"/>${ball(268, 208, 5, 'gBallR')}${ball(282, 210, 5, 'gBallR')}`)}
${P('tiltcyl', `<path d="M232 318l-24-6" stroke="#9aa4b2" stroke-width="9" stroke-linecap="round"/>`)}
${P('wheels', `<circle cx="290" cy="420" r="46" fill="#1e232b" ${S}/><circle cx="290" cy="420" r="22" fill="url(#gBall)" ${S}/><circle cx="530" cy="430" r="36" fill="#1e232b" ${S}/><circle cx="530" cy="430" r="16" fill="url(#gBall)" ${S}/>`)}
${P('mast', `<rect x="184" y="56" width="14" height="380" fill="url(#gMh)" ${S}/><rect x="200" y="56" width="10" height="380" fill="url(#gMh)" ${S}/><rect x="180" y="52" width="34" height="10" fill="url(#gK)" ${S}/>`)}
${P('liftcyl', `<rect x="214" y="200" width="16" height="230" rx="3" fill="url(#gMh)" ${S}/><path class="chain" d="M206 120v300" stroke="#3b4250" stroke-width="3" stroke-dasharray="3 3"/>`)}
<g class="mv" data-a="forks">
<rect class="load" x="40" y="320" width="120" height="74" rx="3" fill="#c98a4b" ${S}/><path d="M40 344h120M40 368h120M100 320v74" stroke="#7a4b1d" opacity=".5"/><rect x="40" y="394" width="120" height="12" fill="#8a5a2b" ${S}/>
${P('carriage', `<rect x="160" y="300" width="24" height="120" rx="2" fill="url(#gK)" ${S}/><path d="M150 230h34v70h-34z" fill="none" stroke="#2b3038" stroke-width="5"/><path d="M162 238v58M174 238v58" stroke="#2b3038" stroke-width="3"/>`)}
${P('forks', `<path d="M30 408h146v-80h10v92H30z" fill="url(#gK)" ${S}/>`)}
</g>`
});
Object.assign(SPROF, {
 grinder:{wave:'sawtooth',hum:96,humVol:.16,cut:5200,q:3,cutVol:.45},
 ppress:{wave:'sawtooth',hum:40,humVol:.2,cut:900,q:1,cutVol:.6},
 shear:{wave:'triangle',hum:105,humVol:.25,cut:1400,q:1.5,cutVol:.55},
 compressor:{wave:'square',hum:46,humVol:.16,cut:500,q:.8,cutVol:.3,thump:14},
 welding:{wave:'sine',hum:100,humVol:.06,cut:3800,q:.7,cutVol:.6},
 forklift:{wave:'square',hum:36,humVol:.14,cut:600,q:1,cutVol:.25,thump:11}
});
function rot(sv, deg) { sv.querySelectorAll('.rot').forEach(g => { const c = g.dataset.c; g.setAttribute('transform', `rotate(${deg % 360} ${c.replace(',', ' ')})`); }); }
Object.assign(ANIM, {
 grinder: (sv, t) => { const x = Math.sin(t * 1.1) * 90; mv(sv, 'table', `translate(${x.toFixed(1)} 0)`); rot(sv, t * 900); const on = Math.abs(x) < 70; const s = sv.querySelector('.sparks'); if (s) s.setAttribute('opacity', on ? (.6 + Math.random() * .4).toFixed(2) : 0); return [on ? 1 : .1, 1]; },
 ppress: (sv, t) => { const a = t * 2.4, y = -18 + 20 * (1 - Math.cos(a)); mv(sv, 'ram', `translate(0 ${y.toFixed(1)})`); const p = sv.querySelector('.cpin'); if (p) { p.setAttribute('cx', (300 + 18 * Math.sin(a)).toFixed(1)); p.setAttribute('cy', (104 - 18 * Math.cos(a)).toFixed(1)); } rot(sv, t * 300); return [y > 14 ? 1 : 0, 1]; },
 shear: (sv, t) => { const c = (t % 4) / 4, h = c < .15 ? c / .15 * 14 : c < .75 ? 14 : c < .9 ? (.9 - c) / .15 * 14 : 0, b = c < .2 ? 0 : c < .5 ? (c - .2) / .3 * 74 : c < .65 ? 74 : c < .9 ? (.9 - c) / .25 * 74 : 0; mv(sv, 'hold', `translate(0 ${h.toFixed(1)})`); mv(sv, 'beam', `translate(0 ${b.toFixed(1)})`); return [b > 55 && c < .5 ? 1 : 0, b > 0 && b < 74 ? 1.25 : 1]; },
 compressor: (sv, t) => { rot(sv, t * 500); const c = (t % 9) / 9, p = c < .75 ? c / .75 : 1 - (c - .75) / .25 * .35, n = sv.querySelector('.needle'); if (n) n.setAttribute('transform', `rotate(${(20 + p * 150).toFixed(1)} 700 226)`); return [c < .75 ? .6 : 0, 1, c < .75 ? 1 : 0]; },
 welding: (sv, t) => { const c = (t % 6) / 6, x = c < .85 ? c / .85 * 110 : 110; mv(sv, 'torch', `translate(${(x - 110).toFixed(1)} 0)`); const on = c < .85, a = sv.querySelector('.arc'); if (a) a.setAttribute('opacity', on ? (.55 + Math.random() * .45).toFixed(2) : 0); const b = sv.querySelector('.bead'); if (b) b.setAttribute('d', `M${(594 - 110).toFixed(0)} 350h${on ? x.toFixed(1) : 110}`); return [on ? .55 + Math.random() * .45 : 0, 1]; },
 forklift: (sv, t) => { const c = (t % 7) / 7, u = c < .4 ? c / .4 : c < .55 ? 1 : c < .95 ? 1 - (c - .55) / .4 : 0, e = u * u * (3 - 2 * u); mv(sv, 'forks', `translate(0 ${(-150 * e).toFixed(1)})`); return [(c < .4 || (c > .55 && c < .95)) ? .8 : .1, (c < .4) ? 1.3 : 1]; }
});
