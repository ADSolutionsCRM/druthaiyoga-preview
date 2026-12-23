/* DRU THAI YOGA — festive season theme
   Switches itself on from 1 December to 7 January (UK time) and off again afterwards.
   Preview any time with ?xmas=1, or force it off with ?xmas=0. */
(function(){
"use strict";
var START_MD=1201, END_MD=107;   // MMDD: 1 Dec … 7 Jan

function ukDate(){
  try{
    var p=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/London",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()).split("-");
    return {y:+p[0],md:+p[1]*100+ +p[2]};
  }catch(e){var n=new Date();return {y:n.getFullYear(),md:(n.getMonth()+1)*100+n.getDate()}}
}
var q=/[?&]xmas=([01])/.exec(location.search);
var d=ukDate();
var inSeason=d.md>=START_MD||d.md<=END_MD;
if(q)inSeason=q[1]==="1";
if(!inSeason)return;

var newYear=d.md>=1201?d.y+1:d.y;
var afterChristmas=d.md>=1227||d.md<=END_MD;
var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("festive");

/* ---------- styles ---------- */
var css=document.createElement("style");
css.textContent=[
".xmas-snow{position:fixed;inset:0;z-index:101;pointer-events:none;width:100%;height:100%}",
".xmas-greet{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:10px;margin:18px 0 0;padding:9px 16px 9px 12px;border-radius:999px;border:1px solid rgba(214,166,72,.55);background:rgba(255,255,255,.72);color:var(--navy,#0F2E4E);font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;box-shadow:0 10px 26px -14px rgba(15,46,78,.35),0 0 22px rgba(231,180,83,.18);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;transform:translateY(8px);animation:xmasIn .9s ease .5s forwards}",
".xmas-greet svg{width:16px;height:16px;flex:0 0 auto;color:#d39b2f;filter:drop-shadow(0 0 5px rgba(231,180,83,.7));animation:xmasSpin 12s linear infinite}",
".xmas-greet:after{content:'';position:absolute;top:0;bottom:0;left:-40%;width:30%;background:linear-gradient(100deg,transparent,rgba(255,236,190,.65),transparent);transform:skewX(-18deg);animation:xmasSheen 6s ease-in-out 2s infinite}",
"@keyframes xmasSheen{0%{left:-40%}28%,100%{left:130%}}",
"@keyframes xmasIn{to{opacity:1;transform:none}}",
"@keyframes xmasSpin{to{transform:rotate(360deg)}}",
"header{overflow:visible}",
".xmas-lights{position:absolute;left:0;right:0;bottom:-15px;height:30px;pointer-events:none;overflow:visible;z-index:1}",
".xmas-lights svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}",
".xmas-lights .wire{fill:none;stroke:rgba(15,46,78,.28);stroke-width:.8}",
".xmas-lights .bulb{transform-box:fill-box;transform-origin:center;animation:xmasGlow var(--d,3s) ease-in-out var(--o,0s) infinite}",
"@keyframes xmasGlow{0%,100%{opacity:.5}45%{opacity:1}60%{opacity:.92}}",
".xmas-spark{position:absolute;color:#fff8e4;pointer-events:none;filter:drop-shadow(0 0 3px rgba(214,160,60,.95)) drop-shadow(0 0 9px rgba(231,180,83,.7));animation:xmasSpark .95s cubic-bezier(.3,.7,.4,1) forwards}",
".xmas-spark svg{width:100%;height:100%;display:block}",
"@keyframes xmasSpark{0%{opacity:0;transform:scale(.1) rotate(0)}35%{opacity:1;transform:scale(1) rotate(45deg)}100%{opacity:0;transform:scale(.2) rotate(110deg)}}",
".xmas-hat{position:absolute;pointer-events:none;z-index:3;transform-origin:30% 90%;filter:drop-shadow(0 3px 5px rgba(15,46,78,.3))}",
".xmas-hat svg{display:block;width:100%;height:100%;overflow:visible}",
".xmas-hat .pom{transform-box:fill-box;transform-origin:center;animation:xmasPom 3.6s ease-in-out infinite}",
"@keyframes xmasPom{0%,100%{transform:rotate(0)}50%{transform:rotate(8deg) translateY(1px)}}",
".brand{position:relative}",
".xmas-hat-logo{transform:rotate(-18deg);animation:xmasHatIn .7s cubic-bezier(.34,1.56,.64,1) .6s both}",
"@keyframes xmasHatIn{from{opacity:0;transform:translateY(-12px) rotate(-32deg)}to{opacity:1;transform:rotate(-18deg)}}",
"#mono{overflow:visible}",
".xmas-hat-mono{width:38px;height:33px;left:-8px;top:-17px;transform:rotate(-20deg)}",
"@media(max-width:760px){.xmas-greet{font-size:10.5px;letter-spacing:.12em;padding:8px 13px 8px 10px}}",
"@media(prefers-reduced-motion:reduce){.xmas-greet,.xmas-greet svg,.xmas-greet:after,.xmas-lights .bulb,.xmas-hat .pom,.xmas-hat-logo{animation:none;opacity:1}.xmas-spark{display:none}}"
].join("");
document.head.appendChild(css);

/* ---------- greeting in the hero, under the logo ---------- */
var FLAKE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9.5 3.5 2.5 2 2.5-2M9.5 20.5l2.5-2 2.5 2M3.6 10.2l3.1-.6-1-3M20.4 13.8l-3.1.6 1 3M3.6 13.8l3.1.6-1 3M20.4 10.2l-3.1-.6 1-3"/></svg>';
var greet=document.createElement("div");
greet.className="xmas-greet";
greet.innerHTML=FLAKE+"<span>"+(afterChristmas?"Happy New Year "+newYear:"Merry Christmas & a peaceful "+newYear)+"</span>";
var heroLogo=document.querySelector(".hcopy .logo");
if(heroLogo)heroLogo.insertAdjacentElement("afterend",greet);

/* ---------- Santa hats on the header symbol and the WhatsApp button ---------- */
var HAT='<svg viewBox="0 0 64 56" aria-hidden="true"><defs>'+
  '<linearGradient id="xhR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4a57"/><stop offset=".55" stop-color="#d71f33"/><stop offset="1" stop-color="#8f1222"/></linearGradient>'+
  '<linearGradient id="xhW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dde6ee"/></linearGradient>'+
  '<radialGradient id="xhP" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d3dee8"/></radialGradient></defs>'+
  '<path d="M9 42 C12 24 24 9 41 6 C50 5 57 10 58 17 C55 13 49 12 45 15 C40 19 44 31 50 42 Z" fill="url(#xhR)"/>'+
  '<path d="M41 6 C50 5 57 10 58 17 C55 13 49 12 45 15 C43 17 42.5 21 43.5 25 C38 18 37 10 41 6Z" fill="#000" opacity=".16"/>'+
  '<rect x="4" y="38" width="52" height="13" rx="6.5" fill="url(#xhW)" stroke="rgba(15,46,78,.12)" stroke-width=".8"/>'+
  '<path d="M9 41.5h42" stroke="#b9c7d4" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="1.2 3.2" opacity=".8"/>'+
  '<circle class="pom" cx="58" cy="19" r="6.2" fill="url(#xhP)" stroke="rgba(15,46,78,.12)" stroke-width=".8"/></svg>';
function hatOnSymbol(){
  var img=document.querySelector(".brand img");if(!img)return;
  var a=img.parentNode,hat=a.querySelector(".xmas-hat-logo");
  if(!hat){hat=document.createElement("span");hat.className="xmas-hat xmas-hat-logo";hat.innerHTML=HAT;a.appendChild(hat)}
  var w=img.offsetWidth||40,hw=w*.82;
  hat.style.width=hw+"px";hat.style.height=(hw*56/64)+"px";
  hat.style.left=(img.offsetLeft-hw*.08)+"px";hat.style.top=(img.offsetTop-hw*.3)+"px";
}
function hatOnMono(){
  var m=document.getElementById("mono");if(!m||m.querySelector(".xmas-hat-mono"))return;
  var hat=document.createElement("span");hat.className="xmas-hat xmas-hat-mono";hat.innerHTML=HAT;m.appendChild(hat);
}
var symImg=document.querySelector(".brand img");
if(symImg&&!symImg.complete)symImg.addEventListener("load",hatOnSymbol);
hatOnSymbol();hatOnMono();window.addEventListener("resize",hatOnSymbol);

/* ---------- draped garland under the header ---------- */
var header=document.querySelector("header"),garland=null,bulbPts=[];
var BULBS=[["#fff6dc","rgba(231,180,83,"],["#00D6C6","rgba(0,214,198,"],["#f2c35c","rgba(231,170,60,"],["#ffffff","rgba(200,225,235,"]];
function buildGarland(){
  if(!header)return;
  if(!garland){garland=document.createElement("div");garland.className="xmas-lights";garland.setAttribute("aria-hidden","true");header.appendChild(garland)}
  var w=Math.max(320,header.clientWidth||window.innerWidth),span=w<760?96:132,n=Math.max(3,Math.round(w/span));span=w/n;
  var sag=w<760?8:10,top=3,svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' 30" preserveAspectRatio="none"><defs>';
  BULBS.forEach(function(c,i){svg+='<radialGradient id="xg'+i+'"><stop offset="0" stop-color="'+c[0]+'"/><stop offset=".3" stop-color="'+c[1]+'.9)"/><stop offset="1" stop-color="'+c[1]+'0)"/></radialGradient>'});
  svg+='</defs><path class="wire" d="';
  for(var k=0;k<n;k++){var x0=k*span;svg+=(k?"":"M"+x0+" "+top)+" Q"+(x0+span/2)+" "+(top+sag*2)+" "+(x0+span)+" "+top}
  svg+='"/>';
  bulbPts=[];var idx=0;
  for(k=0;k<n;k++){
    [.18,.5,.82].forEach(function(tt){
      var x0=k*span,x=(1-tt)*(1-tt)*x0+2*(1-tt)*tt*(x0+span/2)+tt*tt*(x0+span),y=(1-tt)*(1-tt)*top+2*(1-tt)*tt*(top+sag*2)+tt*tt*top+2.2;
      var c=idx%BULBS.length,dd=(2.4+Math.random()*2.8).toFixed(2),o=(-Math.random()*5).toFixed(2);
      svg+='<g class="bulb" style="--d:'+dd+'s;--o:'+o+'s"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="7.5" fill="url(#xg'+c+')"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="2" fill="'+BULBS[c][0]+'" stroke="rgba(15,46,78,.25)" stroke-width=".5"/></g>';
      bulbPts.push([x/w,y]);idx++;
    });
  }
  garland.innerHTML=svg+"</svg>";
}
var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z"/></svg>';
function sparkle(){
  if(!garland||!bulbPts.length||document.hidden)return;
  var p=bulbPts[Math.floor(Math.random()*bulbPts.length)],el=document.createElement("span");
  el.className="xmas-spark";el.innerHTML=STAR;
  var sz=14+Math.random()*12;el.style.width=el.style.height=sz+"px";el.style.marginLeft=el.style.marginTop=(-sz/2)+"px";
  el.style.left=(p[0]*100)+"%";el.style.top=p[1]+"px";
  garland.appendChild(el);setTimeout(function(){el.remove()},1000);
}
if(header){
  buildGarland();
  var rT;window.addEventListener("resize",function(){clearTimeout(rT);rT=setTimeout(buildGarland,150)});
  if(!reduce)(function loop(){sparkle();if(Math.random()<.35)setTimeout(sparkle,180);setTimeout(loop,420+Math.random()*560)})();
}

/* ---------- gentle snowfall (visible on light and dark backgrounds) ---------- */
if(reduce)return;
var canvas=document.createElement("canvas");canvas.className="xmas-snow";canvas.setAttribute("aria-hidden","true");
document.body.appendChild(canvas);
var g=canvas.getContext("2d"),W=0,H=0,flakes=[],running=true,last=0;
function count(){return Math.round(Math.min(90,Math.max(30,W*H/19000)))}
function makeFlake(top){
  var depth=Math.random();
  return {x:Math.random()*W,y:top?Math.random()*H:-10-Math.random()*H*.3,r:1+depth*2.4,vy:14+depth*36,drift:6+Math.random()*14,
    phase:Math.random()*Math.PI*2,freq:.4+Math.random()*.8,a:.55+depth*.4,tq:Math.random()<.3};
}
function resize(){
  var DPR=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;
  canvas.width=Math.round(W*DPR);canvas.height=Math.round(H*DPR);g.setTransform(DPR,0,0,DPR,0,0);
  var n=count();while(flakes.length<n)flakes.push(makeFlake(true));flakes.length=n;
}
function frame(ts){
  if(!running)return;
  var dt=last?Math.min((ts-last)/1000,.05):.016;last=ts;
  g.clearRect(0,0,W,H);g.lineWidth=.7;
  for(var i=0;i<flakes.length;i++){
    var f=flakes[i];
    f.phase+=f.freq*dt;f.y+=f.vy*dt;f.x+=Math.sin(f.phase)*f.drift*dt;
    if(f.y>H+10||f.x<-20||f.x>W+20){flakes[i]=makeFlake(false);continue}
    g.beginPath();g.arc(f.x,f.y,f.r,0,6.283);
    g.fillStyle=f.tq?"rgba(190,245,240,"+f.a+")":"rgba(255,255,255,"+f.a+")";g.fill();
    g.strokeStyle="rgba(15,46,78,"+(f.a*.28).toFixed(3)+")";g.stroke();
  }
  requestAnimationFrame(frame);
}
resize();window.addEventListener("resize",resize);
document.addEventListener("visibilitychange",function(){
  if(document.hidden){running=false}else if(!running){running=true;last=0;requestAnimationFrame(frame)}
});
requestAnimationFrame(frame);
})();
