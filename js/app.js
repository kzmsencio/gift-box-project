const $=id=>document.getElementById(id);
// id, label, left %, top %, width %, rotation
const ITEMS=[["camera","Camera",5,6,32,-9],["letter","Love letter",60,7,34,8],["trophy","Trophy",36,21,27,-4],["jar","Jar of notes",11,53,28,-6],["cassette","Songs",60,54,30,6]];
const grad=(id,a,b,c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
$("defs").innerHTML=grad("satin","#4a4a4e","#161618","#000")+grad("leather","#8a5b3a","#5b3822","#2e1b0f")+grad("gold","#fff0b0","#c99a32","#6e4c0e")+grad("cream","#fffaf0","#e9d9b8","#c2a97e")+grad("metal","#eee","#999","#555")+grad("fur","#c99a6b","#9b6b42","#63401f")+grad("glass","#ffffffaa","#cfe0dd66","#8aa5a288");
const R=(x,y,w,h,f,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const P=(d,f,s="none",w=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const G=f=>`url(#${f})`;
const ART={
camera:R(14,16,24,12,G("metal"))+R(4,24,92,58,G("metal"),7)+R(4,37,92,37,G("leather"),1)+O(52,54,25,G("metal"))+O(52,54,19,"#111")+O(52,54,11,"#1d2c3d")+O(46,48,4,"#fff9")+R(74,28,14,7,"#222"),
letter:R(4,20,92,62,G("cream"))+P("M4 22L50 57 96 22M4 82L38 49M96 82L62 49","none","#a98d62")+O(50,57,10,"#7c2e2a")+O(50,57,6,"#94403a"),
teddy:[[28,22,12],[72,22,12],[24,62,12],[76,62,12],[31,86,14],[69,86,14]].map(c=>O(...c,G("fur"))).join("")+`<ellipse cx="50" cy="69" rx="25" ry="26" fill="${G("fur")}"/>`+O(50,35,27,G("fur"))+O(50,45,12,G("cream"))+O(40,31,3,"#111")+O(60,31,3,"#111")+O(50,41,4,"#2a1a10")+P("M50 60L34 52v17zM50 60l16-8v17z",G("satin")),
cassette:R(3,20,94,62,G("satin"),6)+R(10,26,80,38,G("cream"))+R(22,42,56,17,"#2a211c",8)+O(34,50,6,"#ddd")+O(66,50,6,"#ddd")+P("M24 82l6-13h40l6 13","#333")+`<text x="50" y="38" text-anchor="middle" font-size="10" font-family="sans-serif" fill="#3b2a1e">songs for you</text>`,
trophy:P("M28 22C2 18 8 52 36 50M72 22c26-4 20 30-8 28","none","#c99a32",6)+P("M24 10h52c0 34-10 46-21 49l2 17h10v7H33v-7h10l2-17C34 56 24 44 24 10z",G("gold"))+R(28,82,44,15,G("leather")),
jar:P("M27 24h46v7q14 6 14 20v36q0 11-12 11H25q-12 0-12-11V51q0-14 14-20z",G("glass"),"#e8f2f0",1.5)+[[24,68],[47,74],[62,62],[35,52],[55,48],[30,82],[64,80]].map(([x,y],i)=>`<g transform="rotate(${i*37} ${x+8} ${y+5})">${R(x,y,17,9,G("cream"))}</g>`).join("")+R(24,10,52,16,G("leather"))+P("M20 39v45","none","#fff9",3),
notebook:R(16,7,70,88,"#e9d9b8")+R(12,4,70,88,G("leather"),5)+R(66,4,5,88,"#111",0)+R(23,20,35,20,G("cream"))+`<text x="40" y="34" text-anchor="middle" font-size="11" font-family="sans-serif">someday</text>`,
envelopes:[[-9,14],[5,26],[-2,40]].map(([a,y])=>`<g transform="rotate(${a} 50 50)">${R(10,y,80,46,G("cream"))+P(`M10 ${y}l40 26 40-26`,"none","#a98d62")}</g>`).join("")+P("M48 14v76M8 61h86","none","#5a3b28",3),
flower:P("M5 92Q45 70 70 30M35 71Q55 75 66 60M48 57Q35 40 40 27","none","#7b6a3c",2.5)+[[72,25],[67,60],[40,25]].map(([x,y])=>[0,60,120,180,240,300].map(a=>`<ellipse cx="${x}" cy="${y-9}" rx="5" ry="10" fill="#d9b9a0" transform="rotate(${a} ${x} ${y})"/>`).join("")+O(x,y,5,"#8a5a2b")).join(""),
mystery:R(12,22,76,70,G("leather"))+R(8,18,84,20,G("leather"))+R(43,18,14,74,G("satin"),0)+P("M50 20C20-4 12 30 50 20 88 30 80-4 50 20z",G("satin"))
};
let seen=[],muted=false,ctx,isOpen=false;
try{seen=JSON.parse(localStorage.getItem("keepsakeSeen"))||[]}catch(e){}
const save=()=>{try{localStorage.setItem("keepsakeSeen",JSON.stringify(seen))}catch(e){}};
function tone(...f){if(muted)return;try{ctx=ctx||new AudioContext();ctx.resume();f.forEach((n,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.09;o.type="triangle";o.frequency.value=n;g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.35)})}catch(e){}}
const left=()=>9-seen.filter(k=>k!="mystery").length;
const status=()=>$("hint").textContent=!isOpen?"Click to open.":left()?`Take your time. ${left()} left to find before the mystery gift.`:"The mystery gift is ready for you.";
function render(){
  $("items").innerHTML="";
  ITEMS.forEach(([k,label,x,y,w,r])=>{
    const b=document.createElement("button"),lock=k=="mystery"&&left()>0;
    b.className="item"+(seen.includes(k)?" done":"")+(lock?" locked":"");
    b.style.cssText=`left:${x}%;top:${y}%;width:${w}%;--r:${r}deg`;
    b.title=b.ariaLabel=label+(lock?" (locked)":"");
    b.innerHTML=`<svg viewBox="0 0 100 100">${ART[k]}</svg>`;
    const img=new Image();img.alt="";img.onload=()=>b.replaceChildren(img);img.src=`assets/objects/${k}.webp`;
    b.onclick=()=>{if(lock){tone(200,160);$("hint").textContent=`Not yet. ${left()} more to explore.`;return}tone(440,554,659);show(k)};
    $("items").append(b);
  });
}
const text=t=>`<p class="paper">${t}</p>`;
const hug=`<svg class="hug" viewBox="0 0 100 100">${ART.teddy}<path class="arm" d="M10 55Q20 95 55 75"/><path class="arm" d="M90 55Q80 95 45 80"/></svg>`;
const VIEW={
camera:()=>"<h2>Our memories</h2><p style='width:100%'>"+DATA.memory+"</p>"+DATA.photos.map(p=>`<figure class="polaroid">${p.src?`<img src="${p.src}" alt="${p.caption}">`:"<div>your photo here</div>"}<figcaption>${p.caption}</figcaption></figure>`).join("")+"<small style='width:100%'>Flower photo: vultilion, CC BY 2.0 (cropped)</small>",
letter:()=>`<div class="env"></div>${text(DATA.letter)}`,
teddy:()=>`<h2>A hug from miles away.</h2>${hug}<p>${DATA.hug}</p>`,
trophy:()=>`<div class="award"><h2>World’s Best Future Boyfriend</h2><p>This award is presented to</p><h2>${DATA.name}</h2><svg class="hug" viewBox="0 0 100 100">${ART.trophy}</svg><p>${DATA.proud}</p></div>`,
flower:()=>`<h2>I'm glad you're in my life</h2><svg class="hug" viewBox="0 0 100 100">${ART.flower}</svg>${text(DATA.flower)}`,
cassette:()=>`<h2>Songs that remind me of you</h2><div class="records">${DATA.songs.map(t=>`<button onclick="this.classList.toggle('on')"><i class="vinyl"></i>${t.title}</button>`).join("")}</div>`,
jar:()=>`<h2>Things that I love about you</h2><svg class="hug" viewBox="0 0 100 100">${ART.jar}</svg><div id="slip"></div><button class="btn" id="draw">Draw a note</button>`,
notebook:()=>`<h2>Someday, together.</h2><div id="page"></div><button class="btn" id="prev">Previous page</button><button class="btn" id="next">Next page</button>`,
envelopes:()=>`<h2>Open when…</h2>${Object.keys(DATA.openWhen).map(k=>`<button class="mini">Open when ${k}.</button>`).join("")}`,
mystery:()=>`<h2>If I could be there with you right now...</h2>${text(DATA.final)}${hug}<h2>Until I can give you all of these in person.</h2>`
};
function show(k){
  $("content").innerHTML=VIEW[k]();
  if(!seen.includes(k))seen.push(k);
  save();render();status();$("pop").showModal();$("pop").scrollTop=0;
  if(k=="jar"){let last=-1;$("draw").onclick=()=>{let i;do{i=Math.random()*DATA.notes.length|0}while(i==last&&DATA.notes.length>1);last=i;$("slip").innerHTML=`<div class="page">${DATA.notes[i]}</div>`;tone(700,900)}}
  if(k=="notebook"){let n=0;const turn=d=>{n=(n+d+DATA.someday.length)%DATA.someday.length;$("page").innerHTML=`<div class="page"><h2>${n+1}.</h2><p>${DATA.someday[n]}</p></div>`;tone(300)};turn(0);$("prev").onclick=()=>turn(-1);$("next").onclick=()=>turn(1)}
  if(k=="envelopes")document.querySelectorAll(".mini").forEach((b,i)=>b.onclick=()=>{const [key,msg]=Object.entries(DATA.openWhen)[i];$("content").innerHTML=`<h2>Open when ${key}.</h2><div class="env"></div>${text(msg)}<button class="btn" id="others">Other letters</button>`;$("others").onclick=()=>show("envelopes");tone(523,659)});
}
function setBox(open){
  isOpen=open;$("lid").classList.toggle("opening",open);$("lid").disabled=open;
  $("items").inert=!open;$("close").hidden=$("reset").hidden=!open;status();
}
$("lid").onclick=()=>{tone(262,330,392,523);setBox(true)};
$("close").onclick=()=>setBox(false);
$("reset").onclick=()=>{seen=[];save();render();setBox(false)};
$("back").onclick=()=>$("pop").close();
$("pop").onclose=()=>{$("au")?.pause();$("content").innerHTML=""};
$("mute").onclick=()=>{muted=!muted;$("mute").textContent=muted?"Sound off":"Sound on";if($("au"))$("au").muted=muted};
render();setBox(false);
