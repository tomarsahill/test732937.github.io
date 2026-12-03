/* ============ CHANGE ONLY THIS PART ============ */
const CONTENT = {
  name: "Aditi",
  from: "Sahil",
  unlockAt: "2026-12-07T00:00:00+05:30",
  testMinutes: 10,      // TEST VERSION: countdown of 10 minutes from the first time it is opened. Set to 0 for the real 7 December midnight
  testMode: false,      // true = no countdown at all (for editing)
  cakeName: "Kidu",     // written on the cake
  music: "audio/angel.mp3",   // plays when the heart starts. Leave "" for no music
  allowPreview: false,  // true = tap the moon 5 times to skip the timer

  letter: {
    greeting: "Happy birthday my love my baccha , finally u are 18 , Congo my baby ,",
    paragraphs: [
      "I know u don’t see your birthday as a special but ill try my best to make it special for u ,",
      "I love u my baccha my darling , happy birthday my darling ,",
      "idk what to write like idk how to express my feelings in words , u know I am not goods with words , but baby happy birthday my kiddu finally my kid is 18",
      "she is no more kid but u will always be my kid kitna phi age ho jaye 18 ya 80 my kid only my mine ,",
      "once again love u my baccha and happy 18th birthday ,"
    ]
  },

  // Our World scrapbook. First = opening photo, last = surprise. date/note can be left "".
  photos: [
    {src:"photos/1.jpg", w:789,  h:1400, tag:"where it all began", caption:"Our first hug",
     note:"Our first proper meet up, and our first proper hug.", stamp:"first hug"},
    {src:"photos/2.jpg", w:1400, h:789,  tag:"on the road", caption:"Cheek to cheek",
     note:"Heads together, hearts floating. My favourite way to travel.", stamp:"cutie"},
    {src:"photos/3.jpg", w:789,  h:1400, tag:"quiet moment", caption:"Resting easy",
     note:"Eyes closed, completely at peace.", stamp:"shh"},
    {src:"photos/4.jpg", w:1400, h:788,  tag:"just us", caption:"Squished close",
     note:"I may not remember the date, but look at these smiles.", stamp:"us"},
    {src:"photos/5.jpg", w:1400, h:788,  tag:"after dark", caption:"Two little puppies",
     note:"Officially the cutest pup in this photo: you.", stamp:"woof"},
    {src:"photos/6.jpg", w:1400, h:919,  tag:"call time", caption:"Even through a screen",
     note:"That sleepy little face on my screen.", stamp:"hello you"},
    {src:"photos/7.jpg", w:1400, h:850,  tag:"one last surprise", caption:"That side-eye",
     note:"So many more pages left to fill, Aditi.", stamp:"to be continued"}
  ],

  // each reason: [title, small text]. Edit the words here.
  reasons: [
    ["Because you're another version of me.", "I sometimes feel like I'm looking at another me when I'm with you."],
    ["Because you're fearless.", "I love how you aren't afraid to be yourself."],
    ["Because you're full of life.", "Your fun-loving nature is one of the things I adore about you."],
    ["Because you're daring.", "I love that you have the courage to do things your own way."],
    ["Because you have a mind of your own.", "You don't blindly follow what everyone else does. You think for yourself."],
    ["Because you have your own ideology.", "I love the way you see the world. I hope you never lose that part of yourself."],
    ["Because you understand me.", "Sometimes I don't even need to explain everything. You just get me."],
    ["Because we understand each other.", "It's rare to find someone with whom understanding feels this natural."],
    ["Because you notice me.", "You notice little things about me that other people never seem to notice."],
    ["Because you trust me.", "I love knowing that you feel safe enough to depend on me."],
    ["Because I can be there for you.", "There's something special about being someone you can lean on."],
    ["Because you feel like home.", "I don't know how else to explain it. Being with you just feels like home."],
    ["Because there's so much to admire about you.", "I could try listing everything, but honestly, I admire everything about you."],
    ["Because of the way you kiss me.", "It's one of those little things about you that I never want to forget."],
    ["Because even random moments with you matter.", "Even our random video calls become memories I want to keep."],
    ["Because of our first proper hug.", "A simple moment, but one I'll always remember."],
    ["Because of our first date.", "It's one of those memories that will always be ours."],
    ["I don’t need reasons  u are best , i can’t limit it to 18 , I love u my Aditi .", ""]
  ],

  future: {
    greeting: "Babe I know past was tough for u I know what u have been through , maybe not everything but I know enough to understand ,",
    paragraphs: [
      "but babe its done and its not happening again , I’ll make your every birthday special for u",
      "I know u wanted to skip this one , listen this is for future Aditi now u are 18 , life will not stop weather u are ready or not this day was supposed to come and even in everyone’s life this moment is special little scary many want this many don’t we don’t have choice ,",
      "listen see u know what I want my kid to be happy be free be like kid again ,don’t act mature with me be as u are , don’t hold anything with me",
      "ya u have to act mature coz u know u are 18 now u are an adult but for me u’ll always be a kid I love u my Aditi."
    ]
  }
};
/* ============ END OF YOUR PART ============ */

const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

/* ---------- saved progress ---------- */
const KEY = "aditi18-v1";
const fresh = () => ({step:0, fired:false, read:[]});
let state = fresh(), preview = false;
function load(){ try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.read)) state = Object.assign(fresh(), s); } catch(e){} }
function save(){ if (preview) return; try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e){} }

/* ---------- moon buddy ---------- */
const moonSvg = `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="62" r="44" fill="#ffe9b8"/><circle cx="38" cy="42" r="7" fill="#f4d794"/><circle cx="83" cy="88" r="5" fill="#f4d794"/>
<ellipse cx="37" cy="74" rx="8" ry="5" fill="#f4aabd" opacity=".8"/><ellipse cx="83" cy="74" rx="8" ry="5" fill="#f4aabd" opacity=".8"/>
<g class="asleep" fill="none" stroke="#4a2233" stroke-width="3.5" stroke-linecap="round"><path d="M38 62q7 7 14 0M68 62q7 7 14 0M55 78q5 3 10 0"/></g>
<g class="awake" fill="#4a2233"><circle cx="45" cy="62" r="5.5"/><circle cx="75" cy="62" r="5.5"/><circle cx="47" cy="60" r="1.8" fill="#fff"/><circle cx="77" cy="60" r="1.8" fill="#fff"/><path d="M50 74q10 16 20 0z"/></g>
<g class="asleep zz" fill="#d6b26a" font-weight="700" font-family="sans-serif"><text x="100" y="30" font-size="18">z</text><text x="113" y="14" font-size="13">z</text></g></svg>`;
["moon","moon2","moon3"].forEach(id => $(id).innerHTML = moonSvg);
$("teaser").textContent = `Something special is waiting for you, ${CONTENT.name}.`;
$("hbd").textContent = `Happy Birthday, ${CONTENT.name}`;
$("endLine").textContent = `Happy 18th, ${CONTENT.name}`;

/* ---------- sound (off until she taps) ---------- */
let ac = null, soundOn = false, ambient = 0;
function tone(f, when = 0, len = 1.2, vol = .08, type = "sine"){
  if (!soundOn || !ac) return;
  const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
}
function birthdayTune(){ // traditional public-domain tune, music box style
  const n = {G:392,A:440,B:494,C:523,D:587,E:659,F:698,g:784};
  let t = 0;
  "G.5 G.5 A1 G1 C1 B2 G.5 G.5 A1 G1 D1 C2 G.5 G.5 g1 E1 C1 B1 A2 F.5 F.5 E1 C1 D1 C2".split(" ").forEach(x => {
    const beats = parseFloat(x.slice(1)); tone(n[x[0]], t, 1.1, .09, "triangle"); t += beats * .46; });
}
$("soundBtn").onclick = () => {
  soundOn = !soundOn;
  $("soundBtn").setAttribute("aria-pressed", soundOn);
  clearInterval(ambient);
  if (!soundOn) { ac && ac.suspend(); return; }
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch(e){}
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  ac.resume(); tone(784); tone(1047, .12);
  ambient = setInterval(() => { const s = [262,330,392,440,523,659]; tone(s[Math.random()*s.length|0], 0, 3, .025); }, 1600);
};

/* ---------- sky: stars, fireworks, confetti ---------- */
const cv = $("sky"), cx = cv.getContext("2d");
let W, H, stars = [], bits = [], showEnd = 0, nextShot = 0;
function size(){
  const r = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * r; cv.height = H * r; cx.setTransform(r,0,0,r,0,0);
  stars = Array.from({length:70}, () => ({x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.4+.4, p:Math.random()*6}));
}
addEventListener("resize", size); size();
const hues = ["#f4aabd","#ffd77a","#fff5e4","#ff7fa0","#c9a2ff"];
function burst(x, y, n = calm ? 18 : 54){
  const c = hues[Math.random()*hues.length|0], heart = Math.random() < .25;
  for (let i = 0; i < n; i++){
    const a = i / n * Math.PI * 2; let vx, vy;
    if (heart){ vx = 16*Math.sin(a)**3 / 6; vy = -(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)) / 6; }
    else { const v = 1.2 + Math.random()*2.6; vx = Math.cos(a)*v; vy = Math.sin(a)*v; }
    bits.push({x,y,vx,vy,life:1,fade:.011+Math.random()*.008,c,s:2.4});
  }
  tone(90 + Math.random()*40, 0, .35, .07, "triangle");
}
function confetti(){
  for (let i = 0; i < (calm ? 30 : 140); i++) bits.push({x:W/2,y:H*.55,vx:(Math.random()-.5)*11,vy:-Math.random()*10-2,life:1.4,fade:.01,c:hues[i%hues.length],s:3+Math.random()*3,box:true});
}
let last = 0;
function frame(t){
  const k = Math.min((t - last) / 16.7 || 1, 3); last = t;
  cx.clearRect(0,0,W,H);
  for (const s of stars){ cx.globalAlpha = calm ? .6 : .35 + .5*Math.abs(Math.sin(t/900 + s.p)); cx.fillStyle = "#fff5e4"; cx.beginPath(); cx.arc(s.x,s.y,s.r,0,7); cx.fill(); }
  if (showEnd){
    if (Date.now() > showEnd) { showEnd = 0; state.fired = true; save(); $("replayFw").hidden = false; }
    else if (t > nextShot){ burst(W*(.12+Math.random()*.76), H*(.08+Math.random()*.42)); nextShot = t + (calm ? 1800 : 450 + Math.random()*500); }
  }
  bits = bits.filter(b => b.life > 0);
  for (const b of bits){
    b.x += b.vx*k; b.y += b.vy*k; b.vy += (b.box ? .22 : .028)*k; b.vx *= .987; b.life -= b.fade*k;
    cx.globalAlpha = Math.max(0, Math.min(1,b.life)); cx.fillStyle = b.c;
    if (b.box) cx.fillRect(b.x,b.y,b.s,b.s*1.6); else { cx.beginPath(); cx.arc(b.x,b.y,b.s*Math.max(.3,b.life),0,7); cx.fill(); }
  }
  cx.globalAlpha = 1; requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
function fireworks(ms = 60000){ showEnd = Date.now() + ms; nextShot = 0; $("replayFw").hidden = true; }
$("replayFw").onclick = () => fireworks();
$("ch0").addEventListener("pointerdown", e => { if (!e.target.closest("button")) burst(e.clientX, e.clientY); });

/* ---------- chapters ---------- */
function showUpTo(n){ for (let i = 0; i <= 6; i++) $("ch"+i).hidden = i > n; }
document.querySelectorAll("[data-next]").forEach(b => b.onclick = () => {
  const n = +b.dataset.next;
  if (n === 1 && !state.fired){ state.fired = true; }
  state.step = Math.max(state.step, n); save();
  $("ch"+n).hidden = false;
  if (n === 6){ heartStart(); playSong(); }
  requestAnimationFrame(() => $("ch"+n).scrollIntoView({behavior: calm ? "auto" : "smooth"}));
});
const nextBtn = n => document.querySelector(`[data-next="${n}"]`);

/* ---------- cake ---------- */
const svg = $("cakeSvg");
const candles = [];
let cakePhase = "wish", outAt = 0;
(function drawCake(){
  const drip = (x, y, w) => { let d = `M${x} ${y}h${w}v14`; const n = Math.round(w/28), s = w/n; for (let i = 0; i < n; i++) d += `q${-s*.25} ${i%2?30:18} ${-s*.5} 4t${-s*.5} -4`; return d + "z"; };
  const berry = (x,y) => `<path d="M${x} ${y+9}c-14-8-11-21 0-17 11-4 14 9 0 17z" fill="#e24a6b"/><path d="M${x-6} ${y-8}l6 4 6-4-6 1z" fill="#7fae6a"/>`;
  let c = "";
  for (let row = 0; row < 2; row++) for (let i = 0; i < 9; i++){
    const x = 84 + i*23 + row*8, base = 150 + row*14 - Math.abs(i-4)*(row?-.8:1.2), top = base - 40;
    candles.push({x, y: top - 9, lit:true});
    c += `<g><rect x="${x-3.5}" y="${top}" width="7" height="40" rx="3" fill="${["#f4aabd","#fff5e4","#d6b26a"][(i+row)%3]}"/><path d="M${x-3.5} ${top+12}l7-5M${x-3.5} ${top+26}l7-5" stroke="#8c2748" stroke-width="2"/>
      <g class="flame" style="animation-delay:-${(i*.13+row*.07).toFixed(2)}s"><path d="M${x} ${top-20}q9 11 0 19q-9-8 0-19z" fill="#ffc654"/><path d="M${x} ${top-11}q4 5 0 9q-4-4 0-9z" fill="#fff6c9"/></g>
      <circle class="smoke" cx="${x}" cy="${top-8}" r="4" fill="#d8d0dc"/></g>`;
  }
  svg.innerHTML = `
  <ellipse cx="180" cy="292" rx="166" ry="24" fill="#d6b26a"/><ellipse cx="180" cy="287" rx="150" ry="18" fill="#f3dfae"/>
  <rect x="44" y="208" width="272" height="80" rx="20" fill="#8c2748"/><path d="${drip(44,208,272)}" fill="#fbd0da"/>
  <rect x="66" y="144" width="228" height="68" rx="20" fill="#f6b6c6"/><path d="${drip(66,144,228)}" fill="#fff5e4"/><ellipse cx="180" cy="150" rx="114" ry="17" fill="#fff5e4"/>
  ${[80,112,248,280].map(x=>berry(x,206)).join("")}
  <text x="180" y="203" text-anchor="middle" font-family="'Dancing Script','Snell Roundhand',cursive" font-weight="700" font-size="29" fill="#8c2748" stroke="#fff5e4" stroke-width=".6" paint-order="stroke">${CONTENT.cakeName}</text>
  <g fill="#ffe3a3">${[70,100,130,230,260,290].map(x=>`<circle cx="${x}" cy="262" r="4"/>`).join("")}</g>
  <g fill="#fff5e4"><circle cx="154" cy="252" r="6"/><circle cx="206" cy="252" r="6"/></g>
  <g stroke="#fff5e4" stroke-width="4" fill="none" stroke-linecap="round"><path d="M168 262q12 12 24 0"/></g>
  <g id="gap"><path d="M146 208h68v80h-68z" fill="#3a0d1e"/><path d="M152 222h56M152 246h56M152 270h56" stroke="#f2cf91" stroke-width="12"/></g>
  <g id="slice" style="transform-box:fill-box;transform-origin:center"><path d="M150 212l60 8v66h-60z" fill="#f2cf91"/><path d="M150 236l60 5M150 262l60 3" stroke="#e8708d" stroke-width="9"/><path d="M147 204q33-8 66 14l-3 12-60-8z" fill="#fbd0da"/>${berry(180,203)}</g>
  ${c}`;
})();
const flames = svg.querySelectorAll(".flame"), smokes = svg.querySelectorAll(".smoke");
function blow(i){
  if (!candles[i].lit) return;
  candles[i].lit = false; flames[i].classList.add("out"); smokes[i].classList.add("go"); tone(500 + Math.random()*500, 0, .25, .06);
  const left = candles.filter(c => c.lit).length;
  if (left) $("cakeHint").textContent = `${left} ${left === 1 ? "candle" : "candles"} left. Swipe across the flames.`;
  else { cakePhase = "cut"; outAt = Date.now(); svg.classList.remove("blowing"); $("cakeHint").textContent = "All out! Now tap the cake to cut it."; }
}
function blowAt(e){
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  candles.forEach((c,i) => { if (Math.hypot(c.x - p.x, (c.y - p.y)*.8) < 22) blow(i); });
}
function cutCake(){
  cakePhase = "done"; svg.classList.add("cut"); confetti(); birthdayTune();
  $("cakeHint").textContent = "Yay! The first slice is yours.";
  nextBtn(2).hidden = false;
}
$("wishBtn").onclick = () => { cakePhase = "blow"; $("wishBtn").hidden = true; svg.classList.add("blowing"); $("cakeHint").textContent = "Now touch the flames to blow them out."; svg.scrollIntoView({block:"center", behavior:"smooth"}); };
let down = false;
svg.addEventListener("pointerdown", e => { if (cakePhase === "blow"){ down = true; blowAt(e); } });
svg.addEventListener("pointermove", e => { if (cakePhase === "blow" && (down || e.pointerType === "touch")) blowAt(e); });
addEventListener("pointerup", () => down = false);
svg.addEventListener("mousedown", e => e.preventDefault()); // no focus box on touch
svg.addEventListener("click", () => { if (cakePhase === "cut" && Date.now() - outAt > 450) cutCake(); });
svg.addEventListener("keydown", e => { if (e.key !== "Enter" && e.key !== " ") return; e.preventDefault(); if (cakePhase === "blow") blow(candles.findIndex(c => c.lit)); else if (cakePhase === "cut") cutCake(); });

/* ---------- letters ---------- */
function fillLetter(box, data){
  box.textContent = "";
  box.append(el("p", "", data.greeting));
  data.paragraphs.forEach((t,i) => box.append(el("p", i ? "rest" : "", t)));
  box.append(el("p", "sign rest", "with love, " + CONTENT.from));
}
fillLetter($("letter1"), CONTENT.letter);
fillLetter($("letter2"), CONTENT.future);
let writeTimer = 0;
function finishWriting(){
  clearInterval(writeTimer); $("scroll1").classList.add("written"); const p = $("pen"); p && p.remove();
  $("sealHint").hidden = true; nextBtn(3).hidden = false;
}
function openLetter(){
  const box = $("letter1"), spans = [];
  [...box.children].slice(0,2).forEach(p => {
    const text = p.textContent; p.textContent = "";
    text.split(/(\s+)/).forEach(word => {
      if (!word.trim()) { p.append(" "); return; }
      const w = el("span"); w.style.display = "inline-block"; w.style.maxWidth = "100%";
      for (const ch of word){ const s = el("span","ch",ch); w.append(s); spans.push(s); }
      p.append(w);
    });
  });
  $("scroll1").classList.add("open");
  if (calm) return finishWriting();
  $("sealHint").textContent = "Tap the letter to skip the writing";
  const pen = el("div"); pen.id = "pen";
  pen.innerHTML = `<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M2 42l6-17 20-20 12 12-20 20z" fill="#3a0d1e"/><path d="M2 42l6-17 12 12z" fill="#d6b26a"/><path d="M2 42l10-10" stroke="#3a0d1e" stroke-width="1.5"/></svg>`;
  box.append(pen); pen.style.left = "22px"; pen.style.top = "0px";
  let i = 0;
  setTimeout(() => { if (box.parentNode.parentNode && !$("scroll1").classList.contains("written")) writeTimer = setInterval(() => {
    const s = spans[i++]; if (!s) return finishWriting();
    s.classList.add("v");
    const a = s.getBoundingClientRect(), b = box.getBoundingClientRect();
    pen.style.left = (a.right - b.left - 2) + "px"; pen.style.top = (a.bottom - b.top - 48) + "px";
  }, 55); }, 900);
}
$("seal").onclick = () => { tone(660); tone(880,.1); openLetter(); };
$("letter1").onclick = () => { if ($("scroll1").classList.contains("open")) finishWriting(); };

/* ---------- journal ---------- */
const book = $("book"), pages = [];
let page = 0;
/* hand-made decorations, drawn here */
const svgEl = (w, h, box, body, cls = "") => { const d = el("div"); d.innerHTML = `<svg class="deco ${cls}" width="${w}" height="${h}" viewBox="${box}" aria-hidden="true">${body}</svg>`; return d.firstChild; };
function flower(color, w = 62){ // pressed, dried blossoms
  const bloom = (x,y,s,r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[0,70,146,214,288].map((a,i) => `<path transform="rotate(${a})" d="M0 0C-9-6-11-19-3-21q3 3 5 0C11-20 9-7 0 0z" fill="${color}" opacity="${.78+(i%3)*.08}" stroke="#6d3b3b" stroke-width=".4"/><path transform="rotate(${a})" d="M0-3v-12" stroke="#6d3b3b" stroke-width=".5" opacity=".6"/>`).join("")}<circle r="4" fill="#9a6a22"/><circle cx="1" cy="-1" r="1.5" fill="#e2bd62"/></g>`;
  return svgEl(w, w*1.5, "0 0 80 120", `<g fill="none" stroke="#6f7442" stroke-width="1.8" stroke-linecap="round"><path d="M40 118C36 90 46 66 40 30M41 80q-14-8-17-28M42 62q15-6 18-22"/></g>
  <g fill="#7d8350" opacity=".9"><path d="M39 98q-24 0-28-19 21-1 28 19z"/><path d="M42 91q20-3 25-23-22 3-25 23z"/><path d="M31 68q-13 1-17-9 12-2 17 9z"/></g>${bloom(40,28,1.05,8)}${bloom(22,50,.7,-20)}${bloom(61,38,.62,30)}`);
}
const clip = () => svgEl(24, 60, "0 0 24 60", `<path d="M7 16v30a5 5 0 0 0 10 0V10a8 8 0 0 0-16 0v38a11 11 0 0 0 22 0V16" fill="none" stroke="#8f8f96" stroke-width="2.4" stroke-linecap="round"/><path d="M7 16v30a5 5 0 0 0 10 0V10" fill="none" stroke="#e9e9ef" stroke-width=".8"/>`);
function postage(){
  let holes = ""; for (let i = 0; i <= 8; i++) holes += `<circle cx="${i*8}" cy="0" r="2.6"/><circle cx="${i*8}" cy="80" r="2.6"/>`;
  for (let i = 0; i <= 10; i++) holes += `<circle cx="0" cy="${i*8}" r="2.6"/><circle cx="64" cy="${i*8}" r="2.6"/>`;
  const id = "perf" + (postage.n = (postage.n || 0) + 1);
  return svgEl(58, 72, "0 0 64 80", `<mask id="${id}"><rect width="64" height="80" fill="#fff"/>${holes}</mask><g mask="url(#${id})"><rect width="64" height="80" fill="#f7efdc"/><rect x="7" y="7" width="50" height="66" fill="#5a1632"/><circle cx="32" cy="34" r="15" fill="#f1d58f"/><circle cx="39" cy="29" r="13" fill="#5a1632"/><text x="32" y="65" text-anchor="middle" font-size="12" fill="#f7efdc" font-family="serif">07 · 12</text></g>`);
}
const postmark = () => svgEl(96, 56, "0 0 96 56", `<g fill="none" stroke="currentColor" stroke-width="1.4" opacity=".6"><circle cx="28" cy="28" r="25"/><circle cx="28" cy="28" r="18"/>${[17,24,31,38].map(y=>`<path d="M52 ${y}q6-5 11 0t11 0 11 0 9 0"/>`).join("")}</g><g fill="currentColor" opacity=".7" font-size="9" font-family="serif" text-anchor="middle"><text x="28" y="26">OUR</text><text x="28" y="37">WORLD</text></g>`, "ink");
const doodle = (text = "") => svgEl(86, 62, "0 0 86 62", `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M42 52C10 34 20 10 40 24c3 3 3 6 3 6s1-8 9-13c19-9 24 17-9 36"/><path d="M6 14l9 4M10 4l8 8M74 46l8 4"/></g>`, "ink");
function torn(content, cls, seed){ // random ripped top and bottom edges
  let s = seed * 9301 + 49297; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const edge = (pad) => { const pts = []; for (let x = 0; x <= 100; x += 3.4) pts.push(`${Math.min(x,100)}% ${(pad + rnd()*5).toFixed(1)}px`); pts.push(`100% ${pad+2}px`);
    for (let x = 100; x >= 0; x -= 3.4) pts.push(`${Math.max(x,0)}% calc(100% - ${(pad + rnd()*5).toFixed(1)}px)`); return `polygon(${pts.join(",")})`; };
  const box = el("div","scrap " + cls), fibre = el("i"), face = el("div","face"), body = el("div");
  fibre.style.clipPath = edge(0); face.style.clipPath = edge(1); body.append(...content); box.append(fibre, face, body); return box;
}
const place = (node, css) => { const w = el("div","pin"); w.style.cssText = css; w.append(node); return w; };
function zoom(ph){
  const z = el("button"); z.id = "zoom"; z.setAttribute("aria-label","Close photo");
  const img = el("img"); img.src = ph.src; img.alt = ph.caption;
  z.append(img, el("span","chapter",ph.caption), el("span","soft","Tap to close"));
  z.onclick = () => { z.remove(); document.body.style.overflow = ""; };
  document.body.append(z); document.body.style.overflow = "hidden"; z.focus({preventScroll:true});
}
let swiped = false;
(function buildBook(){
  const cover = el("div","page cover");
  cover.append(place(flower("#e9a0ac",58), "right:22px;top:20px;rotate:28deg"),
    torn([el("h3","","Our World"), el("p","",`a little scrapbook for ${CONTENT.name}`)], "label", 3),
    el("span","hint","swipe to turn the page →"), place(postage(), "left:46px;bottom:30px;rotate:-9deg"));
  pages.push(cover);
  // paper colour, photo tilt, note tilt, note paper, tapes (none = black photo corners)
  const looks = [
    ["kraft",-3,1.5,"lined",["a","b pink"]],
    ["cream",2,-2,"lined",["a dots","b dots"]],
    ["black",-2,2,"",[]],
    ["rose",2.5,-1.5,"",["top"]],
    ["sage",-2,1.5,"kraftnote",["a plaid","low plaid"]],
    ["blue",1.5,-2,"lined",["a","b"]],
    ["cream",-1.5,1.5,"",["a pink","b pink"]]
  ];
  CONTENT.photos.forEach((ph, i) => {
    const last = i === CONTENT.photos.length - 1;
    const [paper, tilt, note, noteCls, tapes] = looks[last ? looks.length - 1 : i % (looks.length - 1)];
    const p = el("div","page " + paper), tall = ph.h > ph.w;
    const fig = el("figure","print" + (tapes.length ? "" : " mounted")); fig.style.setProperty("--tilt", tilt + "deg");
    const shot = el("button","shot"); shot.setAttribute("aria-label","See photo larger: " + ph.caption);
    const img = el("img"); img.alt = ph.caption; img.width = ph.w; img.height = ph.h; img.draggable = false; img.src = ph.src;
    shot.append(img); shot.onclick = () => { if (!swiped) zoom(ph); };
    fig.append(shot, el("figcaption","",ph.caption));
    if (tapes.length) tapes.forEach(t => fig.append(el("span","tape " + t)));
    else [1,2,3,4].forEach(n => fig.append(el("span","corner c" + n)));
    if (last){ const c = el("button","envelope"); c.append(el("b","","♥"), el("span","","open me")); c.onclick = () => { c.remove(); confetti(); }; fig.append(c); }
    const memo = torn([el("p","",ph.note)], "memo " + noteCls, i + 5); memo.style.setProperty("--note", note + "deg");
    p.append(el("span","tag",ph.tag));
    const label = el("span","dymo",ph.stamp);
    if (tall){
      const row = el("div","tallrow"), side = el("div","side");
      side.append(i ? doodle() : flower("#d98392",70), label, i ? flower("#b9a3d6",56) : postage());
      row.append(fig, side); p.append(row, memo);
    } else {
      const extras = [postage, () => flower("#d98392",44), postmark, () => flower("#c9779b",44), postmark, doodle, () => flower("#e9a0ac",44)];
      const row = el("div","row"); row.append(label, extras[i % extras.length]());
      p.append(fig, memo, row);
    }
    if (i === 1) p.append(place(clip(), "right:6px;bottom:39%;rotate:18deg"));
    if (i === 3) p.append(place(postage(), "right:14px;top:8px;rotate:8deg"));
    if (i === 4) p.append(place(flower("#f1d58f",34), "right:18px;top:6px;rotate:35deg"));
    pages.push(p);
  });
  pages.forEach((p,i) => { p.style.zIndex = pages.length - i; book.append(p); });
  const rings = el("div","rings"); rings.setAttribute("aria-hidden","true"); for (let i = 0; i < 6; i++) rings.append(el("i")); book.append(rings);
})();
function turn(to){
  page = Math.max(0, Math.min(pages.length - 1, to));
  pages.forEach((p,i) => { p.classList.toggle("turned", i < page); p.inert = i !== page; });
  $("prev").disabled = page === 0; $("nextPage").disabled = page === pages.length - 1;
  $("pageNo").textContent = page ? `Page ${page} of ${pages.length - 1}` : "Cover";
  if (page === pages.length - 1) nextBtn(4).hidden = false;
}
turn(0);
$("prev").onclick = () => { turn(page - 1); tone(300,0,.2,.04); };
$("nextPage").onclick = () => { turn(page + 1); tone(340,0,.2,.04); };
let sx = null, sy = 0;
book.addEventListener("pointerdown", e => { sx = e.clientX; sy = e.clientY; swiped = false; });
book.addEventListener("pointerup", e => { if (sx === null) return; const dx = e.clientX - sx; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - sy)) { swiped = true; turn(page + (dx < 0 ? 1 : -1)); } sx = null; });
book.addEventListener("keydown", e => { if (e.key === "ArrowRight") turn(page+1); if (e.key === "ArrowLeft") turn(page-1); });

/* ---------- 18 reasons: balloons and darts ---------- */
let opener = null, throwing = false;
const dartSvg = `<svg viewBox="0 0 56 56" aria-hidden="true"><path d="M28 2l3 16h-6z" fill="#e8e4ee"/><rect x="23" y="17" width="10" height="20" rx="4" fill="#d6b26a"/><path d="M23 23h10M23 29h10" stroke="#8a6a2e" stroke-width="2"/><path d="M28 34L14 54l14-7 14 7z" fill="#f4aabd"/><path d="M28 34v14" stroke="#8c2748" stroke-width="3"/></svg>`;
$("quiver").innerHTML = dartSvg;
function paintReasons(){
  [...$("notes").children].forEach((b,i) => {
    const done = state.read.includes(i); b.classList.toggle("read", done);
    b.setAttribute("aria-label", done ? "Read reason " + (i+1) + " again" : "Pop balloon " + (i+1));
  });
  const n = state.read.length, all = CONTENT.reasons.length;
  $("reasonCount").textContent = n === all ? "You popped them all!" : n ? `${n} of ${all} popped` : "Tap a balloon to throw a dart";
  $("quiver").hidden = n === all;
  nextBtn(5).hidden = n < all;
}
function showReason(i){
  $("cardNo").textContent = `Reason ${i+1} of ${CONTENT.reasons.length}`; const r = CONTENT.reasons[i], box = $("cardText"); box.textContent = "";
  const wrap = el("div"); wrap.append(el("span","rt",Array.isArray(r) ? r[0] : r)); if (Array.isArray(r) && r[1]) wrap.append(el("span","rb",r[1])); box.append(wrap);
  $("veil").hidden = false; document.body.style.overflow = "hidden"; $("done").focus({preventScroll:true});
}
function pop(b, i){
  const r = b.getBoundingClientRect(), x = r.left + r.width/2, y = r.top + 44;
  if (!state.read.includes(i)){ state.read.push(i); save(); }
  paintReasons(); burst(x, y, calm ? 14 : 40); tone(180, 0, .12, .2, "square"); tone(587 + i*20, .12);
  const word = el("span","popword","pop!"); word.style.left = x + "px"; word.style.top = y + "px"; document.body.append(word);
  setTimeout(() => { word.remove(); throwing = false; $("quiver").classList.remove("empty"); showReason(i); }, calm ? 50 : 550);
}
function throwDart(b, i){
  if (throwing) return;
  opener = b;
  if (state.read.includes(i)) return showReason(i);
  throwing = true;
  if (calm || !b.animate) return pop(b, i);
  const q = $("quiver").getBoundingClientRect(), r = b.getBoundingClientRect();
  const x0 = q.left + q.width/2, y0 = Math.min(q.top + q.height/2, innerHeight - 30), x1 = r.left + r.width/2, y1 = r.top + 44;
  const angle = Math.atan2(x1 - x0, y0 - y1) * 180 / Math.PI;
  const d = el("div","flying"); d.innerHTML = dartSvg; document.body.append(d); $("quiver").classList.add("empty");
  // tip of the dart lands on the balloon
  const rad = angle * Math.PI / 180, tx = x1 - Math.sin(rad)*24, ty = y1 + Math.cos(rad)*24;
  const move = d.animate([
    {left:x0+"px", top:y0+"px", transform:`rotate(${angle}deg) scale(1.35)`},
    {left:tx+"px", top:ty+"px", transform:`rotate(${angle}deg) scale(.85)`}
  ], {duration:420, easing:"cubic-bezier(.45,.05,.8,.6)", fill:"forwards"});
  tone(900, 0, .15, .03, "sawtooth");
  move.onfinish = () => { d.remove(); pop(b, i); };
}
const balloonColors = ["#f4aabd","#f2c65a","#c9a2e8","#ff8fa8","#a9d5c0","#a9c6ef"];
CONTENT.reasons.forEach((text,i) => {
  const b = el("button","balloon"), c = balloonColors[(i + (i/3|0)) % balloonColors.length];
  b.style.animationDelay = -(i*.47 % 3).toFixed(2) + "s";
  b.innerHTML = `<svg viewBox="0 0 100 122" aria-hidden="true"><g class="full"><path d="M50 86q-9 10 0 18t-2 18" fill="none" stroke="#dccbd6" stroke-width="1.5"/><path d="M50 4C24 4 14 24 14 41c0 22 21 41 36 43 15-2 36-21 36-43C86 24 76 4 50 4z" fill="${c}"/><path d="M50 83l-6 8h12z" fill="${c}"/><ellipse cx="32" cy="27" rx="7" ry="13" transform="rotate(30 32 27)" fill="#fff" opacity=".5"/></g>
    <g class="done"><path d="M50 82C6 52 22 16 50 35 78 16 94 52 50 82z" fill="#8c2748" stroke="${c}" stroke-width="4"/></g></svg>`;
  b.append(el("b","",String(i+1)));
  b.onclick = () => throwDart(b, i);
  $("notes").append(b);
});
function closeCard(){ $("veil").hidden = true; document.body.style.overflow = ""; paintReasons(); if (state.read.length === CONTENT.reasons.length) confetti(); opener && opener.focus({preventScroll:true}); }
$("done").onclick = closeCard;
$("veil").onclick = e => { if (e.target === $("veil")) closeCard(); };
addEventListener("keydown", e => { if (e.key === "Escape" && !$("veil").hidden) closeCard(); });
let gy = null;
document.querySelector(".grab").addEventListener("pointerdown", e => { gy = e.clientY; e.target.setPointerCapture(e.pointerId); });
document.querySelector(".grab").addEventListener("pointerup", e => { if (gy !== null && e.clientY - gy > 30) closeCard(); gy = null; });

/* ---------- song for the heart ---------- */
const song = new Audio(); let songStarted = false, songFade = 0;
song.preload = "auto"; song.volume = 0;
if (CONTENT.music) song.src = CONTENT.music;
song.addEventListener("timeupdate", () => { const left = song.duration - song.currentTime; if (left > 0 && left < 5 && !songFade) song.volume = Math.max(0, .85*left/5); });
function playSong(){
  if (!CONTENT.music || songStarted) return; songStarted = true;
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch(e){}
  clearInterval(ambient); soundOn = false; song.currentTime = 0; song.volume = 0;
  const go = song.play(); if (go && go.catch) go.catch(() => { songStarted = false; });
  $("soundBtn").setAttribute("aria-pressed", "true");
  let v = 0; songFade = setInterval(() => { v += .85/60; if (v >= .85){ v = .85; clearInterval(songFade); songFade = 0; } if (song.duration - song.currentTime > 5) song.volume = v; }, 50);
}
$("soundBtn").addEventListener("click", e => {
  if (!songStarted) return; e.stopImmediatePropagation();
  const resume = song.paused; if (resume) song.play(); else song.pause();
  $("soundBtn").setAttribute("aria-pressed", String(resume));
}, true);

/* ---------- final heart: "I love you" in 20 languages, drawn along a heart ---------- */
const hWrap = $("heartWrap"), hA = $("heartA"), hB = $("heartB"), hxA = hA.getContext("2d"), hxB = hB.getContext("2d"), hm = $("heartMsg");
const LOVE = ["I love you","Seni seviyorum","Te amo","Je t'aime","Ich liebe dich","Ti amo","Eu te amo","Я тебя люблю","사랑해","愛してる","我爱你","मैं तुमसे प्यार करता हूँ","Σ' αγαπώ","Ik hou van jou","Jag älskar dig","Kocham cię","ฉันรักเธอ","Anh yêu em","Aku cinta kamu","Я тебе кохаю"];
const HFONT = 'ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif';
const TONES = [["#ff3a30","rgba(255,24,24,.95)"],["#ffffff","rgba(255,110,110,.9)"],["#ffe6df","rgba(255,90,90,.9)"]];
const FADE = .5;
let hw = [], hc = 0, hT0 = 0, hNow = 0, hRun = false, hDone = false, hEnd = 0, hDpr = 1, hSizes = [], hSprites = new Map(), hMeasure = null;
const rngSeed = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hpt = a => [16*Math.sin(a)**3, 13*Math.cos(a) - 5*Math.cos(2*a) - 2*Math.cos(3*a) - Math.cos(4*a)];
const textW = (p, si) => { hMeasure.font = `700 ${hSizes[si]}px ${HFONT}`; return hMeasure.measureText(LOVE[p]).width; };
// every word is drawn once into a small glowing picture, then only copied to the screen
function sprite(p, si, tone){
  const key = p*100 + si*10 + tone; let s = hSprites.get(key); if (s) return s;
  const size = hSizes[si], tw = textW(p, si), pad = Math.ceil(size*1.1), w = Math.ceil(tw) + pad*2, h = Math.ceil(size*1.4) + pad*2;
  const c = document.createElement("canvas"); c.width = Math.ceil(w*hDpr); c.height = Math.ceil(h*hDpr);
  const x = c.getContext("2d"); x.scale(hDpr, hDpr); x.font = `700 ${size}px ${HFONT}`; x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = TONES[tone][0]; x.shadowColor = TONES[tone][1]; x.shadowBlur = size*.9; x.fillText(LOVE[p], w/2, h/2); x.shadowBlur = 0; x.fillText(LOVE[p], w/2, h/2);
  s = {c, w, h}; hSprites.set(key, s); return s;
}
// the whole animation is planned up front: where each word goes, and when it appears
function heartLayout(W, H){
  const base = Math.max(8, Math.min(12, W/38)); hSizes = [base*.9, base*1.08, base*1.3]; hSprites.clear();
  const rnd = rngSeed(11), bb = {x0:1e9, x1:-1e9, y0:1e9, y1:-1e9};
  for (let i = 0; i < 400; i++){ const [x,y] = hpt(i/400*6.2832); bb.x0 = Math.min(bb.x0,x); bb.x1 = Math.max(bb.x1,x); bb.y0 = Math.min(bb.y0,y); bb.y1 = Math.max(bb.y1,y); }
  const midY = (bb.y0 + bb.y1)/2, padX = base*4.2, padY = base*1.6;
  const SC = Math.min((W - 2*padX)/(bb.x1 - bb.x0), (H - 2*padY)/(bb.y1 - bb.y0)), cx = W/2, cy = H/2 + midY*SC;
  const grid = new Map(), cell = 14, wide = new Map();
  const mw = (p, si) => { const k = p*10 + si; let v = wide.get(k); if (v == null){ v = textW(p, si) + 4; wide.set(k, v); } return v; };
  const spans = (x, y, w, h, fn) => { for (let gx = (x - w/2)/cell|0; gx <= (x + w/2)/cell|0; gx++) for (let gy = (y - h/2)/cell|0; gy <= (y + h/2)/cell|0; gy++) if (fn(gx*1000 + gy)) return true; return false; };
  const hit = (x, y, w, h) => x - w/2 < 1 || x + w/2 > W - 1 || y - h/2 < 1 || y + h/2 > H - 1 ||
    spans(x, y, w, h, k => { const l = grid.get(k); return l && l.some(b => Math.abs(x - b.x) < (w + b.w)/2 && Math.abs(y - b.y) < (h + b.h)/2); });
  const put = b => spans(b.x, b.y, b.w, b.h, k => { (grid.get(k) || grid.set(k, []).get(k)).push(b); });
  let deck = []; const next = () => { if (!deck.length){ deck = LOVE.map((_, i) => i); for (let i = deck.length - 1; i > 0; i--){ const j = rnd()*(i + 1)|0; [deck[i], deck[j]] = [deck[j], deck[i]]; } } return deck.pop(); };
  const rings = [{s:1, t:.3, d:5.5, j:.35}]; for (let r = 1; r <= 8; r++) rings.push({s:1 - r*.105, t:5.2 + r*.62, d:1.3, j:.7});
  const out = []; let cur = null;
  for (const ring of rings){
    const steps = Math.round(1400*ring.s), at = (a) => { const [x,y] = hpt(a); return [cx + x*ring.s*SC, cy - (midY + (y - midY)*ring.s)*SC]; };
    for (let i = 0; i < steps; i++){
      const a = i/steps*6.2832, [sx, sy] = at(a), [qx, qy] = at(a + .01), tx = qx - sx, ty = qy - sy, L = Math.hypot(tx, ty) || 1, nx = -ty/L, ny = tx/L;
      for (let tries = 0; tries < 6; tries++){
        if (cur === null) cur = next();
        const r = rnd(), si = Math.max(0, (r < .5 ? 0 : r < .85 ? 1 : 2) - (tries >> 1)), o = (rnd()*2 - 1)*ring.j*base*1.6, x = sx + nx*o, y = sy + ny*o, w = mw(cur, si), h = hSizes[si]*1.3;
        if (hit(x, y, w, h)) continue;
        const b = {x, y, w, h, p:cur, si, tone:rnd() < .09 ? 2 : 0, t0:ring.t + ring.d*i/steps}; put(b); out.push(b); cur = null; break;
      }
    }
  }
  out.sort((a, b) => a.t0 - b.t0); hw = out; for (const w of out){ sprite(w.p, w.si, w.tone); if (!w.tone) sprite(w.p, w.si, 1); }
  hEnd = out.length ? out[out.length - 1].t0 + FADE : 0;
}
function heartSetup(){
  const W = hWrap.clientWidth, H = hWrap.clientHeight; if (!W || !H) return false;
  hDpr = Math.min(devicePixelRatio || 1, 2);
  for (const c of [hA, hB]){ c.width = Math.round(W*hDpr); c.height = Math.round(H*hDpr); c.getContext("2d").setTransform(hDpr, 0, 0, hDpr, 0, 0); }
  hMeasure = hMeasure || document.createElement("canvas").getContext("2d");
  heartLayout(W, H); return true;
}
const putA = w => { const s = sprite(w.p, w.si, w.tone); hxA.drawImage(s.c, w.x - s.w/2, w.y - s.h/2, s.w, s.h); };
function putB(w, k){
  const s = sprite(w.p, w.si, w.tone), e = k*k*(3 - 2*k), x = w.x - s.w/2, y = w.y - s.h/2; hxB.globalAlpha = e; hxB.drawImage(s.c, x, y, s.w, s.h);
  if (w.tone === 0){ hxB.globalAlpha = Math.sin(Math.PI*k)*.9; hxB.drawImage(sprite(w.p, w.si, 1).c, x, y, s.w, s.h); } // new words start white-hot
}
function catchUp(now){ hxA.clearRect(0, 0, hA.clientWidth, hA.clientHeight); hc = 0; while (hc < hw.length && hw[hc].t0 + FADE <= now) putA(hw[hc++]); }
function heartFinish(){
  catchUp(1e9); hxB.clearRect(0, 0, hB.clientWidth, hB.clientHeight); hRun = false; hDone = true;
  if (!calm) hWrap.classList.add("beat"); setTimeout(() => hm.classList.add("show"), calm ? 100 : 700);
}
function heartFrame(ts){
  if (!hRun) return;
  const t = performance.now(); if (!hT0) hT0 = ts; hNow = (ts - hT0)/1000;
  while (hc < hw.length && hw[hc].t0 + FADE <= hNow) putA(hw[hc++]);
  hxB.clearRect(0, 0, hB.clientWidth, hB.clientHeight);
  for (let i = hc; i < hw.length && hw[i].t0 <= hNow; i++) putB(hw[i], (hNow - hw[i].t0)/FADE);
  hxB.globalAlpha = 1;
  if (window.__hs) window.__hs.push(performance.now() - t);
  if (hNow >= hEnd) heartFinish(); else requestAnimationFrame(heartFrame);
}
function heartStart(){
  if (hRun || hDone || !heartSetup()) return;
  hc = 0; hT0 = 0; hm.classList.remove("show");
  if (calm){ heartFinish(); return; }
  hRun = true; requestAnimationFrame(heartFrame);
}
new IntersectionObserver(es => { if (es[0].isIntersecting) heartStart(); }, {threshold:.6}).observe(hWrap);
addEventListener("resize", () => { if ((hRun || hDone) && heartSetup()) catchUp(hDone ? 1e9 : hNow); });

/* ---------- replay ---------- */
$("again").onclick = () => { state = fresh(); save(); scrollTo(0,0); location.reload(); };

/* ---------- unlock ---------- */
let opened = false;
function openStory(){
  if (opened) return; opened = true;
  if (!preview) load();
  $("lock").hidden = true; showUpTo(state.step);
  if (state.step >= 2){ cakePhase = "done"; candles.forEach((c,i) => { c.lit = false; flames[i].classList.add("out"); }); svg.classList.add("cut"); $("wishBtn").hidden = true; nextBtn(2).hidden = false; $("cakeHint").textContent = "Your wish is on its way."; }
  if (state.step >= 3){ $("scroll1").classList.add("open"); finishWriting(); }
  if (state.step >= 4) nextBtn(4).hidden = false;
  paintReasons();
  scrollTo(0,0);
  if (!state.fired) fireworks(); else { fireworks(5000); }
}

/* trusted time: ask the web host for its clock, fall back to the phone */
let offset = 0;
async function syncTime(){
  if (!location.protocol.startsWith("http")) return;
  try {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 4000), t0 = Date.now();
    const r = await fetch(location.pathname + "?t=" + t0, {method:"HEAD", cache:"no-store", signal:ctl.signal});
    clearTimeout(timer);
    const server = Date.parse(r.headers.get("date"));
    if (server) offset = server + (+r.headers.get("age") || 0)*1000 + 500 + (Date.now() - t0)/2 - Date.now();
  } catch(e){}
}
/* add ?reset to the address to start the test timer again */
if (/[?&]reset\b/.test(location.search)) { try { localStorage.removeItem("aditi18-t0"); localStorage.removeItem(KEY); } catch(e){} }
function unlockTime(){
  if (!CONTENT.testMinutes) return Date.parse(CONTENT.unlockAt);
  let t0 = 0; try { t0 = +localStorage.getItem("aditi18-t0"); } catch(e){}
  if (!t0){ t0 = Date.now(); try { localStorage.setItem("aditi18-t0", String(t0)); } catch(e){} }
  return t0 + CONTENT.testMinutes*60000;
}
const UNLOCK = unlockTime();
if (CONTENT.testMinutes) $("openNote").textContent = `Test version: opens ${CONTENT.testMinutes} minutes after you first open it`;
function tick(){
  if (opened) return;
  const left = UNLOCK - (Date.now() + offset);
  if (left <= 0) return openStory();
  const s = Math.ceil(left/1000), pad = v => String(v).padStart(2,"0");
  $("d").textContent = pad(s/86400|0); $("h").textContent = pad(s/3600%24|0); $("m").textContent = pad(s/60%60|0); $("s").textContent = pad(s%60);
}
syncTime().then(() => { tick(); setInterval(tick, 250); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && !opened) syncTime(); });

/* ---------- preview for the maker ---------- */
function startPreview(){ if (!(CONTENT.allowPreview || CONTENT.testMode) || opened) return; preview = true; state = fresh(); $("previewChip").hidden = false; openStory(); }
let taps = 0;
$("moon").onclick = () => { tone(500 + taps*80); if (++taps >= 5) startPreview(); };
$("previewChip").onclick = () => { history.replaceState(null, "", location.pathname + location.search); location.reload(); };
if (CONTENT.testMode) $("previewChip").textContent = "Test · Restart";
if (CONTENT.testMode || location.hash === "#preview") startPreview();
