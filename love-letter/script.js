/* ============ EDIT YOUR STUFF HERE ============ */
const CONFIG = {
  music: "assets/over.mp3",   // put any mp3 in assets/ and set the name
  photo: "assets/sadder.jpg",   // your photo / sticker (png, jpg, gif)
  question: "Will you accept my apology?",
  letter: [
    "Hi Bebii,",
   "",
   "I'm sorry for making you feel unseen",
   "and I'm sorry for making you feel unloved",
   "I know how important that means to you.",
   "You Deserve someone who can make you feel",
   "Love, Heard, and Understood,",
   "I know I failed in doing so over the past few months.",
   "But I want you to know how sorry I am,",
   "and that I truly care about what you feel.",
   "I love you bebi in every way possible.",
   "Im sorry baby",
   "",
   "Sincely Your lovie.",
  ]
};
/* ============================================== */
const $ = id => document.getElementById(id);
const music = $("music"); music.src = CONFIG.music; music.volume = .6;
let playing = false;
function setMusic(on){ playing = on; on ? music.play().catch(()=>{}) : music.pause(); $("mute").classList.toggle("off", !on); }
$("mute").onclick = () => setMusic(!playing);
$("ask").textContent = CONFIG.question;
const ph = new Image(); ph.onload = () => $("photo").parentElement.classList.add("has");
ph.src = CONFIG.photo; $("photo").src = CONFIG.photo;

function go(id){ document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === id)); }

// falling hearts
setInterval(() => {
  const h = document.createElement("div"); h.className = "heart";
  h.textContent = ["💗","💕","🌸","💖"][Math.random()*4|0];
  h.style.left = Math.random()*100 + "vw"; h.style.fontSize = 12 + Math.random()*20 + "px";
  h.style.opacity = .35 + Math.random()*.4; h.style.animationDuration = 6 + Math.random()*6 + "s";
  document.body.appendChild(h); setTimeout(() => h.remove(), 12000);
}, 700);

// open envelope
$("openBtn").onclick = () => {
  setMusic(true); $("env").classList.add("open");
  setTimeout(() => document.querySelector(".scene").classList.add("gone"), 2400);
  setTimeout(() => { go("p2"); writeLetter(); }, 3300);
};

// line by line, slow
function writeLetter(){
  const box = $("letter"); box.innerHTML = "";
  const rows = CONFIG.letter.map(t => { const d = document.createElement("div"); d.innerHTML = t || "&nbsp;"; box.appendChild(d); return d; });
  let i = 0;
  (function next(){
    if (i >= rows.length) return setTimeout(() => $("nextBtn").classList.add("show"), 1500);
    rows[i].classList.add("show"); rows[i].scrollIntoView({behavior:"smooth", block:"nearest"});
    const gap = CONFIG.letter[i] ? 2200 : 900; i++; setTimeout(next, gap);
  })();
}
$("nextBtn").onclick = () => go("p3");

// ============ BOUQUET (canvas) ============
const cv = $("cv"), ctx = cv.getContext("2d"); let raf, t0, W, H;
function resize(){ const r = devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W*r; cv.height = H*r; ctx.setTransform(r,0,0,r,0,0); }
addEventListener("resize", resize);
const cols = [[340,78],[345,85],[330,72],[350,90],[335,80],[0,85],[325,70]];
let flowers = [], petals = [];
function build(){
  flowers = cols.map((c,i) => ({a:(i-3)*.2+(Math.random()*.06), len:.42+Math.random()*.2-Math.abs(i-3)*.02, h:c[0], l:c[1], r:.07+Math.random()*.02, ph:Math.random()*6, d:i*.25}));
  flowers.sort((a,b) => Math.abs(b.a)-Math.abs(a.a));
}
function rose(x,y,r,rot,h,l,s){
  for(let k=0;k<4;k++){
    const n=[7,6,5,4][k], rr=r*(1-k*.2);
    for(let j=0;j<n;j++){
      ctx.save(); ctx.translate(x,y); ctx.rotate(rot+j*6.283/n+k*.6); ctx.translate(0,-rr*.45);
      const g = ctx.createRadialGradient(0,-rr*.2,1,0,0,rr*.7);
      g.addColorStop(0,`hsl(${h},85%,${l+10-k*6}%)`); g.addColorStop(1,`hsl(${h},75%,${l-12-k*7}%)`);
      ctx.fillStyle=g; ctx.strokeStyle=`hsla(${h},60%,${l-30}%,.35)`; ctx.lineWidth=1;
      ctx.beginPath(); ctx.ellipse(0,0,rr*.5*s,rr*.58*s,0,0,6.283); ctx.fill(); ctx.stroke(); ctx.restore();
    }
  }
  ctx.fillStyle=`hsl(${h},80%,${l-30}%)`; ctx.beginPath(); ctx.arc(x,y,r*.12*s,0,6.283); ctx.fill();
}
function draw(now){
  const t=(now-t0)/1000; ctx.clearRect(0,0,W,H);
  const bx=W/2, by=H*.97, S=Math.min(H,W*1.5);
  flowers.forEach(f => {
    const g = Math.min(1, Math.max(0,(t-f.d)/2.2)), e = 1-Math.pow(1-g,3);
    const sway = Math.sin(t*1.3+f.ph)*S*.012*(f.len*2);
    const hx = bx+Math.sin(f.a)*S*f.len*e+sway, hy = by-Math.cos(f.a)*S*f.len*e;
    const cx = bx+Math.sin(f.a)*S*f.len*.15, cy = by-S*f.len*.55*e;
    ctx.strokeStyle="#3d8a4f"; ctx.lineWidth=5; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(bx,by); ctx.quadraticCurveTo(cx+sway*.4,cy,hx,hy); ctx.stroke();
    // leaf
    const lx=(bx+hx)/2+sway*.3, ly=(by+hy)/2; ctx.fillStyle="#4fa862"; ctx.beginPath();
    ctx.ellipse(lx+(f.a>0?14:-14),ly,16*e,6*e,f.a>0?-.6:.6,0,6.283); ctx.fill();
    rose(hx,hy,S*f.r*e,Math.sin(t+f.ph)*.08+f.a,f.h,f.l,1);
  });
  // wrap + ribbon
  const e=Math.min(1,t/1.5); ctx.fillStyle="#fff3f7"; ctx.strokeStyle="#ffb6cf"; ctx.lineWidth=3;
  ctx.beginPath(); ctx.moveTo(bx-S*.1,by-S*.13*e); ctx.lineTo(bx+S*.1,by-S*.13*e); ctx.lineTo(bx+S*.045,H); ctx.lineTo(bx-S*.045,H); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle="#e94e86"; ctx.fillRect(bx-S*.08,by-S*.07*e,S*.16,10);
  // falling petals
  if(Math.random()<.12) petals.push({x:Math.random()*W,y:-10,v:.6+Math.random()*1.2,r:Math.random()*6,s:5+Math.random()*7});
  petals.forEach(p=>{p.y+=p.v;p.x+=Math.sin(p.y/30)*.8;p.r+=.02;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle="#ff9fc0cc";ctx.beginPath();ctx.ellipse(0,0,p.s,p.s*.6,0,0,6.283);ctx.fill();ctx.restore();});
  petals=petals.filter(p=>p.y<H+20);
  raf=requestAnimationFrame(draw);
}
$("flowerBtn").onclick = () => { resize(); build(); petals=[]; t0=performance.now(); $("bq").classList.add("show"); raf=requestAnimationFrame(draw); };
$("bqClose").onclick = () => { $("bq").classList.remove("show"); setTimeout(()=>cancelAnimationFrame(raf),1000); };

// ============ NO BUTTON DODGES ============
const no = $("no");
function dodge(){
  no.style.position="fixed"; no.style.zIndex=20;
  const w=no.offsetWidth, h=no.offsetHeight, m=12;
  no.style.left = m + Math.random()*(innerWidth-w-2*m) + "px";
  no.style.top  = m + Math.random()*(innerHeight-h-2*m) + "px";
  no.style.transition = "left .25s, top .25s";
}
no.addEventListener("mouseenter", dodge);
no.addEventListener("touchstart", e => { e.preventDefault(); dodge(); }, {passive:false});
no.addEventListener("click", e => { e.preventDefault(); dodge(); });
document.addEventListener("mousemove", e => {
  if(!$("p3").classList.contains("active")) return;
  const r=no.getBoundingClientRect(), dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height/2);
  if(Math.hypot(dx,dy)<90) dodge();
});

// YES
$("yes").onclick = () => {
  go("p4");
  for(let i=0;i<60;i++) setTimeout(()=>{
    const h=document.createElement("div"); h.className="heart"; h.textContent=["💖","💗","💕","❤️","🌸"][Math.random()*5|0];
    h.style.left=Math.random()*100+"vw"; h.style.fontSize=20+Math.random()*30+"px"; h.style.opacity=1; h.style.zIndex=60;
    h.style.animationDuration=3+Math.random()*4+"s"; document.body.appendChild(h); setTimeout(()=>h.remove(),8000);
  }, i*90);
};
