{
let n=load('spelers',4),names=load('namen',[]),two=false,hint=load('hint',true),P,word,cat,bad,i;
const name=k=>(names[k]||'').trim()||'Speler '+(k+1);
const keepNames=()=>{document.querySelectorAll('.names input').forEach((e,k)=>names[k]=e.value.slice(0,20));store('namen',names)};
function setup(){
 flood();
 screen_(`<h1>Bedrieger</h1><p>Iedereen ziet hetzelfde woord, behalve de bedrieger. Geef om de beurt één hint en zoek uit wie bluft.</p>
 ${step('n','Spelers',n)}<div class="names">${[...Array(n)].map((_,k)=>`<input id="s${k}" maxlength="20" autocomplete="off" aria-label="Naam van speler ${k+1}" placeholder="Speler ${k+1}" value="${esc(names[k]||'')}">`).join('')}</div>
 ${n>5?`<label class="row">Twee bedriegers <input id="two" type="checkbox" ${two?'checked':''}></label>`:''}
 <label class="row">Bedrieger ziet het thema <input id="hint" type="checkbox" ${hint?'checked':''}></label>
 <button class="big push" id="go">Start</button>`,{
  '[data-step]':(e,b)=>{keepNames();opts();n=Math.max(3,Math.min(12,n+ +b.dataset.d));store('spelers',n);const d=b.dataset.d;setup();$(`[data-d="${d}"]`).focus()},
  '#go':()=>{keepNames();opts();deal()}});
}
const opts=()=>{two=!!$('#two')?.checked;hint=$('#hint').checked;store('hint',hint)};
function deal(){
 awake();const all=Object.entries(WOORDEN).flatMap(([c,l])=>l.map(w=>[c,w]));[cat,word]=fresh('bedrieger-woorden',all,x=>x[1]);
 P=[...Array(n).keys()];bad=new Set(shuffle(P).slice(0,two&&n>5?2:1));i=0;pass();
}
function pass(){
 screen_(`<p>Speler ${i+1} van ${n}</p><h1>Geef de gsm aan ${esc(name(P[i]))}</h1>
 <button class="peek" type="button"><b>Houd vast</b><span>om stiekem te kijken</span></button>
 <button class="big" id="next" disabled>${i+1<n?'Volgende speler':'Iedereen heeft gekeken'}</button>`,{'#next':()=>{if(++i<n)pass();else talk()}});
 const b=$('.peek'),me=bad.has(P[i]);
 const on=()=>{b.classList.add('on');b.innerHTML=me?`<b>Jij bent de bedrieger</b><span>${hint?'Thema: '+esc(cat):'Bluf mee met de rest'}</span>`:`<b>${esc(word)}</b><span>Thema: ${esc(cat)}</span>`};
 const off=()=>{if(!b.classList.contains('on'))return;b.classList.remove('on');b.innerHTML='<b>Houd vast</b><span>om nog eens te kijken</span>';$('#next')&&($('#next').disabled=false)};
 b.addEventListener('pointerdown',e=>{try{b.setPointerCapture(e.pointerId)}catch(x){}on()});
 for(const t of['pointerup','pointercancel','blur'])b.addEventListener(t,off);
 b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();on()}});b.addEventListener('keyup',off);
 b.addEventListener('contextmenu',e=>e.preventDefault());
}
function talk(){
 const s=P[rnd(n)];
 screen_(`<h1>${esc(name(s))} begint</h1><p>Zeg om de beurt één woord dat bij het geheime woord past. Niet te duidelijk, want de bedrieger luistert mee.</p>
 <p>Klaar? Tel af en wijs allemaal tegelijk iemand aan.</p><p>Is de bedrieger betrapt? Dan wint hij alsnog als hij het woord raadt.</p>
 <button class="big push" id="r">Onthul de bedrieger</button>`,{'#r':reveal});
}
function reveal(){
 buzz(80);flood('#ff6bae');const l=[...bad].map(k=>esc(name(k)));
 screen_(`<p>${l.length>1?'De bedriegers waren':'De bedrieger was'}</p><h1>${l.join(' en ')}</h1><p>Het woord was <b>${esc(word)}</b>.</p>
 <button class="big push" id="again">Nieuwe ronde</button><button class="alt" id="set">Spelers aanpassen</button>`,{'#again':()=>{flood();deal()},'#set':setup});
}
if(!Number.isInteger(n)||n<3||n>12)n=4;if(!Array.isArray(names))names=[];
setup();
}
