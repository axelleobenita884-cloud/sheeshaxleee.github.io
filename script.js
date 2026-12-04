/* ============ EDIT YOUR STUFF HERE ============ */
const CONFIG = {
  music: "assets/over.mp3", 
  photo: "assets/sadder.jpg",  
  question: "Will you accept my apology?",
  letter: [
    "Hi Bebii,",
   "",
   "I'm sorry for making you feel unseen",
   "and I'm sorry for making you feel unloved",
   "I know how much that means to you.",
   "",
   "You Deserve someone who can make you feel",
   "Love, Heard, and Understood,",
   "I know I failed in doing so over the past few months.",
   "But I want you to know how sorry I am,",
   "and that I truly care about what you feel.",
   "",
   "I love you bebi in every way possible.",
   "Im sorry baby",
   "",
   "Sincely your lovie.",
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

// ============ BLOOMING FLOWER SURPRISE (CSS) ============
$("flowerBtn").onclick = () => {
  const stage = document.querySelector(".flower-stage");
  $("bq").classList.add("show");
  stage.classList.add("bloom");
  // Start the flower animations after the popup becomes visible.
  setTimeout(() => stage.classList.remove("not-loaded"), 1000);
};
$("bqClose").onclick = () => {
  $("bq").classList.remove("show");
  const stage = document.querySelector(".flower-stage");
  stage.classList.remove("bloom");
  stage.classList.add("not-loaded");
};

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
