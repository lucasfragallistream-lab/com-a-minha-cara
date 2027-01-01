// Kit de desenho: personagens, bichos e cenas em SVG. Origem do boneco = meio dos pés.
const L='#43264d',W=4;let id=0;
const A=(w=W)=>`stroke="${L}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const p=(d,f='none',w)=>`<path d="${d}" fill="${f}" ${A(w)}/>`;
const e=(x,y,a,b,f,w)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${A(w)}/>`;
const n=(d,f,o=1)=>`<path class="sh" d="${d}" fill="${f}" opacity="${o}"/>`;
const g=(x,y,s,c,r=0)=>`<g transform="translate(${x} ${y}) scale(${Array.isArray(s)?s.join(' '):s})${r?` rotate(${r})`:''}">${c}</g>`;
const bolhas=(cs,f)=>cs.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${A(8)}/>`).join('')+cs.map(([x,y,r])=>`<circle class="in" cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join('');
const rec=(d,dentro)=>{const k='r'+(++id);return `<clipPath id="${k}"><path d="${d}"/></clipPath><g clip-path="url(#${k})">${dentro}</g>`};

const ROSTO={
 feliz:['',`<path d="M-13-153q13 15 26 0" fill="none" ${A()}/>`],
 riso:['',p('M-17-156h34q-2 23-17 23t-17-23z','#b5304a')+`<path class="sh" d="M-9-139q9-8 18 0q-4 5-9 5t-9-5z" fill="#ff8d9b"/>`],
 bravo:[p('M-32-192l20 9M32-192l-20 9','none',5),p('M-13-145q13-13 26 0')],
 medo:[p('M-30-190q8-9 18-5M30-190q-8-9-18-5'),p('M-14-147q5-8 9 0t9 0t9 0')],
 triste:[p('M-31-186q10-2 17-9M31-186q-10-2-17-9'),p('M-11-144q11-11 22 0')],
 oh:[p('M-30-191q9-8 18-3M30-191q-9-8-18-3'),e(0,-147,7,9,'#b5304a')],
 esperto:[p('M-31-187q9-6 18-3M31-193q-9-5-18 1'),p('M-12-149q10 9 24-4')],
 calmo:['',p('M-11-152q11 11 22 0')]};
function cabeca(o){const k=o.pele||'#d99a6c',h=o.cabelo||'#4a2a20',x=ROSTO[o.expr||'feliz'];let t='',f='',d='';
 if(o.estilo==='longo'&&!o.semTras)t+=p('M-58-190C-78-120-70-84-52-82C-20-76 20-76 52-82C70-84 78-120 58-190Z',h);
 if(o.estilo==='chuquinha')t+=bolhas([[-66,-196,20],[-74,-176,15]],h)+bolhas([[66,-196,20],[74,-176,15]],h);
 if(o.pano)t+=p('M-60-190C-74-130-70-104-58-96L58-96C70-104 74-130 60-190Z',o.pano);
 if(o.estilo==='crespo')t+=bolhas([[-50,-196,20],[-36,-222,22],[-8,-234,23],[22,-231,22],[46,-212,21],[56,-188,16],[-58,-178,14]],h);
 t+=e(-53,-170,9,11,k)+e(53,-170,9,11,k)+e(0,-175,54,50,k);
 t+=rec('M-52-175a52 48 0 1 0 104 0a52 48 0 1 0-104 0z',n('M30-230C60-200 50-140 6-122L70-110V-230z','#7a2f2f',.13));
 t+=`<ellipse class="sh" cx="-34" cy="-159" rx="10" ry="6.5" fill="#ff6f6f" opacity=".55"/><ellipse class="sh" cx="34" cy="-159" rx="10" ry="6.5" fill="#ff6f6f" opacity=".55"/>`;
 if(o.barba)t+=p(o.longa?'M-54-174C-58-118-26-74 0-66C26-74 58-118 54-174C48-152 36-150 24-157C12-163-12-163-24-157C-36-150-48-152-54-174Z':'M-54-174C-57-122-28-103 0-103C28-103 57-122 54-174C48-152 36-150 24-157C12-163-12-163-24-157C-36-150-48-152-54-174Z',o.barba)+`<ellipse class="sh" cx="0" cy="-147" rx="21" ry="${o.expr==='riso'?0:11}" fill="${k}"/>`;
 // cabelo da frente
 if(o.estilo==='curto')t+=p('M-57-172C-68-232-32-243 2-240C38-243 66-228 57-172C52-186 46-195 36-201C20-191 2-191-12-204C-24-193-46-192-57-172Z',h);
 if(o.estilo==='crespo')t+=bolhas([[-34,-212,13],[-14,-218,14],[8,-218,14],[29,-212,13]],h);
 if(o.estilo==='longo'||o.estilo==='chuquinha')t+=p('M-57-168C-66-230-32-242 0-241C32-242 66-230 57-168C52-190 30-204 6-215C-16-204-50-192-57-168Z',h);
 if(o.estilo==='espetado')t+=p('M-57-172C-62-200-60-214-50-222L-44-240L-28-234L-16-254L0-238L18-254L26-234L46-238L48-220C60-210 62-196 57-172C50-188 44-196 34-202L22-194L8-204L-8-194L-22-204L-36-194C-46-190-52-184-57-172Z',h);
 if(o.pano)t+=p('M-59-172C-66-234-34-247 0-247C34-247 66-234 59-172C40-212-40-212-59-172Z',o.pano)+p('M-61-190C-38-224 38-224 61-190L59-177C38-210-38-210-59-177Z',o.faixa||'#fff');
 if(o.coroa)t+=p('M-38-226L-46-262L-22-244L0-272L22-244L46-262L38-226Q0-240-38-226Z','#ffd23f')+e(0,-246,5,6,'#ff5f6d',3);
 const ox=o.olhar||0;
 if(o.expr==='calmo')f=p('M-28-172q8 7 16 0M12-172q8 7 16 0');
 else f=[-20,20].map(q=>`<ellipse class="olho" cx="${q+ox}" cy="-173" rx="6.5" ry="8.5" fill="${L}"/><circle class="br" cx="${q+ox+2}" cy="-176.5" r="2.6" fill="#fff"/>`).join('');
 return t+f+x[0]+p('M-4-163q4 4 8 0','none',3)+x[1]+(o.sobre||'')}
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function braco(lado,m,cor,pele,curto,obj=''){const s=[lado*31,-120],c=[(s[0]+m[0])/2+lado*12,(s[1]+m[1])/2+8],q=mix(s,m,curto?.42:.8),z=mix(s,c,curto?.5:.9);
 const sk=`M${s}Q${c} ${m}`,sl=`M${s}Q${z} ${q}`;
 return (curto?`<path class="ln" d="${sk}" fill="none" stroke="${L}" stroke-width="22" stroke-linecap="round"/><path class="co" d="${sk}" fill="none" stroke="${pele}" stroke-width="14" stroke-linecap="round"/>`:'')
 +obj+e(m[0],m[1],11,11,pele)+`<path class="ln" d="${sl}" fill="none" stroke="${L}" stroke-width="31" stroke-linecap="round"/><path class="co" d="${sl}" fill="none" stroke="${cor}" stroke-width="23" stroke-linecap="round"/>`}
const ROBE='M-29-132C-44-100-52-50-58-16Q0 4 58-16C52-50 44-100 29-132Z';
function pessoa(o){const k=o.pele||'#d99a6c',r=o.roupa||'#4fa8ff',me=o.me||[-58,-66],md=o.md||[58,-66];let t=o.estilo==='longo'?p('M-58-190C-78-120-72-88-54-86C-20-78 20-78 54-86C72-88 78-120 58-190Z',o.cabelo):'';
 if(o.crianca){const C='M-30-132C-42-112-44-84-43-62Q0-52 43-62C44-84 42-112 30-132Z';
  t+=[-19,19].map(x=>`<path class="ln" d="M${x}-44V-12" stroke="${L}" stroke-width="25" stroke-linecap="round"/><path class="co" d="M${x}-44V-12" stroke="${k}" stroke-width="17" stroke-linecap="round"/>`+p(`M${x-14}-2q-2-15 14-15t15 15z`,o.tenis||'#ff6b57')).join('');
  t+=p('M-42-66L-44-30Q-22-24-3-30L0-42L3-30Q22-24 44-30L42-66Z',o.calca||'#3f7fe0')+p(C,r)+rec(C,(o.estampa||'')+n('M16-140C34-110 30-80 22-50H60V-140z',L,.13));
  if(o.estrela)t+=p('M0-104l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z',o.estrela,3)}
 else{t+=e(-21,-7,16,9,k)+e(21,-7,16,9,k)+p(ROBE,r)+rec(ROBE,(o.listras?o.listras.map((c,i)=>`<path class="li" d="M-70 ${-132+i*17}Q0 ${-116+i*17} 70 ${-132+i*17}V${-114+i*17}Q0 ${-98+i*17}-70 ${-114+i*17}Z" fill="${c}" stroke="${L}" stroke-width="2.5"/>`).join(''):'')+n('M18-140C36-100 36-50 26 10H80V-140z',L,.13))+p(ROBE);
  if(o.cinto)t+=p('M-45-88Q0-74 45-88L48-74Q0-59-48-74Z',o.cinto);
  if(o.manto)t+=p('M-30-134C-50-100-58-50-62-14L-30-8C-28-60-14-110 4-134Z',o.manto)}
 const mg=o.manga||r;
 t+=braco(-1,me,mg,k,o.crianca,o.objE)+braco(1,md,mg,k,o.crianca,o.objD);
 return g(o.x||0,o.y||0,o.flip?[-(o.s||1),o.s||1]:(o.s||1),t+cabeca({...o,semTras:1}),o.r)}

// bichos e objetos
const ovelha=(x,y,s,f)=>g(x,y,f?[-s,s]:s,[-26,-8,14,32].map(q=>p(`M${q-5}-26v24h11v-24z`,'#5b4636')).join('')+bolhas([[-34,-48,20],[-14,-66,22],[14,-66,22],[36,-50,21],[16,-34,20],[-14,-34,20],[0,-50,24]],'#fffaf0')+e(-60,-74,9,14,'#f2c9a0')+e(-52,-64,23,21,'#ffe1bf')+bolhas([[-58,-84,9],[-46,-86,10],[-35,-80,8]],'#fffaf0')+`<circle class="olho" cx="-60" cy="-64" r="3.8" fill="${L}"/><circle class="olho" cx="-44" cy="-64" r="3.8" fill="${L}"/>`+p('M-57-55q5 5 10 0','none',3));
const leao=(x,y,s,f)=>{const m=[];for(let i=0;i<13;i++){const a=i/13*6.283;m.push([Math.cos(a)*50,-118+Math.sin(a)*47,19])}
 return g(x,y,f?[-s,s]:s,p('M52-20C96-10 104-44 88-62','none',12)+`<path class="co" d="M52-20C96-10 104-44 88-62" fill="none" stroke="#ffb938" stroke-width="5"/>`+bolhas([[88,-68,11]],'#d9641e')+p('M-44-4C-54-60-36-96 0-96C40-96 62-54 54-4Z','#ffc145')+e(-22,-8,17,10,'#ffc145')+e(22,-8,17,10,'#ffc145')+bolhas(m,'#ee7b2b')+e(-36,-152,12,12,'#ffc145')+e(36,-152,12,12,'#ffc145')+e(0,-116,46,42,'#ffd06b')+e(0,-98,23,17,'#fff0cf',3)+p('M-9-110h18l-9 10z','#7a3b34',3)+p('M0-100v5M-10-94q10 8 20 0','none',3)+`<circle class="olho" cx="-19" cy="-122" r="5.5" fill="${L}"/><circle class="olho" cx="19" cy="-122" r="5.5" fill="${L}"/><circle class="br" cx="-17" cy="-124" r="2" fill="#fff"/><circle class="br" cx="21" cy="-124" r="2" fill="#fff"/>`)};
const baleia=(x,y,s,f)=>g(x,y,f?[-s,s]:s,p('M10-128C4-160-18-164-26-150M10-128C14-162 38-166 46-150','none',13)+`<path class="co" d="M10-128C4-160-18-164-26-150M10-128C14-162 38-166 46-150" fill="none" stroke="#dff6ff" stroke-width="5" stroke-linecap="round"/>`+p('M100-70C140-70 148-104 140-128C156-120 166-122 176-136C186-96 168-40 110-20Z','#4d86f0')+p('M-130-40C-136-104-70-130-4-128C70-126 124-84 126-20L-122-6C-128-16-130-28-130-40Z','#5b98ff')+p('M-129-34C-80-14-20-24 20-6L-122-6C-127-14-129-24-129-34Z','#e9f6ff',3)+p('M-127-46C-106-28-84-28-66-42','none')+`<circle class="olho" cx="-74" cy="-68" r="8" fill="${L}"/><circle class="br" cx="-71" cy="-71" r="3" fill="#fff"/><ellipse class="sh" cx="-58" cy="-50" rx="10" ry="6" fill="#ff8fa8" opacity=".7"/>`+p('M10-30C30-4 54-2 66-10C62-30 46-42 30-44Z','#4d86f0'));
const cabrito=(x,y,s,f)=>g(x,y,f?[-s,s]:s,[-24,-10,18,32].map(q=>p(`M${q-4}-30v28h9v-28z`,'#8a5a3a')).join('')+p('M-36-58C-30-76 30-76 42-58C48-36 34-26 0-26C-30-26-42-38-36-58Z','#c98a5a')+p('M-44-98q-4-22 8-28M-28-100q0-20 14-22','none',6)+p('M-62-76C-60-98-26-104-22-80C-18-58-36-50-48-54C-58-56-64-64-62-76Z','#dba372')+p('M-26-86q16-4 18 8q-12 4-20-2z','#dba372')+p('M-50-54q-2 14 5 16q6-4 5-16z','#fff')+`<circle class="olho" cx="-46" cy="-80" r="4" fill="${L}"/>`);
const nuvem=(x,y,s,c='#fff')=>g(x,y,s,bolhas([[-40,0,20],[-14,-14,26],[18,-10,23],[42,2,17],[0,6,20]],c));
const arvore=(x,y,s,c='#45b56a')=>g(x,y,s,p('M-10 0C-6-30-8-50-12-70H12C8-50 6-30 10 0Z','#a5683c')+bolhas([[-30,-88,26],[30,-88,26],[0,-112,32],[0,-82,26]],c)+`<g class="in">${[[-26,-94],[10,-116],[28,-84],[-4,-82]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6" fill="#ff6b57"/>`).join('')}</g>`);
const sol=(x,y,r,rosto=1)=>{let t='';for(let i=0;i<12;i++)t+=`<path d="M${r+10} -9L${r+34} 0L${r+10} 9Z" transform="rotate(${i*30})" fill="#ffb21f" ${A()}/>`;return `<g transform="translate(${x} ${y})"><g class="gira">${t}</g>${e(0,0,r,r,'#ffd23f')}${rosto?`<circle class="olho" cx="${-r*.34}" cy="${-r*.1}" r="${r*.1}" fill="${L}"/><circle class="olho" cx="${r*.34}" cy="${-r*.1}" r="${r*.1}" fill="${L}"/><ellipse class="sh" cx="${-r*.55}" cy="${r*.17}" rx="${r*.14}" ry="${r*.09}" fill="#ff8d5c"/><ellipse class="sh" cx="${r*.55}" cy="${r*.17}" rx="${r*.14}" ry="${r*.09}" fill="#ff8d5c"/>`+p(`M${-r*.22} ${r*.17}q${r*.22} ${r*.26} ${r*.44} 0`):''}</g>`};
const flor=(x,y,s,c)=>g(x,y,s,p('M0 0V-22')+[0,72,144,216,288].map(a=>`<circle cx="${Math.cos(a/57.3)*9}" cy="${-30+Math.sin(a/57.3)*9}" r="7" fill="${c}" ${A(2.5)}/>`).join('')+`<circle cx="0" cy="-30" r="5" fill="#ffd23f"/>`);
const tenda=(x,y,s,c,d)=>g(x,y,s,p('M-90 0L0-110L90 0Z',c)+p('M-45 0L0-110L-10 0ZM45 0L0-110L20 0Z',d)+p('M-10 0L0-62L20 0Z','#6b3f4e')+p('M0-110V-126'));
const barco=(x,y,s,c='#c97a43')=>g(x,y,s,p('M-130-46H130C124 0 96 22 60 24H-60C-96 22-124 0-130-46Z',c)+p('M-127-28Q0-18 127-28M-116-6Q0 4 116-6','none',3)+p('M-136-56H136V-42H-136Z','#e39a5c'));
const ondas=(w,y,c,h=200,a=10,q=40)=>{let d=`M-10 ${y}`;for(let x=-10;x<w+q;x+=q)d+=`q${q/4}-${a} ${q/2} 0t${q/2} 0`;return p(d+`V${y+h}H-10Z`,c)};
const sorvete=g(0,-2,1,p('M-10-12L0 18L10-12Z','#f0b067')+bolhas([[0,-22,13]],'#ff8fb0')+bolhas([[0,-38,10]],'#fff1a8'));
const biscoito=(x,y,s=1)=>g(x,y,s,e(0,0,15,15,'#e0a35c')+[[-5,-5],[5,-3],[-3,6],[6,6]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.8" fill="#6b3a2a"/>`).join(''));
const PRISMA=['#ff6b57','#ffd23f','#4fc27a','#4fa8ff','#a274f0','#ff8fb0','#ffd23f'];

// personagens
const G={
 jose:o=>pessoa({pele:'#d99a6c',cabelo:'#3b2320',estilo:'curto',listras:PRISMA,roupa:'#ff6b57',manga:'#ffd23f',expr:'riso',...o}),
 davi:o=>pessoa({pele:'#e0a070',cabelo:'#a8502c',estilo:'crespo',roupa:'#f4e3c1',cinto:'#a5683c',expr:'feliz',...o}),
 ester:o=>pessoa({pele:'#c98557',cabelo:'#2f1c26',estilo:'longo',coroa:1,roupa:'#a95fe0',cinto:'#ffd23f',expr:'feliz',...o}),
 jesus:o=>pessoa({pele:'#cf9063',cabelo:'#5a3524',estilo:'longo',barba:'#5a3524',roupa:'#fffaf0',manto:'#ff6b57',expr:'feliz',...o}),
 homem:o=>pessoa({pele:'#c58a5e',pano:'#4fa8ff',faixa:'#ffd23f',barba:'#4a2a20',roupa:'#3f9f86',cinto:'#ffd23f',...o}),
 lia:o=>pessoa({crianca:1,pele:'#9a5f3e',cabelo:'#2f1c20',estilo:'chuquinha',roupa:'#ffd23f',calca:'#ff6b9d',tenis:'#4fa8ff',estrela:'#ff6b57',...o}),
 teo:o=>pessoa({crianca:1,pele:'#f2bd93',cabelo:'#7a4526',estilo:'espetado',roupa:'#4fc27a',calca:'#3f6fd6',tenis:'#ff6b57',estampa:'<path d="M-60-104h120v12h-120zM-60-82h120v12h-120z" fill="#fff"/>',...o}),
 bia:o=>pessoa({crianca:1,pele:'#f5c9a3',cabelo:'#e08a3a',estilo:'longo',roupa:'#ff8fb0',calca:'#7b5be0',tenis:'#ffd23f',...o}),
 caio:o=>pessoa({crianca:1,pele:'#7d4a30',cabelo:'#24161a',estilo:'crespo',roupa:'#ff6b57',calca:'#2f6fd6',tenis:'#ffd23f',estrela:'#ffd23f',...o})};
const sv=(w,h,c,x='')=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" ${x}>${c}</svg>`;
const fundo=(c,w=320,h=230)=>`<rect class="bg" width="${w}" height="${h}" fill="${c}"/>`;

// cenas das cartas, 320 x 230
const gota=(x,y)=>p(`M${x} ${y}q-7 11 0 14q8-3 0-14z`,'#7fd4ff',2.5);
const CENA={
 '1a':()=>fundo('#ffdcb5')+p('M-10 186H330V240H-10Z','#f0a870')+p('M134 22h56v52h-56zM162 22v52M134 48h56','#a8e4ff')+e(160,210,140,15,'#ff8f7a')
  +G.caio({x:222,y:212,s:.72,expr:'riso',md:[66,-128],objD:g(70,-140,1.15,sorvete),me:[-54,-70]})
  +G.teo({x:98,y:212,s:.72,expr:'bravo',me:[18,-84],md:[-16,-78],olhar:5})+p('M40 60q-14-2-14-14M50 42q-12-8-6-20','none',5).replaceAll(L,'#e0382b'),
 '1b':()=>fundo('#bfeaff')+sol(40,38,19,0)+nuvem(250,34,.5)+p('M-10 150Q80 116 170 146T330 136V240H-10Z','#ffe09a')+tenda(270,160,.62,'#ff8f6b','#fff0cf')+p('M-10 192Q160 168 330 192V240H-10Z','#f7c672')
  +G.homem({x:56,y:206,s:.62,expr:'bravo',pano:'#7c9a4e',faixa:'#fff0cf',roupa:'#b56a45',cinto:'#fff0cf',me:[14,-82],md:[-14,-76],olhar:5})
  +G.homem({x:264,y:206,s:.62,expr:'bravo',pano:'#c9503f',faixa:'#ffd23f',roupa:'#5a7fc4',barba:'#2f1c20',cinto:'#fff0cf',me:[14,-82],md:[-14,-76],olhar:-5})
  +G.jose({x:160,y:218,s:.78,me:[-76,-124],md:[76,-124]}),
 '27a':()=>fundo('#6a5bd0')+p('M176 20h116v92h-116z','#2f2a6e')+rec('M178 22h112v88h-112z',nuvem(232,50,.8,'#8f86d8')+p('M236 62l-16 24h13l-7 22 24-30h-14l9-16z','#ffd23f',3)+`<path d="M190 80l-6 14M206 84l-6 14M272 78l-6 14M284 88l-6 14" stroke="#a8e4ff" stroke-width="4" stroke-linecap="round"/>`)+p('M168 112h132v10h-132z','#fff')
  +p('M22 92Q22 66 50 66H150Q176 66 176 92V220H22Z','#c97a43')+p('M34 116Q96 84 166 116L164 170H36Z','#fff')
  +g(100,266,.84,cabeca({pele:'#f5c9a3',cabelo:'#e08a3a',estilo:'longo',expr:'medo'}))
  +p('M10 176C40 150 76 168 100 160C130 150 190 158 330 172V240H10Z','#ff8fb0')+`<g class="in">${[[40,196],[90,188],[140,200],[190,186],[240,204],[290,192],[66,218],[168,222],[218,222]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6" fill="#fff"/>`).join('')}</g>`+e(70,164,11,9,'#f5c9a3')+e(132,160,11,9,'#f5c9a3')
  +g(228,194,.5,e(-26,-62,13,13,'#d99a5c')+e(26,-62,13,13,'#d99a5c')+e(0,-34,38,34,'#e8b178')+e(0,-22,15,11,'#fff0cf',3)+`<circle class="olho" cx="-14" cy="-40" r="5" fill="${L}"/><circle class="olho" cx="14" cy="-40" r="5" fill="${L}"/>`+p('M-5-26h10l-5 6z',L,2)),
 '27b':()=>fundo('#c9f0ff')+sol(262,44,24,0)+nuvem(44,40,.62,'#cfc8ef')+nuvem(112,24,.44,'#e4def8')+ondas(320,160,'#8fd8ff',90,6,44)
  +g(0,0,1,G.homem({x:80,y:192,s:.56,expr:'oh',me:[-50,-96],md:[44,-110],olhar:5})+G.homem({x:244,y:192,s:.56,expr:'riso',pano:'#ff8f6b',faixa:'#fff',roupa:'#7b5be0',barba:'#8a5a3a',me:[-44,-110],md:[56,-96],olhar:-5})+G.jesus({x:162,y:186,s:.68,me:[-88,-176],md:[88,-176]}))
  +barco(160,190,1)+ondas(320,206,'#4fb6f2',60,6,40),
 '38a':()=>fundo('#d8f5d0')+p('M-10 178H330V240H-10Z','#ffe09a')+p('M176 120H330V240H176Z','#ff8f6b')+p('M168 106H330V124H168Z','#fff0cf')+p('M196 150h50v46h-50zM262 150h50v46h-50z','#ffa98a')+e(221,173,4,4,'#fff',3)+e(287,173,4,4,'#fff',3)
  +g(252,106,1,p('M-30-4C-38-30-30-52-20-58H20C30-52 38-30 30-4Z','#c9efff')+biscoito(-10,-18,.9)+biscoito(12,-22,.9)+p('M-22-58h44v-9h-44z','#ff6b57'))+p('M270 84l18-34l12 6l-18 34z','#ff6b57')+g(210,98,.5,biscoito(0,0))+`<g class="in"><circle cx="188" cy="100" r="3" fill="#b5763a"/><circle cx="198" cy="102" r="2.5" fill="#b5763a"/></g>`
  +G.lia({x:100,y:216,s:.8,expr:'esperto',olhar:-6,me:[-56,-58],md:[58,-60],objD:biscoito(74,-52,1.25),sobre:'<g class="in"><circle cx="17" cy="-144" r="2.6" fill="#f0c48a"/><circle cx="22" cy="-151" r="2.2" fill="#f0c48a"/><circle cx="-16" cy="-145" r="2.4" fill="#f0c48a"/></g>'}),
 '38b':()=>fundo('#b5533f')+p('M-10-10H330L296 200H24Z','#f2a65e')+p('M-10-10H330L306 62Q160 96 14 62Z','#ffcf8f')+p('M-10 190H330V240H-10Z','#c97a43')+p('M152 62v22')+p('M138 86h28q0 16-14 16t-14-16z','#ffd23f')
  +p('M18 150Q18 138 30 138H132V214H18Z','#7b5be0')+p('M10 176H146V216H10Z','#a98bf0')
  +pessoa({x:82,y:206,s:.68,pele:'#d9a27a',pano:'#fff0cf',faixa:'#a5683c',barba:'#f4f0ea',longa:1,roupa:'#4f8fc4',expr:'calmo',md:[78,-96],me:[-46,-60]})
  +pessoa({x:222,y:214,s:.74,pele:'#cf9063',cabelo:'#5a3524',estilo:'curto',roupa:'#4fc27a',cinto:'#a5683c',manga:'#8a5a3a',expr:'esperto',olhar:-6,me:[-62,-92],md:[-34,-80],objE:g(-70,-98,1.25,p('M-22-4H22Q20 20 0 20T-22-4Z','#e0703c')+bolhas([[-8,-8,7],[8,-8,7]],'#ffd98a'))})
  +cabrito(292,216,.62),
 '26b':()=>fundo('#bfeaff')+nuvem(60,36,.55)+p('M-10 170Q160 140 330 170V240H-10Z','#9ddb6c')
  +g(222,226,.9,pessoa({pele:'#c58a5e',barba:'#3b2320',pano:'#9aa3b5',faixa:'#ffd23f',roupa:'#9a4f5f',cinto:'#ffd23f',expr:'bravo',olhar:-6,md:[66,-96],objD:p('M66-210V-10','none',8)+p('M66-236l12 28h-24z','#dfe6f0')}))
  +G.davi({x:84,y:216,s:.52,expr:'bravo',olhar:5,md:[62,-150],me:[-54,-70],objD:p('M62-150C90-190 120-170 104-150','none',4)+e(104,-146,9,8,'#9aa3b5',3)})+ovelha(26,214,.34,1)
};
const cena=(k,x)=>sv(320,230,CENA[k](),x||'class="cena" aria-hidden="true"');
// versão de colorir: tudo branco, só o contorno
const colorir=s=>s.replace(/stroke="#(e0382b|a8e4ff)"/g,`stroke="${L}"`).replace(/<(path|ellipse|circle)[^>]*class="sh"[^>]*\/>/g,'').replace(/<[^>]+>/g,t=>/class="(olho|ln)"/.test(t)||/fill="#43264d"/.test(t)?t:/class="co"/.test(t)?t.replace(/stroke="#\w+"/,'stroke="#fff"'):t.replace(/fill="#\w+"/,'fill="#fff"').replace(/stroke="#\w+"/,`stroke="${L}"`));
module.exports={L,p,e,g,A,G,CENA,cena,colorir,cabeca,pessoa,ovelha,leao,baleia,cabrito,nuvem,arvore,sol,flor,tenda,barco,ondas,biscoito,bolhas,sv,rec,fundo,n,sorvete};
