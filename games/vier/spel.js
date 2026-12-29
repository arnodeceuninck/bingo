{
const R=6,C=7,NAAM=['Roze','Geel'],KL=['#ff6bae','#ffd23d'];
let z=[],start=0,win=[0,0];                       // z = list of played columns
const saved=load('vier',null);
if(saved&&Array.isArray(saved.z)&&saved.z.length<=42&&saved.z.every(c=>Number.isInteger(c)&&c>=0&&c<C)&&[0,1].includes(saved.start)&&Array.isArray(saved.win)){z=saved.z;start=saved.start;win=saved.win.slice(0,2).map(x=>+x||0)}
const cells=()=>{const g=Array(R*C).fill(-1);z.forEach((c,i)=>{for(let r=R-1;r>=0;r--)if(g[r*C+c]<0){g[r*C+c]=(i+start)%2;g.last=r*C+c;break}});return g};
const line=g=>{const hit=new Set();for(let r=0;r<R;r++)for(let c=0;c<C;c++)for(const [a,b] of [[0,1],[1,0],[1,1],[1,-1]]){const l=[0,1,2,3].map(k=>[r+a*k,c+b*k]);if(l.every(([y,x])=>y>=0&&y<R&&x>=0&&x<C&&g[y*C+x]>=0&&g[y*C+x]===g[r*C+c]))l.forEach(([y,x])=>hit.add(y*C+x))}return hit};
function draw(anim){
 const g=cells(),w=line(g),t=(z.length+start)%2,won=w.size?1-t:-1,full=z.length===R*C,over=won>=0||full;
 screen_(`<h1>${won>=0?NAAM[won]+' wint!':full?'Gelijkspel':NAAM[t]+' is aan zet'}</h1>
 <div class="bord">${[...Array(C)].map((_,c)=>`<button type="button" data-c="${c}" ${over||g[c]>=0?'disabled':''} aria-label="Kolom ${c+1}">${[...Array(R)].map((_,r)=>{const i=r*C+c;return `<i class="${g[i]>=0?'s'+g[i]:''} ${anim&&i===g.last?'nieuw':''} ${w.has(i)?'win':''}" style="--r:${r+1}"></i>`}).join('')}</button>`).join('')}</div>
 <div class="row stand"><span><i class="dot" style="background:${KL[0]}"></i>${win[0]}</span><button class="link" id="u" ${z.length&&!over?'':'disabled style="visibility:hidden"'}>Zet terug</button><span><i class="dot" style="background:${KL[1]}"></i>${win[1]}</span></div>
 ${over?'<button class="big push" id="n">Nog een keer</button>':'<button class="link push" id="reset">Opnieuw beginnen</button>'}`,{
 '[data-c]':(e,b)=>{z.push(+b.dataset.c);const h=cells();if(line(h).size){win[h[h.last]]++;buzz([80,50,200])}else buzz(20);keep();draw(true)},
 '#u':()=>{z.pop();keep();draw()},'#n':()=>{z=[];start=1-start;keep();draw()},'#reset':()=>{z=[];win=[0,0];start=0;keep();draw()}});
}
const keep=()=>store('vier',{z,start,win});
awake();draw();
}
