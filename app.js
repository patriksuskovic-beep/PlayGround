const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const ui = {
  wood: document.querySelector('#wood-count'), tools: [...document.querySelectorAll('.tool')],
  speech: document.querySelector('#speech-text'), toast: document.querySelector('#toast'),
  undo: document.querySelector('#undo-button'), finish: document.querySelector('#finish-button'),
  progress: document.querySelector('#progress-fill'), progressLabel: document.querySelector('#progress-label'),
  goals: [...document.querySelectorAll('.goal')], celebration: document.querySelector('#celebration'),
  modal: document.querySelector('#help-modal')
};
const state = { mode: 'level', level: 1, wood: 8, startingWood: 8, tool: 'timber', pieces: [], pointer: null, hover: null, completed: false, toastTimer: 0, time: 0, sceneH: 620 };
const buildZone = { left: 690, right: 1190, top: 110 };
const resourceCost = { timber: 1, vine: 0, roof: 2, nest: 1, light: 0 };
const goalState = { foundation: false, cozy: false, glow: false };
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const rand = (n) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(320, Math.round(rect.width * dpr));
  const h = Math.max(180, Math.round(rect.height * dpr));
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  state.sceneH = h / w * 1280;
}
new ResizeObserver(resizeCanvas).observe(canvas);
window.addEventListener('resize', resizeCanvas);

function roundedRect(x, y, w, h, r, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}
function ellipse(x,y,rx,ry,color) { ctx.fillStyle=color; ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2); ctx.fill(); }
function cloud(x,y,s=1) {
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle='#f8fff1'; ctx.globalAlpha=.76;
  ctx.beginPath();ctx.ellipse(0,0,36,13,0,0,Math.PI*2);ctx.ellipse(-17,-8,17,15,0,0,Math.PI*2);ctx.ellipse(3,-13,20,19,0,0,Math.PI*2);ctx.ellipse(22,-6,17,13,0,0,Math.PI*2);ctx.fill();ctx.restore();
}
function leaf(x,y,r,rot,color='#77a96c') {
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-r,0);ctx.quadraticCurveTo(-r*.12,-r*.8,r,0);ctx.quadraticCurveTo(0,r*.8,-r,0);ctx.fill();ctx.strokeStyle='#ffffff44';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-r*.78,0);ctx.quadraticCurveTo(0,0,r*.78,0);ctx.stroke();ctx.restore();
}
function flower(x,y,scale=1,color='#f5c35a') {
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.strokeStyle='#5c8c54';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,8);ctx.quadraticCurveTo(-3,-2,0,-12);ctx.stroke();
  ctx.fillStyle='#6f9b5b';ctx.beginPath();ctx.ellipse(-4,1,5,2, -.4,0,Math.PI*2);ctx.fill();
  for(let i=0;i<5;i++){const a=i*Math.PI*2/5;ellipse(Math.cos(a)*5,-12+Math.sin(a)*5,3.4,3.4,color)}ellipse(0,-12,2.5,2.5,'#ef9361');ctx.restore();
}
function drawTree(x,y,s=1) {
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  // friendly old tree, with a broad fork and soft hand-painted canopy
  ctx.fillStyle='#8f623d';ctx.beginPath();ctx.moveTo(-22,0);ctx.quadraticCurveTo(-13,-86,-17,-188);ctx.quadraticCurveTo(-35,-233,-76,-248);ctx.quadraticCurveTo(-25,-255,-7,-218);ctx.quadraticCurveTo(-3,-274,19,-291);ctx.quadraticCurveTo(10,-237,8,-202);ctx.quadraticCurveTo(39,-247,71,-244);ctx.quadraticCurveTo(34,-216,22,-188);ctx.quadraticCurveTo(27,-85,34,0);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#bd8c59';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(4,-4);ctx.quadraticCurveTo(-3,-104,4,-174);ctx.quadraticCurveTo(12,-207,42,-229);ctx.stroke();
  ctx.strokeStyle='#765337';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-12,-14);ctx.quadraticCurveTo(-3,-82,-10,-134);ctx.moveTo(20,-43);ctx.quadraticCurveTo(12,-97,18,-139);ctx.stroke();
  const blobs=[[-50,-252,54,'#72a464'],[8,-278,64,'#82b570'],[61,-246,49,'#78aa66'],[-18,-220,57,'#98bf78'],[46,-209,47,'#8ab773'],[-72,-219,38,'#83af6d']];
  blobs.forEach(([bx,by,r,c])=>ellipse(bx,by,r,r*.78,c));
  [[-49,-260,14,-.4],[10,-293,15,.5],[58,-251,15,-.3],[-7,-231,18,.3],[40,-214,12,.7],[-68,-222,12,-.8]].forEach(([a,b,r,t],i)=>leaf(a,b,r,t,i%2?'#a9cb7e':'#9ac278'));
  // tree knot
  ellipse(1,-88,6,9,'#704c34'); ellipse(0,-88,2,4,'#b5804e');
  ctx.restore();
}
function drawBush(x,y,s=1,color='#83af71') {
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ellipse(-23,0,24,23,color);ellipse(0,-9,30,31,color);ellipse(28,1,23,21,color);
  [[-18,-11,9,-.4],[5,-25,10,.4],[24,-8,8,.6]].forEach(([a,b,r,t])=>leaf(a,b,r,t,'#a4c87b'));ctx.restore();
}
function drawDino(x,ground,scale,color,belly,spikes,phase=0,variant=0) {
  const bob=Math.sin(state.time*2.5+phase)*2;
  ctx.save();ctx.translate(x,ground+bob);ctx.scale(scale,scale);
  // shadow and wiggly tail
  ellipse(1,0,43,8,'#4a684635');
  ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-20,-40);ctx.quadraticCurveTo(-54,-48,-73,-65+Math.sin(state.time*3+phase)*3);ctx.quadraticCurveTo(-52,-66,-37,-56);ctx.quadraticCurveTo(-48,-77,-38,-94);ctx.quadraticCurveTo(-26,-84,-25,-65);ctx.quadraticCurveTo(-20,-81,-5,-88);ctx.quadraticCurveTo(26,-84,34,-59);ctx.quadraticCurveTo(41,-42,33,-12);ctx.quadraticCurveTo(28,-3,12,-5);ctx.lineTo(-17,-5);ctx.quadraticCurveTo(-30,-13,-20,-40);ctx.fill();
  // belly patch
  ctx.fillStyle=belly;ctx.beginPath();ctx.ellipse(2,-35,19,29,-.08,0,Math.PI*2);ctx.fill();
  // leg far and near
  roundedRect(-15,-20,15,19,7,color);roundedRect(12,-19,15,20,7,color);ellipse(-8,-2,12,5,'#38614b');ellipse(20,-2,12,5,'#38614b');
  // neck and head
  ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(7,-52);ctx.quadraticCurveTo(11,-79,21,-92);ctx.quadraticCurveTo(31,-105,48,-98);ctx.quadraticCurveTo(61,-93,60,-78);ctx.quadraticCurveTo(76,-73,72,-63);ctx.quadraticCurveTo(68,-56,51,-59);ctx.lineTo(34,-53);ctx.closePath();ctx.fill();
  // cheek and muzzle
  ellipse(57,-70,13,8,belly);ellipse(67,-69,2,1.4,'#466255');ellipse(62,-68,1.4,1.2,'#466255');
  // spikes
  ctx.fillStyle=spikes;for(let i=0;i<4;i++){const sx=-22+i*12,sy=-78+(i%2)*6;ctx.beginPath();ctx.moveTo(sx-6,sy+11);ctx.quadraticCurveTo(sx-2,sy-1,sx+3,sy-8);ctx.quadraticCurveTo(sx+8,sy+2,sx+8,sy+11);ctx.fill();}
  // eye, brow, freckles
  ellipse(45,-84,7.5,8,'#fffbed');ellipse(47,-84,3.4,4.5,'#30483e');ellipse(48,-86,1.2,1.5,'white');
  ctx.strokeStyle='#365343';ctx.lineWidth=2;ctx.beginPath();ctx.arc(45,-91,7,Math.PI*1.12,Math.PI*1.85);ctx.stroke();
  if(variant===1){ // little builder cap
    ctx.fillStyle='#edaa53';ctx.beginPath();ctx.ellipse(42,-100,19,7,-.1,Math.PI,Math.PI*2);ctx.lineTo(60,-99);ctx.quadraticCurveTo(44,-94,26,-97);ctx.fill();roundedRect(36,-105,15,4,2,'#f1bd61');
  } else if(variant===2){ // leaf bandana
    ctx.strokeStyle='#e48a6a';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(26,-94);ctx.quadraticCurveTo(43,-103,59,-91);ctx.stroke();
  }
  // tiny arms
  ctx.strokeStyle=color;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(28,-50);ctx.quadraticCurveTo(42,-45,43,-53);ctx.stroke();
  ctx.restore();
}
function drawBackground(h) {
  const night=state.mode==='level'&&state.level===3;
  const bridge=state.mode==='level'&&state.level===2;
  const sandbox=state.mode==='sandbox';
  const palette=night
    ?{sky:['#182b52','#414b77','#8793a0'],far:'#536b83',trees:['#35566b','#416a6b'],hill1:'#628078',hill2:'#51775f',hill3:'#42694f'}
    :bridge
      ?{sky:['#86d4d0','#b1e4c0','#d1eab0'],far:'#83b99a',trees:['#539b83','#66aa79'],hill1:'#a7d58e',hill2:'#70b879',hill3:'#559e69'}
      :sandbox
        ?{sky:['#f5c3a0','#f7dfae','#d5e9b6'],far:'#a8c98b',trees:['#86bd8c','#9bc579'],hill1:'#d0d78a',hill2:'#a8c873',hill3:'#81b46a'}
        :{sky:['#b9e4dc','#e1efcf','#dce9bd'],far:'#a9ce9d',trees:['#86b58c','#8fbd91'],hill1:'#c1dca6',hill2:'#89b873',hill3:'#78a966'};
  const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,palette.sky[0]);sky.addColorStop(.68,palette.sky[1]);sky.addColorStop(1,palette.sky[2]);ctx.fillStyle=sky;ctx.fillRect(0,0,1280,h);
  if(night){
    for(let i=0;i<48;i++){const x=(i*263+49)%1280,y=22+rand(i+181)*Math.max(90,h*.43);ellipse(x,y,1.4+rand(i+55)*1.4,1.4+rand(i+55)*1.4,'#fff1c2')}
    ellipse(1088,82,42,42,'#ffe9a6');ellipse(1105,70,38,38,'#34466a');
  }else if(sandbox){
    // Soft pastel rings make sandbox feel playful without hiding the build area.
    ctx.globalAlpha=.22;ctx.strokeStyle='#fff7d9';ctx.lineWidth=14;ctx.beginPath();ctx.arc(1085,155,88,Math.PI*1.08,Math.PI*1.91);ctx.stroke();ctx.globalAlpha=1;
    ellipse(1088,82,37,37,'#f1a960');ellipse(1088,82,28,28,'#ffe39a');
  }else{
    ellipse(1088,82,37,37,bridge?'#f3d477':'#f7cf73');ellipse(1088,82,28,28,bridge?'#fff0a1':'#ffe29a');
  }
  if(!night){cloud(206+Math.sin(state.time*.12)*8,92,.9);cloud(575+Math.sin(state.time*.09)*9,143,.66);cloud(894+Math.sin(state.time*.1)*7,73,.7)}
  ctx.fillStyle=palette.far;ctx.beginPath();ctx.moveTo(0,h-168);ctx.quadraticCurveTo(171,h-305,350,h-190);ctx.quadraticCurveTo(542,h-316,720,h-171);ctx.quadraticCurveTo(929,h-285,1110,h-181);ctx.quadraticCurveTo(1205,h-226,1280,h-167);ctx.lineTo(1280,h);ctx.lineTo(0,h);ctx.fill();
  for(let i=0;i<18;i++){const x=i*83-25,ht=70+rand(i+4)*85;ctx.fillStyle=palette.trees[i%2];ctx.beginPath();ctx.moveTo(x-52,h-125);ctx.lineTo(x,h-125-ht);ctx.lineTo(x+58,h-125);ctx.closePath();ctx.fill()}
  ctx.fillStyle=palette.hill1;ctx.beginPath();ctx.moveTo(0,h-128);ctx.quadraticCurveTo(190,h-195,370,h-123);ctx.quadraticCurveTo(608,h-214,796,h-124);ctx.quadraticCurveTo(1017,h-211,1280,h-109);ctx.lineTo(1280,h);ctx.lineTo(0,h);ctx.fill();
  ctx.fillStyle=palette.hill2;ctx.beginPath();ctx.moveTo(0,h-102);ctx.quadraticCurveTo(182,h-166,350,h-111);ctx.quadraticCurveTo(524,h-159,700,h-109);ctx.quadraticCurveTo(1000,h-150,1280,h-90);ctx.lineTo(1280,h);ctx.lineTo(0,h);ctx.fill();
  ctx.fillStyle=palette.hill3;ctx.beginPath();ctx.moveTo(0,h-68);ctx.quadraticCurveTo(220,h-118,420,h-66);ctx.quadraticCurveTo(736,h-110,927,h-59);ctx.quadraticCurveTo(1110,h-104,1280,h-61);ctx.lineTo(1280,h);ctx.lineTo(0,h);ctx.fill();
  if(bridge){
    // A tiny rope bridge in the distant canopy marks this level's hideout setting.
    ctx.strokeStyle='#795b55';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(620,h-188);ctx.quadraticCurveTo(808,h-145,1010,h-188);ctx.stroke();
    ctx.strokeStyle='#d5aa70';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(620,h-198);ctx.quadraticCurveTo(808,h-157,1010,h-198);ctx.stroke();
    for(let i=0;i<9;i++){const x=644+i*43,y=h-191+Math.sin(i/8*Math.PI)*34;ctx.beginPath();ctx.moveTo(x,y-12);ctx.lineTo(x,y+8);ctx.stroke()}
  }
  for(let i=0;i<36;i++){const x=(i*137+31)%1280,y=h-133+rand(i+10)*39;flower(x,y,night?.35:.42,night?(i%3?'#c8d6a0':'#e5b789'):i%3?'#f2d276':'#f2a58a')}
}

function drawGround(h) {
  const gy=h-56;
  ctx.fillStyle='#956a44';ctx.beginPath();ctx.moveTo(0,gy);ctx.quadraticCurveTo(270,gy-8,495,gy);ctx.quadraticCurveTo(825,gy-8,1000,gy);ctx.quadraticCurveTo(1140,gy-6,1280,gy-1);ctx.lineTo(1280,h);ctx.lineTo(0,h);ctx.fill();
  ctx.fillStyle='#78a95f';ctx.beginPath();ctx.moveTo(0,gy-13);ctx.quadraticCurveTo(230,gy-25,455,gy-13);ctx.quadraticCurveTo(795,gy-21,1000,gy-11);ctx.quadraticCurveTo(1160,gy-18,1280,gy-10);ctx.lineTo(1280,gy+6);ctx.quadraticCurveTo(820,gy-2,0,gy+4);ctx.closePath();ctx.fill();
  // little pebbles, grass tufts and weeds
  for(let i=0;i<45;i++){
    const x=(i*113+53)%1280;
    if(x>680&&x<1190)continue;
    const y=gy-13+rand(i+63)*9;
    if(i%4===0){flower(x,y,0.57,i%8?'#f1d06b':'#ed9d7d');continue}
    ctx.strokeStyle=i%3?'#548b51':'#78a75f';ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y+7);ctx.quadraticCurveTo(x-5,y-1,x-6,y-5);ctx.moveTo(x,y+7);ctx.quadraticCurveTo(x+2,y-2,x+7,y-7);ctx.stroke();
  }
  for(let i=0;i<24;i++){const x=(i*67+31)%1280; if(x>680&&x<1190)continue;ellipse(x,gy+10+rand(i+88)*25,2+rand(i)*2,1.4,'#b58b60')}
  return gy;
}
function drawConstructionSite(gy) {
  // clearing and hand-painted chalk guide, never a grid
  ctx.fillStyle='#d9c58e66';ctx.beginPath();ctx.ellipse(941,gy-24,250,29,0,0,Math.PI*2);ctx.fill();
  ctx.setLineDash([3,8]);ctx.strokeStyle='#fff7d477';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(941,gy-27,218,18,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
  // old timber stack
  for(let i=0;i<3;i++){const x=745+i*4,y=gy-23-i*8;ctx.fillStyle=i%2?'#b77e49':'#c68b51';ctx.beginPath();ctx.roundRect(x,y,74,9,5);ctx.fill();ellipse(x+7,y+4,4,4,'#edbd78');}
  // small wheelbarrow and tool sign
  ctx.strokeStyle='#936b49';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(821,gy-23);ctx.lineTo(847,gy-9);ctx.lineTo(866,gy-9);ctx.stroke();ctx.fillStyle='#d28c50';ctx.beginPath();ctx.moveTo(820,gy-23);ctx.lineTo(851,gy-23);ctx.lineTo(847,gy-11);ctx.lineTo(827,gy-11);ctx.closePath();ctx.fill();ellipse(863,gy-7,5,5,'#654e3a');
  // little sign pinned to the ancient tree
  roundedRect(1123,gy-207,77,39,7,'#f4e7bd');roundedRect(1126,gy-204,71,33,5,'#fff7dc');
  ctx.fillStyle='#73855d';ctx.textAlign='center';ctx.font='800 9px Nunito, sans-serif';ctx.fillText('DINO HQ',1161,gy-188);ctx.font='700 7px Nunito, sans-serif';ctx.fillText('UNDER CONSTRUCTION',1161,gy-178);
  ctx.strokeStyle='#af8855';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(1125,gy-186);ctx.lineTo(1109,gy-186);ctx.stroke();
}
function drawBeam(piece) {
  const dx=piece.b.x-piece.a.x,dy=piece.b.y-piece.a.y,len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx);
  ctx.save();ctx.translate(piece.a.x,piece.a.y);ctx.rotate(angle);
  // hand-cut timber is a rounded tapered log, not a square block
  ctx.fillStyle='#a46d3c';ctx.beginPath();ctx.moveTo(0,-7);ctx.quadraticCurveTo(len*.4,-9,len,-6);ctx.quadraticCurveTo(len+7,0,len,6);ctx.quadraticCurveTo(len*.6,9,0,7);ctx.quadraticCurveTo(-6,1,0,-7);ctx.fill();
  ctx.strokeStyle='#d5a56a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(8,-3);ctx.quadraticCurveTo(len*.45,-5,len-5,-2);ctx.stroke();
  ctx.strokeStyle='#805332';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(9,3);ctx.quadraticCurveTo(len*.6,5,len-8,3);ctx.stroke();
  for(const tx of [0,len]){ellipse(tx,0,5,6,'#dca96d');ctx.strokeStyle='#a77343';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(tx,0,2.1,3,0,0,Math.PI*2);ctx.stroke()}
  ctx.restore();
}
function drawVine(piece) {
  const {a,b}=piece,dx=b.x-a.x,dy=b.y-a.y;
  ctx.strokeStyle='#648d50';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo((a.x+b.x)/2+dy*.14,(a.y+b.y)/2-Math.abs(dx)*.15,b.x,b.y);ctx.stroke();
  ctx.strokeStyle='#a6c571';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(a.x,a.y-1);ctx.quadraticCurveTo((a.x+b.x)/2+dy*.14,(a.y+b.y)/2-Math.abs(dx)*.15-2,b.x,b.y-1);ctx.stroke();
  const mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2-Math.abs(dx)*.075};leaf(mid.x-8,mid.y,9,-.6,'#84b667');leaf(mid.x+8,mid.y-3,8,.8,'#9ac875');
}
function drawRoof(piece) {
  const x=piece.x,y=piece.y;ctx.save();ctx.translate(x,y);
  ctx.fillStyle='#56854b';ctx.beginPath();ctx.moveTo(-106,12);ctx.quadraticCurveTo(-85,-5,-62,-32);ctx.quadraticCurveTo(-27,-61,0,-45);ctx.quadraticCurveTo(40,-66,72,-34);ctx.quadraticCurveTo(94,-18,109,9);ctx.quadraticCurveTo(59,-5,35,10);ctx.quadraticCurveTo(7,-1,-20,12);ctx.quadraticCurveTo(-61,-1,-106,12);ctx.fill();
  leaf(-77,-13,34,-.27,'#7ba95c');leaf(-41,-29,34,-.42,'#91bd6c');leaf(0,-31,37,-.08,'#6f9f55');leaf(39,-27,36,.28,'#8bb767');leaf(76,-9,32,.35,'#6a9852');
  ctx.strokeStyle='#d0df91';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-88,5);ctx.quadraticCurveTo(-35,-22,0,-17);ctx.quadraticCurveTo(48,-27,90,4);ctx.stroke();
  ctx.strokeStyle='#a37645';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-83,13);ctx.quadraticCurveTo(0,28,87,12);ctx.stroke();ctx.restore();
}
function drawNest(piece) {
  const {x,y}=piece;ctx.save();ctx.translate(x,y);
  ellipse(0,2,37,11,'#b77b46');
  for(let i=0;i<8;i++){const a=i*Math.PI/7-.3;ctx.strokeStyle=i%2?'#9d633d':'#cf9453';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,33-i%2*4,10,a,Math.PI*.05,Math.PI*.97);ctx.stroke();}
  ellipse(0,-2,22,6,'#edd49c');
  // three pastel eggs
  ellipse(-10,-10,7,10,'#d9a8a1');ellipse(4,-12,7,11,'#a9c78a');ellipse(15,-9,6,9,'#f0c76b');
  ctx.restore();
}
function drawLight(piece) {
  const {x,y}=piece;ctx.save();
  ctx.strokeStyle='#7a8059';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-21);ctx.quadraticCurveTo(x+10,y-5,x,y-1);ctx.stroke();
  ctx.shadowColor='#ffdc77';ctx.shadowBlur=17;ellipse(x,y+8,13,16,'#f8d36f');ctx.shadowBlur=0;
  ctx.fillStyle='#fff1b8';ctx.beginPath();ctx.moveTo(x-8,y+2);ctx.quadraticCurveTo(x-9,y-4,x,y-5);ctx.quadraticCurveTo(x+9,y-4,x+8,y+2);ctx.lineTo(x+6,y+17);ctx.quadraticCurveTo(x,y+21,x-6,y+17);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#8f7951';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-8,y+1);ctx.quadraticCurveTo(x,y-2,x+8,y+1);ctx.moveTo(x-5,y-7);ctx.lineTo(x+5,y-7);ctx.stroke();
  // glow bugs floating in the glass
  for(let i=0;i<3;i++)ellipse(x+(i-1)*4,y+7+(i%2)*5,1.4,1.4,'#e8a843');ctx.restore();
}
function drawPiece(piece) {
  if(piece.type==='timber')drawBeam(piece);
  if(piece.type==='vine')drawVine(piece);
  if(piece.type==='roof')drawRoof(piece);
  if(piece.type==='nest')drawNest(piece);
  if(piece.type==='light')drawLight(piece);
}
function drawPointerPreview() {
  if(!state.hover||!state.pointer||!['timber','vine'].includes(state.tool))return;
  const a=state.pointer.start,b=state.hover;
  ctx.save();ctx.globalAlpha=.65;ctx.setLineDash([6,5]);ctx.strokeStyle=state.tool==='timber'?'#835c35':'#517c49';ctx.lineWidth=state.tool==='timber'?8:4;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.setLineDash([]);ctx.restore();
}
function drawScene() {
  const h=state.sceneH;ctx.setTransform(canvas.width/1280,0,0,canvas.width/1280,0,0);ctx.clearRect(0,0,1280,h);
  drawBackground(h);
  const gy=drawGround(h);
  // soft branchy tree at the far edge of the clearing
  drawBush(28,gy-14,.8,'#68a262');drawBush(1271,gy-22,1.12,'#69a367');drawTree(1111,gy,1.04);
  // tree roots
  ctx.strokeStyle='#895c3c';ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(1102,gy-7);ctx.quadraticCurveTo(1085,gy+1,1063,gy+2);ctx.moveTo(1127,gy-7);ctx.quadraticCurveTo(1140,gy,1159,gy+1);ctx.stroke();
  drawConstructionSite(gy);
  // crew helpers stand around the build site, cheering and offering a hand
  drawDino(270,gy,.94,'#6eae75','#b9d78e','#548d62',.2,0);
  drawDino(433,gy,.81,'#e5a05e','#f3cf8d','#c77a48',1.1,1);
  drawDino(596,gy,.9,'#7593b6','#c1d0dd','#587a9e',2.2,2);
  // ground cover foreground edges
  drawBush(71,gy-2,.56,'#73a465');drawBush(1249,gy-2,.72,'#6d9c61');
  for(const p of state.pieces)drawPiece(p);
  if(state.pointer&&state.pointer.moved)drawPointerPreview();
  // foreground floaty fireflies/petals
  for(let i=0;i<7;i++){const x=(i*191+70+Math.sin(state.time*.7+i)*12)%1280,y=gy-173+Math.sin(state.time*1.1+i*2)*28;ellipse(x,y,2.2,2.2,'#fff1a4');}
  // fine-grained construction area boundary only appears when building is incomplete
  ctx.restore?.();
}
function worldPoint(event) {
  const r=canvas.getBoundingClientRect();
  return {x:(event.clientX-r.left)/r.width*1280,y:(event.clientY-r.top)/r.width*1280};
}
function inBuildZone(p) { return p.x>buildZone.left&&p.x<buildZone.right&&p.y>buildZone.top&&p.y<state.sceneH-52; }
function showToast(message) {
  ui.toast.textContent=message;ui.toast.classList.add('show');clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>ui.toast.classList.remove('show'),1800);
}
function setSpeech(message) { ui.speech.textContent=message; }
function selectTool(name) {
  state.tool=name;
  ui.tools.forEach(b=>{const active=b.dataset.tool===name;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
  canvas.style.cursor=['timber','vine'].includes(name)?'crosshair':'pointer';
  const lines={timber:'Drag to sketch a timber beam.',vine:'A bendy vine makes a lovely handrail.',roof:'Find a sunny spot for your leafy canopy.',nest:'A soft nest is just the thing.',light:'Glowbugs look best near the nest!'};
  setSpeech(lines[name]);
}
function addPiece(piece) {
  const cost=state.mode==='sandbox'?0:resourceCost[piece.type];
  if(state.mode!=='sandbox'&&state.wood<cost){showToast('The wood pile is empty! Try another piece.');setSpeech('We need more wood for that one.');return false;}
  state.wood-=cost;state.pieces.push(piece);updateGame();
  const cheers=['Nice work, team!','That’s looking dino-mite!','A little more leafy magic!','Our hideaway is taking shape!'];
  setSpeech(cheers[state.pieces.length%cheers.length]);return true;
}
function countGoals() {
  let supports=0,platforms=0,vines=0,roof=0,nest=0,lights=0;
  for(const p of state.pieces){
    if(p.type==='timber'){const dx=Math.abs(p.b.x-p.a.x),dy=Math.abs(p.b.y-p.a.y),len=Math.hypot(dx,dy);if(len>45&&dy>dx*1.45)supports++;if(len>65&&dx>dy*1.65)platforms++;}
    if(p.type==='vine')vines++;
    if(p.type==='roof')roof++;if(p.type==='nest')nest++;if(p.type==='light')lights++;
  }
  if(state.mode==='sandbox')return {supports,platforms,vines,roof,nest,lights,foundation:true,cozy:true,glow:true};
  if(state.level===2)return {supports,platforms,vines,roof,nest,lights,foundation:supports>=2&&platforms>=1,cozy:vines>=2&&platforms>=1,glow:nest>=1&&lights>=1};
  if(state.level===3)return {supports,platforms,vines,roof,nest,lights,foundation:supports>=3&&platforms>=2,cozy:roof>=2&&nest>=1,glow:lights>=3};
  return {supports,platforms,vines,roof,nest,lights,foundation:supports>=2&&platforms>=1,cozy:roof>=1&&nest>=1,glow:lights>=2};
}
function updateGame() {
  const goals=countGoals();goalState.foundation=goals.foundation;goalState.cozy=goals.cozy;goalState.glow=goals.glow;
  ui.goals.forEach(el=>el.classList.toggle('done',goalState[el.dataset.goal]));
  const done=state.mode==='sandbox'?3:Object.values(goalState).filter(Boolean).length;
  ui.progress.style.width=`${done/3*100}%`;ui.progressLabel.textContent=state.mode==='sandbox'?'Free build':`${done} / 3`;
  ui.wood.textContent=state.mode==='sandbox'?'∞':state.wood;
  ui.undo.disabled=!state.pieces.length;ui.finish.disabled=state.mode==='sandbox'?false:done<3||state.completed;
  if(done===1&&!state._firstGoal){state._firstGoal=true;setSpeech('A sturdy foundation! Dino-tastic!')}
  if(done===2&&!state._secondGoal){state._secondGoal=true;setSpeech('A nest and a leafy roof—so cozy!')}
  if(done===3&&!state.completed){setSpeech('All that’s left is the big finish!')}
  requestRender();
}
let renderPending=false;
function requestRender(){if(!renderPending){renderPending=true;requestAnimationFrame(()=>{renderPending=false;drawScene();});}}

canvas.addEventListener('pointerdown',event=>{
  event.preventDefault();const p=worldPoint(event);
  if(!inBuildZone(p)){showToast('Build in the sunny clearing on the right!');return;}
  canvas.setPointerCapture(event.pointerId);
  if(state.tool==='timber'||state.tool==='vine')state.pointer={id:event.pointerId,start:p,moved:false};
  else state.pointer={id:event.pointerId,start:p,moved:false,tap:true};
});
canvas.addEventListener('pointermove',event=>{
  const p=worldPoint(event);state.hover=p;
  if(state.pointer&&state.pointer.id===event.pointerId){state.pointer.moved=Math.hypot(p.x-state.pointer.start.x,p.y-state.pointer.start.y)>7;requestRender();}
});
canvas.addEventListener('pointerup',event=>{
  if(!state.pointer||state.pointer.id!==event.pointerId)return;
  const p=worldPoint(event),drag=state.pointer;state.pointer=null;
  if(!inBuildZone(p)){showToast('Keep your building inside the clearing.');requestRender();return;}
  if(drag.tap){
    const piece={type:state.tool,x:p.x,y:p.y};
    if(state.tool==='roof')piece.y=clamp(p.y,135,state.sceneH-135);
    if(state.tool==='nest')piece.y=clamp(p.y,150,state.sceneH-82);
    if(state.tool==='light')piece.y=clamp(p.y,135,state.sceneH-105);
    addPiece(piece);
  }else{
    const distance=Math.hypot(p.x-drag.start.x,p.y-drag.start.y);
    if(distance<42){showToast('Drag a little farther to place a piece.');requestRender();return;}
    if(distance>270){showToast('That’s a dino-sized beam! Try a shorter one.');requestRender();return;}
    const piece={type:state.tool,a:drag.start,b:p};
    const placed=addPiece(piece);
    if(placed&&state.tool==='timber'){
      const dx=Math.abs(p.x-drag.start.x),dy=Math.abs(p.y-drag.start.y);
      if(dy>dx*1.45)setSpeech('Great support! Now add a long platform.');
      else if(dx>dy*1.65)setSpeech('A nice platform! Add two upright supports.');
    }
  }
  requestRender();
});
canvas.addEventListener('pointercancel',()=>{state.pointer=null;requestRender();});
canvas.addEventListener('pointerleave',()=>{if(!state.pointer)state.hover=null;});
ui.tools.forEach(button=>button.addEventListener('click',()=>selectTool(button.dataset.tool)));

const modeConfig={
  1:{wood:8,mission:'Raise the treehouse',hint:'A sturdy perch for the whole crew.',foundation:['Foundation','2 supports + a platform'],cozy:['Make it cozy','Leaf roof + a nest'],glow:['Light the way','Hang 2 glowbug jars']},
  2:{wood:11,mission:'Build the bridge hideout',hint:'Cross the canopy and add a cozy vine bridge.',foundation:['Strong foundation','2 supports + a platform'],cozy:['Vine bridge','2 vines + a platform'],glow:['Move in','Nest + 1 glowbug jar']},
  3:{wood:15,mission:'Raise the moonlit roost',hint:'A grand perch for three lights and two roofs.',foundation:['Grand foundation','3 supports + 2 platforms'],cozy:['Double canopy','2 roofs + a nest'],glow:['Moonlit glow','Hang 3 glowbug jars']}
};

function resetMode(mode,level=1){
  state.mode=mode;state.level=level;state.pieces=[];state.pointer=null;state.hover=null;state.completed=false;state._firstGoal=false;state._secondGoal=false;
  ui.celebration.classList.remove('show');
  if(mode==='sandbox'){
    state.wood=Infinity;state.startingWood=Infinity;
    document.querySelector('#mission-name').textContent='Free-build clearing';
    document.querySelector('#mission-hint').textContent='Unlimited pieces. Build any treehouse you imagine.';
    document.querySelector('#goal-foundation-name').textContent='Create';document.querySelector('#goal-foundation-detail').textContent='Add timber and vines';
    document.querySelector('#goal-cozy-name').textContent='Decorate';document.querySelector('#goal-cozy-detail').textContent='Place roofs and nests';
    document.querySelector('#goal-glow-name').textContent='Celebrate';document.querySelector('#goal-glow-detail').textContent='Finish whenever ready';
  }else{
    const config=modeConfig[level];state.wood=config.wood;state.startingWood=config.wood;
    document.querySelector('#mission-name').textContent=config.mission;document.querySelector('#mission-hint').textContent=config.hint;
    [['foundation','foundation'],['cozy','cozy'],['glow','glow']].forEach(([key,goal])=>{
      document.querySelector(`#goal-${goal}-name`).textContent=config[key][0];document.querySelector(`#goal-${goal}-detail`).textContent=config[key][1];
    });
  }
  document.querySelectorAll('.mode-button').forEach(button=>{
    const active=mode==='sandbox'?button.dataset.mode==='sandbox':button.dataset.mode==='level'&&Number(button.dataset.level)===level;
    button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
  });
  document.querySelector('.scene-tag span:last-child').textContent=mode==='sandbox'?'∞':String(level).padStart(2,'0');
  selectTool('timber');updateGame();setSpeech(mode==='sandbox'?'Welcome to the free-build clearing!':'Let’s tackle this new build!');
}

document.querySelectorAll('.mode-button').forEach(button=>button.addEventListener('click',()=>resetMode(button.dataset.mode,Number(button.dataset.level)||1)));

ui.undo.addEventListener('click',()=>{
  const piece=state.pieces.pop();if(!piece)return;
  if(state.mode!=='sandbox')state.wood+=resourceCost[piece.type];
  updateGame();setSpeech('No worries, we can try that again!');
});
ui.finish.addEventListener('click',()=>{
  if(ui.finish.disabled)return;
  state.completed=true;ui.celebration.classList.add('show');ui.finish.disabled=true;
  setSpeech('We did it! The whole crew can move in!');requestRender();
});
document.querySelector('#celebrate-button').addEventListener('click',()=>ui.celebration.classList.remove('show'));
const openHelp=()=>{ui.modal.hidden=false;document.querySelector('#close-help').focus()};
const closeHelp=()=>{ui.modal.hidden=true;document.querySelector('#help-button').focus()};
document.querySelector('#help-button').addEventListener('click',openHelp);
document.querySelector('#close-help').addEventListener('click',closeHelp);
document.querySelector('#got-it').addEventListener('click',closeHelp);
ui.modal.addEventListener('click',event=>{if(event.target===ui.modal)closeHelp()});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!ui.modal.hidden)closeHelp();
  if(event.ctrlKey&&event.key.toLowerCase()==='z'){event.preventDefault();ui.undo.click()}
  if(ui.modal.hidden){const keys={'1':'timber','2':'vine','3':'roof','4':'nest','5':'light'};if(keys[event.key])selectTool(keys[event.key]);}
});

function frame(now){state.time=now/1000;drawScene();requestAnimationFrame(frame)}
resizeCanvas();selectTool('timber');updateGame();requestAnimationFrame(frame);
