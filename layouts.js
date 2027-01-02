'use strict';
// Two more arrangements of the main graph: by time (#r=vrijeme) and circles around a person (#r=krugovi, with c= for the person in the
// middle when nobody's panel is open). Loaded after app.js, whose functions choose, layout, arrange, draw, tip, read, more, words and
// view it replaces; the usual arrangement calls the originals. In the circles n.hidden = the people counted in the number on a circle.
const L={centre:-1,open:new Set(),info:null,least:0};
const KINDS=['','zvijezda','krugovi','vrijeme'];S.r='';   // the star is the usual arrangement with S.star; its address is the s in i=3333s, as in older links
const kindNow=()=>S.r||(S.star?'zvijezda':'');
Object.assign(T.hr,{r_:'Uobičajeno',r_zvijezda:'Zvijezda',s_zvijezda:'Deset najpovezanijih na vrhovima, ostali između onih s kojima su se dopisivali. Pokažite na vrh: brojevi kažu koliko dopisnika dijeli s ostalima.',shared:n=>`zajednički: ${n}`,r_vrijeme:'Kroz vrijeme',r_krugovi:'Krugovi oko osobe',arrangement:'Raspored grafa',arrangementShort:'Raspored grafa',
 s_vrijeme:'Osobe su poredane slijeva nadesno po srednjoj godini svojih pisama.',s_krugovi:'U sredini je odabrana osoba, oko nje njezini dopisnici, pa njihovi. Kliknite nekoga ili ga potražite.',
 hiddenHere:n=>`Nije prikazano: ${n}. Kliknite broj da ih otvorite.`,shownHere:n=>`Otvoreno: ${n}. Kliknite − da ih ponovno sklopite u broj.`,year:y=>`srednja godina: ${y}`,noYear:n=>`Bez pouzdane godine (${n})`,ring:(k,n)=>`${k}. krug: ${n}`,
 c_vrijeme:(a,b,c)=>`Prikazano: ${a}. Računaju se samo pouzdano datirani zapisi. Visina ne znači ništa, osim što su povezani bliže. Bez pouzdane godine: ${c}, izdvojeni sa strane. Ostali (${b}) imaju premalo veza. Razdoblje prije 1780. stisnuto je.`,
 c_krugovi:(n,s,h,f,o)=>`${n}. Prikazano: ${s}. U brojevima na krugovima, jer ne vode dalje: ${h}. Dalje od trećeg kruga: ${f}. Nepovezano s tom osobom: ${o}. Svatko visi o onome s kim ima najviše pisama u krugu bliže sredini.`});
Object.assign(T.en,{r_:'Usual',r_zvijezda:'Star',s_zvijezda:'The ten best connected on the points, the others between those they wrote with. Point at one: the numbers say how many correspondents it shares with the others.',shared:n=>`shared: ${n}`,r_vrijeme:'By time',r_krugovi:'Circles around a person',arrangement:'Arrangement of the graph',arrangementShort:'Arrangement',
 s_vrijeme:'People stand from left to right by the middle year of their letters.',s_krugovi:'The chosen person is in the middle, their correspondents around them, then theirs. Click or search for somebody.',
 hiddenHere:n=>`Not shown: ${n}. Click the number to open them.`,shownHere:n=>`Shown: ${n}. Click − to fold them back into the number.`,year:y=>`middle year: ${y}`,noYear:n=>`Without a reliable year (${n})`,ring:(k,n)=>`Circle ${k}: ${n}`,
 c_vrijeme:(a,b,c)=>`Shown: ${a}. Only reliably dated records count. Height means nothing, except that connected people are closer. Without a reliable year: ${c}, set apart. The others (${b}) have too few connections. The time before 1780 is squeezed.`,
 c_krugovi:(n,s,h,f,o)=>`${n}. Shown: ${s}. In the numbers on the circles, because they lead no further: ${h}. Beyond the third circle: ${f}. Not connected with this person: ${o}. Everybody hangs on the one with whom they have most letters in the circle nearer the middle.`});
const old={choose,layout,arrange,draw,tip,read,words,view,lone:{hr:T.hr.lone,en:T.en.lone}};
const own=()=>S.r&&(S.mode==='overview'||S.r==='krugovi');   // a chosen person has the usual picture, except in the circles
const large=i=>4+Math.min(60,Math.sqrt(deg[i])*1.5);
const letters2=(a,b)=>[pairs.get(a*N+b),pairs.get(b*N+a)].filter(Boolean),tie=(a,b)=>adj[a].get(b)||0;

// ---------------------------------------------------------------- who is shown
const middle=(()=>{let v=-1,m;return i=>{if(v!==version){v=version;m=new Map()}if(!m.has(i)){const l=mine[i].map(x=>D.entries[x]).filter(e=>passes(e)&&dated(e)).map(e=>(e[Y1]+(e[Y2]||e[Y1]))/2).sort((a,b)=>a-b),k=l.length>>1;m.set(i,l.length?l.length%2?l[k]:(l[k-1]+l[k])/2:null)}return m.get(i)}})();
const everybody=()=>[...deg.keys()].filter(i=>deg[i]);
function choose2(){const all=everybody(),k=S.least;$('.least').hidden=S.r!=='vrijeme';
 if(S.r==='vrijeme'){const word=t('leastOver')(k),ids=all.filter(i=>deg[i]>k),none=ids.filter(i=>middle(i)===null);$('#least-now').textContent=`${word} (${num(ids.length)})`;$('#least').setAttribute('aria-valuetext',word);$('#ticks').replaceChildren(...STEPS.map(x=>el('span',{className:x===k?'on':'',textContent:x?'>'+x:t('leastAll')})));
  L.info={ids,none,total:all.length};$('#caption').textContent=t('c_vrijeme')(num(ids.length),num(all.length-ids.length),num(none.length))+left()}
 else{const o=L.info=circles(all);$('#caption').textContent=t('c_krugovi')(pretty(L.centre),num(o.ids.length),num(o.counted),num(o.far),num(o.apart))+left()}
 return new Set()}

// ---------------------------------------------------------------- places
const SQUEEZE=1780,YEAR=11,EARLY_YEAR=1.3,scale=y=>(y-SQUEEZE)*(y<SQUEEZE?EARLY_YEAR:YEAR);
function connect(){links=[];for(const n of nodes)for(const j of adj[n.i].keys())if(at.has(j)){const p=pairs.get(n.i*N+j);if(p)links.push({source:n,target:at.get(j),p})}}
const node=(i,q)=>{const n={i,q,r:q,room:q};at.set(i,n);return n};
let before={};   // the last places by time, for coming back to them
// a simulation in view, a few steps per frame, or at once
function settle(sim,ticks,take,quick){if(quick){sim.tick(ticks);take(true);return}let done=0;moving=true;sim.alphaDecay(1-.001**(1/ticks));
 const next=()=>{const end=performance.now()+110;do{sim.tick();done++}while(done<ticks&&performance.now()<end);take(done>=ticks);if(moving)fit();if(done<ticks)running=requestAnimationFrame(next);else moving=false;draw()};next()}
const show=past=>{fit();if(past.size)glide(past);else draw()};
function layout2(){if(arrive)arrive();cancelAnimationFrame(running);moving=false;const past=new Map(nodes.map(n=>[n.i,[n.x*cam.k+cam.x,n.y*cam.k+cam.y,n.r*cam.k]]));
 if($('#panel').hidden&&S.focus>=0&&innerWidth<1100)legend(false);$('#panel').hidden=S.focus<0;size();
 if(S.r==='vrijeme'&&!S.least)slider(1);   // one connection places nobody in time better than their only correspondent does
 if(S.r==='krugovi')L.centre=S.focus>=0?S.focus:L.centre>=0&&deg[L.centre]?L.centre:everybody().reduce((a,b)=>deg[b]>deg[a]?b:a,0);
 choose();saved=null;whole=false;rest=[];hover=null;at=new Map();nodes=[];links=[];
 if(S.r==='krugovi'){radial(L.info);arrange(true);show(past)}else byTime(past)}

// by time: the year gives the place from left to right; the height is from site/positions.js, from the last time, or worked out
function byTime(past){const stamp=[version,S.least].join('|');nodes=L.info.ids.map(i=>node(i,large(i))).sort((a,b)=>b.q-a.q||a.i-b.i);core=[...nodes];seats(1,true);connect();
 const body=new Map(core.map(n=>[n,{n,i:n.i,r:n.q,room:n.room}])),bodies=[...body.values()],ties=links.map(l=>({source:body.get(l.source),target:body.get(l.target)})),cd=new Map(bodies.map(b=>[b,0]));for(const l of ties){cd.set(l.source,cd.get(l.source)+1);cd.set(l.target,cd.get(l.target)+1)}
 const put=done=>{for(const b of bodies){b.n.bx=b.x;b.n.by=b.y}arrange(done);if(done)before={stamp,at:new Map(core.map(n=>[n.i,[n.bx,n.by]]))}};
 const dated=[],none=[];for(const b of bodies){const y=middle(b.i);if(y===null)none.push(b);else{b.year=scale(y);b.fx=b.x=scale(y+((b.i*.618034)%1-.5)*.9);b.y=((b.i*.7548)%1-.5)*500;dated.push(b)}}
 const x0=Math.min(...dated.map(b=>b.x));none.forEach((b,k)=>{const q=11*Math.sqrt(k);b.fx=b.x=x0+90+q*Math.cos(k*2.4);b.fy=b.y=-430+q*Math.sin(k*2.4)});rest=none.map(b=>b.n);
 if(before.stamp===stamp){for(const b of bodies)[b.x,b.y]=before.at.get(b.i);put(true);show(past);return}
 const made=S.least===1&&!MAKING&&typeof PLACES!=='undefined'&&PLACES.time;
 if(made){const lost=[];for(const b of dated){const p=made[D.people[b.i][KEY]];if(!p){lost.push(b);continue}b.y=p[1];b.known=true;if(Math.abs(p[0]-b.year)<=YEAR)b.fx=b.x=p[0]}   // another middle year: the height stays, the year is the new one
  for(const b of lost){const l=[...adj[b.i].keys()].map(j=>at.get(j)).filter(Boolean).map(n=>body.get(n)).filter(o=>o.known);if(l.length)b.y=l.reduce((s,o)=>s+o.y,0)/l.length+14}
  if(lost.length||!S.unsure||!S.types.every(Boolean)){for(const b of bodies)b.ty=b.y;d3.forceSimulation(bodies).force('c',d3.forceCollide(b=>b.room+4).iterations(2)).force('y',d3.forceY(b=>b.ty).strength(.05)).stop().tick(25)}
  put(true);show(past);return}
 let sim=d3.forceSimulation(bodies).force('l',d3.forceLink(ties).distance(l=>18+l.source.room+l.target.room).strength(l=>.35/Math.sqrt(Math.min(cd.get(l.source),cd.get(l.target)))))
  .force('q',d3.forceManyBody().strength(b=>-12-b.room*2).distanceMax(200)).force('c',d3.forceCollide(b=>b.room+4.5).iterations(2)).force('y',d3.forceY().strength(.05)).stop();
 const quick=MAKING||bodies.length<700;
 if(MAKING){sim.tick(110);for(const b of bodies)b.ty=b.y;d3.forceSimulation(bodies).alphaDecay(.008).force('c',d3.forceCollide(b=>b.room+2.5).iterations(4)).force('y',d3.forceY(b=>b.ty).strength(.01)).stop().tick(450);put(true);show(past)}   // time enough here to part circles that cover each other
 else{settle(sim,110,put,quick);if(quick)show(past)}
 if(MAKING){$('#places')?.remove();document.body.append(el('script',{type:'application/json',id:'places',textContent:JSON.stringify(Object.fromEntries(dated.map(b=>[D.people[b.i][KEY],[Math.round(b.x),Math.round(b.y)]])))}))}}

// the circles around a person. Who is in which circle, on whom they hang (most letters), who is only counted
const WHOLE=60;   // a circle with at most so many people is shown whole
function circles(all){const c=L.centre,level=new Map([[c,0]]),up=new Map(),rows=[[c]];
 for(;;){const next=[];for(const i of rows.at(-1))for(const j of adj[i].keys())if(!level.has(j)){level.set(j,rows.length);next.push(j)}if(!next.length)break;rows.push(next)}
 const kids=new Map();for(let d=1;d<Math.min(rows.length,5);d++)for(const j of rows[d]){let b=-1;for(const i of adj[j].keys())if(level.get(i)===d-1&&(b<0||tie(j,i)>tie(j,b)||tie(j,i)===tie(j,b)&&deg[i]>deg[b]))b=i;up.set(j,b);if(!kids.has(b))kids.set(b,[]);kids.get(b).push(j)}
 const ids=[c],is=new Set(ids),hidden=new Map(),rings=[[c]];let counted=0;
 for(let d=1;d<=3&&d<rows.length;d++){const ring=[];for(const j of rows[d]){const b=up.get(j);if(!is.has(b))continue;if(rows[d].length<=WHOLE||d<3&&kids.has(j)||L.open.has(b)){ring.push(j)}else{if(!hidden.has(b))hidden.set(b,[]);hidden.get(b).push(j);counted++}}
  // in the third circle only those of an opened person, or all when they are few
  for(const j of ring){ids.push(j);is.add(j)}rings.push(ring)}
 const far=rows.slice(4).reduce((s,r)=>s+r.length,0);return{ids,is,hidden,up,kids,rings,sizes:rows.map(r=>r.length),counted,far,apart:all.length-level.size,total:all.length,level}}
function radial({ids,is,hidden,up,kids,rings,sizes,level}){for(const i of ids)nodes.push(node(i,level.get(i)?4+Math.min(44,Math.max(Math.sqrt(deg[i])*.6,Math.sqrt((hidden.get(i)||[]).length)*1.5)):16+Math.min(36,Math.sqrt(deg[i])*1.4)));for(const n of nodes){n.hidden=hidden.get(n.i)||[];n.count=n.hidden.length||(L.open.has(n.i)?(kids.get(n.i)||[]).length:0)}
 const child=new Map(nodes.map(n=>[n.i,(kids.get(n.i)||[]).filter(j=>is.has(j)).sort((a,b)=>tie(n.i,b)-tie(n.i,a)||a-b)]));
 let R=[0,190,360,500];const need=()=>{const a=new Map(),f=i=>{const d=level.get(i),s=child.get(i).reduce((s,j)=>s+f(j),0),v=d?Math.max(s,(2*at.get(i).q+5)/R[d]):s;a.set(i,v);return v};return[f(L.centre),a]};
 let[sum,a]=need();if(sum>2*Math.PI){R=R.map(r=>r*sum/2/Math.PI);[sum,a]=need();for(let k=0;k<20&&sum>2*Math.PI;k++){R=R.map(r=>r*1.03);[sum,a]=need()}}
 const spread=(i,from,to)=>{const d=level.get(i),n=at.get(i),m=(from+to)/2;n.bx=R[d]*Math.cos(m-Math.PI/2);n.by=R[d]*Math.sin(m-Math.PI/2);const l=child.get(i),s=l.reduce((s,j)=>s+a.get(j),0)||1;let x=from;for(const j of l){const w=(to-from)*a.get(j)/s;spread(j,x,x+w);x+=w}};spread(L.centre,0,2*Math.PI);
 S.rings=rings.map((r,d)=>[r.length?R[d]:0,sizes[d]]);links=[];for(const i of ids)if(up.has(i))for(const p of letters2(i,up.get(i)))links.push({source:at.get(p.a),target:at.get(p.b),p});core=[...nodes]}

// from the base places to the screen, by the sliders and with circles moved by hand
function arrange2(settled){const wide=spread(),big=SIZE[step(1)];for(const n of nodes)n.r=4+(n.q-4)*big;seats(wide,wide===1&&big===1);
 for(const n of core){const p=n.pin||{x:n.bx,y:n.by};n.x=p.x*wide;n.y=p.y*wide}
 if(settled&&(wide<1||big>1)&&S.r==='vrijeme'){for(const n of core){n.vx=n.vy=0;n.fx=n.x;if(n.pin)n.fy=n.y}d3.forceSimulation(core).force('c',d3.forceCollide(n=>n.room+3).iterations(2)).stop().tick(30);for(const n of core)delete n.fx,delete n.fy}
 for(const n of nodes)if(n.hub){n.x=n.hub.x+(n.pin?n.pin.x*wide:n.dx);n.y=n.hub.y+(n.pin?n.pin.y*wide:n.dy)}arranged=S.look.slice(0,2).join()}

// ---------------------------------------------------------------- drawing: under the graph and over it
let badges=[];
const font=(s,w='')=>`${w} ${s}px "Segoe UI",system-ui,sans-serif`;
function under(){const d=devicePixelRatio||1,w=canvas.width/d,h=canvas.height/d,wide=spread();ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-over';
 if(S.r==='vrijeme'){ctx.setTransform(d,0,0,d,0,0);ctx.lineWidth=1;for(const y of years2()){const x=scale(y)*wide*cam.k+cam.x;if(x<0||x>w)continue;ctx.strokeStyle=y===SQUEEZE?paint.squeeze:paint.grid;ctx.setLineDash(y===SQUEEZE?[4,4]:[]);ctx.beginPath();ctx.moveTo(x,24);ctx.lineTo(x,h);ctx.stroke()}}
 ctx.setTransform(d*cam.k,0,0,d*cam.k,d*cam.x,d*cam.y);
 if(S.r==='krugovi'){ctx.strokeStyle=paint.ring;ctx.lineWidth=1/cam.k;for(const[r]of S.rings.slice(1)){if(!r)continue;ctx.beginPath();ctx.arc(0,0,r*wide,0,7);ctx.stroke()}}
 ctx.restore()}
const years2=()=>{const per=YEAR*spread()*cam.k,every=[1,2,5,10,20,50].find(k=>k*per>44)||100,l=[];for(let y=1500;y<SQUEEZE;y+=[10,20,50,100].find(k=>k*EARLY_YEAR*spread()*cam.k>44)||200)l.push(y);l.push(SQUEEZE);for(let y=Math.ceil((SQUEEZE+1)/every)*every;y<1980;y+=every)l.push(y);return l};
function over(){const d=devicePixelRatio||1,w=canvas.width/d;ctx.save();ctx.setTransform(d,0,0,d,0,0);ctx.globalAlpha=1;ctx.textAlign='center';badges=[];
 if(S.r!=='vrijeme')for(const n of nodes){if(!n.count)continue;const x=n.x*cam.k+cam.x,y=n.y*cam.k+cam.y,R=n.r*cam.k;if(x<-R||y<-R||x>w+R||y>canvas.height/d+R)continue;const shut=!n.hidden.length,s=shut?'−':num(n.count);ctx.globalAlpha=hover&&hover.i!==undefined&&hover!==n&&!adj[hover.i].has(n.i)?.3:1;
  if(!shut&&R>4.5){ctx.strokeStyle=paint.badgeRing;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x,y,R+2,0,7);ctx.stroke()}
  const fs=Math.min(14,Math.max(10,R*.6));ctx.font=font(fs,'600');const half=ctx.measureText(s).width/2+5;if(half>R*1.05+1&&!shut)continue;
  ctx.fillStyle=paint.badge;ctx.beginPath();ctx.roundRect(x-half,y-fs*.68,half*2,fs*1.36,fs*.68);ctx.fill();ctx.fillStyle=paint.badgeInk;ctx.fillText(s,x,y+fs*.36);badges.push([x-half,y-fs*.7,x+half,y+fs*.7,n])}
 ctx.globalAlpha=1;
 // a large circle never goes without its name: over small circles, or in its own middle, but not over another name or a number
 const has=new Set(written.map(b=>b[4]));for(const n of nodes){const R=n.r*cam.k;if(R<11||S.look[2]===1)continue;const s=pretty(n.i),x=n.x*cam.k+cam.x,y=n.y*cam.k+cam.y;if(has.has(s)||has.has(s.slice(0,29)+'…')||x<0||y<0||x>w||y>canvas.height/d)continue;ctx.font=font(13);const m=ctx.measureText(s).width/2;
  const spot=[...(n.count?[]:[[0,4]]),[0,R+14],[0,-R-6],[R+m+4,4],[-R-m-4,4]].map(([a,b])=>[x+a-m,y+b-11,x+a+m,y+b+3,s]).find(b=>![...written,...badges].some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]));if(!spot)continue;
  written.push(spot);ctx.lineWidth=3.5;ctx.lineJoin='round';ctx.strokeStyle=paint.bg;ctx.strokeText(s,(spot[0]+spot[2])/2,spot[3]-3);ctx.fillStyle=paint.ink;ctx.fillText(s,(spot[0]+spot[2])/2,spot[3]-3)}
 if(S.r==='krugovi'){ctx.font=font(12);S.rings.forEach(([r,n],k)=>{if(!r)return;const y=cam.y-r*spread()*cam.k,s=t('ring')(k,num(n)),m=ctx.measureText(s).width/2+6;ctx.fillStyle=paint.bg;ctx.beginPath();ctx.roundRect(cam.x-m,y-9,2*m,18,9);ctx.fill();ctx.strokeStyle=paint.tag;ctx.lineWidth=1;ctx.stroke();ctx.fillStyle=paint.label;ctx.fillText(s,cam.x,y+4)})}
 if(S.r==='vrijeme'){ctx.fillStyle=paint.band;ctx.fillRect(0,0,w,24);ctx.font=font(12);ctx.fillStyle=paint.label;let last=-99;for(const y of years2()){const x=scale(y)*spread()*cam.k+cam.x;if(x<18||x>w-(PHONE.matches?18:60)||x-last<38)continue;last=x;ctx.fillText(y,x,16)}}
 ctx.restore()}

// ---------------------------------------------------------------- in place of the functions of app.js
// the text of the info button begins with what the arrangement shows; the usual one says so itself
choose=function(){const set=own()?choose2():old.choose(),k=kindNow();if(k&&(own()||S.mode==='overview'))$('#caption').prepend(el('span',{className:'lead',textContent:t('s_'+k)+' '}));return set};
arrange=function(s){return own()?arrange2(s):old.arrange(s)};
layout=function(){T[S.lang].lone=own()?T[S.lang].noYear:old.lone[S.lang];if(own())layout2();else{if(L.last)nodes=[];old.layout()}L.last=own()};
draw=function(){if(!own()||!L.info){shares();return}big=S.r==='krugovi'?0:fewest(links.map(l=>l.p.n));guard();written=[];const f=ctx.fillText,z=ctx.strokeText;let skip=false;
 ctx.strokeText=(s,x,y)=>{const m=ctx.measureText(s).width/2;skip=blocks.some(b=>x-m<b[2]&&x+m>b[0]&&y-10<b[3]&&y+3>b[1]);if(!skip){z.call(ctx,s,x,y);written.push([x-m,y-11,x+m,y+3,s])}};ctx.fillText=(s,x,y)=>{if(!skip)f.call(ctx,s,x,y)};
 try{old.draw()}finally{delete ctx.fillText;delete ctx.strokeText}under();over()};
// pointing at a point of the star: each of the other points gets a label with its name and how many correspondents the two have in common
let points={of:null,l:[]};
function shares(){const on=S.star&&S.mode==='overview'&&hover&&hover.i!==undefined&&!arrive&&!moving;if(on&&points.of!==nodes)points={of:nodes,l:tips(nodes.filter(n=>!n.hub))};if(!on||!points.l.includes(hover)){old.draw();return}
 const own=new Set(points.l.filter(n=>n!==hover).map(n=>pretty(n.i))),f=ctx.fillText,z=ctx.strokeText;ctx.fillText=(s,x,y)=>{if(!own.has(s))f.call(ctx,s,x,y)};ctx.strokeText=(s,x,y)=>{if(!own.has(s))z.call(ctx,s,x,y)};try{old.draw()}finally{delete ctx.fillText;delete ctx.strokeText}
 const d=devicePixelRatio||1,w=canvas.width/d,h=canvas.height/d;ctx.save();ctx.setTransform(d,0,0,d,0,0);ctx.globalAlpha=1;ctx.textAlign='center';ctx.font=font(12,'600');
 for(const n of points.l){if(n===hover)continue;let k=0;for(const j of adj[hover.i].keys())k+=adj[n.i].has(j);const s=pretty(n.i)+' · '+t('shared')(num(k)),m=ctx.measureText(s).width/2+8,x=n.x*cam.k+cam.x,y=(n.y-n.r)*cam.k+cam.y-14;if(x<-m||x>w+m||y<-9||y>h+9)continue;
  ctx.fillStyle=paint.share;ctx.strokeStyle=paint.shareEdge;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-m,y-10,2*m,20,10);ctx.fill();ctx.stroke();ctx.fillStyle=paint.shareInk;ctx.fillText(s,x,y+4)}ctx.restore()}
let blocks=[],written=[];   // where no name may stand; the names that were drawn
function guard(){blocks=[];const w=spread(),put=(x,y,a,b)=>blocks.push([x-a,y-b,x+a,y+b]),X=x=>x*cam.k+cam.x,Y=y=>y*cam.k+cam.y;
 for(const n of nodes){const R=n.r*cam.k;if(R>8)put(X(n.x),Y(n.y),R*.85,R*.72)}
 if(S.r==='krugovi')for(const[r,n]of S.rings.slice(1))if(r)put(cam.x,cam.y-r*w*cam.k,52,10);
 if(S.r==='vrijeme')put(canvas.clientWidth/2,12,canvas.clientWidth,12)}
// the small box is only for the arrangement by time; in the others only over a number or "−" on a circle, to say what a click does
tip=function(x,y){old.tip(x,y);if(S.r!=='vrijeme'){const b=$('#tip'),q=own()&&badges.find(c=>x>=c[0]-3&&x<=c[2]+3&&y>=c[1]-3&&y<=c[3]+3);if(!q){b.hidden=true;return}const n=q[4];
  b.replaceChildren(el('strong',{},pretty(n.i)),el('div',{className:'soft',textContent:n.hidden.length?t('hiddenHere')(num(n.hidden.length)):t('shownHere')(num(n.count))}));b.hidden=false;
  const r=$('#stage').getBoundingClientRect();b.style.left=Math.min(x+canvas.offsetLeft+14,r.width-b.offsetWidth-8)+'px';b.style.top=Math.max(6,Math.min(y+canvas.offsetTop+14,r.height-b.offsetHeight-8))+'px';return}
 if(!own()||!hover||hover.i===undefined)return;const b=$('#tip');if(hover.hidden&&hover.hidden.length)b.append(el('div',{className:'soft',textContent:t('hiddenHere')(num(hover.hidden.length))}));if(S.r==='vrijeme'&&middle(hover.i)!==null)b.append(el('div',{className:'soft',textContent:t('year')(Math.round(middle(hover.i)))}))};
// "by time" starts at more than one connection; the other arrangements get their own step of the slider back
function kind(r){if(r===S.r)return;const least=S.mode==='overview'?S.least:S.before,put=k=>{if(S.mode==='overview')slider(k);else S.before=k};if(r==='vrijeme'){L.least=least;put(Math.max(1,least))}else if(S.r==='vrijeme')put(L.least);S.r=r;L.open.clear()}
read=function(){old.read();const h=new URLSearchParams(location.hash.slice(1)),r=h.get('r')||'';S.star=/^[1-5]{4}s$/.test(h.get('i')||'');kind(['vrijeme','krugovi'].includes(r)?r:'');L.centre=byKey.get(h.get('c'))??-1;bar()};
more=function(h){if(!S.r)return;h.set('r',S.r);if(S.r==='krugovi'&&S.focus<0&&L.centre>=0)h.set('c',D.people[L.centre][KEY])};
words=function(){old.words();bar()};
view=function(v){$('#kinds').hidden=v!=='graph';old.view(v)};
function pickKind(r){if(r===kindNow())return;S.star=r==='zvijezda';kind(S.star?'':r);bar();$('#tip').hidden=true;hover=null;layout();panel();looks();write()}
// on a phone a bar like that of the legend, with the list to choose from lying invisible over it (style.css); elsewhere tabs
function bar(){const b=$('#kinds');b.replaceChildren(PHONE.matches?el('div',{className:'pick'},el('b',{'aria-hidden':'true',textContent:t('arrangementShort')}),el('span',{'aria-hidden':'true',textContent:t('r_'+kindNow())}),el('select',{ariaLabel:t('arrangement'),onchange:e=>pickKind(e.target.value)},...KINDS.map(k=>el('option',{value:k,textContent:t('r_'+k),selected:k===kindNow()})))):el('div',{className:'kinds',role:'group',ariaLabel:t('arrangement')},...KINDS.map(k=>el('button',{type:'button',className:k===kindNow()?'on':'',ariaPressed:String(k===kindNow()),textContent:t('r_'+k),onclick:()=>pickKind(k)}))))}
// a number is pressed, not the circle under it
let pressed=null;const badge=e=>{if(!own()||e.target!==canvas)return null;const[x,y]=pos(e),b=badges.find(b=>x>=b[0]-3&&x<=b[2]+3&&y>=b[1]-3&&y<=b[3]+3);return b?b[4]:null};
$('#stage').addEventListener('pointerdown',e=>{pressed=badge(e);if(pressed)e.stopPropagation()},true);
$('#stage').addEventListener('pointerup',e=>{if(!pressed)return;const n=badge(e);e.stopPropagation();if(n===pressed){L.open.has(n.i)?L.open.delete(n.i):L.open.add(n.i);$('#tip').hidden=true;layout()}pressed=null},true);
PHONE.addEventListener('change',bar);
