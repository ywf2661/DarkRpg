// 1스테이지부터 4스테이지까지 한 번에 이어서 하는 원정을 실제 전투·지도·전리품·고용·레벨 업 규칙으로 돌린다.
// 사용법: node tools/campaign_sim.js [판수=1000] [smart|dumb] [base|rand|직업,직업,직업,직업] [해금 none|all] [시작 스테이지=1]
//   smart: 길·강화·장비·회복약을 따져서 고름, dumb: 거의 무작위. 난이도 목표는 보스전 승률 smart 50~60%, dumb 30%쯤(사용자, 2026-12-26).
// 한계: 행동 규칙은 기본값(smart에는 3스테이지에서 기사가 가위를 도발로 막는 것, 4스테이지에서 기사가 곡괭이를 도발로 막고 궁수가 가둔 적부터 쏘는 것만 넣음). 가방·지도 규칙이 바뀌면 여기도 고친다.
const S=require('./battle_code.js'),{HEROES,GEAR,ITEMS,pick}=S;
const [,,N0,MODE='smart',P='base',UN='none',ST0='1']=process.argv,N=+N0||1000,smart=MODE=='smart';
const START=['knight','spear','archer','priest'],LV0={1:0,2:3,3:4,4:6}, // 해금 all: 해금 조건을 모두 채운 사람
 POOL=UN=='all'?[...START,'headsman','oath','lantern','duelist','plague']:START,HIRE=[...new Set([...POOL,'bugler','gambler','hunter'])];
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const fit=(h,i)=>S.mainSkill(h).from.includes(i);
const arrange=H=>{const cur=H.filter(fit).length;if(cur==H.length)return H;return perms(H).map(p=>[p.filter(fit).length,p]).reduce((a,b)=>b[0]>a[0]?b:a)[1]};
const party=()=>{let k=P=='base'?START:P=='rand'?null:P.split(',');if(!k)do{k=[...POOL].sort(()=>Math.random()-.5).slice(0,4);k=perms(k).find(p=>p.every((x,i)=>HEROES[x].skills[HEROES[x].main].from.includes(i)))}while(!k);return k.map(x=>S.hero(x,x))};
const PR=['bash','pierce','aim','mercy','jackpot','cheat','guillo','rage','riposte','wick','dmg','hp','eagle','chain','blast','aura','feast','taunt','after','ever','judge','barb','sweep','ev','spd'];
const lvUp=h=>{while(h.pend){S.rollOpts(h);S.takePerk(h,smart?h.opts.slice().sort((a,b)=>PR.indexOf(a)-PR.indexOf(b))[0]:pick(h.opts))}};
const st={};const add=(k,v=1)=>{(st[k]??=[0,0]);st[k][0]+=v;st[k][1]++};
async function run(){
 let H=party(),stage=+ST0,inv={potion:1,bandage:2},bag=['cloak'];if(stage>1){H.forEach(h=>{for(let i=0;i<LV0[stage];i++)h.pend++,h.lv++;lvUp(h)})}
 const frac=()=>H.reduce((s,h)=>s+h.hp/h.max,0)/H.length;
 const hire=lv=>{const o=[0,1].map(()=>{const c=S.hero(pick(HIRE));S.autoLevel(c,Math.min(S.MAXLV,lv));return c});if(H.length<4){ // 자리가 맞는 사람부터
   const sc=c=>arrange([...H,c]).filter(fit).length;H.push(smart&&sc(o[1])>sc(o[0])?o[1]:o[0]);H=arrange(H)}};
 const gear=()=>{for(const h of H)if(!h.gear&&bag.length){const want=!smart?null:h.key=='priest'?['rosary','cloak','plate']:h.key=='knight'?['plate','chain','cloak','sword']:h.key=='oath'?['sword','plate']:['sword','cloak','boots','plate','chain'];
   const k=want?want.find(k=>bag.includes(k))||(bag[0]!='rosary'&&bag[0]):bag[0];if(k){bag.splice(bag.indexOf(k),1);S.equip(h,k)}}};
 const items=boss=>{for(let g=0;g<30;g++){const h=[...H].sort((a,b)=>a.hp/a.max-b.hp/b.max)[0],m=h.max-h.hp;if(m<=0)return;const f=h.hp/h.max;
   if(!smart&&f>.5)return;if(smart&&!boss&&f>.6)return;const k=inv.potion&&m>=(boss?8:13)?'potion':inv.bandage?'bandage':inv.potion?'potion':null;if(!k)return;inv[k]--;h.hp=Math.min(h.max,h.hp+ITEMS[k].heal)}};
 const camp=()=>{const j=H.filter(h=>h.inj).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0],all=H.reduce((s,h)=>s+Math.min(h.max-h.hp,Math.ceil(h.max*.3)),0);
   if(j&&(smart?j.max+4-j.hp+4>all:Math.random()<.5)){j.inj--;j.max+=4;j.hp=j.max}else H.forEach(h=>h.hp=Math.min(h.max,h.hp+Math.ceil(h.max*.3)))};
 for(;stage<=4;stage++){
  S.setStage(stage);if(stage>+ST0){camp();if(H.length<4)hire(LV0[stage])}
  if(smart&&stage==4)for(const h of H){if(h.key=='knight'&&h.rules[0].c!='foeWind')h.rules.unshift({c:'foeWind',s:'도발'});if(h.key=='archer')h.rules[0].p='key'}
  if(smart&&stage==3)for(const h of H)if(h.key=='knight'&&h.rules[0].c!='allyPrune')h.rules.unshift({c:'allyPrune',s:'도발'});
  add(`s${stage}.enterLv`,H.reduce((s,h)=>s+h.lv,0)/H.length);add(`s${stage}.enterN`,H.length);
  const map=S.genMap();let opts=map.rows[0];
  for(;;){
   let n;if(!smart)n=pick(opts);else{const f=frac(),sc=n=>n.type=='rest'?(f<.8?3:1):n.type=='treasure'?2:n.type=='recruit'?(H.length<4?5:.3):n.type=='elite'?(f>.85&&H.length==4?1.6:-2):n.type=='combat'?1:0,val=n=>sc(n)+.8*(n.conn.length?Math.max(...n.conn.map(i=>val(map.byId[i]))):0);n=opts.reduce((a,b)=>val(b)>val(a)?b:a)}
   opts=n.conn.map(i=>map.byId[i]);const t=n.type;
   if(t=='rest'){inv.bandage++;camp()}
   else if(t=='treasure'){bag.push(pick(Object.keys(GEAR)));inv[pick(Object.keys(ITEMS))]++}
   else if(t=='recruit')hire(LV0[stage]+Math.floor(n.r/2));
   else{
    gear();items(t=='boss');H=arrange(H);S.setH(H);S.setE(S.genEnemies(t,n.r));const oa=stage==2&&t=='boss'?S.pickOath():null;S.setOath(oa);
    const b4=H.length,key=`s${stage}.${t}`,hp0=H.reduce((s,h)=>s+h.hp,0),mx=H.reduce((s,h)=>s+h.max,0);if(t=='boss'){add(key+'.hp0',hp0/mx);add(key+'.lv',H.reduce((s,h)=>s+h.lv,0)/H.length);add(key+'.n',H.length)}
    const ok=await S.fight();H=S.getH();add(key,ok?1:0);if(oa)add('oath.'+oa,ok?1:0);add(key+'.rounds',S.rounds());add(key+'.dead',b4-H.length);if(t=='combat')add(`s${stage}.row${n.r}`,ok?1:0);if(!ok&&H.length)add(key+'.timeout');
    if(ok)add(key+'.loss',(hp0-H.reduce((s,h)=>s+h.hp,0))/mx);
    if(!ok)return void add(`s${stage}.clear`,0);
    for(const h of H){S.gainXp(h,(t=='elite'?2:1)*(stage==4?3:stage==3?2:1));lvUp(h)}
    if(t=='boss'){add(`s${stage}.clear`,1);break}
    if(t=='elite')bag.push(pick(Object.keys(GEAR)));if(Math.random()<.6)inv[pick(Object.keys(ITEMS))]++}
  }}
}
(async()=>{for(let i=0;i<N;i++)await run();
 const v=(k,p)=>st[k]?(p?(100*st[k][0]/st[k][1]).toFixed(0)+'%':(st[k][0]/st[k][1]).toFixed(1)):'-';console.log(`== ${MODE} ${P} 해금${UN} ${N}판, 시작 ${ST0}`);
 for(const s of[1,2,3,4])if(st[`s${s}.clear`]){const q=`s${s}.`;console.log(`${s}스테이지 도달 ${(100*st[q+'clear'][1]/N).toFixed(0)}% 클리어(들어온 판 중) ${v(q+'clear',1)} | 입장 레벨 ${v(q+'enterLv')} 인원 ${v(q+'enterN')}`);
  for(const t of['combat','elite','boss'])if(st[q+t])console.log(`   ${t.padEnd(6)} 승 ${v(q+t,1)} (n${st[q+t][1]}) 라운드 ${v(q+t+'.rounds')} 판당 사망 ${st[q+t+'.dead']?(st[q+t+'.dead'][0]/st[q+t+'.dead'][1]).toFixed(2):'-'} 체력 소모 ${v(q+t+'.loss',1)}${t=='boss'?` | 보스 앞 체력 ${v(q+t+'.hp0',1)} 레벨 ${v(q+t+'.lv')} 인원 ${v(q+t+'.n')}`:''} ${st[q+t+'.timeout']?'60라운드 초과 '+st[q+t+'.timeout'][1]:''}`);
  console.log('   구역별 일반전 승률 '+[0,1,2,3,4,5,6].map(r=>v(q+'row'+r,1)).join(' '))}})();
process.on('unhandledRejection',e=>{console.log('FAIL',e.stack||e);process.exit(1)});
