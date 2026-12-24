// 헤드리스 밸런스 시뮬: autobattle.html의 실제 전투 코드를 잘라 와서 연출만 빼고 돌린다.
// 사용법: node tools/balance_sim.js [판수=30] [직업 키]   예) node tools/balance_sim.js 40 bugler
//   직업 키를 주면 그 직업이 든 조합의 상위 순위도 출력한다. 40판이면 약 16초.
// 결과: 직업별 기여도(그 직업이 든 조합의 평균 승률 − 안 든 조합의 평균, %p). ±2 정도는 오차.
// 한계: 장비·규칙 편집·충원·아이템 없음, 강화는 무작위, 조합마다 자리 배치는 하나만. 직업끼리 비교하는 용도.
// 전투 코드를 줄 단위 패턴으로 잘라 오므로, autobattle.html의 함수 경계가 바뀌면 아래 cut() 패턴도 고쳐야 한다.
const fs=require('fs'),path=require('path');
const L=fs.readFileSync(path.join(__dirname,'../prototype/autobattle.html'),'utf8').replace(/\r/g,'').split('\n');
const N=+process.argv[2]||30;
const find=(re,from=0)=>{for(let i=from;i<L.length;i++)if(re.test(L[i]))return i;throw re};
const cut=(a,b)=>{const i=find(a);return L.slice(i,find(b,i)+1).join("\n")};
const code=[
 cut(/^const R=\(a,b\)/,/^function autoLevel/),
 cut(/^function genEnemies/,/^ return e;/)+'\n}',
 cut(/^const fxKind=/,/^const RANGED=/),
 cut(/^function useSkill/,/^ const d=R\(\.\.\.t\.riposte\)/)+'\n}',
].join("\n").split("\n").filter(l=>!/^(const (BG|IMG|T|setPose)=|let (clkOff|H,E)|function hitstop)/.test(l)).join("\n");
const stub=`
const noop=()=>{};let paused=false,speed=1,focus,banner,active,pts=[],fxs=[],floats=[],corpses=[];
const T=()=>0,sleep=async()=>{},wait=async()=>{},float=noop,fxAdd=noop,burst=noop,sfx=noop,impactFx=noop,preFx=noop,setPose=noop,hitstop=noop,log=noop;
const IMG=new Proxy({},{get:()=>({height:100,width:500})});const ux=()=>0;
let H=[],E=[],sel;
`;
const tail=`
async function fight(){let round=0;
 while(H.length&&E.length&&round<60){round++;
  const order=[...H,...E].map(u=>({u,i:u.spd+gs(u,'spd')+(u.buff?2:0)+Math.random()*3})).sort((a,b)=>b.i-a.i).map(o=>o.u);
  for(const u of order){if(!H.length||!E.length)break;if(!u.dead)await turn(u)}}
 for(const h of H){h.stance=0;h.taunt=0;h.buff=0;h.stun=false;h.mark=0;h.braced=0}
 for(const h of H)if(h.dying){h.dying=false;h.inj=(h.inj||0)+1;h.max=Math.max(6,h.max-4);h.hp=1}
 return E.length==0&&H.length>0}
module.exports={HEROES,hero,autoLevel,genEnemies,mainSkill,gainXp,rollOpts,takePerk,pick,R,fight,MAXLV,
 setH:x=>H=x,setE:x=>E=x,getH:()=>H};
`;
const m={exports:{}};new Function('module',stub+code+tail)(m);
const S=m.exports,K=Object.keys(S.HEROES);

// 자리가 맞는 배치: 모든 영웅의 주 스킬이 제 자리에서 쓰이는 순열 중 첫 번째
function perms(a){if(a.length<2)return[a];return a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]))}
const fits=o=>o.every((k,i)=>S.mainSkill(S.HEROES[k]).from.includes(i));
const combos=[];
for(let a=0;a<K.length;a++)for(let b=a+1;b<K.length;b++)for(let c=b+1;c<K.length;c++)for(let d=c+1;d<K.length;d++){
 const o=perms([K[a],K[b],K[c],K[d]]).find(fits);if(o)combos.push(o)}

async function single(order,type,row,lv){
 const H=order.map(k=>{const h=S.hero(k,k);S.autoLevel(h,lv);return h});
 S.setH(H);S.setE(S.genEnemies(type,row));return S.fight()}

// 원정: 지도는 단순화(7구역, 구역마다 무작위 노드). 장비·규칙 편집·충원·아이템 없음
const NODES=['combat','combat','combat','combat','combat','elite','rest','rest','treasure'];
async function run(order){
 const H=order.map(k=>S.hero(k,k));S.setH(H);
 for(let r=0;r<=7;r++){
  const t=r==7?'boss':r==0?'combat':S.pick(NODES);
  if(t=='rest'){ // 야영지는 '모두 쉬기'만 고른다고 가정
   S.getH().forEach(h=>h.hp=Math.min(h.max,h.hp+Math.ceil(h.max*.3)));continue}
  if(t=='treasure'){S.getH().forEach(h=>h.hp=Math.min(h.max,h.hp+6));continue} // 붕대 1개쯤
  S.setE(S.genEnemies(t,r));if(!await S.fight())return false;
  for(const h of S.getH()){S.gainXp(h,t=='elite'?2:1);while(h.pend){S.rollOpts(h);S.takePerk(h,S.pick(h.opts))}}
 }return true}

(async()=>{
 const sc={elite:o=>single(o,'elite',5,2),boss:o=>single(o,'boss',7,3),run};
 const res={};
 for(const [name,f] of Object.entries(sc)){res[name]=[];
  for(const o of combos){let w=0;for(let i=0;i<N;i++)w+=await f(o)?1:0;res[name].push({o,w:w/N})}}
 const avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
 console.log(`조합 ${combos.length}개 × ${N}판`);
 for(const n in res)console.log(`${n} 전체 평균 승률 ${(avg(res[n].map(x=>x.w))*100).toFixed(1)}%`);
 // 기여도 = 그 직업이 든 조합의 평균 승률 − 안 든 조합의 평균 (%p)
 const rows=K.map(k=>{const v={};for(const n in res){const a=res[n].filter(x=>x.o.includes(k)).map(x=>x.w),b=res[n].filter(x=>!x.o.includes(k)).map(x=>x.w);v[n]=(avg(a)-avg(b))*100;v[n+'#']=a.length}
  v.avg=(v.elite+v.boss+v.run)/3;return{k,...v}}).sort((a,b)=>b.avg-a.avg);
 console.log('직업\t조합수\t정예\t보스\t완주\t평균');
 for(const r of rows)console.log(`${S.HEROES[r.k].name}\t${r['elite#']}\t${r.elite.toFixed(1)}\t${r.boss.toFixed(1)}\t${r.run.toFixed(1)}\t${r.avg.toFixed(1)}`);
 const F=process.argv[3];if(F)for(const n in res){const s=res[n].filter(x=>x.o.includes(F)).sort((a,b)=>b.w-a.w);console.log(`\n[${F}] ${n} 상위:`,s.slice(0,6).map(x=>x.o.join(",")+" "+Math.round(x.w*100)).join(" | "))}
 for(const n in res){const s=[...res[n]].sort((a,b)=>b.w-a.w);console.log(`\n${n} 최고:`,s.slice(0,3).map(x=>x.o.join(',')+' '+(x.w*100|0)).join(' | '),`\n${n} 최저:`,s.slice(-3).map(x=>x.o.join(',')+' '+(x.w*100|0)).join(' | '))}
})();
