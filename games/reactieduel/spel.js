{
let n=load('duel',2),goal=5,score,state,out,timer,lit;
if(![2,3,4].includes(n))n=2;
function setup(){
 clearTimeout(timer);$('#veld')?.remove();
 screen_(`<h1>Reactieduel</h1><p>Leg de gsm plat tussen jullie in. Elke speler krijgt een kleur. Wordt het scherm wit, dan pakt wie eerst tikt het punt.</p><p>Tik je te vroeg, dan lig je uit voor die ronde.</p>
 ${step('n','Spelers',n)}${step('goal','Punten om te winnen',goal)}<button class="big push" id="go">Start</button>`,{
 '[data-step]':(e,b)=>{const d=+b.dataset.d;if(b.dataset.step==='n'){n=Math.max(2,Math.min(4,n+d));store('duel',n)}else goal=Math.max(1,Math.min(20,goal+d));$('#n').textContent=n;$('#goal').textContent=goal},
 '#go':start});
}
function start(){
 awake();score=Array(n).fill(0);const v=document.createElement('div');v.id='veld';
 v.style.gridTemplate=n===2?'1fr 1fr / 1fr':'1fr 1fr / 1fr 1fr';
 v.innerHTML=score.map((_,k)=>`<button type="button" class="${k<(n===2?1:2)?'om':''}" style="--k:${KLEUR[k][1]};${n===3&&k===2?'grid-column:1/3':''}"></button>`).join('');
 document.body.append(v);[...v.children].forEach((b,k)=>{b.addEventListener('pointerdown',e=>{e.preventDefault();tap(k)});b.addEventListener('click',e=>{if(e.detail===0)tap(k)});b.addEventListener('contextmenu',e=>e.preventDefault())});
 round();
}
const face=f=>[...$('#veld').children].forEach((b,k)=>{const [h,s]=f(k);b.innerHTML=`<b>${h}</b><span>${s}</span>`;b.classList.toggle('uit',out.has(k));b.classList.toggle('nu',state==='nu'&&!out.has(k))});
const pt=k=>score[k]+(score[k]===1?' punt':' punten');
function round(){out=new Set();state='wacht';face(k=>['Wacht',pt(k)]);clearTimeout(timer);timer=setTimeout(()=>{state='nu';lit=performance.now();buzz(40);face(k=>out.has(k)?['Te vroeg','']:['Tik!',''])},1500+rnd(4500))}
function tap(k){
 if(state==='wacht'){if(out.has(k))return;out.add(k);buzz(200);
  if(out.size===n-1){clearTimeout(timer);point([...score.keys()].find(x=>!out.has(x)),'De rest was te vroeg')}else face(x=>out.has(x)?['Te vroeg',pt(x)]:['Wacht',pt(x)])}
 else if(state==='nu'&&!out.has(k))point(k,Math.round(performance.now()-lit)+' ms');
 else if(state==='verder')round();else if(state==='einde')setup();
}
function point(k,why){
 score[k]++;const win=score[k]>=goal;state='pauze';out=new Set([...score.keys()].filter(x=>x!==k));
 face(x=>x===k?[win?'Gewonnen!':'Punt!',why+', '+pt(x)]:[pt(x),win?'Tik voor een nieuw spel':'Tik om verder te gaan']);
 if(win)buzz([100,60,250]);timer=setTimeout(()=>{state=win?'einde':'verder'},900);
}
setup();
}
