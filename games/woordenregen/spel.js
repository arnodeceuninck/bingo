{
let T=2,secs=45,goal=25,score,turn,got,word,end,tick;
function setup(){
 clearInterval(tick);flood();
 screen_(`<h1>Woordenregen</h1><p>Omschrijf het woord zonder het zelf te zeggen. Raadt je team het, dan komt meteen het volgende.</p>
 ${step('T','Teams',T)}${step('secs','Seconden',secs)}${step('goal','Punten om te winnen',goal)}
 <button class="big push" id="go">Start</button>`,{
 '[data-step]':(e,b)=>{const d=+b.dataset.d;if(b.dataset.step==='T')T=Math.max(2,Math.min(4,T+d));if(b.dataset.step==='secs')secs=Math.max(15,Math.min(90,secs+d*15));if(b.dataset.step==='goal')goal=Math.max(5,Math.min(100,goal+d*5));$('#T').textContent=T;$('#secs').textContent=secs;$('#goal').textContent=goal},
 '#go':()=>{score=Array(T).fill(0);turn=0;board()}});
}
const bars=()=>{const m=Math.max(goal,...score);return `<div class="score">${score.map((s,k)=>`<div><span>${KLEUR[k][0]}</span><i style="background:${KLEUR[k][1]};width:${s/m*100}%"></i><span>${s}</span></div>`).join('')}</div>`};
function board(){
 flood();const top=Math.max(...score),w=score.flatMap((s,k)=>s===top?[k]:[]);
 if(turn%T===0&&top>=goal&&w.length===1){flood(KLEUR[w[0]][1]);buzz([100,60,200]);
  screen_(`<h1>Team ${KLEUR[w[0]][0].toLowerCase()} wint!</h1><p>Eindstand: ${score.map((s,k)=>KLEUR[k][0].toLowerCase()+' '+s).join(', ')}.</p><button class="big push" id="n">Nieuw spel</button>`,{'#n':setup});return}
 const k=turn%T;
 screen_(`<h1>Team ${KLEUR[k][0].toLowerCase()} is aan de beurt</h1><p>Geef de gsm aan wie uitlegt. De rest van het team raadt.</p>${bars()}
 ${turn%T===0&&top>=goal?'<p>Gelijkspel aan de top, dus nog een ronde.</p>':''}<button class="big push" id="go" style="background:${KLEUR[k][1]}">Start de tijd</button><button class="link" id="stop">Stop dit spel</button>`,{'#go':play,'#stop':setup});
}
function play(){
 awake();got=[];end=Date.now()+secs*1000;flood(KLEUR[turn%T][1]);
 screen_(`<div class="row"><span class="time" id="t">${secs}</span><span id="c">0 geraden</span></div><div class="word" id="w" lang="nl"></div><div class="two"><button class="big pas" id="p">Pas</button><button class="big" id="g">Geraden</button></div>`,
 {'#p':()=>{got.push([word,false]);next()},'#g':()=>{got.push([word,true]);buzz(25);$('#c').textContent=got.filter(x=>x[1]).length+' geraden';next()}});
 next();tick=setInterval(()=>{const l=Math.ceil((end-Date.now())/1000);if(l<=0){clearInterval(tick);buzz([250,100,400]);check()}else $('#t').textContent=l},100);
}
const next=()=>{word=fresh('regen-woorden',ALLE);$('#w').textContent=word};
function check(){
 // buttons unlock after a moment, so a late tap does not skip this screen
 screen_(`<h1>Tijd is om</h1><p>${got.length?'Klopt dit? Pas aan waar nodig.':'Geen enkel woord deze keer.'}</p><div class="list">${got.map(([w,ok],k)=>`<label>${esc(w)}<input type="checkbox" id="k${k}" ${ok?'checked':''}></label>`).join('')}</div><button class="big push" id="ok" disabled>Bewaar de punten</button>`,
 {'#ok':()=>{score[turn%T]+=got.filter((_,k)=>$('#k'+k).checked).length;turn++;board()}});
 setTimeout(()=>{const b=$('#ok');if(b)b.disabled=false},700);
}
setup();
}
