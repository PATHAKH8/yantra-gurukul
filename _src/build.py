# -*- coding: utf-8 -*-
import sys, pathlib as _pl; sys.path.insert(0, str(_pl.Path(__file__).resolve().parent))
"""Builds the SEO pages for TLP Yantra Gurukul. Change BASE to your real domain and run again."""
import json, html, os, datetime
from content import LESSONS, TOOLS, SIMS, GAMES

BASE = 'https://gurukul.tlpathakgroup.com'   # <-- your website address (no trailing slash)
import pathlib, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = str(ROOT)
WA = '919681929247'
TODAY = datetime.date.today().isoformat()
_js = (ROOT/'apps'/'tool-school.html').read_text(encoding='utf-8').split('<script>\n"use strict";')[1].split('/* =================== UI')[0]
_js = 'const document={getElementById(){return null}};const localStorage={getItem(){return null},setItem(){}};' + _js + ';process.stdout.write(JSON.stringify(LESSONS.map(l=>({id:l.id,how:l.how,tips:l.tips,use:l.use}))))'
_kj = (ROOT/'apps'/'know-your-machine.html').read_text(encoding='utf-8').split('<script>\n"use strict";')[1].split('/* =================== UI')[0]
MACH = json.loads(subprocess.run(['node','-'],input='const document={getElementById(){return null}};'+_kj+';process.stdout.write(JSON.stringify(M))',capture_output=True,text=True,check=True).stdout)
META = {m['id']: m for m in json.loads(subprocess.run(['node','-e',_js],capture_output=True,text=True,check=True).stdout)}
IMG = {'press-brake':'img/i3d-brake.webp','lathe-rpm':'img/i3d-lathe.webp','bandsaw':'img/m-saw.webp','power-press':'img/i3d-press.webp',
       'concrete-mixer-sim':'img/i3d-mixer.webp','pillar-drill-sim':'img/i3d-drill.webp','woodturning-lathe-sim':'img/i3d-lathe.webp','tmt-stirrup-maker':'img/i3d-weld.webp',
       'yantra-tycoon':'img/yantra-shot.webp','hydraulic-press-crusher':'img/i3d-press.webp','machine-wisdom-forge':'img/i3d-find.webp'}
SECTIONS = [('learn','Learn','Tool School lessons','Free interactive lessons on reading measuring tools: steel ruler, vernier caliper, micrometer, dial indicator, gauges and more.'),
            ('machines','Machines','Know your machine: parts and functions','Tap every part of 12 workshop machines (lathe, drill, milling machine, surface grinder, hydraulic and power press, shearing machine, bandsaw, compressor, welding machine, concrete mixer and forklift) to learn what it does. In English and Hindi.'),
            ('tools','Tools','Engineering calculators','Free engineering calculators for press brakes, lathes, bandsaws and power presses.'),
            ('simulators','Simulators','Machine simulators','Run real machines on your phone: concrete mixer, pillar drill, wood lathe and CNC stirrup bender.'),
            ('games','Games','Engineering games','Free machine games from TL Pathak Group, including Yantra Tycoon with a ₹1,000 prize.')]
esc = lambda s: html.escape(s, quote=True)
strip = lambda s: s.replace('<b>','').replace('</b>','')

CSS = r""":root{--blue:#0b3d91;--blue2:#062a66;--red:#d92f35;--ink:#14213d;--mut:#55617d;--line:#dfe4ee;--bg:#f3f6fb}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:var(--bg);line-height:1.6}
a{color:var(--blue)}
.top{background:linear-gradient(120deg,var(--blue),var(--blue2));color:#fff}
.top .w{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 16px}
.brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none}
.brand img{height:40px;background:#fff;border-radius:6px;padding:3px 5px}
.brand b{display:block;font-size:18px;line-height:1.1}.brand small{font-size:12px;opacity:.85}
.nav{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto}
.nav a{color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:6px 10px;border-radius:16px}
.nav a:hover,.nav a[aria-current]{background:rgba(255,255,255,.16)}
.nav a.app{background:#fbbf24;color:#14213d}
.w{max-width:960px;margin:0 auto}
main.w{padding:14px 16px 30px}
.crumb{font-size:13px;color:var(--mut);margin:4px 0 10px}.crumb a{color:var(--mut)}
h1{font-size:clamp(24px,4.2vw,34px);line-height:1.2;margin:4px 0 10px}
h2{font-size:21px;margin:26px 0 8px}
.lead p{margin:0 0 10px;font-size:16.5px}
.play{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;margin:16px 0;box-shadow:0 4px 18px rgba(11,61,145,.08)}
.play iframe{display:block;width:100%;border:0}
.play .bar{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:10px 14px;border-top:1px solid var(--line);font-size:14px;color:var(--mut)}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--blue);color:#fff;text-decoration:none;font-weight:800;border-radius:24px;padding:11px 18px}
.btn.y{background:#fbbf24;color:#14213d}
.big{display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:26px 16px}
.big img{width:160px;height:120px;object-fit:contain}
.card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin:12px 0}
.pt li{margin:8px 0}.pt i{display:block;color:var(--mut);font-size:14.5px}
.card ol,.card ul{margin:0;padding-left:20px}.card li{margin:4px 0}
.ex{background:#0f1d3a;color:#e8eefc;border-radius:14px;padding:16px 18px}.ex b{color:#fbbf24}
details{background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:8px 0}
summary{font-weight:800;cursor:pointer}details p{margin:8px 0 0}
.hi{background:#fff7e6;border:1px solid #f6d68a;border-radius:14px;padding:14px 18px;font-size:17px}
.rel{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.rel a{display:flex;gap:10px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px;text-decoration:none;color:var(--ink);font-weight:700;font-size:14.5px}
.rel img{width:64px;height:48px;object-fit:cover;border-radius:6px;background:#f3f6fb;flex:none}
.hub{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
.hub a{background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden;text-decoration:none;color:var(--ink);display:flex;flex-direction:column}
.hub img{width:100%;height:160px;object-fit:cover;background:#f3f6fb}
.hub span{padding:12px 14px}.hub b{display:block;font-size:16px}.hub small{color:var(--mut);font-size:13.5px;line-height:1.45;display:block;margin-top:4px}
.tlp{display:flex;gap:14px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin-top:24px}
.tlp img{height:54px;background:#fff}.tlp p{margin:0;font-size:14.5px;color:var(--mut)}
footer{background:#0f1d3a;color:#c9d4ee;font-size:14px}footer .w{padding:22px 16px;display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px}
footer a{color:#fff;display:block;text-decoration:none;margin:3px 0}footer h4{margin:0 0 6px;color:#fff}
footer .cp{grid-column:1/-1;border-top:1px solid rgba(255,255,255,.12);padding-top:12px;font-size:12.5px}
"""

def page(path, title, desc, canonical, body, ld, img='img/learn-vernier.webp', active='', lang='en', alt=None):
    depth = path.count('/')
    up = '../' * depth
    nav = ''.join(f'<a href="{up}{s}.html"{" aria-current=page" if active==s else ""}>{n}</a>' for s, n, _, _ in SECTIONS)
    return f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{esc(title)}</title>{''.join(f'<link rel="alternate" hreflang="{h}" href="{u}">' for h,u in (alt or []))}{f'<link rel="alternate" hreflang="x-default" href="{alt[0][1]}">' if alt else ''}
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{canonical}">
<meta property="og:type" content="website"><meta property="og:site_name" content="TLP Yantra Gurukul">
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{canonical}"><meta property="og:image" content="{BASE}/{img}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{up}logo.png"><link rel="stylesheet" href="{up}css/site.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
<header class="top"><div class="w"><a class="brand" href="{up}index.html"><img src="{up}logo.png" alt="TL Pathak Group"><span><b>Yantra Gurukul</b><small>by TL Pathak Group</small></span></a>
<nav class="nav" aria-label="Sections">{nav}<a class="app" href="{up}index.html">Open the app</a></nav></div></header>
<main class="w">{body}</main>
<footer><div class="w">
<div><h4>Learn</h4>{''.join(f'<a href="{up}learn/{l["slug"]}.html">{esc(l["name"])}</a>' for l in LESSONS[:8])}</div>
<div><h4>More lessons</h4>{''.join(f'<a href="{up}learn/{l["slug"]}.html">{esc(l["name"])}</a>' for l in LESSONS[8:])}</div>
<div><h4>Know your machine</h4>{''.join(f'<a href="{up}machines/{m["slug"]}.html">{esc(m["name"]["en"])} parts</a>' for m in MACH)}<a href="{up}hi/machines.html" lang="hi">हिंदी में मशीनें</a></div>
<div><h4>Tools and simulators</h4>{''.join(f'<a href="{up}tools/{t["slug"]}.html">{esc(t["name"])}</a>' for t in TOOLS)}{''.join(f'<a href="{up}simulators/{t["slug"]}.html">{esc(t["name"])}</a>' for t in SIMS)}</div>
<div><h4>TL Pathak Group</h4><a href="https://www.tlpathakgroup.com" rel="noopener">tlpathakgroup.com</a><a href="https://wa.me/{WA}">WhatsApp +91 96819 29247</a><a href="mailto:info@pathak.in">info@pathak.in</a><span>116, 117 G.T. Road, Salkia, Howrah 711106</span></div>
<div class="cp">TLP Yantra Gurukul · Free engineering lessons, calculators and machine simulators · © {datetime.date.today().year} TL Pathak Group, Pathak Industries Kol.</div>
</div></footer>
</body></html>'''

def crumbs(items):
    return {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":u} for i,(n,u) in enumerate(items)]}

def faq_ld(faq):
    return {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq]}

def faq_html(faq):
    return '<h2>Questions people ask</h2>' + ''.join(f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for q,a in faq)

def tlp_box(up, text):
    return f'<div class="tlp"><img src="{up}logo.png" alt="TL Pathak Group"><p>{text} <a href="https://www.tlpathakgroup.com" rel="noopener">TL Pathak Group</a>, Howrah · 60+ years in machine tools, sheet metal, construction and material handling machines.</p></div>'

def rel_html(up, items):
    return '<h2>Try next</h2><div class="rel">' + ''.join(f'<a href="{up}{href}"><img src="{up}{img}" alt="" loading="lazy">{esc(n)}</a>' for href, img, n in items) + '</div>'

urls = []
os.makedirs(f'{OUT}/css', exist_ok=True); open(f'{OUT}/css/site.css','w').write(CSS)
for d in ('learn','tools','simulators','games','machines','hi/machines'): os.makedirs(f'{OUT}/{d}', exist_ok=True)

# ---- lessons
for i, l in enumerate(LESSONS):
    m = META[l['id']]; path = f'learn/{l["slug"]}.html'; url = f'{BASE}/{path}'; up = '../'
    others = [LESSONS[(i+k) % len(LESSONS)] for k in (1,2,3)]
    body = f'''<div class="crumb"><a href="../index.html">Home</a> › <a href="../learn.html">Learn</a> › {esc(l["name"])}</div>
<h1>{esc(l["title"].split(" – ")[0])}</h1>
<div class="lead">{''.join(f'<p>{p}</p>' for p in l["intro"])}</div>
<div class="play"><iframe src="../apps/tool-school.html?embed=1#{l["id"]}" title="Interactive {esc(l["name"].lower())} lesson" height="860" loading="lazy" allow="autoplay"></iframe>
<div class="bar"><span>Move the slider, tap <b>Guide me</b>, then <b>Test me</b>.</span><a class="btn y" href="../index.html#app-learn-{l["id"]}">Open full screen</a></div></div>
<p><b>Used for:</b> {esc(m["use"])}</p>
<h2>How to read a {esc(l["name"].lower())}, step by step</h2>
<div class="card"><ol>{''.join(f'<li>{esc(x)}</li>' for x in m["how"])}</ol></div>
<h2>Worked example</h2><div class="ex">{l["example"]}</div>
<h2>Common mistakes and tips</h2><div class="card"><ul>{''.join(f'<li>{esc(x)}</li>' for x in m["tips"])}</ul></div>
{faq_html(l["faq"])}
<h2>हिंदी में</h2><div class="hi" lang="hi">{esc(l["hindi"])}</div>
{rel_html(up, [(f'learn/{o["slug"]}.html', f'img/learn-{o["id"]}.webp', 'How to read a '+o["name"].lower()) for o in others])}
{tlp_box(up, 'Free lessons by')}'''
    ld = {"@context":"https://schema.org","@graph":[
        crumbs([("Home",BASE+"/"),("Learn",BASE+"/learn.html"),(l["name"],url)]),
        {"@type":"HowTo","name":l["title"].split(" – ")[0],"description":l["desc"],"image":f'{BASE}/img/learn-{l["id"]}.webp',"step":[{"@type":"HowToStep","position":k+1,"text":x} for k,x in enumerate(m["how"])]},
        faq_ld(l["faq"]),
        {"@type":"LearningResource","name":l["title"],"description":l["desc"],"url":url,"isAccessibleForFree":True,"inLanguage":["en","hi"],"learningResourceType":"Interactive lesson","educationalLevel":"Beginner","provider":{"@type":"Organization","name":"TL Pathak Group","url":"https://www.tlpathakgroup.com"}}]}
    open(f'{OUT}/{path}','w').write(page(path, l["title"], l["desc"], url, body, ld, f'img/learn-{l["id"]}.webp', 'learn')); urls.append(url)

# ---- know your machine (English + Hindi)
KL = {'en':{'home':'Home','sec':'Machines','parts':'Parts and what they do','no':'No.','part':'Part','job':'What it does','uses':'What is it used for?','jobs':'Jobs it makes','how':'How it works','fact':'Good to know','safe':'Safety','do':'Do','dont':"Don't",'faq':'Questions people ask','other':'Other machines','open':'Open full screen','bar':'Tap any part, press Run machine, then take the quiz.','swap':'हिंदी में पढ़ें','swapu':'hi','by':'Free lessons by','tip':'Tip'},
      'hi':{'home':'होम','sec':'मशीनें','parts':'पार्ट्स और उनके काम','no':'क्र.','part':'पार्ट','job':'काम','uses':'इसका उपयोग किसलिए होता है?','jobs':'इससे बनने वाले जॉब','how':'कैसे काम करती है','fact':'काम की बात','safe':'सुरक्षा','do':'करें','dont':'न करें','faq':'लोग पूछते हैं','other':'दूसरी मशीनें','open':'फ़ुल स्क्रीन खोलें','bar':'किसी भी पार्ट पर टैप करें, मशीन चलाएँ, फिर क्विज़ दें।','swap':'Read in English','swapu':'en','by':'मुफ़्त शिक्षा:','tip':'टिप'}}
def mach_url(m, l): return f'{BASE}/{"hi/" if l=="hi" else ""}machines/{m["slug"]}.html'
for i, m in enumerate(MACH):
    for l in ('en','hi'):
        k = KL[l]; path = f'{"hi/" if l=="hi" else ""}machines/{m["slug"]}.html'; url = mach_url(m, l); up = '../' * path.count('/')
        X = lambda o: o[l]
        hub = f'{up}{"hi/" if l=="hi" else ""}machines.html'
        h1 = X(m['seo']['t']).split(' – ')[0]
        others = [MACH[(i+j) % len(MACH)] for j in (1,2,3)]
        swap = f'{up}{"" if l=="hi" else "hi/"}machines/{m["slug"]}.html'
        body = f"""<div class="crumb"><a href="{up}index.html">{k['home']}</a> › <a href="{hub}">{k['sec']}</a> › {esc(X(m['name']))} · <a href="{swap}" lang="{k['swapu']}">{k['swap']}</a></div>
<h1>{esc(h1)}</h1>
<div class="lead"><p>{esc(X(m['intro']))}</p></div>
<div class="play"><iframe src="{up}apps/know-your-machine.html?embed=1&amp;lang={l}#{m['id']}" title="{esc(h1)}" height="1180" loading="lazy"></iframe>
<div class="bar"><span>{k['bar']}</span><a class="btn y" href="{up}index.html#app-kym-{m['id']}">{k['open']}</a></div></div>
<h2>{k['parts']}</h2>
<div class="card"><ol class="pt">{''.join(f'<li><b>{esc(X(p["n"]))}</b>{" ("+esc(p["n"]["en"])+")" if l=="hi" else ""}: {esc(X(p["f"]))} <i>{k["tip"]}: {esc(X(p["tip"]))}</i></li>' for p in m['parts'])}</ol></div>
<h2>{k['uses']}</h2><div class="card"><ul>{''.join(f'<li>{esc(u)}</li>' for u in X(m['uses']))}</ul><p><b>{k['jobs']}:</b> {esc(', '.join(X(m['jobs'])))}</p></div>
<h2>{k['how']}</h2><div class="card"><ol>{''.join(f'<li>{esc(u)}</li>' for u in X(m['how']))}</ol></div>
<div class="ex"><b>{k['fact']}:</b> {esc(X(m['fact']))}</div>
<h2>{k['safe']}</h2><div class="card"><p><b>✅ {k['do']}</b></p><ul>{''.join(f'<li>{esc(u)}</li>' for u in X(m['safe']['do']))}</ul><p><b>⛔ {k['dont']}</b></p><ul>{''.join(f'<li>{esc(u)}</li>' for u in X(m['safe']['dont']))}</ul></div>
<h2>{k['faq']}</h2>{''.join(f'<details><summary>{esc(X(f["q"]))}</summary><p>{esc(X(f["a"]))}</p></details>' for f in m['faq'])}
<h2>{k['other']}</h2><div class="rel">{''.join(f'<a href="{up}{"hi/" if l=="hi" else ""}machines/{o["slug"]}.html"><img src="{up}img/machine-{o["id"]}.webp" alt="" loading="lazy">{esc(X(o["name"]))}</a>' for o in others)}</div>
{tlp_box(up, k['by'])}"""
        ld = {"@context":"https://schema.org","@graph":[
            crumbs([(k['home'],BASE+"/"),(k['sec'],f'{BASE}/{"hi/" if l=="hi" else ""}machines.html'),(X(m['name']),url)]),
            {"@type":"LearningResource","name":X(m['seo']['t']),"description":X(m['seo']['d']),"url":url,"image":f'{BASE}/img/machine-{m["id"]}.webp',"inLanguage":l,"isAccessibleForFree":True,"learningResourceType":"Interactive diagram","educationalLevel":"Beginner","teaches":f'{m["name"]["en"]} parts and functions',"provider":{"@type":"Organization","name":"TL Pathak Group","url":"https://www.tlpathakgroup.com"}},
            faq_ld([(X(f['q']),X(f['a'])) for f in m['faq']])]}
        open(f'{OUT}/{path}','w').write(page(path, X(m['seo']['t']), X(m['seo']['d']), url, body, ld, f'img/machine-{m["id"]}.webp', 'machines', l, [('en',mach_url(m,'en')),('hi',mach_url(m,'hi'))])); urls.append(url)
# Hindi hub
_hp = 'hi/machines.html'; _hu = f'{BASE}/{_hp}'
_hb = f"""<div class="crumb"><a href="../index.html">होम</a> › मशीनें · <a href="../machines.html" lang="en">Read in English</a></div><h1>अपनी मशीन जानें: पार्ट्स और उनके काम</h1><div class="lead"><p>लेथ, ड्रिल, मिलिंग, सरफ़ेस ग्राइंडर, हाइड्रोलिक और पावर प्रेस, शियरिंग मशीन, बैंडसॉ, कंप्रेसर, वेल्डिंग मशीन, कंक्रीट मिक्सर और फ़ोर्कलिफ़्ट के हर पार्ट पर टैप करें और जानें कि वह क्या करता है। सब मुफ़्त, बिना साइन-अप, किसी भी फ़ोन पर।</p></div>
<div class="hub">{''.join(f'<a href="machines/{m["slug"]}.html"><img src="../img/machine-{m["id"]}.webp" alt="" loading="lazy"><span><b>{esc(m["seo"]["t"]["hi"].split(" – ")[0])}</b><small>{esc(m["short"]["hi"])}</small></span></a>' for m in MACH)}</div>{tlp_box('../', 'मुफ़्त शिक्षा:')}"""
open(f'{OUT}/{_hp}','w').write(page(_hp, 'मशीन के पार्ट्स और उनके काम · TLP यंत्र गुरुकुल', 'लेथ, ड्रिल, मिलिंग मशीन, हाइड्रोलिक प्रेस, बैंडसॉ और कंक्रीट मिक्सर के पार्ट्स हिंदी में, इंटरैक्टिव डायग्राम के साथ। मुफ़्त।', _hu, _hb,
     {"@context":"https://schema.org","@graph":[crumbs([("होम",BASE+"/"),("मशीनें",_hu)]),{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":j+1,"url":mach_url(m,'hi'),"name":m['name']['hi']} for j,m in enumerate(MACH)]}]}, 'img/machine-lathe.webp', 'machines', 'hi', [('en',f'{BASE}/machines.html'),('hi',_hu)])); urls.append(_hu)

# ---- tools / simulators / games
def app_pages(items, section, label, appcat):
    for i, t in enumerate(items):
        path = f'{section}/{t["slug"]}.html'; url = f'{BASE}/{path}'; up = '../'; img = IMG[t['id']]
        store = f'../index.html#app-{ {"bandsaw":"bandsaw-tpi","power-press":"power-press-tonnage"}.get(t["id"],t["id"]) }' if not t['app'].startswith('index.html') else '../'+t['app']
        if t.get('embed', section != 'tools'):
            h = 900 if section == 'tools' else 620
            play = f'<div class="play"><iframe src="../{t["app"]}" title="{esc(t["name"])}" height="{h}" loading="lazy" allow="autoplay; fullscreen"></iframe><div class="bar"><span>Works on any phone. Sound on for the full experience.</span><a class="btn y" href="{store}">Open full screen</a></div></div>'
        else:
            play = f'<div class="play big"><img src="../{img}" alt=""><b>{esc(t["name"])}</b><a class="btn" href="{store}">Open the calculator</a></div>'
        others = [x for x in items if x is not t][:3]
        body = f'''<div class="crumb"><a href="../index.html">Home</a> › <a href="../{section}.html">{label}</a> › {esc(t["name"])}</div>
<h1>{esc(t["title"].split(" – ")[0])}</h1>
<div class="lead">{''.join(f'<p>{p}</p>' for p in t["intro"])}</div>
{play}
{f'<h2>Worked example</h2><div class="ex">{t["example"]}</div>' if t.get("example") else ''}
{faq_html(t["faq"]) if t.get("faq") else ''}
<h2>हिंदी में</h2><div class="hi" lang="hi">{esc(t["hindi"])}</div>
{rel_html(up, [(f'{section}/{o["slug"]}.html', IMG[o["id"]], o["name"]) for o in others] + [(f'learn/{LESSONS[2+i]["slug"]}.html', f'img/learn-{LESSONS[2+i]["id"]}.webp', 'How to read a '+LESSONS[2+i]["name"].lower())])}
{tlp_box(up, 'Made free for everyone by')}'''
        graph = [crumbs([("Home",BASE+"/"),(label,f'{BASE}/{section}.html'),(t["name"],url)]),
                 {"@type":"WebApplication","name":t["name"],"description":t["desc"],"url":url,"image":f'{BASE}/{img}',"applicationCategory":appcat,"operatingSystem":"Any (web browser)","isAccessibleForFree":True,"offers":{"@type":"Offer","price":"0","priceCurrency":"INR"},"publisher":{"@type":"Organization","name":"TL Pathak Group","url":"https://www.tlpathakgroup.com"}}]
        if t.get('faq'): graph.append(faq_ld(t['faq']))
        open(f'{OUT}/{path}','w').write(page(path, t["title"], t["desc"], url, body, {"@context":"https://schema.org","@graph":graph}, img, section)); urls.append(url)

app_pages(TOOLS, 'tools', 'Tools', 'UtilitiesApplication')
app_pages(SIMS, 'simulators', 'Simulators', 'EducationalApplication')
app_pages(GAMES, 'games', 'Games', 'GameApplication')

# ---- hub pages
HUB = {'machines':[(f'machines/{m["slug"]}.html', f'img/machine-{m["id"]}.webp', m["seo"]["t"]["en"].split(' – ')[0], m["seo"]["d"]["en"]) for m in MACH],
       'learn':[(f'learn/{l["slug"]}.html', f'img/learn-{l["id"]}.webp', 'How to read a '+l["name"].lower(), l["desc"]) for l in LESSONS],
       'tools':[(f'tools/{t["slug"]}.html', IMG[t["id"]], t["name"], t["desc"]) for t in TOOLS],
       'simulators':[(f'simulators/{t["slug"]}.html', IMG[t["id"]], t["name"], t["desc"]) for t in SIMS],
       'games':[(f'games/{t["slug"]}.html', IMG[t["id"]], t["name"], t["desc"]) for t in GAMES]}
for s, n, h1, d in SECTIONS:
    path = f'{s}.html'; url = f'{BASE}/{path}'
    body = f'''<div class="crumb"><a href="index.html">Home</a> › {n}</div><h1>{esc(h1)}</h1><div class="lead"><p>{esc(d)} All free, no signup, works on any phone.</p></div>
<div class="hub">{''.join(f'<a href="{href}"><img src="{img}" alt="" loading="lazy"><span><b>{esc(t)}</b><small>{esc(dd)}</small></span></a>' for href,img,t,dd in HUB[s])}</div>
{tlp_box('', 'Presented by')}'''
    ld = {"@context":"https://schema.org","@graph":[crumbs([("Home",BASE+"/"),(n,url)]),{"@type":"ItemList","name":h1,"itemListElement":[{"@type":"ListItem","position":k+1,"url":f'{BASE}/{href}',"name":t} for k,(href,_,t,_) in enumerate(HUB[s])]}]}
    open(f'{OUT}/{path}','w').write(page(path, f'{h1} · TLP Yantra Gurukul', d, url, body, ld, HUB[s][0][1], s, 'en', [('en',url),('hi',f'{BASE}/hi/machines.html')] if s=='machines' else None)); urls.append(url)

# ---- sitemap with real "last changed" dates + list of changed pages
import hashlib, re as _re
STATE = pathlib.Path(__file__).resolve().parent/'pagestate.json'
state = json.loads(STATE.read_text()) if STATE.exists() else {}
def _file_for(u):
    rel = u[len(BASE)+1:] or 'index.html'
    return pathlib.Path(OUT)/rel
changed = []
for u in [BASE+'/'] + urls:
    txt = _file_for(u).read_text(encoding='utf-8')
    txt = _re.sub(r'© \d{4}', '', txt)
    h = hashlib.sha1(txt.encode()).hexdigest()
    if state.get(u, {}).get('hash') != h:
        state[u] = {'hash': h, 'lastmod': TODAY}; changed.append(u)
STATE.write_text(json.dumps(state, indent=1))
_hist_f = pathlib.Path(__file__).resolve().parent/'changed.json'
hist = json.loads(_hist_f.read_text()) if _hist_f.exists() else []
if changed:
    if hist and hist[0]['date'] == TODAY: hist[0]['urls'] = sorted(set(hist[0]['urls']) | set(changed))
    else: hist.insert(0, {'date': TODAY, 'urls': changed})
_hist_f.write_text(json.dumps(hist[:40], indent=1))
sm = ['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
sm += [f'<url><loc>{u}</loc><lastmod>{state[u]["lastmod"]}</lastmod></url>' for u in [BASE+'/'] + urls] + ['</urlset>']
open(f'{OUT}/sitemap.xml','w').write('\n'.join(sm))
open(f'{OUT}/robots.txt','w').write(f'User-agent: *\nAllow: /\nDisallow: /_src/\n\nSitemap: {BASE}/sitemap.xml\n')
print('changed pages:', len(changed))
print(len(urls), 'pages')
