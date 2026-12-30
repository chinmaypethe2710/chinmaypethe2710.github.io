// Small drawings for the computer screen. Each takes the step number (0 to 4). All data shown is made up.
{
const P='#bfe3dc',Y='#ead08a',R='#ef8f76',K='#e6c3cf',D='#2d6b66',B='#06201f';
const t=(x,y,s,c=P,z=24,a='start')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" text-anchor="${a}">${s}</text>`;
const r=(x,y,w,h,f='none',s='none',o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" stroke-width="3" ${o}/>`;
const l=(x,y,X,Y2,c=P,o='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y2}" stroke="${c}" stroke-width="3" ${o}/>`;
const c=(x,y,q,f='none',s='none')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" stroke="${s}" stroke-width="3"/>`;
const tick=(x,y,k=P)=>`<path d="M${x} ${y}l7 8 14-17" fill="none" stroke="${k}" stroke-width="4"/>`;
const cross=(x,y)=>`<path d="M${x} ${y-9}l16 16m0-16l-16 16" stroke="${R}" stroke-width="4"/>`;
const tape=(y=130)=>`<g transform="rotate(-4 240 ${y+30})"><path d="M18 ${y}l8 12-8 12 8 13-8 13 8 12h436l-8-12 8-13-8-13 8-12-8-12z" fill="#0b0b0b" stroke="#333"/><text x="240" y="${y+42}" text-anchor="middle" fill="${Y}" style="font-family:'Zilla Slab',serif;font-weight:600" font-size="30">taped over</text></g>`;
const stamp=(x,y,s)=>`<g transform="rotate(-10 ${x} ${y})">${r(x-72,y-27,144,42,B,Y)}${t(x,y+4,s,Y,30,'middle')}</g>`;
const tower=(x,y,w,h)=>{let s=r(x,y,w,h,D);for(let i=0;i<5;i++)for(let j=0;j<3;j++)s+=r(x+w*(.14+j*.28),y+h*(.08+i*.18),w*.16,h*.09,(i*3+j)%4?Y:B);return s};
const ad=(x,y,w,h)=>r(x,y,w,h,'#fff')+tower(x+w*.48,y+h*.34,w*.38,h*.46)+r(x,y+h*.8,w,h*.2,R)+r(x+w*.08,y+h*.08,w*.7,h*.07,B)+r(x+w*.08,y+h*.19,w*.45,h*.05,B)+r(x+w*.08,y+h*.45,w*.3,h*.13,Y)+r(x+w*.08,y+h*.86,w*.4,h*.05,'#fff')+r(x+w*.78,y+h*.84,w*.13,w*.13,B);
const page=(n)=>r(110,22,260,276,'none',P)+(n>0?t(128,56,'Oakfield School',Y,26):'')+(n>1?r(128,72,224,60,D)+c(320,102,20,Y)+t(320,110,'8',B,26,'middle'):'')+(n>2?[90,140,60].map((w,i)=>r(128,150+i*26,w,14,i%2?K:P)).join('')+r(290,150,62,66,D):'')+(n>3?r(128,238,224,44,D)+t(240,267,'homes nearby',P,22,'middle'):'');
const S={
ads:i=>[
 t(30,70,'&gt; make ads for')+t(30,102,'&nbsp;&nbsp;Seaview Heights',Y,30)+r(258,82,14,24,P),
 t(30,50,'FACT SHEET',Y,30)+['Price&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;found','Sizes&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;found','Move-in&nbsp;&nbsp;&nbsp;found','Reg. no.&nbsp;&nbsp;found'].map((s,j)=>tick(32,86+j*38)+t(68,95+j*38,s)).join('')+cross(34,240)+t(68,247,'Floors: sources disagree, dropped',R),
 t(30,60,'ANGLE A')+t(190,60,'ANGLE B')+t(350,60,'ANGLE C')+t(30,280,'second AI: checking claims')+tape(),
 ad(135,18,210,284),
 ad(20,90,130,130)+ad(172,60,140,190)+ad(336,30,118,220)+stamp(240,284,'APPROVED')][i],
schools:i=>i===0?['STATE A','FEDERAL','STATE B'].map((s,j)=>r(30+j*145,70,130,150,'none',[P,Y,K][j])+t(95+j*145,104,s,[P,Y,K][j],24,'middle')+[0,1,2,3].map(k=>r(46+j*145,124+k*20,40+((j+k)%3)*28,8,D)).join('')).join('')+t(240,276,'three files, three shapes',P,24,'middle')
 :i===1?t(40,56,'SHOW PARENTS',P,28)+['Grades','Programs','Class sizes'].map((s,j)=>tick(42,86+j*34)+t(78,95+j*34,s)).join('')+t(40,218,'KEEP OUT OF RATINGS',R,28)+cross(44,248)+t(78,254,'Race, income, disability',R)
 :i===2?page(1)+tape():i===3?page(4)
 :[['FL',150],['CA',110],['TX',100],['NY',80],['IL',70]].map(([s,h],j)=>r(40+j*84,240-h,60,h,j?D:Y)+t(70+j*84,272,s,P,28,'middle')).join('')+t(240,46,'live in five states',P,28,'middle')+t(240,304,'bar heights are illustrative',P,20,'middle'),
score:i=>i===0?['Reading','Maths','Science','Graduation'].map((s,j)=>r(40,40+j*62,400,46,'none',D)+t(58,71+j*62,s)+t(420,71+j*62,['61%','312','level 3','A-'][j],Y,26,'end')).join('')
 :i===1?['2024','2025','2026'].map((s,j)=>t(130+j*140,50,s,Y,28,'middle')+[0,1,2].map(k=>r(75+j*140,74+k*60,110,42,D)+tick(120+j*140,95+k*60)).join('')).join('')+t(240,290,'same school, same years',P,24,'middle')
 :i===2?[50,110,170,230].map((x,j)=>r(x,70+j*22,40,150-j*22,D)).join('')+t(320,170,'=',P,60)+t(380,176,'?',Y,80)+tape()
 :i===3?[2,5,8,9,6].map((v,j)=>r(40+j*84,240-v*19,60,v*19,v===9?Y:D)+t(70+j*84,230-v*19,v,v===9?Y:P,32,'middle')+t(70+j*84,274,'School',P,20,'middle')).join('')
 :r(100,24,280,270,'#fff')+t(120,64,'How ratings work',B,30)+['What counts','What does not','Where data is from'].map((s,j)=>t(120,110+j*42,s,B,24)+r(120,118+j*42,200,5,'#b4d3d1')).join('')+stamp(290,264,'PUBLIC'),
places:i=>{const m=[60,150,240,330,420].map(x=>l(x,20,x-30,300,D)).join('')+[80,160,240].map(y=>l(10,y,470,y-25,D)).join('');const pin=(x,y,k)=>`<path d="M${x} ${y}c-34-40-20-62 0-62s34 22 0 62z" fill="${k}"/>`+c(x,y-40,8,B);
 return m+(i===0?pin(150,190,R)+r(214,120,200,66,B,R)+t(228,148,'Official list')+t(228,174,'says: here?',R)
 :i===1?pin(150,190,R)+pin(300,150,Y)+pin(312,166,K)+r(96,220,300,46,B,P)+t(246,250,'two others say: there',P,24,'middle')
 :i===2?pin(150,190,R)+pin(306,158,Y)+tape(200)
 :i===3?pin(306,140,Y)+c(306,112,54,'none',P)+l(346,150,392,200,P)+r(40,220,310,60,B,P)+t(56,246,'AI: the school moved.')+t(56,270,'Evidence: its own website',Y)
 :pin(306,158,P)+tick(296,200,P)+r(30,210,220,76,B,Y)+t(46,240,'94 settled',P)+t(46,268,'6 for a person',Y))},
stories:i=>i===0?['Opened in 1962','Has a robotics club','Best in the city','Won a state title'].map((s,j)=>r(30,28+j*68,420,52,'none',D)+t(48,62+j*68,s)+t(434,62+j*68,j===2?'no source':'source',j===2?R:Y,22,'end')).join('')
 :i===1?['Opened in 1962','Has a robotics club','Best in the city','Won a state title'].map((s,j)=>(j===2?cross(40,62+j*62):tick(38,56+j*62))+t(76,66+j*62,s,j===2?R:P,28)).join('')
 :i===2?[0,1,2,3,4,5].map(j=>r(50,50+j*38,[380,340,370,300,360,180][j],16,D)).join('')+tape()
 :i===3?['Invented detail','Copied wording','Fair Housing risk'].map((s,j)=>r(40,40+j*80,400,60,'none',P)+t(60,78+j*80,s,P,28)+t(420,78+j*80,'none found',Y,24,'end')).join('')
 :r(30,50,200,190,'none',P)+t(130,84,'enough facts',P,24,'middle')+[0,1,2,3].map(j=>r(50,106+j*26,[160,140,155,90][j],12,D)).join('')+r(250,50,200,190,'none',R)+t(350,84,'too few',R,24,'middle')+t(350,160,'(silence)',P,28,'middle')+t(240,284,'both are correct',Y,26,'middle'),
news:i=>i===0?c(240,160,130,'none',D)+c(240,160,86,'none',D)+c(240,160,42,'none',D)+`<path class="sweep" d="M240 160L240 30A130 130 0 0 1 352 95z" fill="${P}" opacity=".35"/>`+[[290,90],[180,130],[210,230],[320,190]].map(([x,y],j)=>c(x,y,8,j?P:Y)).join('')
 :i===1?['Rule change in Texas','Rates move again','Celebrity sells villa'].map((s,j)=>r(30,36+j*84,420,62,'none',D)+t(48,75+j*84,s,P,26)+t(430,77+j*84,'?/10',Y,28,'end')).join('')+tape()
 :i===2?t(40,56,'QUESTION',Y)+t(40,86,'Median price, this state?')+r(40,110,400,50,D)+t(56,143,'code &gt; calculating...')+t(40,204,'ANSWER',Y)+t(40,250,'$412,000 (sample)',P,42)
 :i===3?r(50,24,380,270,'#fff')+t(70,62,'Story idea',B,32)+[0,1,2].map(j=>r(70,84+j*30,[330,300,260][j],12,'#b4d3d1')).join('')+t(70,212,'Every number traced',B,26)+tick(290,204,B)+t(70,256,'Caveats included',B,26)+tick(290,248,B)
 :['idea 1','idea 2','idea 3'].map((s,j)=>r(30,50+j*62,420,50,'none',D)+t(48,84+j*62,s,P,26)+t(430,84+j*62,['Picked','New','Skipped'][j],[Y,P,R][j],26,'end')).join('')+t(240,276,'people decide',P,26,'middle'),
watchdog:i=>i===0?r(40,40,400,190,'none',P)+['/schools/oakfield','/blog/first-home','/market/florida','/about'].map((s,j)=>t(58,78+j*38,s,P,26)).join('')+r(160,250,160,44,Y)+t(240,281,'Check pages',B,26,'middle')
 :i<=2?Array.from({length:24},(_,j)=>r(40+(j%8)*52,40+(j/8|0)*76,38,54,i===1&&j>14?'none':D,j===6||j===13?R:P)).join('')+(i===2?tape():t(240,296,'visiting pages',P,26,'middle'))
 :i===3?[['Error','Section missing',R],['Error','Link is dead',R],['Warning','Title too long',Y],['Note','Image has no text',P]].map(([a,b,k],j)=>r(30,28+j*68,110,50,k)+t(85,61+j*68,a,B,24,'middle')+t(160,61+j*68,b,P,26)).join('')
 :['Developer','Writer','SEO'].map((s,j)=>r(30+j*145,70,130,150,'#fff')+t(95+j*145,104,s,B,24,'middle')+[0,1,2].slice(j).map(k=>r(48+j*145,126+k*26,94,12,[R,Y,'#b4d3d1'][k])).join('')).join('')+t(240,276,'one report each',P,26,'middle'),
reels:i=>{const f=(x,k)=>r(x,50,120,190,k?D:'none',P)+(k?tower(x+36,100,50,140):'');
 return i===0?[30,180,330].map((x,j)=>f(x)+t(x+60,150,['wide','walk in','price'][j],P,24,'middle')).join('')+t(240,284,'three shots, on paper',P,24,'middle')
 :i===1?[30,180,330].map(x=>f(x,1)).join('')+tick(74,266,Y)+tick(224,266,Y)+cross(382,268)
 :i===2?f(180,1)+l(40,150,150,150,Y)+l(330,150,440,150,Y)+tape()
 :i===3?[['Video',P,0,400],['Graphics',Y,60,150],['Legal',K,0,400],['Voice',R,30,280],['Music',D,0,400]].map(([s,k,x,w],j)=>t(20,56+j*52,s,P,22)+r(110+x*.86,36+j*52,w*.86,30,k)).join('')+l(250,20,250,290,'#fff')
 :[0,1,2,3,4,5].map(j=>r(40+(j%3)*140,34+(j/3|0)*120,120,90,D,P)+tick(90+(j%3)*140,80+(j/3|0)*120,Y)).join('')+t(240,298,'every cut, inspected',P,26,'middle')},
recipes:i=>i===0?r(30,110,420,64,'none',P)+t(48,151,'paste a cooking reel link',P,28)+r(170,200,140,46,Y)+t(240,232,'Cook it',B,28,'middle')
 :i===1?Array.from({length:24},(_,j)=>{const h=20+Math.abs(Math.sin(j*1.3))*90;return r(34+j*17.5,110-h/2,9,h,j%5?P:Y)}).join('')+t(240,220,'"...two cups of flour,',P,28,'middle')+t(240,254,'a pinch of salt..."',P,28,'middle')
 :i===2?t(40,60,'...so today we make',D,28)+t(40,110,'2 cups flour',Y,32)+t(230,110,'then add',D,28)+t(40,160,'1 pinch salt',Y,32)+t(230,160,'and slowly',D,28)+t(40,210,'knead 10 minutes',K,32)+t(40,264,'ingredients',Y,24)+t(200,264,'steps',K,24)
 :r(80,20,320,280,'#fff')+t(104,62,'Weeknight pizza',B,34)+[['Flour','#b58be0'],['Mozzarella',Y],['Basil','#4fae5b'],['Chilli','#ff9a3c']].map(([s,k],j)=>c(116,96+j*38,10,k)+t(140,104+j*38,s,B,26)).join('')+(i===4?stamp(300,262,'COOKED'):r(104,252,150,14,'#b4d3d1')+r(104,274,210,14,'#b4d3d1'))};
window.scene=(id,i)=>S[id](i);
}
