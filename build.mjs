// node build.mjs  ->  writes the finished site into docs/ (GitHub Pages serves that folder)
import {writeFileSync,mkdirSync} from 'node:fs';
import {me,tapes,jobs} from './src/data.mjs';
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const who={ai:'AI',code:'Code',person:'Person'};
const cassette=t=>`<div class="tape" style="--c:${t.colour}"><div class="lab"><b>${e(t.title)}</b><small><span>${e(t.kind)}</span><span>${e(t.year)}</span></small><div class="win" aria-hidden="true"><i></i><i></i></div></div><span class="foot" aria-hidden="true"></span></div>`;
const demo=t=>`<div class="demo" data-id="${t.id}"><div class="crt"><div class="glass"><svg class="scr" viewBox="0 0 480 320" aria-hidden="true"></svg></div><div class="bar"><button class="play" type="button">Play the tape</button><span>Drawn with sample data</span><span class="led"></span></div></div>
<ol class="steps">${t.steps.map(([w,h,d,x],i)=>`<li><button type="button" aria-pressed="${!i}"><span class="who ${w}">${who[w]}</span><b>${e(h)}</b><span class="d">${e(d)}</span>${x?'<span class="bk">the rest is taped over</span>':''}</button></li>`).join('')}</ol></div>`;
const side=(b,home,here)=>`<header class="side"><${home?'h1':'p'} class="name">${home?e(me.name):`<a href="${b}index.html">${e(me.name)}</a>`}</${home?'h1':'p'}>
<p class="role">AI product manager</p><p class="about">I take things apart to see how they work, then build machines that do the boring part.</p>
<nav aria-label="Main">${[['projects','Projects'],['experience','Experience'],['method','How I work'],['contact','Contact']].map(([s,l])=>`<a ${home?`data-s="${s}" href="#${s}"`:`href="${b}index.html#${s}"${here===s?' aria-current="true"':''}`}>${l}</a>`).join('')}</nav>
<div class="out"><span>Thane, India</span><a href="${me.linkedin}">LinkedIn</a>${me.email?`<a href="mailto:${me.email}">${me.email}</a>`:''}</div></header>`;
const page=({title,desc,b='',path='',home=0,here='',body,scripts=['app']})=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(desc)}"><meta name="theme-color" content="#f7fafa">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:type" content="website">${me.url?`<link rel="canonical" href="${me.url}/${path}"><meta property="og:url" content="${me.url}/${path}">`:''}
<link rel="icon" href="${b}assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400..700&family=VT323&family=Zilla+Slab:wght@500;600&display=swap">
<link rel="stylesheet" href="${b}assets/style.css"></head><body>
<a class="skip" href="#main">Skip to content</a>
${side(b,home,here)}
<div class="page"><main id="main">${body}</main>
<footer><p>Made by Chinmay Pethe with Claude Code. Houzeo projects were built for Houzeo. Demos are drawings, not real records.</p></footer></div>
${scripts.map(s=>`<script src="${b}assets/${s}.js"></script>`).join('')}</body></html>`;
const gallery=g=>`<section class="sec made"><h2>The wall</h2><p class="lead">A few of the ads it made. The Worli sunset hangs in three sizes: the system lays out the text, price and legal details again for each one. Click any ad to see it up close.</p>
<ul class="wall">${g.wall.map(([f,alt,r,x,y,w])=>`<li style="--x:${x}%;--y:${y}%;--w:${w}%"><a class="pic" href="../assets/ads/${f}.webp"><img src="../assets/ads/${f}-s.webp" alt="${e(alt)}" width="560" height="${Math.round(560/r)}" loading="lazy"></a></li>`).join('')}</ul><p class="note">${e(g.note)}</p>
<dialog class="zoom" aria-label="Ad, full size"><form method="dialog"><button class="btn">Close</button></form><img alt=""></dialog></section>`;
const T=tapes.length,word=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'][T]||T,Word=String(word)[0].toUpperCase()+String(word).slice(1);
const caps=[`<div class="cap" data-id="start"><h2>${Word} projects live inside this computer.</h2><p class="line">Its screen shows the room it stands in. <span class="mouse">Point at a tape to see its room, then click to go in.</span><span class="touch">Tap a number to go into its room.</span></p><div class="acts"><button class="btn" type="button" data-go="1">Go into project 1</button></div></div>`,
...tapes.map((t,i)=>`<div class="cap" data-id="${t.id}" data-c="${t.colour}"><p class="count">Project ${i+1} of ${T}</p><h2>${e(t.title)}</h2><p class="line">${e(t.line)}</p><div class="acts"><a class="btn" href="projects/${t.id}.html">Open this project</a>${i<T-1?`<button class="more" type="button" data-go="${i+2}">Go one room deeper</button>`:`<button class="more" type="button" data-go="0">That's all ${word}. Climb back out</button>`}</div></div>`)];
const shelf=`<div class="shelf" role="group" aria-label="${Word} projects"><button class="first" type="button">Start</button>${tapes.map((t,i)=>`<button type="button" style="--c:${t.colour}" aria-label="Project ${i+1}: ${e(t.title)}"><i>${i+1}</i><span>${e(t.title)}</span></button>`).join('')}</div>`;
const home=page({title:'Chinmay Pethe, AI product manager',desc:'Chinmay Pethe is an AI product manager in Thane, India, who builds data products and AI automation. See what each project does and how it runs.',home:1,scripts:['app','room'],body:`
<section id="projects" aria-label="Projects"><div class="stage"><canvas aria-hidden="true"></canvas><div aria-live="polite">${caps.join('')}</div>${shelf}</div>
<script>try{const c=document.createElement('canvas');if(c.getContext('webgl2'))document.getElementById('projects').classList.add('dive')}catch{}</script></section>
<section class="sec" id="tapes"><h2>All ${word} tapes</h2><p class="lead">Each one opens to show the problem, the machine running, and which parts were mine.</p>
<ul class="rack">${tapes.map(t=>`<li><a href="projects/${t.id}.html">${cassette(t)}<p>${e(t.line)}</p></a></li>`).join('')}</ul></section>
<section class="sec" id="experience"><h2>Experience</h2><p class="lead">Lab coat, pizza oven, red pen, film crew, product. Open any stop to see what I did there.</p>
<ol class="time">${jobs.map(j=>`<li><a href="experience/${j.id}.html"><time>${j.when}</time><span class="mark" aria-hidden="true"><b>${j.mark}</b></span><div class="what"><h3>${e(j.org)}</h3><p class="r">${e(j.role)}</p><p>${e(j.short)}</p></div></a></li>`).join('')}</ol></section>
<section class="sec" id="method"><h2>How I work</h2><p class="lead">Every project splits the job three ways. You'll see these labels on each step.</p>
<ul class="rules"><li><span class="who code">Code</span><p>Handles anything that must come out the same way every time: numbers, layouts, checks, legal lines.</p></li><li><span class="who ai">AI</span><p>Handles anything that needs reading or judgment. It works from evidence, and something else checks its answer.</p></li><li><span class="who person">Person</span><p>Sets the direction, takes the unclear cases and says yes before anything goes out.</p></li></ul>
<div class="tapeline"><span class="bk">taped over</span><p>You'll see this strip inside every project. It covers the few parts that took the longest to work out. I'm happy to talk through my thinking in person.</p></div>
<p class="kit">What I use most: Claude Code, Claude Design, Python with AI help, MCP connectors, Google Flow, ChatGPT, Gemini, ElevenLabs and RunwayML.</p></section>
<section class="sec hi" id="contact"><h2>Got a messy problem?</h2><p class="lead">I like the unfamiliar ones. Tell me what keeps going wrong and I'll tell you how I'd take it apart.</p><a class="btn" href="${me.linkedin}">Message me on LinkedIn</a></section>`});
for(const d of ['projects','experience'])mkdirSync('docs/'+d,{recursive:true});
writeFileSync('docs/index.html',home);
tapes.forEach((t,i)=>{const n=tapes[i+1],hid=t.steps.some(s=>s[3]);
writeFileSync(`docs/projects/${t.id}.html`,page({title:`${t.title}${t.aka?`, aka ${t.aka}`:''} | Chinmay Pethe`,desc:t.line,b:'../',path:`projects/${t.id}.html`,here:'projects',scripts:['scenes','app'],body:`
<section class="sec detail"><a class="back" href="../index.html#projects">All ${word} projects</a><div class="top"><div><p class="count">Project ${i+1} of ${T}</p><h1>${e(t.title)}</h1>${t.aka?`<p class="aka">aka ${e(t.aka)}</p>`:''}<p class="lead">${e(t.line)}</p></div>${cassette(t)}</div></section>
<section class="sec"><h2>How it runs</h2><p class="lead">${e(t.why)}</p>${demo(t)}</section>${t.gallery?gallery(t.gallery):''}
<section class="sec"><div class="two"><div><h2>What I did</h2><ul class="list">${t.mine.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div><div><h2>Where it got to</h2><p class="big">${e(t.result)}</p><p class="kit">Made with: ${e(t.tools.join(', '))}</p></div></div>
${hid?`<div class="tapeline" style="margin-top:56px"><span class="bk">taped over</span><p>${e(t.under)} That part is original work, so it isn't on this page or in its code.</p></div>`:''}</section>
<section class="sec"><div class="next">${n?`<span>Next, project ${i+2} of ${T}</span><a href="${n.id}.html">${e(n.title)}</a>`:`<span>That was the last of the ${word}</span><a href="../index.html#experience">See my experience</a>`}</div></section>`}))});
jobs.forEach((j,i)=>{const n=jobs[i+1];
writeFileSync(`docs/experience/${j.id}.html`,page({title:`${j.org} | Chinmay Pethe`,desc:j.short,b:'../',path:`experience/${j.id}.html`,here:'experience',body:`
<section class="sec detail job"><a class="back" href="../index.html#experience">All experience</a><h1>${e(j.org)}</h1><p class="r">${e(j.role)}</p><p class="dates">${e(j.dates)}</p><p class="lead">${e(j.short)}</p>
${j.parts.map(([h,l])=>`<div class="part"><h3>${e(h)}</h3><ul class="list">${l.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`).join('')}
${j.built?`<div class="part"><h3>Built here</h3><ul class="list">${j.built.map(id=>{const t=tapes.find(x=>x.id===id);return `<li><a href="../projects/${id}.html">${e(t.title)}</a></li>`}).join('')}</ul></div>`:''}
<div class="next">${n?`<span>Before this</span><a href="${n.id}.html">${e(n.org)}</a>`:`<span>That's where it started</span><a href="../index.html#projects">See the projects</a>`}</div></section>`}))});
writeFileSync('docs/404.html',page({title:'Page not found | Chinmay Pethe',desc:'This page does not exist.',b:'/',path:'404.html',body:`<section class="sec detail"><h1>This tape got chewed up</h1><p class="lead">The page doesn't exist, or it moved.</p><p style="margin-top:28px"><a class="btn" href="/index.html">Back to the first room</a></p></section>`}));
writeFileSync('docs/.nojekyll','');
writeFileSync('docs/assets/icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="4" y="6" width="56" height="50" rx="9" fill="#2b1118"/><rect x="11" y="13" width="42" height="32" rx="3" fill="#f7fafa"/><rect x="20" y="19" width="24" height="20" rx="3" fill="#2b1118"/><rect x="24" y="23" width="16" height="11" rx="1" fill="#f7fafa"/><circle cx="50" cy="51" r="2.5" fill="#c5432a"/></svg>');
console.log('built',tapes.length+jobs.length+2,'pages');
