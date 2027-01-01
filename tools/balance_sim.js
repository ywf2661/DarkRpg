// 헤드리스 밸런스 시뮬: autobattle.html의 실제 전투 코드를 잘라 와서 연출만 빼고 돌린다.
// 사용법: node tools/balance_sim.js [판수=30] [직업 키] [스테이지=1]   예) node tools/balance_sim.js 40 bugler / node tools/balance_sim.js 20 "" 2
//   2스테이지는 레벨 3, 3스테이지는 레벨 4, 4스테이지는 레벨 6에 체력이 가득 찬 채로 시작한다고 가정한다(석판의 서약 포함, 처음 방침 그대로, 개별 규칙 없음).
//   직업 키를 주면 그 직업이 든 조합의 상위 순위도 출력한다. 40판이면 약 16초.
// 결과: 직업별 기여도(그 직업이 든 조합의 평균 승률 − 안 든 조합의 평균, %p). ±2 정도는 오차.
// 한계: 장비·방침·개별 규칙·충원·아이템 없음, 강화는 무작위, 조합마다 자리 배치는 하나만. 직업끼리 비교하는 용도.
const S=require('./battle_code.js'),K=Object.keys(S.HEROES).filter(k=>k!='caliber'); // 칼리버 X는 고를 수 없는 직업
const N=+process.argv[2]||30,ST=+process.argv[4]||1,LV0=[0,0,3,4,6][ST];S.setStage(ST);

// 자리가 맞는 배치: 모든 영웅의 주 스킬이 제 자리에서 쓰이는 순열 중 첫 번째
function perms(a){if(a.length<2)return[a];return a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]))}
const fits=o=>o.every((k,i)=>S.mainSkill(S.HEROES[k]).from.includes(i));
const combos=[];
for(let a=0;a<K.length;a++)for(let b=a+1;b<K.length;b++)for(let c=b+1;c<K.length;c++)for(let d=c+1;d<K.length;d++){
 const o=perms([K[a],K[b],K[c],K[d]]).find(fits);if(o)combos.push(o)}

async function single(order,type,row,lv){
 const H=order.map(k=>{const h=S.hero(k,k);S.autoLevel(h,lv);return h});
 S.setH(H);S.setE(S.genEnemies(type,row));S.setOath(ST==2&&type=='boss'?S.pickOath():null);return S.fight()}

// 원정: 지도는 단순화(7구역, 구역마다 무작위 노드). 장비·방침·개별 규칙·충원·아이템 없음
const NODES=['combat','combat','combat','combat','combat','elite','rest','rest','treasure'];
async function run(order){
 const H=order.map(k=>{const h=S.hero(k,k);S.autoLevel(h,LV0);return h});S.setH(H);
 for(let r=0;r<=7;r++){
  const t=r==7?'boss':r==0?'combat':S.pick(NODES);
  if(t=='rest'){ // 야영지는 '모두 쉬기'만 고른다고 가정
   S.getH().forEach(h=>h.hp=Math.min(h.max,h.hp+Math.ceil(h.max*.3)));continue}
  if(t=='treasure'){S.getH().forEach(h=>h.hp=Math.min(h.max,h.hp+6));continue} // 붕대 1개쯤
  S.setE(S.genEnemies(t,r));S.setOath(ST==2&&t=='boss'?S.pickOath():null);if(!await S.fight())return false;
  for(const h of S.getH()){S.gainXp(h,(t=='elite'?2:1)*(ST==4?3:ST==3?2:1));while(h.pend){S.rollOpts(h);S.takePerk(h,S.pick(h.opts))}}
 }return true}

(async()=>{
 const lv=[0,0,2,4,5][ST],sc={elite:o=>single(o,'elite',5,2+lv),boss:o=>single(o,'boss',7,3+lv),run};
 const res={};
 for(const [name,f] of Object.entries(sc)){res[name]=[];
  for(const o of combos){let w=0;for(let i=0;i<N;i++)w+=await f(o)?1:0;res[name].push({o,w:w/N})}}
 const base=K.slice(0,3).concat('priest'),is4=o=>base.every(k=>o.includes(k));
 const avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
 console.log(`조합 ${combos.length}개 × ${N}판`);
 for(const n in res)console.log(`${n} 전체 평균 승률 ${(avg(res[n].map(x=>x.w))*100).toFixed(1)}% · 기본 4명 ${(res[n].find(x=>is4(x.o)).w*100).toFixed(0)}%`);
 // 기여도 = 그 직업이 든 조합의 평균 승률 − 안 든 조합의 평균 (%p)
 const rows=K.map(k=>{const v={};for(const n in res){const a=res[n].filter(x=>x.o.includes(k)).map(x=>x.w),b=res[n].filter(x=>!x.o.includes(k)).map(x=>x.w);v[n]=(avg(a)-avg(b))*100;v[n+'#']=a.length}
  v.avg=(v.elite+v.boss+v.run)/3;return{k,...v}}).sort((a,b)=>b.avg-a.avg);
 console.log('직업\t조합수\t정예\t보스\t완주\t평균');
 for(const r of rows)console.log(`${S.HEROES[r.k].name}\t${r['elite#']}\t${r.elite.toFixed(1)}\t${r.boss.toFixed(1)}\t${r.run.toFixed(1)}\t${r.avg.toFixed(1)}`);
 const F=process.argv[3];if(F)for(const n in res){const s=res[n].filter(x=>x.o.includes(F)).sort((a,b)=>b.w-a.w);console.log(`\n[${F}] ${n} 상위:`,s.slice(0,6).map(x=>x.o.join(",")+" "+Math.round(x.w*100)).join(" | "))}
 for(const n in res){const s=[...res[n]].sort((a,b)=>b.w-a.w);console.log(`\n${n} 최고:`,s.slice(0,3).map(x=>x.o.join(',')+' '+(x.w*100|0)).join(' | '),`\n${n} 최저:`,s.slice(-3).map(x=>x.o.join(',')+' '+(x.w*100|0)).join(' | '))}
})();
