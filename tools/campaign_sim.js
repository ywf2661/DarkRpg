// 1스테이지부터 4스테이지까지 한 번에 이어서 하는 원정을 실제 전투·지도·전리품·고용·레벨 업 규칙으로 돌린다.
// 사용법: node tools/campaign_sim.js [판수=1000] [smart|dumb] [base|rand|직업,직업,직업,직업] [해금 none|all] [시작 스테이지=1] [방침 auto|평소/보스] [강화:단계,...]
//   smart: 길·강화·장비·회복약을 따져서 고름, dumb: 거의 무작위. 난이도 목표는 보스전 승률 smart 기준 기본 파티 30~40%, 해금 조합 최대 60%(사용자, 2026-12-28).
//   방침: smart는 스테이지마다 정해 둔 방침(PLAN)을, dumb는 처음 방침을 쓴다. 직접 줄 때는 태도:노릴 적으로 적는다. 예) def:front/atk:front, def:/def:
//     1스테이지만 예외: 보스를 덜 올려서 센 조합은 70%대까지 나온다(docs/design/2026-12-28-difficulty.md).
//   강화: 골라 간 강화와 단계. 예) melee:4,front:5,hp:5 (docs/design/2026-12-30-boons.md). 난이도 목표는 강화 없이 30% 안팎, 셋을 끝까지 올리면 60% 안팎
//   보스전은 같은 상태에서 K번 싸워 표본을 늘리고, 이긴 판 하나를 골라 이긴 비율만큼의 무게(W)로 이어 간다. 그래서 모든 값은 무게를 곱한 평균이다.
// 한계: 개별 규칙은 거의 없음(smart에는 3스테이지에서 기사가 가위를 도발로 막는 것, 4스테이지에서 기사가 곡괭이를 도발로 막고 궁수가 가둔 적부터 쏘는 것만 넣음). 가방·지도 규칙이 바뀌면 여기도 고친다.
const S=require('./battle_code.js'),{HEROES,GEAR,ITEMS,pick}=S;
const [,,N0,MODE='smart',P='base',UN='none',ST0='1',POL='auto',BN='']=process.argv,boon=Object.fromEntries(BN.split(',').filter(Boolean).map(x=>x.split(':')).map(([k,l])=>[k,+l])),N=+N0||1000,smart=MODE=='smart';
const START=['knight','spear','archer','priest'],LV0={1:0,2:3,3:4,4:6}, // 해금 all: 해금 조건을 모두 채운 사람
 POOL=UN=='all'?[...START,'headsman','oath','lantern','duelist','plague','paladin','leech','bomber','xbow']:START,HIRE=[...new Set([...POOL,'bugler','gambler','hunter'])];
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const fit=(h,i)=>S.mainSkill(h).from.includes(i);
const arrange=H=>{const cur=H.filter(fit).length;if(cur==H.length)return H;return perms(H).map(p=>[p.filter(fit).length,p]).reduce((a,b)=>b[0]>a[0]?b:a)[1]};
const party=()=>{let k=P=='base'?START:P=='rand'?null:P.split(',');if(!k)do{k=[...POOL].sort(()=>Math.random()-.5).slice(0,4);k=perms(k).find(p=>p.every((x,i)=>HEROES[x].skills[HEROES[x].main].from.includes(i)))}while(!k);return k.map(x=>S.hero(x,x))};
const TAKE=process.env.SWORD!='0'; // 칼리버 X: 성기사가 있으면 쥔다. SWORD=0이면 두고 간다(보통 보물)
const PR=['starve','cling','ward','thirst','vow','bash','pierce','aim','mercy','jackpot','cheat','guillo','rage','riposte','wick','ring','powder','thick','quick','dmg','hp','eagle','chain','blast','aura','feast','taunt','after','ever','judge','back','barb','sweep','ev','spd'];
const lvUp=h=>{while(h.pend){S.rollOpts(h);S.takePerk(h,smart?h.opts.slice().sort((a,b)=>PR.indexOf(a)-PR.indexOf(b))[0]:pick(h.opts))}};
// 장비를 한 사람만 찼을 때 오르는 보스 승률(%p, 기본 4명 700판씩, ±4). [스테이지][기사·창병·궁수·사제]. 다른 직업은 하는 일이 가까운 쪽으로 본다
const WORTH={
 sword:[[4,23,12,8],[3,11,11,6],[4,16,6,0],[0,11,11,5]],
 cloak:[[16,6,9,9],[23,6,1,4],[14,2,1,-2],[3,1,5,5]],
 plate:[[12,5,4,9],[11,3,1,4],[9,2,-2,2],[3,-3,3,1]],
 rosary:[[-1,3,-1,11],[3,-1,0,9],[-2,-2,-3,13],[-2,0,1,5]],
 boots:[[11,4,3,8],[13,3,-1,7],[0,2,0,4],[6,0,2,3]],
 chain:[[-9,-17,7,15],[2,3,7,4],[4,0,-1,-1],[1,1,3,4]],
 shovel:[[4,6,9,3],[0,3,13,0],[-1,2,9,-1],[1,3,1,1]],
 cloth:[[9,9,4,7],[11,4,2,5],[6,-3,0,3],[0,2,6,5]],
 tip:[[7,4,6,4],[5,23,3,3],[3,-1,1,1],[-1,1,-1,3]],
 shard:[[1,-1,2,1],[11,-2,1,2],[9,-1,-1,-3],[3,-2,0,0]],
 sickle:[[3,13,5,0],[-1,5,5,5],[1,12,11,-2],[1,5,6,3]],
 mantle:[[1,2,1,-1],[15,9,1,5],[0,1,-2,-4],[8,3,0,5]],
 flower:[[15,7,4,6],[11,8,3,5],[11,-2,0,3],[6,0,2,1]],
 pick:[[5,4,2,6],[1,6,2,7],[2,-1,0,-6],[6,9,5,3]],
 mask:[[8,3,4,3],[7,2,0,0],[9,0,-2,3],[4,2,1,3]],
 bell:[[9,11,3,7],[10,6,17,5],[2,6,3,3],[3,15,11,9]]};
const LIKE={knight:0,paladin:0,archer:2,xbow:2,gambler:2,hunter:2,plague:2,priest:3,leech:3,lantern:3,bugler:3},worth=(h,k,i,st)=>k=='rosary'&&!h.skills.some(s=>s.heal)||k=='shard'&&i?0:WORTH[k][st-1][LIKE[h.key]??1];
// 방침을 잘 고르는 사람: 스테이지마다 [평소, 보스]. 기본 파티로 잰 것 가운데 가장 나은 조합이고, 3·4스테이지는 무엇을 골라도 거의 같다(docs/design/2026-12-29-party-policy.md). 1스테이지 보스는 묘비를 넣은 뒤 다시 쟀다(docs/design/2026-12-29-tombstone.md)
const PLAN={1:['def:front','atk:low'],2:['def:front','atk:front'],3:['def:','atk:'],4:['def:low','atk:']};
// 정예의 특성을 보고 바꾸는 방침(docs/design/2026-12-30-elite-traits.md의 표): 철갑·불사는 나중에(4스테이지는 약한 적부터), 방해하는 특성은 1·4스테이지에서 먼저
const traitPlan=(st,tr)=>{const late=tr.some(k=>k=='iron'||k=='undy'),foul=tr.some(k=>S.ELITE[k].g==2);return(st<3?'atk':'def')+':'+(late?st==4?'low':'late':foul&&(st==1||st==4)?'elite':st==4?'low':'front')};
const policy=(st,boss,tr)=>{const[m,p]=smart&&tr&&POL=='auto'?traitPlan(st,tr).split(':'):(POL!='auto'?POL.split('/'):smart?PLAN[st]:['def:','def:'])[boss?1:0].split(':');S.setPolicy({m,p})};
const K=4;let W=1,coin=0;const st={},add=(k,v=1,w=W)=>{const s=st[k]??=[0,0,0];s[0]+=v*w;s[1]+=w;s[2]+=w*w}; // [합, 무게 합, 무게 제곱 합]
const copy=h=>({...h,skills:h.skills.map(s=>({...s})),rules:h.rules.map(r=>({...r})),perks:[...h.perks]});
async function run(){W=1;
 let H=party(),stage=+ST0,inv={potion:1+Math.min(2,boon.kit||0),bandage:2},bag=['cloak'];if(stage>1){H.forEach(h=>{for(let i=0;i<LV0[stage];i++)h.pend++,h.lv++;lvUp(h)})}
 const frac=()=>H.reduce((s,h)=>s+h.hp/h.max,0)/H.length;
 const hire=lv=>{const o=[0,1].map(()=>{const c=S.hero(pick(HIRE));S.autoLevel(c,Math.min(S.MAXLV,lv));return c});if(H.length<4){ // 자리가 맞는 사람부터
   const sc=c=>arrange([...H,c]).filter(fit).length;H.push(smart&&sc(o[1])>sc(o[0])?o[1]:o[0]);H=arrange(H)}};
 // smart: 매 전투 앞에 어울리는 사람과 장비부터 짝지어 갈아 끼운다. dumb: 빈 사람에게 아무거나 채우고 그대로 둔다
 const gear=()=>{S.setBag(bag);S.setH(H);
  if(!smart){for(const h of H)if(!h.gear&&bag.length)S.equip(h,bag.splice(S.R(0,bag.length-1),1)[0]);return}
  const all=[...bag,...H.flatMap(h=>h.gear||[])],want=new Map;
  for(let left=[...H];left.length&&all.length;){let best=[-1];left.forEach(h=>all.forEach(k=>{const v=worth(h,k,H.indexOf(h),stage)+(h.gear==k?.5:0);if(v>best[0])best=[v,h,k]}));want.set(best[1],best[2]);left=left.filter(h=>h!==best[1]);all.splice(all.indexOf(best[2]),1)}
  const ch=H.filter(h=>h.gear!=want.get(h));for(const h of ch)if(h.gear)S.unequip(h);for(const h of ch)if(want.has(h)){bag.splice(bag.indexOf(want.get(h)),1);S.equip(h,want.get(h))}};
 const found=ks=>{bag.push(smart?ks.reduce((a,b)=>Math.max(...H.map((h,i)=>worth(h,b,i,stage)))>Math.max(...H.map((h,i)=>worth(h,a,i,stage)))?b:a):pick(ks))},roll=st=>{S.setBag(bag);S.setH(H);return S.rollGear(st)};
 if(boon.kit>2)bag.push(roll());
 const items=boss=>{for(let g=0;g<30;g++){const h=[...H].sort((a,b)=>a.hp/a.max-b.hp/b.max)[0],m=h.max-h.hp;if(m<=0)return;const f=h.hp/h.max;
   if(!smart&&f>.5)return;if(smart&&!boss&&f>.6)return;const k=inv.potion&&m>=(boss?8:13)?'potion':inv.bandage?'bandage':inv.potion?'potion':null;if(!k)return;inv[k]--;h.hp=Math.min(h.max,h.hp+ITEMS[k].heal)}};
 const camp=()=>{const j=H.filter(h=>h.inj).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0],all=H.reduce((s,h)=>s+Math.min(h.max-h.hp,Math.ceil(h.max*.3)),0);
   if(j&&(smart?j.max+4-j.hp+4>all:Math.random()<.5)){j.inj--;j.max+=4;j.hp=j.max}else H.forEach(h=>h.hp=Math.min(h.max,h.hp+Math.ceil(h.max*.3)))};
 for(;stage<=4;stage++){
  S.setStage(stage);if(stage>+ST0){camp();if(H.length<4)hire(LV0[stage])}
  if(smart&&stage>2)for(const h of H){if(h.key=='knight')h.rules=[{c:stage==3?'allyPrune':'foeWind',s:'도발'}];if(h.key=='archer'&&stage==4)h.rules=[{c:'always',s:'조준 사격',p:'key'}]}
  add(`s${stage}.enterLv`,H.reduce((s,h)=>s+h.lv,0)/H.length);add(`s${stage}.enterN`,H.length);
  S.setH(H);const map=S.genMap();let opts=map.rows[0];
  for(;;){
   let n;if(!smart)n=pick(opts);else{const f=frac(),sc=n=>n.type=='rest'?(f<.8?3:1):n.type=='treasure'?2:n.type=='recruit'?(H.length<4?5:.3):n.type=='elite'?(f>.85&&H.length==4?1.6:-2):n.type=='combat'?1:0,val=n=>sc(n)+.8*(n.conn.length?Math.max(...n.conn.map(i=>val(map.byId[i]))):0);n=opts.reduce((a,b)=>val(b)>val(a)?b:a)}
   opts=n.conn.map(i=>map.byId[i]);const t=n.type;
   if(t=='rest'){inv.bandage++;camp()}
   else if(n.sword&&TAKE&&H.some(h=>h.key=='paladin')){S.wield(H.find(h=>h.key=='paladin'));add('sword',1)}
   else if(t=='treasure'){found([roll(stage),roll()]);inv[pick(Object.keys(ITEMS))]++}
   else if(t=='recruit')hire(LV0[stage]+Math.floor(n.r/2));
   else{
    policy(stage,t=='boss',n.tr);gear();items(t=='boss');H=arrange(H);S.setH(H);S.setE(S.genEnemies(t,n.r,undefined,n.tr));const oa=stage==2&&t=='boss'?S.pickOath():null;S.setOath(oa);
    const b4=H.length,key=`s${stage}.${t}`,hp0=H.reduce((s,h)=>s+h.hp,0),mx=H.reduce((s,h)=>s+h.max,0);if(t=='boss'){add(key+'.hp0',hp0/mx);add(key+'.lv',H.reduce((s,h)=>s+h.lv,0)/H.length);add(key+'.n',H.length)}
    const note=(win,h,w)=>{add(key,win?1:0,w);if(oa)add('oath.'+oa,win?1:0,w);add(key+'.rounds',S.rounds(),w);add(key+'.dead',b4-h.length,w);if(win)add(key+'.loss',(hp0-h.reduce((s,x)=>s+x.hp,0))/mx,w);else if(h.length)add(key+'.timeout',1,w)};
    let ok,p=1;if(t!='boss'){ok=await S.fight();H=S.getH();note(ok,H,W);if(n.tr)add(`${key}${n.tr.length}`,ok?1:0);if(t=='combat')add(`s${stage}.row${n.r}`,ok?1:0)}
    else{const H0=H,win=[];for(let i=0;i<K;i++){S.setH(H0.map(copy));S.setE(S.genEnemies(t,n.r));const w=await S.fight();note(w,S.getH(),W/K);if(w)win.push(S.getH())}
     p=win.length/K;ok=p>0;H=ok?pick(win):[];S.setH(H)}
    if(ok&&S.DROP[t])coin+=W*p*S.DROP[t][0]*(S.DROP[t][1]+4*((n.tr?.length||1)-1));
    if(t=='boss')add(`s${stage}.clear`,p),W*=p;if(!ok)return void(t!='boss'&&add(`s${stage}.clear`,0)); // 통과율은 무게를 줄이기 전에 센다
    for(const h of H){S.gainXp(h,(t=='elite'?2:1)*(stage==4?3:stage==3?2:1));lvUp(h)}
    if(t=='boss')break;
    if(t=='elite')bag.push(roll(stage));if(Math.random()<.6)inv[pick(Object.keys(ITEMS))]++}
  }}
}
(async()=>{for(const k in boon)if(!S.BOON[k])throw Error('없는 강화: '+k);S.setBoon(boon);for(let i=0;i<N;i++)await run();
 const v=(k,p)=>st[k]?(p?(100*st[k][0]/st[k][1]).toFixed(0)+'%':(st[k][0]/st[k][1]).toFixed(1)):'-';console.log(`== ${MODE} ${P} 해금${UN} ${N}판, 시작 ${ST0}, 방침 ${POL}${BN&&', 강화 '+BN} | 판당 수상한 조각 ${(coin/N).toFixed(1)}`);
 for(const s of[1,2,3,4])if(st[`s${s}.clear`]){const q=`s${s}.`;console.log(`${s}스테이지 도달 ${(100*st[q+'clear'][1]/N).toFixed(0)}% 클리어(들어온 판 중) ${v(q+'clear',1)} | 입장 레벨 ${v(q+'enterLv')} 인원 ${v(q+'enterN')}`);
  for(const t of['combat','elite','boss'])if(st[q+t])console.log(`   ${t.padEnd(6)} 승 ${v(q+t,1)} (표본 ${Math.round(st[q+t][1]**2/st[q+t][2])}) 라운드 ${v(q+t+'.rounds')} 판당 사망 ${st[q+t+'.dead']?(st[q+t+'.dead'][0]/st[q+t+'.dead'][1]).toFixed(2):'-'} 체력 소모 ${v(q+t+'.loss',1)}${t=='elite'?' | 특성 하나·둘·셋 '+[1,2,3].map(k=>v(q+'elite'+k,1)).join(' '):''}${t=='boss'?` | 보스 앞 체력 ${v(q+t+'.hp0',1)} 레벨 ${v(q+t+'.lv')} 인원 ${v(q+t+'.n')}`:''} ${st[q+t+'.timeout']?'60라운드 초과 '+st[q+t+'.timeout'][1].toFixed(1):''}`);
  console.log('   구역별 일반전 승률 '+[0,1,2,3,4,5,6].map(r=>v(q+'row'+r,1)).join(' '))}})();
process.on('unhandledRejection',e=>{console.log('FAIL',e.stack||e);process.exit(1)});
