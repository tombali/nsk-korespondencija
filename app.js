'use strict';
const D=window.KORESPONDENCIJA,$=s=>document.querySelector(s),N=D.people.length;
const [KEY,NAME,SHOWN,TYPE,DESC,NAMESAKE,SPELL,BARE]=[0,1,2,3,4,5,6,7];
const [KIND,A,B,COUNT,UNIT,Y1,Y2,DATE,SHELF,LET,IMG,FLAGS,TEXT]=[0,1,2,3,4,5,6,7,8,9,10,11,12];
const F={unsure:1,count:2,date:4,shelf:8,received:16};
const COL=['#338ced','#e76624','#00a888','#8a8a8a'];
const PHONE=matchMedia('(max-width:820px)');   // as in style.css: the side panel is a drawer at the bottom
const TOUCH=matchMedia('(hover: none)').matches;
const STEPS=[0,1,5,10,20,50,100];   // the slider in the legend: people with more connections than this
const MANY=400;   // above this, people with one connection are set in rings around it instead of being simulated

// ---------------------------------------------------------------- texts
const T={hr:{title:'Baza korespondencije u NSK',graph:'Graf',list:'Popis',about:'O podacima',fit:'Poništi zumiranje',
 legend:'Legenda i filtri',least:'Osobe prema broju veza',leastAll:'sve',leastOver:n=>`više od ${n}`,type0:'Osoba',type1:'Uredništvo',type2:'Ustanova ili skupina',type3:'Nerazvrstano',unsure:'Uključi nesigurne veze',lines:'Prikaži linije',arrow:'Strelica ide od pošiljatelja prema primatelju. U gustom grafu strelice i crtkane linije vide se tek izbliza ili kad pokažete na nekoga. Veći krug znači više veza.',
 search:'Traži osobu ili ustanovu',none:'Nema rezultata',contacts:'veza',sent:'poslano',received:'primljeno',letters:'pisama',info:'O ovom prikazu',drawer:'Smanji ili proširi',pages:'Stranice popisa',page:'Stranica',prev:'Prethodna',next:'Sljedeća',range:(a,b,n)=>`${a}–${b} od ${n}`,zoomin:'Povećaj',zoomout:'Umanji',canvas:'Graf dopisivanja. Isti podaci dostupni su u prikazu Popis.',
 overview:n=>`Sve osobe i ustanove s poznatim dopisnikom (${n}). Približite prikaz za više imena ili odaberite nekoga za sve njegove veze.`,over:(k,n)=>`Osobe i ustanove s više od ${k} ${k===1?"veze":"veza"} (${n}). Odaberite nekoga za njegove veze.`,alone:n=>` Bez poveznice: ${n}, jer njihovi dopisnici imaju premalo veza da bi bili prikazani.`,far:n=>` Iz daljine se vide samo veze s najmanje ${n} pisama, a ostale kad približite prikaz ili ${TOUCH?'odaberete nekoga':'pokazivačem prijeđete preko nekoga'}.`,
 focus:(n,c)=>`${n}: sve veze (${c}).`,part:(n,c,all)=>`${n}: ${c} od ${all} veza.`,off:x=>` Isključeno u legendi: ${x}.`,offUnsure:'nesigurne veze',allOn:'Uključi sve',hiddenType:n=>`${n} zapisa je skriveno jer su neke vrste isključene u legendi.`,
 back:'Natrag na pregled',
 card:'Otvori karticu',cardTitle:'Otvara karticu na stranici knjižnice',sort:'Poredaj',byCount:'po broju pisama',byYear:'po godini',byName:'po imenu',more:n=>`Prikaži još ${n}`,entries:'Zapisi na karticama',other:'Nepoznati dopisnici i zbirni zapisi',spell:'Kako piše na karticama',
 unknown:'Nepoznati ili razni dopisnici',summaryLine:'Zbirni zapis',unread:'Nečitljivo',hiddenHere:n=>`${n} nesigurnih zapisa je skriveno.`,showThem:'Prikaži ih',noEntries:'Nema zapisa uz trenutačne filtre.',years:'Godine',nm:'Ime',kind:'Vrsta',namesake:'Više osoba u katalogu ima ovo ime.',
 undated:'bez datuma',noCount:'broj nečitljiv',sig:'sign.',bare:'samo prezime',bareNote:'Na kartici je samo prezime, bez imena. Nitko drugi u katalogu nema to prezime.',unsureNote:'nesigurno ime',both:'Ista prepiska može biti zapisana na karticama obiju osoba. Prikazane su obje, ali se u zbroju računa samo jednom.'},
en:{title:'Database of Correspondence at the NSK',graph:'Graph',list:'List',about:'About the data',fit:'Reset zoom',
 legend:'Legend and filters',least:'People by number of connections',leastAll:'all',leastOver:n=>`more than ${n}`,type0:'Person',type1:'Editorial board',type2:'Institution or group',type3:'Unclassified',unsure:'Include uncertain connections',lines:'Show lines',arrow:'Arrows run from sender to recipient. In a dense graph, arrows and dashes appear only up close or when you point at someone. A larger circle means more connections.',
 search:'Find a person or institution',none:'No results',contacts:'connections',sent:'sent',received:'received',letters:'letters',info:'About this view',drawer:'Shrink or expand',pages:'Pages of the list',page:'Page',prev:'Previous',next:'Next',range:(a,b,n)=>`${a}–${b} of ${n}`,zoomin:'Zoom in',zoomout:'Zoom out',canvas:'Graph of the correspondence. The same data is available in the List view.',
 overview:n=>`All people and institutions with a known correspondent (${n}). Zoom in for more names, or choose one to see all their connections.`,over:(k,n)=>`People and institutions with more than ${k} ${k===1?"connection":"connections"} (${n}). Choose one to see their connections.`,alone:n=>` Without a link: ${n}, because their correspondents have too few connections to be shown.`,far:n=>` From afar, only connections of ${n} or more letters are drawn; the others appear when you zoom in or ${TOUCH?'choose someone':'point at someone'}.`,
 focus:(n,c)=>`${n}: all connections (${c}).`,part:(n,c,all)=>`${n}: ${c} of ${all} connections.`,off:x=>` Switched off in the legend: ${x}.`,offUnsure:'uncertain connections',allOn:'Switch all on',hiddenType:n=>`${n} records are hidden because some types are switched off in the legend.`,
 back:'Back to overview',
 card:'Open card',cardTitle:'Opens the card on the library site',sort:'Sort',byCount:'by letters',byYear:'by year',byName:'by name',more:n=>`Show ${n} more`,entries:'Records on the cards',other:'Unknown correspondents and summary lines',spell:'As written on the cards',
 unknown:'Unknown or various correspondents',summaryLine:'Summary line',unread:'Unreadable',hiddenHere:n=>`${n} uncertain records are hidden.`,showThem:'Show them',noEntries:'No records with the current filters.',years:'Years',nm:'Name',kind:'Type',namesake:'More than one person in the catalogue has this name.',
 undated:'undated',noCount:'number unreadable',sig:'shelfmark',bare:'surname only',bareNote:'The card gives only the surname, without a given name. Nobody else in the catalogue has it.',unsureNote:'uncertain name',both:'The same correspondence can be recorded on the cards of both people. Both are shown, but the total counts them once.'}};
const S={lang:'hr',view:'graph',mode:'overview',focus:-1,types:[1,1,1,1],unsure:true,lines:true,least:0,before:0,sort:'count',shown:80,tsort:'deg',tshown:200,page:0};
const t=k=>T[S.lang][k],num=n=>n.toLocaleString(S.lang==='hr'?'hr-HR':'en-GB');
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/ł/g,'l');
const el=(tag,a={},...k)=>{const e=document.createElement(tag);for(const[n,v]of Object.entries(a))n.startsWith('on')||n in e?e[n]=v:e.setAttribute(n,v);e.append(...k.filter(x=>x!==null&&x!==undefined));return e};
// "Zmajević, Vicko", but "kardinal Albertini" and "pop Barić" when the first name is not known
const listed=i=>{const p=D.people[i];return !p[KEY].startsWith('|')&&(!p[NAME].includes(',')||/, \p{Ll}/u.test(p[NAME]))?p[SHOWN]:p[NAME]};
const pretty=i=>D.people[i][SHOWN],tag=i=>D.people[i][BARE]?el('span',{className:'bare',textContent:t('bare')}):null,cardUrl=e=>`http://stari.nsk.hr/ruk/?page=imageview&yearid=4&alphaid=${e[LET]}&subpage=zoom&image=${e[IMG]}&language=`;
const lettersWord=n=>{if(S.lang==='en')return n===1?'letter':'letters';const a=n%10,b=n%100;return a===1&&b!==11?'pismo':a>1&&a<5&&(b<12||b>14)?'pisma':'pisama'};

// ---------------------------------------------------------------- index and filters
const byKey=new Map(D.people.map((p,i)=>[p[KEY],i])),search=D.people.map(p=>fold([p[NAME],p[SHOWN],...p[SPELL]].join(' ')));
const mine=Array.from({length:N},()=>[]);D.entries.forEach((e,i)=>{if(e[A]>=0)mine[e[A]].push(i);if(e[B]>=0&&e[B]!==e[A])mine[e[B]].push(i)});
let pairs,adj,deg,version=0;
const typesOn=e=>S.types[D.people[e[A]][TYPE]]&&S.types[D.people[e[B]][TYPE]];
const passes=e=>e[KIND]===0&&(S.unsure||!(e[FLAGS]&F.unsure))&&typesOn(e);
// one direction of one pair; a letter recorded on both people's cards is counted once
const tally=list=>{let s=0,r=0;for(const i of list){const e=D.entries[i];if(e[COUNT]&&!(e[FLAGS]&F.count))e[FLAGS]&F.received?r+=e[COUNT]:s+=e[COUNT]}return Math.max(s,r)};
function refilter(){version++;pairs=new Map();adj=Array.from({length:N},()=>new Map());
 D.entries.forEach((e,i)=>{if(e[KIND]!==0)return;if(!passes(e)||e[A]===e[B])return;const k=e[A]*N+e[B];let p=pairs.get(k);if(!p)pairs.set(k,p={a:e[A],b:e[B],list:[]});p.list.push(i)});
 for(const[k,p]of pairs){p.n=tally(p.list);p.sure=p.list.some(i=>!(D.entries[i][FLAGS]&F.unsure));adj[p.a].set(p.b,(adj[p.a].get(p.b)||0)+p.n+1);adj[p.b].set(p.a,(adj[p.b].get(p.a)||0)+p.n+1)}
 deg=adj.map(m=>m.size)}

// ---------------------------------------------------------------- which nodes are drawn
let nodes=[],links=[],at=new Map(),cam={k:1,x:0,y:0},hover=null;
const canvas=$('#c'),ctx=canvas.getContext('2d');
// what the legend leaves out, in words; empty when nothing
const left=()=>{const x=S.types.flatMap((on,n)=>on?[]:[t('type'+n)]);if(!S.unsure)x.push(t('offUnsure'));return x.length?t('off')(x.join(', ')):''};
const everyone=i=>{const o=new Set(mine[i].map(x=>D.entries[x]).filter(e=>e[KIND]===0).map(e=>e[A]===i?e[B]:e[A]));o.delete(i);return o.size};
function choose(){let set,cap;const k=S.least,over=i=>deg[i]>k;
 if(S.mode==='focus'){set=new Set([S.focus,...[...adj[S.focus].keys()].filter(over)]);const c=set.size-1,all=everyone(S.focus);cap=c<all?t('part')(pretty(S.focus),num(c),num(all))+left():t('focus')(pretty(S.focus),num(c))}
 else{set=new Set([...deg.keys()].filter(over));const alone=[...set].filter(i=>![...adj[i].keys()].some(j=>set.has(j))).length;cap=k?t('over')(k,num(set.size))+(alone&&S.lines?t('alone')(num(alone)):''):t('overview')(num(set.size));let n=0;for(const p of pairs.values())n+=set.has(p.a)&&set.has(p.b);if(n>DENSE&&S.lines)cap+=t('far')(BIG);cap+=left()}
 $('#caption').textContent=cap;$('.least').hidden=S.mode==='focus';   // the slider belongs to the overview
 const word=k?t('leastOver')(k):t('leastAll');$('#least-now').textContent=`${word} (${num(deg.filter(d=>d>k).length)})`;$('#least').setAttribute('aria-valuetext',word);
 $('#ticks').replaceChildren(...STEPS.map(x=>el('span',{className:x===k?'on':'',textContent:x?'>'+x:t('leastAll')})));
 return set}
const radius=i=>4+Math.min(24,Math.sqrt(deg[i])*1.75);
// people with a single connection in this view go in rings around it; "room" is the radius their rings take up
function rings(){const n1=new Map(nodes.map(n=>[n,[]]));for(const l of links){n1.get(l.source).push(l.target);n1.get(l.target).push(l.source)}
 for(const n of nodes){const other=new Set(n1.get(n));if(other.size!==1||n.i===S.focus||n.r>7.1)continue;const[h]=other;if(!h.hub)(h.leaves=h.leaves||[]).push(n),n.hub=h}
 for(const n of nodes){n.room=n.r;if(!n.leaves)continue;let q=n.r+11,k=0;while(k<n.leaves.length){const c=Math.min(n.leaves.length-k,Math.floor(2*Math.PI*q/14));for(let j=0;j<c;j++){const f=n.leaves[k+j],a=2*Math.PI*j/c;f.dx=q*Math.cos(a);f.dy=q*Math.sin(a)}k+=c;n.room=q+6;q+=14}}}
const seat=()=>{for(const n of nodes)if(n.hub){n.x=n.hub.x+n.dx;n.y=n.hub.y+n.dy}};
let running=0,saved=null,moving=false;
function layout(){cancelAnimationFrame(running);moving=false;$('#panel').hidden=S.focus<0;size();const set=choose();
 if(S.mode==='overview'&&saved&&saved.version===version&&saved.least===S.least){({nodes,links,at}=saved);fit();draw();return}
 at=new Map();nodes=[...set].map(i=>{const n={i,r:radius(i)};at.set(i,n);return n}).sort((a,b)=>b.r-a.r||a.i-b.i);
 links=[];for(const n of nodes)for(const j of adj[n.i].keys())if(at.has(j)){const p=pairs.get(n.i*N+j);if(p)links.push({source:n,target:at.get(j),p})}
 const many=nodes.length>MANY,big=nodes.length>120;if(many)rings();
 const core=many?nodes.filter(n=>!n.hub):nodes,ties=many?links.filter(l=>!l.source.hub&&!l.target.hub):links;
 if(many){core.sort((a,b)=>b.room-a.room||a.i-b.i);let area=0;core.forEach((n,k)=>{area+=(n.room+6)**2;const q=Math.sqrt(area)*1.15,a=k*2.39996;n.x=q*Math.cos(a)*1.25;n.y=q*Math.sin(a)*.8})}
 const sim=d3.forceSimulation(core).force('l',d3.forceLink(ties).distance(l=>many?20+l.source.room+l.target.room:34+l.source.r+l.target.r+(big?6:36)).strength(l=>S.mode==='overview'||many?.25/Math.sqrt(Math.min(deg[l.source.i],deg[l.target.i])):.5))
  .force('q',d3.forceManyBody().strength(n=>many?-20-n.room*5:-70-n.r*14).distanceMax(900)).force('c',d3.forceCollide(n=>many?n.room+4:n.r+5)).force('x',d3.forceX().strength(.05)).force('y',d3.forceY().strength(.07)).stop();
 const ticks=many?150:big?260:320;if(many)sim.alphaDecay(1-.001**(1/ticks));
 if(!many){sim.tick(ticks);fit();draw();return}
 // a large graph settles in view, a few steps per frame, so that the page never freezes
 let done=0;moving=true;const kept=S.mode==='overview'&&{version,least:S.least,nodes,links,at};
 const step=()=>{const end=performance.now()+80;do{sim.tick();done++}while(done<ticks&&performance.now()<end);seat();if(moving)fit();if(done<ticks)running=requestAnimationFrame(step);else{moving=false;if(kept)saved=kept}draw()};step()}
function size(){const r=canvas.getBoundingClientRect(),d=devicePixelRatio||1;canvas.width=r.width*d;canvas.height=r.height*d;return r}
// on a phone: how much of the window the drawer covers, and making it small (only the name) or large
const PEEK=92;let fitted='';
const drawer=()=>{const P=$('#panel');return !PHONE.matches||P.hidden?0:P.classList.contains('low')?PEEK:P.offsetHeight};
function low(on){const same=fitted===[cam.k,cam.x,cam.y].join();$('#panel').classList.toggle('low',on);if(!on&&PHONE.matches)legend(false);const g=$('#panel .grip');if(g)g.setAttribute('aria-expanded',String(!on));if(same&&S.view==='graph'){fit();draw()}}
function grip(){let y=null,moved=false;const b=el('button',{className:'grip',type:'button',ariaLabel:t('drawer'),ariaExpanded:String(!$('#panel').classList.contains('low'))});
 b.onpointerdown=e=>{y=e.clientY;moved=false;b.setPointerCapture(e.pointerId)};b.onpointermove=e=>{if(y!==null&&Math.abs(e.clientY-y)>24){low(e.clientY>y);y=null;moved=true}};
 b.onpointerup=b.onpointercancel=()=>{y=null};b.onclick=()=>{if(!moved)low(!$('#panel').classList.contains('low'));moved=false};return b}
function fit(){const r=canvas.getBoundingClientRect();if(!nodes.length||!r.width)return;let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const n of nodes){a=Math.min(a,n.x-n.r);b=Math.max(b,n.x+n.r);c=Math.min(c,n.y-n.r);d=Math.max(d,n.y+n.r)}
 const over=drawer(),h=over?Math.max(160,Math.min(r.height,innerHeight-over-r.top)):r.height;let k=Math.min(1.7,(r.width-90)/(b-a),(h-(over?50:100))/(d-c));
 // on a phone the whole graph would be too small for any name: it fills the height, at zoom .2 or more, and its sides are off the screen
 if(PHONE.matches&&S.mode==='overview'&&nodes.length>MANY)k=Math.max(k,(h-24)/(d-c),.2);
 cam={k,x:r.width/2-k*(a+b)/2,y:h/2-k*(c+d)/2};fitted=[cam.k,cam.x,cam.y].join()}

// ---------------------------------------------------------------- drawing
const curve=l=>{const{source:s,target:e}=l,dx=e.x-s.x,dy=e.y-s.y;return[(s.x+e.x)/2-dy*.14,(s.y+e.y)/2+dx*.14]};
const bez=(l,c,u)=>{const v=1-u;return[v*v*l.source.x+2*v*u*c[0]+u*u*l.target.x,v*v*l.source.y+2*v*u*c[1]+u*u*l.target.y]};
function trace(n,r){const ty=D.people[n.i][TYPE];if(ty===1){r*=1.2;ctx.moveTo(n.x,n.y-r);ctx.lineTo(n.x+r,n.y);ctx.lineTo(n.x,n.y+r);ctx.lineTo(n.x-r,n.y);ctx.closePath()}else if(ty===2)ctx.rect(n.x-r*.88,n.y-r*.88,r*1.76,r*1.76);else{ctx.moveTo(n.x+r,n.y);ctx.arc(n.x,n.y,r,0,7)}}
const DENSE=1500;   // more than this in view: drawn together, without arrowheads and dashes, which would not be visible anyway
const LINES_FROM=.6,BIG=10;   // below this zoom, about where the smallest circles get their names, a dense overview has only the lines of at least BIG letters
function onlyBig(){return S.mode==='overview'&&links.length>DENSE&&cam.k<LINES_FROM}
function draw(){const d=devicePixelRatio||1,w=canvas.width/d,h=canvas.height/d;ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);ctx.setTransform(d*cam.k,0,0,d*cam.k,d*cam.x,d*cam.y);
 const hot=hover&&hover.i!==undefined?hover:null,lit=new Set(hot?[hot.i,...adj[hot.i].keys()]:[]);
 const[x0,y0]=world(0,0),[x1,y1]=world(w,h),inView=l=>{const a=l.source,b=l.target,m=.14*(Math.abs(a.x-b.x)+Math.abs(a.y-b.y));return Math.max(a.x,b.x)+m>x0&&Math.min(a.x,b.x)-m<x1&&Math.max(a.y,b.y)+m>y0&&Math.min(a.y,b.y)-m<y1};
 const calm=links.length>220;const few=!S.lines||onlyBig();let seen=links.filter(few?l=>S.lines&&l.p.n>=BIG||hot&&(l.source===hot||l.target===hot):inView);
 if(!few&&seen.length>DENSE){const inside=n=>n.x>x0&&n.x<x1&&n.y>y0&&n.y<y1;seen=seen.filter(l=>inside(l.source)||inside(l.target));   // lines only passing through would cover the rest
  ctx.globalAlpha=hot?.08:.3;ctx.strokeStyle='#8d8d8d';ctx.lineWidth=1.1/Math.sqrt(cam.k);
  for(let i=0;i<seen.length;i+=5){ctx.beginPath();for(const l of seen.slice(i,i+5)){ctx.moveTo(l.source.x,l.source.y);ctx.quadraticCurveTo(...curve(l),l.target.x,l.target.y)}ctx.stroke()}
  seen=seen.filter(l=>hot?l.source===hot||l.target===hot:hover===l)}
 for(const l of seen){const on=hot?l.source===hot||l.target===hot:hover===l,c=curve(l),len=Math.hypot(l.target.x-l.source.x,l.target.y-l.source.y)||1,wide=.7+Math.log2(1+l.p.n)*.42;
  ctx.globalAlpha=on?1:hot?.12:calm&&!few?.4:.65;ctx.strokeStyle=ctx.fillStyle=on?'#efefef':'#8d8d8d';ctx.lineWidth=wide/Math.sqrt(cam.k);
  const head=5+wide*1.6,stop=Math.max(.5,1-(l.target.r+2)/len),tip=bez(l,c,stop),back=bez(l,c,Math.max(0,stop-head/len)),begin=bez(l,c,0);
  ctx.setLineDash(l.p.sure?[]:[5,5]);ctx.beginPath();ctx.moveTo(...begin);const m=[l.source.x+(c[0]-l.source.x)*stop,l.source.y+(c[1]-l.source.y)*stop];ctx.quadraticCurveTo(...m,...back);ctx.stroke();ctx.setLineDash([]);
  const an=Math.atan2(tip[1]-back[1],tip[0]-back[0]);ctx.beginPath();ctx.moveTo(...tip);ctx.lineTo(tip[0]-head*Math.cos(an-.42),tip[1]-head*Math.sin(an-.42));ctx.lineTo(tip[0]-head*Math.cos(an+.42),tip[1]-head*Math.sin(an+.42));ctx.fill()}
 const near=nodes.filter(n=>n.x+n.r*1.2>x0&&n.x-n.r*1.2<x1&&n.y+n.r*1.2>y0&&n.y-n.r*1.2<y1),crowd=near.length>DENSE;
 if(crowd)for(const dim of hot?[true,false]:[false])for(let ty=0;ty<4;ty++){ctx.globalAlpha=dim?.25:1;ctx.fillStyle=COL[ty];ctx.beginPath();for(const n of near)if(D.people[n.i][TYPE]===ty&&(!!hot&&!lit.has(n.i))===dim)trace(n,n.r);ctx.fill()}
 else for(const n of near){ctx.globalAlpha=hot&&!lit.has(n.i)?.25:1;ctx.beginPath();trace(n,n.r);ctx.fillStyle=COL[D.people[n.i][TYPE]];ctx.fill();ctx.lineWidth=2/cam.k;ctx.strokeStyle=n.i===S.focus?'#fff':'#191919';ctx.stroke()}
 // labels: most connected first, skipped when they would overlap
 ctx.setTransform(d,0,0,d,0,0);ctx.textAlign='center';ctx.lineJoin='round';const boxes=[];
 const order=new Set([at.get(S.focus),hot,...(hot?nodes.filter(n=>lit.has(n.i)):[]),...nodes].filter(Boolean)),many=nodes.length>MANY;let tried=0;
 for(const n of order){const x=n.x*cam.k+cam.x,y=(n.y+n.r)*cam.k+cam.y+14;if(x<-60||y<-20||x>w+60||y>h+30)continue;const main=n===hot||n.i===S.focus;if(many&&!main&&!(hot&&lit.has(n.i))&&n.r*cam.k<3.5)continue;if(++tried>600)break;const fs=main?14:n.r>12?13:12;ctx.font=(main||n.r>12?'600 ':'')+fs+'px "Segoe UI",system-ui,sans-serif';
  let s=pretty(n.i);if(s.length>30)s=s.slice(0,29)+'…';if(D.people[n.i][BARE])s+=` (${t('bare')})`;const tw=ctx.measureText(s).width/2+3,b=[x-tw,y-fs,x+tw,y+4];if(!main&&boxes.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]))continue;boxes.push(b);
  ctx.globalAlpha=hot&&!lit.has(n.i)?.3:1;ctx.lineWidth=3.5;ctx.strokeStyle='#191919';ctx.strokeText(s,x,y);ctx.fillStyle='#efefef';ctx.fillText(s,x,y)}
 ctx.globalAlpha=1}

// ---------------------------------------------------------------- pointer
const world=(x,y)=>[(x-cam.x)/cam.k,(y-cam.y)/cam.k];
function pick(x,y){const[u,v]=world(x,y);let best=null,bd=1e9;for(const n of nodes){const q=Math.hypot(n.x-u,n.y-v)-n.r;if(q<bd){bd=q;best=n}}const few=onlyBig(),close=bd*cam.k<7?best:null;if(!S.lines||close&&bd*cam.k<(few?1:7))return close;best=null;   // among crowded circles a line would never be hit otherwise
 bd=6/cam.k;
 for(const l of links){if(few&&l.p.n<BIG)continue;const a=l.source,b=l.target,m=bd+.14*(Math.abs(a.x-b.x)+Math.abs(a.y-b.y));if(u<Math.min(a.x,b.x)-m||u>Math.max(a.x,b.x)+m||v<Math.min(a.y,b.y)-m||v>Math.max(a.y,b.y)+m)continue;const c=curve(l);for(let i=1;i<20;i++){const p=bez(l,c,i/20),q=Math.hypot(p[0]-u,p[1]-v);if(q<bd){bd=q;best=l}}}return best||close}
const years=l=>{let a=9999,b=0;for(const i of l){const e=D.entries[i];if(e[Y1]&&!(e[FLAGS]&F.date)){a=Math.min(a,e[Y1]);b=Math.max(b,e[Y2]||e[Y1])}}return b?a===b?''+a:`${a}–${b}`:''};
function tip(x,y){const b=$('#tip');if(!hover){b.hidden=true;return}b.replaceChildren();if(hover.i!==undefined){b.append(el('strong',{},pretty(hover.i),tag(hover.i)),el('div',{className:'soft',textContent:`${num(deg[hover.i])} ${t('contacts')}`+(D.people[hover.i][DESC]?' · '+D.people[hover.i][DESC]:'')}))}
 else{const p=hover.p;b.append(el('strong',{},pretty(p.a),tag(p.a),' → ',pretty(p.b),tag(p.b)),el('div',{className:'soft',textContent:[p.n?`${num(p.n)} ${lettersWord(p.n)}`:t('noCount'),years(p.list)].filter(Boolean).join(' · ')}))}
 b.hidden=false;const r=$('#stage').getBoundingClientRect();b.style.left=Math.min(x+14,r.width-b.offsetWidth-8)+'px';y+=canvas.offsetTop;b.style.top=Math.max(6,Math.min(y+14,r.height-b.offsetHeight-8))+'px'}
const ptr=new Map();let moved=0,held=null,pinch=0;const pos=e=>{const r=canvas.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
canvas.onpointerdown=e=>{info(false);if(PHONE.matches&&!$('#legend-body').hidden){legend(false);return}   // a tap beside the open drawer only closes it
 const p=pos(e);canvas.setPointerCapture(e.pointerId);ptr.set(e.pointerId,p);moved=0;held=ptr.size===1?pick(...p):null;pinch=0};
// only a mouse can move a circle: up close, a finger always lands on one and could never move the view
canvas.onpointermove=e=>{const p=pos(e),o=ptr.get(e.pointerId);if(!o){const h=pick(...p);if(h!==hover){hover=h;canvas.classList.toggle('hit',!!h);draw()}tip(...p);return}
 const dx=p[0]-o[0],dy=p[1]-o[1];ptr.set(e.pointerId,p);if(ptr.size===2){const[a,b]=[...ptr.values()],q=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(q/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=q;moved=99;return}
 moved+=Math.abs(dx)+Math.abs(dy);if(moved<5)return;if(held&&held.i!==undefined&&e.pointerType==='mouse'){for(const n of[held,...(held.leaves||[])]){n.x+=dx/cam.k;n.y+=dy/cam.k}}else{moving=false;cam.x+=dx;cam.y+=dy}$('#tip').hidden=true;draw()};
canvas.onpointerup=canvas.onpointercancel=e=>{ptr.delete(e.pointerId);pinch=0;if(e.type==='pointerup'&&moved<5&&held){if(held.i!==undefined)go(held.i);else go(held.p.a)}held=null};
canvas.onpointerleave=()=>{if(hover){hover=null;draw()}$('#tip').hidden=true};
function zoom(f,x,y){moving=false;const k=Math.max(.03,Math.min(6,cam.k*f));cam.x=x-(x-cam.x)*k/cam.k;cam.y=y-(y-cam.y)*k/cam.k;cam.k=k;draw()}
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0014),...pos(e))},{passive:false});
canvas.onkeydown=e=>{const m={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];if(m){cam.x+=m[0];cam.y+=m[1];draw();e.preventDefault()}else if(e.key==='+'||e.key==='=')mid(1.3);else if(e.key==='-')mid(1/1.3)};
const mid=f=>{const r=canvas.getBoundingClientRect();zoom(f,r.width/2,r.height/2)};
$('#z-in').onclick=()=>mid(1.35);$('#z-out').onclick=()=>mid(1/1.35);$('#z-fit').onclick=()=>{fit();draw()};

// ---------------------------------------------------------------- side panel
const mark=()=>el('span',{className:'q',textContent:' [?]'});
function detail(e){const m=el('div',{className:'m'}),parts=[];const c=e[COUNT];parts.push(c===null?[t('noCount')]:[e[UNIT]?`${num(c)} ${e[UNIT]}`:`${num(c)} ${lettersWord(c)}`,e[FLAGS]&F.count]);
 if(e[DATE])parts.push([e[DATE]==='bez dat.'?t('undated'):e[DATE],e[FLAGS]&F.date]);if(e[SHELF])parts.push([e[SHELF],e[FLAGS]&F.shelf]);
 parts.forEach(([x,q],i)=>{if(i)m.append(' · ');m.append(x);if(q)m.append(mark())});return m}
function item(e,me){const out=e[A]===me,o=out?e[B]:e[A],known=e[KIND]===0;
 const who=known?el('button',{className:'who',onclick:()=>go(o)},listed(o),tag(o),e[FLAGS]&F.unsure?mark():null):el('span',{className:'who',textContent:e[KIND]===1&&o<0?t('unknown')+(e[TEXT]?`: ${e[TEXT]}`:''):e[KIND]===2?`${t('summaryLine')}: ${e[TEXT]}`:e[KIND]===3?`${t('unread')}: ${e[TEXT]}`:o>=0?pretty(o):t('unknown')});
 const dir=out?t('sent'):t('received');return el('li',{},el('span',{className:'d',title:dir,role:'img',ariaLabel:dir,textContent:out?'→':'←'}),who,detail(e),el('a',{href:cardUrl(e),target:'_blank',rel:'noopener',title:t('cardTitle'),textContent:t('card')+' ↗'}))}
function switchOn(unsure){S.types.fill(1);for(const c of document.querySelectorAll('[data-type]'))c.checked=true;if(unsure)$('#unsure').checked=S.unsure=true;refresh()}
function panel(){const P=$('#panel');P.replaceChildren();
 if(S.focus<0)return;
 const i=S.focus,p=D.people[i],all=mine[i].map(x=>D.entries[x]),real=all.filter(e=>e[KIND]===0&&passes(e)),rest=all.filter(e=>e[KIND]!==0),hidden=S.unsure?0:all.filter(e=>e[KIND]===0&&typesOn(e)&&e[FLAGS]&F.unsure).length,byType=all.filter(e=>e[KIND]===0&&!typesOn(e)).length;
 let sent=0,got=0;for(const q of pairs.values()){if(q.a===i)sent+=q.n;if(q.b===i)got+=q.n}
 P.append(el('div',{className:'top'},grip(),el('button',{className:'x',type:'button',title:t('back'),ariaLabel:t('back'),textContent:'×',onclick:home}),el('h2',{},listed(i),tag(i))),el('p',{className:'soft',textContent:[t('type'+p[TYPE]),p[DESC],years(mine[i].filter(x=>passes(D.entries[x])))].filter(Boolean).join(' · ')}));
 if(p[BARE])P.append(el('p',{className:'small soft',textContent:t('bareNote')}));
 if(p[NAMESAKE])P.append(el('p',{className:'small soft',textContent:t('namesake')}));
 P.append(el('div',{className:'tot'},...[[deg[i],'contacts'],[sent,'sent'],[got,'received']].map(([n,k])=>el('div',{className:'soft small'},el('b',{style:'color:#efefef',textContent:num(n)}),t(k)))));
 if(byType)P.append(el('p',{className:'small'},t('hiddenType')(num(byType))+' ',el('button',{style:'padding:2px 8px',textContent:t('showThem'),onclick:()=>switchOn(false)})));
 if(hidden)P.append(el('p',{className:'small'},t('hiddenHere')(num(hidden))+' ',el('button',{style:'padding:2px 8px',textContent:t('showThem'),onclick:()=>{$('#unsure').checked=S.unsure=true;refresh()}})));
 const o=e=>e[A]===i?e[B]:e[A],cmp={count:(a,b)=>(b[COUNT]||0)-(a[COUNT]||0),year:(a,b)=>(a[Y1]||9999)-(b[Y1]||9999),name:(a,b)=>D.people[o(a)][NAME].localeCompare(D.people[o(b)][NAME],'hr')}[S.sort];real.sort(cmp);
 const sort=el('select',{ariaLabel:t('sort'),onchange:()=>{S.sort=sort.value;panel()}},...[['count','byCount'],['year','byYear'],['name','byName']].map(([v,k])=>el('option',{value:v,textContent:t(k),selected:S.sort===v})));
 P.append(el('h3',{textContent:`${t('entries')} (${num(real.length)})`}));if(!real.length)P.append(el('p',{className:'soft',textContent:t('noEntries')}));else P.append(el('div',{className:'row',style:'margin:4px 0 8px'},sort));
 P.append(el('ul',{className:'items'},...real.slice(0,S.shown).map(e=>item(e,i))));
 if(real.length>S.shown)P.append(el('div',{className:'row'},el('button',{textContent:t('more')(Math.min(200,real.length-S.shown)),onclick:()=>{S.shown+=200;const y=P.scrollTop;panel();P.scrollTop=y}})));
 if(rest.length)P.append(el('h3',{textContent:`${t('other')} (${num(rest.length)})`}),el('ul',{className:'items'},...rest.slice(0,200).map(e=>item(e,i))));
 if(p[SPELL].length)P.append(el('h3',{textContent:t('spell')}),el('p',{className:'small soft',textContent:p[SPELL].join(' · ')}));
 if(real.length)P.append(el('p',{className:'small soft',textContent:t('both')}))}

// ---------------------------------------------------------------- list view
// pages on a wide screen; a phone has "show more" instead, as scrolling is easier there than small buttons
const PAGE=100;
function pager(total){const last=Math.ceil(total/PAGE)-1,p=S.page,nums=[...new Set([0,p-2,p-1,p,p+1,p+2,last])].filter(n=>n>=0&&n<=last);
 const to=n=>()=>{S.page=n;table();$('#table').scrollTop=0;$('#table .pages .on').focus({preventScroll:true})};
 return el('nav',{className:'pages',ariaLabel:t('pages')},el('button',{type:'button',disabled:p===0,textContent:'← '+t('prev'),onclick:to(p-1)}),
  ...nums.flatMap((n,i)=>[i&&n-nums[i-1]>1?el('span',{className:'soft',textContent:'…'}):null,el('button',{type:'button',className:n===p?'on':'',ariaCurrent:n===p?'page':null,ariaLabel:`${t('page')} ${n+1}`,textContent:num(n+1),onclick:to(n)})]).filter(Boolean),
  el('button',{type:'button',disabled:p===last,textContent:t('next')+' →',onclick:to(p+1)}),
  el('span',{className:'soft small range',textContent:t('range')(num(p*PAGE+1),num(Math.min(total,(p+1)*PAGE)),num(total))}))}
function table(){const box=$('#table');const rows=[...deg.keys()].filter(i=>deg[i]).map(i=>({i,deg:deg[i],sent:0,got:0,a:9999,b:0})),by=new Map(rows.map(r=>[r.i,r]));
 for(const p of pairs.values()){by.get(p.a).sent+=p.n;by.get(p.b).got+=p.n;for(const x of p.list){const e=D.entries[x];if(e[Y1]&&!(e[FLAGS]&F.date))for(const j of[p.a,p.b]){const r=by.get(j);r.a=Math.min(r.a,e[Y1]);r.b=Math.max(r.b,e[Y2]||e[Y1])}}}
 S.page=Math.max(0,Math.min(S.page,Math.ceil(rows.length/PAGE)-1));
 const k=S.tsort;rows.sort((x,y)=>k==='name'?D.people[x.i][NAME].localeCompare(D.people[y.i][NAME],'hr'):k==='a'?x.a-y.a:y[k]-x[k]||x.i-y.i);
 const th=(key,label,cls='')=>el('th',{className:cls,ariaSort:S.tsort===key?(key==='name'||key==='a'?'ascending':'descending'):'none'},key?el('button',{textContent:label+(S.tsort===key?' ↓':''),onclick:()=>{S.tsort=key;S.page=0;table()}}):label);
 box.replaceChildren(el('table',{},el('thead',{},el('tr',{},th('name',t('nm')),th('',t('kind'),'hide'),th('deg',t('contacts'),'n'),th('sent',t('sent'),'n'),th('got',t('received'),'n'),th('a',t('years'),'hide'))),
  el('tbody',{},...(PHONE.matches?rows.slice(0,S.tshown):rows.slice(S.page*PAGE,(S.page+1)*PAGE)).map(r=>el('tr',{},el('td',{},el('button',{onclick:()=>go(r.i)},listed(r.i),tag(r.i))),el('td',{className:'soft hide',textContent:t('type'+D.people[r.i][TYPE])}),...[r.deg,r.sent,r.got].map(n=>el('td',{className:'n',textContent:num(n)})),el('td',{className:'soft hide',textContent:r.b?r.a===r.b?r.a:`${r.a}–${r.b}`:''}))))));
 if(left())box.prepend(el('p',{className:'small note'},left().trim()+' ',el('button',{style:'padding:2px 8px',textContent:t('allOn'),onclick:()=>switchOn(true)})));
 if(!PHONE.matches){if(rows.length>PAGE)box.append(pager(rows.length))}
 else if(rows.length>S.tshown)box.append(el('div',{className:'row'},el('button',{textContent:t('more')(num(Math.min(500,rows.length-S.tshown))),onclick:()=>{S.tshown+=500;table()}})))}

// ---------------------------------------------------------------- search
let hits=[],sel=0;const Q=$('#q'),H=$('#hits');
function find(){const w=fold(Q.value).split(/[\s,]+/).filter(Boolean);hits=[];if(w.length){for(let i=0;i<N;i++)if(w.every(x=>search[i].includes(x)))hits.push(i);const first=fold(Q.value.trim());const score=i=>(fold(D.people[i][NAME]).startsWith(first)?1e6:0)+deg[i]*100+mine[i].length;hits.sort((a,b)=>score(b)-score(a));hits=hits.slice(0,12)}sel=0;
 H.replaceChildren(...hits.map((i,n)=>el('li',{role:'option',id:'h'+n,ariaSelected:n===sel?'true':'false',onpointerdown:e=>{e.preventDefault();take(i)}},listed(i),tag(i),el('small',{textContent:[`${num(mine[i].length)} ${S.lang==='hr'?'zapisa':mine[i].length===1?'record':'records'}`,D.people[i][DESC]].filter(Boolean).join(' · ')}))),...(w.length&&!hits.length?[el('li',{textContent:t('none')})]:[]));
 H.hidden=!w.length;Q.setAttribute('aria-expanded',String(!H.hidden))}
function take(i){H.hidden=true;Q.value='';Q.blur();go(i)}
Q.oninput=find;Q.onblur=()=>{H.hidden=true};Q.onfocus=()=>{if(Q.value)find()};
Q.onkeydown=e=>{if(e.key==='Enter'&&hits.length){take(hits[sel]);e.preventDefault()}else if(e.key==='Escape')H.hidden=true;else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+hits.length)%(hits.length||1);[...H.children].forEach((c,n)=>c.setAttribute('aria-selected',String(n===sel)));Q.setAttribute('aria-activedescendant','h'+sel)}};

// ---------------------------------------------------------------- navigation
const write=()=>{const h=new URLSearchParams();if(S.view==='list')h.set('v','popis');if(S.focus>=0)h.set('p',D.people[S.focus][KEY]);h.set('l',S.lang);const s='#'+h;if(location.hash!==s)history.pushState(null,'',s)};
// a person is opened with all connections, so the slider goes to "all"; the overview gets its own step back
const slider=k=>{S.least=k;$('#least').value=STEPS.indexOf(k)};
function choosePerson(i){if(S.mode==='overview')S.before=S.least;S.mode='focus';S.focus=i;slider(0);$('#panel').classList.remove('low');if(PHONE.matches)legend(false)}
function overview(){if(S.mode==='focus')slider(S.before);S.mode='overview';S.focus=-1}
function go(i){S.shown=80;choosePerson(i);if(PHONE.matches&&S.view==='graph')scrollTo(0,0);hover=null;$('#tip').hidden=true;layout();panel();write();$('#panel').scrollTop=0}
function home(){overview();hover=null;$('#tip').hidden=true;layout();panel();write()}
function view(v){S.view=v;title();$('#stage').hidden=v!=='graph';$('#table').hidden=v!=='list';$('#v-graph').classList.toggle('on',v==='graph');$('#v-list').classList.toggle('on',v==='list');for(const b of['graph','list'])$('#v-'+b).setAttribute('aria-current',v===b?'page':'false');if(v==='list')table();else{size();fit();draw()}}
function refresh(){refilter();layout();panel();if(S.view==='list')table()}
const title=()=>{document.title=(S.view==='list'?t('list')+' · ':'')+t('title')};
function words(){document.documentElement.lang=S.lang;$('#b-about').href='about.html#l='+S.lang;title();for(const e of document.querySelectorAll('[data-t]'))e.textContent=t(e.dataset.t);Q.placeholder=t('search');Q.setAttribute('aria-label',t('search'));canvas.setAttribute('aria-label',t('canvas'));canvas.setAttribute('role','img');$('#b-info').ariaLabel=t('info');$('#z-in').ariaLabel=t('zoomin');$('#z-out').ariaLabel=t('zoomout');for(const l of['hr','en']){$('#l-'+l).classList.toggle('on',S.lang===l);$('#l-'+l).setAttribute('aria-pressed',String(S.lang===l))}}
function language(l){S.lang=l;words();$('#caption').textContent='';choose();panel();if(S.view==='list')table();write()}
function read(){const h=new URLSearchParams(location.hash.slice(1));if(T[h.get('l')])S.lang=h.get('l');S.view=h.get('v')==='popis'?'list':'graph';const i=byKey.get(h.get('p'));if(i!==undefined)choosePerson(i);else overview()}
$('#home').onclick=()=>{view('graph');home()};$('#v-graph').onclick=()=>{view('graph');write()};$('#v-list').onclick=()=>{view('list');write()};$('#l-hr').onclick=()=>language('hr');$('#l-en').onclick=()=>language('en');
for(const c of document.querySelectorAll('[data-type]'))c.onchange=()=>{S.types[+c.dataset.type]=+c.checked;refresh()};$('#least').oninput=e=>{S.least=STEPS[+e.target.value];hover=null;layout()};
// pointing at the button shows the text; a click keeps it open, which is the only way on a touch screen
const info=on=>{$('#caption').classList.toggle('open',on);$('#b-info').setAttribute('aria-expanded',String(on))};
$('#b-info').onclick=()=>info(!$('#caption').classList.contains('open'));
const legend=on=>{$('#legend-body').hidden=!on;$('#b-legend').setAttribute('aria-expanded',String(on))};legend(!PHONE.matches);
$('#b-legend').onclick=()=>{legend($('#legend-body').hidden);if(PHONE.matches&&S.focus>=0&&!$('#legend-body').hidden)low(true)};   // no room for two open drawers
$('#lines').onchange=e=>{S.lines=e.target.checked;hover=null;choose();draw()};   // the person pointed at keeps their lines
$('#unsure').onchange=e=>{S.unsure=e.target.checked;refresh()};
// a phone also reports a resize when its address bar slides away; the graph must not jump then
PHONE.onchange=()=>{if(S.view==='list')table()};
onresize=()=>{const d=devicePixelRatio||1;if(S.view==='graph'&&(Math.abs(canvas.width-canvas.clientWidth*d)>1||Math.abs(canvas.height-canvas.clientHeight*d)>1)){size();fit();draw()}};onpopstate=()=>{read();words();view(S.view);layout();panel()};
read();words();$('#legend').hidden=false;$('#loading').remove();refilter();size();view(S.view);layout();panel();
