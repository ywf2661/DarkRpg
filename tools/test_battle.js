// 전투 규칙 테스트. 사용법: node tools/test_battle.js
const assert=require('assert'),S=require('./battle_code.js'),TALK=require('../prototype/talk.js');
const h=k=>Object.assign(S.hero(k,k,'calm'),{ev:0}),e=k=>Object.assign(S.mk({...S.FOES[k]},'e'),{ev:0});
const use=(u,n,mine,foes,pk)=>S.useSkill(u,u.skills.find(s=>s.n==n),mine,foes,pk);
const names=r=>r&&r.targets.map(t=>t.spr);
// 장비 시험용: 장비를 찬 영웅(체력 50/50), 정해진 피해만 주는 적
const full=u=>Object.assign(u,{hp:50,max:50,crit:-1,bonus:0}),wear=(k,g)=>{const u=h(k);S.equip(u,g);return full(u)};
const skill=(u,n)=>u.skills.find(s=>s.n==n),foe=(s,o)=>Object.assign(e('st'),{crit:-1,bonus:0,hp:99,max:99,skills:[{n:'x',from:[0,1,2,3],to:[0],dmg:[10,10],...s}]},o);
// 성기사 시험용: 기사·성기사·창병·궁수와 1번을 10씩 때리는 적 하나. fixed: 주사위를 한 값으로 고정
const pal=()=>{const H=['knight','paladin','spear','archer'].map(k=>full(h(k))),t=foe();S.setH(H);S.setE([t]);return{p:H[1],H,t}};
const fixed=async(r,f)=>{const m=Math.random;Math.random=()=>r;try{await f()}finally{Math.random=m}};
// 거머리 의사 시험용: 기사·거머리 의사·창병·사제와 1번을 10씩 때리는 적 둘. 우리 편 피해는 1로 고정
const lee=()=>{const H=['knight','leech','spear','priest'].map(k=>full(h(k))),E=[foe(),foe()];for(const u of H)for(const s of u.skills)if(s.dmg)s.dmg=[1,1],s.stun=0;S.setH(H);S.setE(E);const[k,d,s,p]=H;k.rules=[{c:'always',s:'방패 강타',p:'front'}];return{k,d,s,p,H,E}};
// 묘비 시험용: 기사·창병·궁수·사제와 보스 편성 셋. 적은 모두 때리는 기술을 빼서 새김만 본다. 이름은 직업 열쇠와 같다
const nn=()=>{const n=e('nc');n.skills=n.skills.filter(s=>!s.raise);return n}; // 묘비를 못 세우는 강령술사: 자리 다툼 시험에 쓴다
const tomb=(E=[e('sk'),e('hk'),e('nc')])=>{S.setStage(1);const H=['knight','spear','archer','priest'].map(k=>full(h(k))),l=E.find(u=>u.lord);S.setH(H);S.setE(E);S.freshen();return{H,E,l,t:()=>S.getE().find(u=>u.tomb)}};
// 폭파공 시험용: 기사·폭파공·궁수·사제와 적들(체력 99). 폭발은 4로 고정. lost: 적마다 잃은 체력
const boom=(E=[foe(),foe(),foe(),foe()])=>{const H=['knight','bomber','archer','priest'].map(k=>full(h(k))),b=H[1];skill(b,'화약통').keg=[4,4];S.setH(H);S.setE(E);S.freshen();return{H,b,E}},lost=E=>E.map(t=>t.max-t.hp);
// 쇠뇌 사수 시험용: 기사·창병·쇠뇌 사수와 적 셋. 쇠뇌는 16으로 고정
const bow=(E=[foe(),foe(),foe()])=>{const H=['knight','spear','xbow'].map(k=>full(h(k))),x=H[2];skill(x,'쇠뇌').dmg=[16,16];S.setH(H);S.setE(E);S.freshen();return{H,x,E}};
const tests={
 '방패 뒤의 적은 근접으로 못 때린다'(){
  const k=h('knight'),E=[e('gd'),e('wh'),e('wl')];
  for(let i=0;i<30;i++)assert.deepEqual(names(use(k,'방패 강타',[k],E)),['gate_guard']);
  assert.equal(use(k,'방패 강타',[k],E,'back').blocked,true);
  assert.equal(!!use(k,'방패 강타',[k],E,'front').blocked,false);
 },
 '꿰뚫기도 방패에 막힌다'(){const a=h('knight'),s=h('spear');assert.deepEqual(names(use(s,'꿰뚫기',[a,s],[e('gd'),e('st')])),['gate_guard'])},
 '방패병이 2번이면 1·2번은 때릴 수 있다'(){const a=h('knight'),s=h('spear');assert.deepEqual(names(use(s,'꿰뚫기',[a,s],[e('st'),e('gd'),e('wh')])),['gate_sentry','gate_guard'])},
 '원거리와 갈고리는 방패를 넘는다'(){
  const f=[h('knight'),h('hunter'),h('archer'),h('priest')],E=[e('gd'),e('st'),e('wh'),e('wl')];
  assert.deepEqual(names(use(f[2],'조준 사격',f,E,'back')),['wail']);
  assert.deepEqual(names(use(f[1],'갈고리 투척',f,E,'back')),['wail']);
  assert.ok(['gate_guard','gate_sentry'].includes(names(use(f[3],'성광',f,E,'back'))[0]));
  assert.deepEqual(names(use(f[3],'성광',f,E,'back')),['gate_sentry']);
 },
 '기절한 방패병은 못 막는다'(){const k=h('knight'),E=[e('gd'),e('wh')];E[0].stun=true;assert.deepEqual(names(use(k,'방패 강타',[k],E,'back')),['whispers'])},
 '처형할 적이 방패 뒤에만 있으면 다음 규칙으로 넘어간다'(){
  const x=h('headsman'),E=[e('gd'),e('wh')];E[1].hp=1;
  assert.equal(use(x,'처형',[x],E),null);assert.equal(S.decide(x,[x],E).s.n,'도끼질');
 },
 '적의 근접 공격은 그대로'(){const g=e('gd');assert.ok(S.useSkill(g,g.skills[0],[g],[h('knight'),h('spear')]))},
 '1스테이지 적에는 방패병이 없다'(){S.setStage(1);for(let r=0;r<7;r++)for(let i=0;i<50;i++)assert.ok(!S.genEnemies('combat',r).some(u=>u.wall))},
 '2스테이지는 두 번째 노드부터 방패병이 한 명 앞에 선다'(){
  S.setStage(2);
  for(let i=0;i<100;i++){
   const a=S.genEnemies('combat',0);assert.equal(a.length,2);assert.ok(!a.some(u=>u.wall));assert.equal(a[0].spr,'gate_sentry');
   for(let r=1;r<7;r++)for(const t of['combat','elite']){const x=S.genEnemies(t,r,false);assert.equal(x.filter(u=>u.wall).length,1);assert.ok(x[0].wall);assert.equal(x.length,Math.min(4,(r<2?2:r<4?3:4)+(t=='elite'?1:0)));if(t=='elite')assert.ok(x.some(u=>u.hook))}
  }
  assert.deepEqual(S.genEnemies('boss',7).map(u=>u.spr),['gate_guard','gate_sentry','wail','watcher']);S.setStage(1);
 },
 '방금 이 기술을 안 씀: 두 기술을 번갈아 쓴다'(){
  const x=h('duelist');x.rules=[{c:'notLast',s:'찌르기'},{c:'notLast',s:'응수 자세'}];const E=[e('st')];
  assert.equal(S.decide(x,[x],E).s.n,'찌르기');x.last='찌르기';assert.equal(S.decide(x,[x],E).s.n,'응수 자세');
 },
 '어길 수 있는 서약만 나온다'(){
  const seen=p=>{S.setH(p.map(h));const o=new Set;for(let i=0;i<200;i++)o.add(S.pickOath());return[...o].sort()};
  assert.deepEqual(seen(['archer','spear']),['same']);
  assert.deepEqual(seen(['knight','archer']),['hide','same']);
  assert.deepEqual(seen(['duelist','priest','oath']),['heal','hide','same']);
 },
 async '서약을 어긴 사람만 피해: 치유·숨기 4, 같은 짓 2'(){
  const run=async(oath,k,rules,{last=null,dying=false,stone=true}={})=>{
   const a=h('knight'),b=h('spear'),u=h(k),p=k=='priest'?[a,b,u]:[u,a,b],E=[e(stone?'tb':'st')];E[0].hp=E[0].max=999;
   for(const x of p)x.hp=x.max=100;u.hp=50;u.rules=rules;u.last=last;u.dying=dying;if(dying)u.hp=0;
   S.setH(p);S.setE(E);S.setOath(oath);await S.turn(u);S.setOath(null);return{u,others:[a,b]}};
  const heal=[{c:'always',s:'성광'}],cure=[{c:'always',s:'치유'}],taunt=[{c:'always',s:'도발'}],bash=[{c:'always',s:'방패 강타'}];
  let r=await run('hide','knight',taunt);assert.equal(r.u.hp,46);assert.ok(r.others.every(x=>x.hp==100));
  assert.equal((await run('hide','knight',bash)).u.hp,50);
  assert.equal((await run('hide','knight',taunt,{stone:false})).u.hp,50);
  assert.equal((await run('heal','priest',heal)).u.hp,50);
  r=await run('heal','priest',cure);assert.ok(r.u.hp>=51&&r.u.hp<=53); // 자신을 5~7 치유하고 4를 맞음
  assert.equal((await run('same','knight',bash,{last:'방패 강타'})).u.hp,48);
  r=await run('same','knight',bash);assert.equal(r.u.hp,50);assert.equal(r.u.last,'방패 강타');
  r=await run('hide','knight',taunt,{dying:true});assert.ok(!r.u.dead&&r.u.hp==0);
 },
 async '기절하거나 쉬면 같은 짓 기록이 풀린다'(){
  const u=h('knight');u.last='도발';u.stun=true;S.setH([u]);S.setE([e('st')]);await S.turn(u);assert.equal(u.last,null);
  const v=h('archer');v.last='도발';S.setH([v,u]);S.setE([e('st')]);await S.turn(v);assert.equal(v.last,null); // 앞자리의 궁수는 방침대로 뒤로 물러난다
 },
 async '석판을 쓰러뜨린 행동에는 벌이 없다'(){
  const u=h('knight');u.hp=u.max=100;u.last='방패 강타';u.rules=[{c:'always',s:'방패 강타'}];const t=e('tb');t.hp=1;S.setH([u]);S.setE([t]);S.setOath('same');await S.turn(u);S.setOath(null);assert.equal(u.hp,100);
 },
 '피의 맹세자: 체력을 잃을수록 조금씩 세진다'(){
  const u=h('oath');u.max=26;assert.deepEqual([26,20,13,7,1,0].map(hp=>{u.hp=hp;return S.rageOf(u,u.skills[0])}),[0,1,4,5,7,8]);
  assert.equal(u.skills.length,1);assert.equal(S.rageOf(u,{dmg:[1,2]}),0);S.PERKS.rage.f(u);assert.equal(S.rageOf(u,u.skills[0]),11);
 },
 async '피의 맹세자: 빈사라고 피해가 두 배가 되지 않고, 회복도 없다'(){
  for(let i=0;i<200;i++){const u=h('oath'),t=e('st');u.max=26;u.hp=0;u.dying=true;u.bonus=0;t.hp=t.max=999;t.ev=0;S.setH([u]);S.setE([t]);await S.turn(u);const d=999-t.hp;assert.ok(d>=12&&d<=21,'피해 '+d);assert.equal(u.hp,0)}
 },
 // ── 3스테이지: 다시 피기 ──
 async '쓰러진 적은 봉오리가 되고, 두 라운드 끝에 체력 절반으로 한 번만 다시 핀다'(){
  S.setStage(3);const a=e('tw'),b=e('pr'),k=h('knight');a.max=26;S.setH([k]);S.setE([a,b]);
  a.dead=true;S.tidy();let E=S.getE();assert.equal(E.length,2);assert.equal(E[0].bud,S.BUD_T);assert.equal(E[0].hp,S.BUD_HP);assert.ok(!S.turnOrder().includes(E[0]));
  await S.roundEnd();assert.ok(E[0].bud);await S.roundEnd();assert.ok(!E[0].bud);assert.equal(E[0].hp,13);assert.ok(!E[0].dead);assert.equal(E[0].name,a.name);
  E[0].dead=true;S.tidy();assert.deepEqual(S.getE().map(x=>x.spr),['thousand_prayers']);S.setStage(1);
 },
 '봉오리를 밟으면 사라지고, 봉오리만 남으면 이긴다'(){
  S.setStage(3);S.setH([h('knight')]);const E=[e('tw'),e('wb'),e('pr')];S.setE(E);E[0].dead=true;S.tidy();E[0].dead=true;S.tidy();assert.equal(E.length,2);
  E[0].dead=true;S.tidy();assert.equal(E.length,2);E[1].dead=true;S.tidy();assert.equal(E.length,0);S.setStage(1);
 },
 '1·2스테이지에는 봉오리가 없다'(){for(const st of[1,2]){S.setStage(st);const E=[e('sk'),e('sk')];S.setH([h('knight')]);S.setE(E);E[0].dead=true;S.tidy();assert.equal(E.length,1);assert.ok(!E[0].bud)}S.setStage(1)},
 async '처형으로 쓰러진 적은 봉오리를 남기지 않는다'(){
  S.setStage(3);for(let i=0;i<30;i++){const x=h('headsman'),t=e('tw'),o=e('pr');t.hp=1;o.hp=o.max=999;S.setH([x]);S.setE([t,o]);await S.turn(x);assert.ok(!S.getE().some(q=>q.bud));assert.equal(S.getE().length,1)}S.setStage(1);
 },
 async '정원사가 서 있으면 몇 번이고 피고, 쓰러지면 봉오리가 모두 시든다'(){
  S.setStage(3);S.setH([h('knight')]);const E=[e('tw'),e('wb'),e('bb')];S.setE(E);
  for(let i=0;i<3;i++){E[0].dead=true;S.tidy();assert.ok(E[0].bud);await S.roundEnd();await S.roundEnd();assert.ok(!E[0].bud)}
  S.getH()[0].prune=1;E[0].dead=true;S.tidy();E[2].dead=true;S.tidy();assert.deepEqual(E.map(x=>x.spr),['web_weaver']);assert.ok(!S.getH()[0].prune);E[0].dead=true;S.tidy();assert.equal(E.length,0);S.setStage(1);
 },
 async '여럿을 치는 공격도 도발한 사람이 혼자 받는다'(){
  S.setStage(3);const k=h('knight'),b=h('archer'),c=h('priest'),f=e('fr');for(const x of[k,b,c]){x.hp=x.max=100;x.ev=0}S.setH([k,b,c]);S.setE([e('tw'),f]);
  await S.turn(f);assert.ok([k,b,c].every(x=>x.hp<100));for(const x of[k,b,c])x.hp=100;k.taunt=2;await S.turn(f);assert.ok(k.hp<100);assert.ok(b.hp==100&&c.hp==100);
  S.setStage(1);const s=h('spear'),E=[e('sk'),e('sk')];assert.equal(S.useSkill(s,s.skills[0],[h('knight'),s],E).targets.length,2);
 },
 '고약한 편성: 5~7구역 일반 전투에만, 1·2스테이지에서 가끔'(){
  for(const st of[1,2,3,4]){S.setStage(st);let n=0;for(let i=0;i<2000;i++){for(const[t,r]of[['combat',3],['elite',5],['boss',7]])assert.ok(!S.genEnemies(t,r).some(u=>u.trap));n+=S.genEnemies('combat',5).some(u=>u.trap)?1:0}
   assert.ok(st==3?n==0:n>130&&n<280,st+' '+n);assert.equal(S.genEnemies('combat',5,true).map(u=>u.fkey).join(),S.TRAP[st].keys.join())}S.setStage(1);
 },
 async '가위는 지난 라운드에 가장 많이 때린 사람을 겨누고, 도발이 대신 맞는다'(){
  S.setStage(3);const a=h('knight'),b=h('spear'),c=h('archer'),t=e('bb');S.setH([a,b,c]);S.setE([t]);for(const x of[a,b,c]){x.hp=x.max=200;x.ev=0}
  assert.equal(S.decide(t,[t],[a,b,c]).s.n,'칼날 줄기');a.dealt=3;b.dealt=9;await S.roundEnd();assert.deepEqual([a,b,c].map(x=>!!x.prune),[false,true,false]);assert.ok(![a,b,c].some(x=>x.dealt));
  assert.equal(S.decide(t,[t],[a,b,c]).targets[0],b);assert.ok(S.COND.allyPrune.f(a,[a,b,c],[t]));
  a.taunt=2;assert.equal(S.decide(t,[t],[a,b,c]).targets[0],a);await S.turn(t);assert.equal(b.hp,200);assert.ok(a.hp<200&&a.hp>=192,'대신 맞으면 1/4 '+a.hp);assert.ok(t.stun);t.stun=false;
  a.taunt=0;c.dealt=1;await S.roundEnd();assert.ok(c.prune&&!b.prune);await S.roundEnd();assert.ok(![a,b,c].some(x=>x.prune));S.setStage(1);
 },
 async '거미줄: 회피도 이동도 못 하고, 이미 걸린 사람은 다시 노리지 않는다'(){
  const a=h('archer'),b=h('knight'),w=e('wb');a.web=2;assert.equal(S.evNow(a),0);S.setH([a,b]);S.setE([w]);
  a.rules=[{c:'always',s:'move'}];assert.equal(S.decide(a,[a,b],[w]),null);assert.equal(S.useSkill(w,w.skills[0],[w],[a,b]).targets[0],b);b.web=1;assert.equal(S.useSkill(w,w.skills[0],[w],[a,b]),null);
  a.rules=[{c:'always',s:'move'}];await S.turn(a);assert.equal(S.getH()[0],a);await S.turn(a);assert.equal(S.getH()[1],a);
 },
 async '기도는 봉오리가 있을 때만, 한 라운드 앞당긴다'(){
  S.setStage(3);const p=e('pr'),t=e('tw');S.setH([h('knight')]);const E=[t,p];S.setE(E);assert.equal(S.decide(p,E,S.getH()).s.n,'되뇌는 저주');
  t.dead=true;S.tidy();assert.equal(S.decide(p,E,S.getH()).s.n,'꽃을 부르는 기도');await S.turn(p);assert.equal(E[0].bud,S.BUD_T-1);S.setStage(1);
 },
 '봉오리 대상: 봉오리부터, 봉오리 말고. 표식은 봉오리에 안 쓴다'(){
  S.setStage(3);const x=h('archer'),E=[e('tw'),e('wb'),e('pr')];S.setH([h('knight'),h('spear'),x]);S.setE(E);E[1].dead=true;S.tidy();const s=x.skills[0],to=p=>S.useSkill(x,s,S.getH(),E,p).targets[0];
  assert.ok(to('bud').bud);E[0].hp=3;assert.equal(to('live'),E[0]);E[0].hp=20;E[2].hp=9;assert.equal(to('live'),E[2]);assert.ok(to('low').bud);assert.ok(S.COND.foeBud.f(x,[],E));
  const l=h('lantern');E[0].dead=true;S.tidy();S.setH([h('knight'),h('spear'),l]);assert.equal(S.useSkill(l,l.skills[0],S.getH(),E,'front').targets[0],E[2]);S.setStage(1);
 },
 // ── 적의 자리 다툼: 제자리로 가려다 동료를 밀어내면 서로 자리만 바꾸게 된다 ──
 async '강령술사 둘이 2·3번이면 자리를 다투지 않고, 2번은 지팡이로 때린다'(){
  const k=h('knight'),E=[e('sk'),nn(),nn()];k.hp=k.max=999;S.setH([k]);S.setE(E.slice());
  assert.equal(S.decide(E[1],E,[k]).s.n,'지팡이질');assert.equal(S.decide(E[2],E,[k]).s.n,'저주');
  for(let r=0;r<6;r++){for(const u of E){u.stun=false;await S.turn(u)}assert.deepEqual(S.getE(),E)}
 },
 '창병 둘이 1·2번이면 1번은 창대로 친다'(){const k=h('knight'),E=[e('sp'),e('sp'),e('ar')];assert.equal(S.decide(E[0],E,[k]).s.n,'창대로 치기')},
 async '비켜 줘도 되는 동료와는 자리를 바꿔 제자리로 돌아간다'(){
  const k=h('knight'),E=[e('sk'),nn(),e('sk')];k.hp=k.max=999;S.setH([k]);S.setE(E.slice());assert.equal(S.decide(E[1],E,[k]),null);await S.turn(E[1]);assert.deepEqual(S.getE(),[E[0],E[2],E[1]]);
 },
 '처음부터 할 일이 없는 적이 있는 편성은 나오지 않는다'(){
  for(const st of[1,2,3,4]){S.setStage(st);for(const t of['combat','elite','boss'])for(let row=0;row<8;row++)for(let i=0;i<150;i++){
   const E=S.genEnemies(t,row);E.forEach((u,j)=>assert.ok(!S.stuck(u,E),`${st} ${E.map(x=>x.name)} ${j+1}번`))}}S.setStage(1);
 },
 // ── 4스테이지: 가두기 ──
 async '갇히면 진형에서 빠져 아무것도 못 하고, 라운드마다 5씩 잃다가 세 라운드 뒤에 제자리로 나온다'(){
  S.setStage(4);const H=['knight','spear','archer','priest'].map(h),n=e('nu');H.forEach(x=>x.hp=x.max=50);S.setH(H.slice());S.setE([n]);S.jail(n,H[1]);
  assert.deepEqual(S.getH(),[H[0],H[2],H[3]]);await S.turn(H[1]);assert.equal(n.hp,n.max);
  for(const hp of[45,40]){await S.roundEnd();assert.equal(H[1].hp,hp);assert.equal(S.cells().length,1)}
  await S.roundEnd();assert.equal(H[1].hp,35);assert.deepEqual(S.getH(),H);
  H[1].hp=3;S.jail(n,H[1]);await S.roundEnd();assert.equal(H[1].hp,1);await S.roundEnd();assert.equal(H[1].hp,1);await S.roundEnd();S.setStage(1);
 },
 async '가둔 적을 8 때리거나 쓰러뜨리면 문이 열리고, 다른 적을 때리면 안 열린다'(){
  S.setStage(4);const mkp=()=>['archer','knight','spear','priest'].map(h),hit=async(x,t,hp)=>{x.bonus=0;x.crit=-1;x.skills[1].dmg=[4,4];x.rules=[{c:'always',s:'단검',p:'low'}];t.hp=t.max=hp;await S.turn(x)};
  let H=mkp(),n=e('nu'),d=e('dg');S.setH(H.slice());S.setE([n,d]);S.jail(n,H[3]);await hit(H[0],n,99);assert.equal(S.cells()[0].need,4);await hit(H[0],n,99);assert.equal(S.cells().length,0);assert.deepEqual(S.getH(),H);
  H=mkp();n=e('nu');d=e('dg');S.setH(H.slice());S.setE([d,n]);S.jail(n,H[3]);for(let i=0;i<4;i++)await hit(H[0],d,99);assert.equal(S.cells().length,1);
  n.dead=true;S.tidy();assert.equal(S.cells().length,0);assert.deepEqual(S.getH(),H);S.setStage(1);
 },
 async '밖이 모두 쓰러지면 갇힌 사람이 나와 혼자 싸운다'(){
  S.setStage(4);const H=['knight','spear','priest'].map(h),n=e('nu');S.setH(H.slice());S.setE([n]);S.jail(n,H[2]);H[0].dead=H[1].dead=true;S.tidy();assert.deepEqual(S.getH(),[H[2]]);S.setStage(1);
 },
 '간병인: 도발한 사람을 가두고, 방금 갇힌 사람과 둘만 남은 파티는 가두지 않는다'(){
  S.setStage(4);const H=['knight','spear','archer','priest'].map(h),n=e('nu');S.setH(H.slice());S.setE([n]);H[2].taunt=2;for(let i=0;i<20;i++)assert.equal(S.decide(n,[n],S.getH()).targets[0],H[2]);
  S.jail(n,H[2]);assert.equal(S.decide(n,[n],S.getH()).s.n,'빗장질');n.dead=true;S.tidy();n.dead=false;S.setE([n]);H[2].taunt=0;for(let i=0;i<60;i++)assert.notEqual(S.decide(n,[n],S.getH()).targets[0],H[2]);
  assert.equal(S.decide(n,[n],H.slice(0,2)).s.n,'빗장질');S.setStage(1);
 },
 async '간수: 쇠창살이 매달린 자리에 선 사람을 가두고, 비키면 들어온 사람이 갇힌다. 간수가 쓰러지면 쇠창살도 사라진다'(){
  S.setStage(4);const H=['knight','spear','archer','priest'].map(h),w=e('wd');S.setH(H.slice());S.setE([w]);
  assert.equal(S.decide(w,[w],S.getH()).s.n,'심판의 열쇠');await S.roundEnd();assert.ok(S.getSlot()>=0&&S.getSlot()<4);
  S.setSlot(1);H[0].taunt=2;assert.equal(S.decide(w,[w],S.getH()).targets[0],H[1]);assert.ok(S.COND.selfSlot.f(H[1],S.getH()));
  H[1].rules=[{c:'selfSlot',s:'swap'}];await S.turn(H[1]);assert.deepEqual(S.getH().map(x=>x.key),['knight','archer','spear','priest']);
  await S.turn(w);assert.equal(S.cells()[0].u,H[2]);assert.equal(S.getSlot(),-1);S.setSlot(0);assert.equal(S.decide(w,[w],S.getH()).s.n,'심판의 열쇠');
  w.hp=w.max/2;assert.equal(S.decide(w,[w],S.getH()).s.n,'감금');S.setSlot(1);w.dead=true;S.tidy();assert.equal(S.getSlot(),-1);S.setStage(1);
 },
 async '간수: 더 가둘 수 없으면 쇠창살을 매달지 않는다(한 명, 체력이 절반 이하면 두 명까지)'(){
  S.setStage(4);const H=['knight','spear','archer','priest','hunter'].map(h),w=e('wd');H.forEach(x=>x.hp=x.max=99);S.setH(H.slice());S.setE([w]);
  S.jail(w,H[4]);await S.roundEnd();assert.equal(S.getSlot(),-1);w.hp=w.max/2;await S.roundEnd();assert.ok(S.getSlot()>=0);
  S.jail(w,H[3]);await S.roundEnd();assert.equal(S.cells().length,1);assert.ok(S.getSlot()>=0); // 첫 사람은 세 라운드가 지나 나왔다
  w.dead=true;S.tidy();S.setStage(1);
 },
 '옆으로 비키기: 맨 뒤면 앞사람과 바꾼다'(){const a=h('knight'),b=h('priest');b.rules=[{c:'always',s:'swap'}];assert.ok(S.decide(b,[a,b],[e('dg')]).swap);assert.equal(S.decide(b,[b],[e('dg')]),null)},
 async '굴착꾼: 한 차례 힘을 모아 다음 차례에 내리치고, 기절하거나 끌려오면 힘이 풀린다'(){
  S.setStage(4);const k=h('knight'),b=h('spear'),d=e('dg');for(const x of[k,b])x.hp=x.max=200;S.setH([k,b]);S.setE([d]);
  await S.turn(d);assert.ok(d.wind);assert.ok(S.COND.foeWind.f(k,[k,b],[d]));assert.equal(k.hp,200);await S.turn(d);assert.ok(k.hp<=188&&b.hp<=188);assert.ok(!d.wind);
  await S.turn(d);k.hp=b.hp=200;k.taunt=2;await S.turn(d);assert.ok(k.hp<200&&b.hp==200);
  await S.turn(d);assert.ok(d.wind);d.stun=true;await S.turn(d);assert.ok(!d.wind);
  const x=h('hunter'),o=e('sc');S.setH([k,x]);S.setE([o,o,d]);d.wind=1;x.rules=[{c:'always',s:'갈고리 투척',p:'back'}];x.crit=-1;d.hp=d.max=99;await S.turn(x);assert.ok(!d.wind);S.setStage(1);
 },
 async '얼어붙으면 다음 라운드까지 치유를 못 받고, 사제는 다른 사람을 고친다'(){
  S.setStage(4);const k=h('knight'),b=h('spear'),p=h('priest'),c=e('sc');S.setH([k,b,p]);S.setE([c]);k.hp=5;b.hp=10;k.noheal=2;p.rules=[{c:'always',s:'치유'}];
  await S.turn(p);assert.equal(k.hp,5);assert.ok(b.hp>10);b.noheal=p.noheal=2;const bh=b.hp;await S.turn(p);assert.equal(k.hp,5);assert.equal(b.hp,bh);await S.roundEnd();assert.ok(k.noheal);await S.roundEnd();assert.ok(!k.noheal);await S.turn(p);assert.ok(k.hp>5);S.setStage(1);
 },
 async '어릿광대: 방금 움직인 적을 한 번 더 움직이게 한다'(){
  S.setStage(4);const k=h('knight'),d=e('dg'),c=e('cl');k.hp=k.max=300;S.setH([k]);S.setE([d,c]);S.setLast(null);assert.equal(S.decide(c,[d,c],[k]).s.n,'조롱');
  await S.turn(d);assert.ok(d.wind);await S.turn(c);assert.ok(k.hp<=288);assert.ok(!d.wind);assert.ok(!d.again);S.setStage(1);
 },
 '가둔 적부터: 아무도 안 갇혔으면 체력 낮은 적'(){
  S.setStage(4);const H=['knight','spear','archer','priest'].map(h),E=[e('dg'),e('sc'),e('nu')];S.setH(H.slice());S.setE(E);E[0].hp=2;const to=()=>use(H[2],'조준 사격',H,E,'key').targets[0];assert.equal(to(),E[0]);
  S.cells().push({u:H[3],by:E[2]});assert.equal(to(),E[2]);S.cells().length=0;S.setStage(1);
 },
 '4스테이지 편성: 첫 두 구역에는 굴착꾼과 간병인이 함께 안 나오고, 간병인은 하나까지'(){
  S.setStage(4);for(let i=0;i<200;i++){for(const r of[0,1]){const k=S.genEnemies('combat',r).map(u=>u.fkey);assert.equal(k.length,2);assert.ok(!(k.includes('dg')&&k.includes('nu')))}
   for(const[t,r]of[['combat',3],['elite',2],['elite',6]]){const k=S.genEnemies(t,r,false).map(u=>u.fkey);assert.ok(k.filter(x=>x=='nu').length<2);assert.equal(k.includes('cl'),t=='elite')}}
  assert.deepEqual(S.genEnemies('boss',7).map(u=>u.fkey),['dg','sc','jk','wd']);S.setStage(1);
 },
 // ── 역병숙주 ──
 async '역병: 차례마다 절반(올림) 피해, 5마다 공격 -1, 최대 10'(){
  const p=h('plague'),k=h('knight'),t=e('st');p.bonus=0;p.crit=-1;k.hp=k.max=500;t.hp=t.max=200;S.setH([k,p]);S.setE([t]);p.rules=[{c:'always',s:'역병 포자'}];
  await S.turn(p);assert.equal(t.plague,2);assert.ok(t.hp==199||t.hp==198);for(let i=0;i<6;i++)await S.turn(p);assert.equal(t.plague,10);
  t.hp=200;t.skills=[{n:'x',from:[0],to:[0],dmg:[5,5]}];t.crit=-1;k.hp=500;await S.turn(t);assert.equal(t.hp,195);assert.equal(k.hp,497);t.plague=9;k.hp=500;await S.turn(t);assert.equal(k.hp,496);t.hp=195;t.plague=10;t.stun=true;await S.turn(t);assert.equal(t.hp,190);
 },
 async '역병으로 쓰러지면 바로 치워지고, 전염이 있으면 양옆으로 절반이 옮는다'(){
  const p=h('plague'),k=h('knight'),E=[e('sk'),e('st'),e('sp')];S.setH([k,p]);S.setE(E);const[a,b,c]=E;b.plague=5;b.hp=2;k.hp=k.max=99;await S.turn(b);assert.deepEqual(E,[a,c]);assert.equal(k.hp,99);assert.ok(!a.plague);
  S.PERKS.spread.f(p);const d=e('st');d.plague=5;d.hp=1;c.plague=9;E.splice(1,0,d);await S.turn(d);assert.equal(a.plague,3);assert.equal(c.plague,10);a.hp=1;c.hp=1;await S.turn(a);await S.turn(c);assert.equal(E.length,0);
 },
 async '체액 흡수: 역병의 절반만큼 자신을 치유, 얼어붙으면 못 함'(){
  const p=h('plague'),t=e('st');p.heal=0;p.max=50;p.hp=10;t.hp=t.max=200;t.plague=5;S.setH([p]);S.setE([t]);p.rules=[{c:'always',s:'체액 흡수'}];await S.turn(p);assert.equal(t.plague,6);assert.equal(p.hp,13);p.noheal=1;await S.turn(p);assert.equal(p.hp,13);
 },
 async '가둔 적의 역병 피해로도 문이 열리고, 봉오리에는 역병이 안 쌓인다'(){
  S.setStage(4);const H=['knight','spear','plague','priest'].map(h),n=e('nu');S.setH(H.slice());S.setE([n]);n.hp=n.max=99;S.jail(n,H[3]);n.plague=10;n.stun=true;await S.turn(n);assert.equal(S.cells()[0].need,3);n.stun=true;await S.turn(n);assert.equal(S.cells().length,0);
  S.setStage(3);const E=[e('tw'),e('pr')];S.setE(E);E[0].dead=true;S.tidy();H[2].rules=[{c:'always',s:'역병 포자',p:'bud'}];await S.turn(H[2]);assert.ok(!E[0].plague);S.setStage(1);
 },
 async '전투가 끝나면 끌려가거나 옮긴 자리가 처음 자리로 돌아온다'(){
  const H=['knight','spear','archer','priest'].map(h),at=H.slice();S.setH([H[3],H[1],H[0]]);S.lineUp(at);assert.deepEqual(S.getH().map(x=>x.key),['knight','spear','priest']); // 쓰러진 궁수 자리는 뒷사람이 채운다
  for(let n=0;n<20;n++){const P=['knight','spear','archer','priest'].map(h);P.forEach(x=>{x.max=x.hp=400});const k=e('hk'),q=e('hk');k.hp=q.hp=60;S.setH(P.slice());S.setE([e('sk'),k,q]);assert.ok(await S.fight());assert.deepEqual(S.getH().map(x=>x.key),P.map(x=>x.key))}
 },
 '역병 대상: 적은 적, 많은 적'(){const p=h('plague'),k=h('knight'),E=[e('sk'),e('st'),e('sp')];E[0].plague=3;E[2].plague=6;const to=x=>use(p,'역병 포자',[k,p],E,x).targets[0];assert.equal(to('plLow'),E[1]);assert.equal(to('plHigh'),E[2])},
 '3스테이지 편성: 첫 두 구역에는 기도가 없고, 정예에는 위병이 앞에 선다'(){
  S.setStage(3);for(let i=0;i<100;i++){for(const r of[0,1])assert.ok(!S.genEnemies('combat',r).some(u=>u.spr=='thousand_prayers'));const x=S.genEnemies('elite',4);assert.equal(x.length,4);assert.ok(x[0].wall)}
  assert.deepEqual(S.genEnemies('boss',7).map(u=>u.spr),['moss_twig','web_weaver','thousand_prayers','bladed_bloom']);S.setStage(1);
 },
 async '강령술사와 해골창병: 제자리로 돌아갈 수 없을 때만 앞자리 기술을 쓴다'(){
  const k=full(h('knight')),act=(u,E)=>{S.setH([k]);S.setE(E);const r=S.decide(u,E,[k]);return r&&(r.s?r.s.n:'이동')},n=nn(),s=e('sp'),a=e('sk'),b=e('sk');
  assert.equal(act(n,[n]),'지팡이질');assert.equal(act(n,[a,n]),'지팡이질');assert.equal(act(s,[s]),'창대로 치기');
  assert.equal(act(n,[a,n,b]),null);assert.equal(act(s,[s,a]),null);assert.equal(act(n,[a,b,n]),'저주'); // 끌려 나왔고 뒤에 자리가 있으면 지금처럼 한 차례를 써서 물러난다
  const E=[a,n,b];S.setE(E);await S.turn(n);assert.equal(E.indexOf(n),2);
 },
 // ── 성기사(docs/design/2026-12-28-paladin.md) ──
 async '가호: 나와 양옆만 받고, 다음 한 번의 피해를 1/3(올림) 막은 뒤 사라진다'(){
  const{p,H,t}=pal();await S.turn(p);assert.deepEqual(H.map(x=>!!x.ward),[true,true,true,false]);assert.equal(p.last,'가호');
  for(const[d,left]of[[9,44],[14,41],[10,44],[1,49]]){p.hp=50;p.ward=null;p.last=null;await S.turn(p);t.skills[0].dmg=[d,d];t.skills[0].to=[1];await S.turn(t);assert.equal(p.hp,left,`${d} 피해`);assert.ok(!p.ward)}
  p.hp=50;t.skills[0].dmg=[10,10];await S.turn(t);assert.equal(p.hp,40);
 },
 async '가호: 회피하면 남고, 여럿을 치는 공격은 각자의 가호로 막고, 전투가 끝나면 사라진다'(){
  const{p,H,t}=pal();await S.turn(p);t.skills[0]={n:'x',from:[0],to:[0,1],all:true,dmg:[9,9]};H[0].ev=1;for(let i=0;i<50&&H[0].hp==50;i++){p.hp=50;const w=!!p.ward;const k=H[0].ward;await S.turn(t);assert.equal(p.hp,w?44:41);if(H[0].hp==50)assert.ok(k&&H[0].ward);else assert.equal(H[0].hp,44)}
  H[2].ward||(p.last=null,await S.turn(p));assert.ok(H[2].ward);S.freshen();assert.ok(!H.some(x=>x.ward));
 },
 async '가호: 빈사면 그 한 번만 죽을 확률이 절반'(){
  const die=async(r,ward,dp)=>{const{p,H,t}=pal(),k=H[0];if(ward)await S.turn(p);k.dying=true;k.hp=0;if(dp)k.deathP=dp;await fixed(r,()=>S.turn(t));assert.ok(!k.ward);assert.equal(k.deathP,dp);return!!k.dead};
  assert.equal(await die(.45,false),true);assert.equal(await die(.3,false),true);assert.equal(await die(.3,true),false);assert.equal(await die(.19,true),true);
  assert.equal(await die(.15,false,.2),true);assert.equal(await die(.15,true,.2),false);
 },
 async '가호: 겹치지 않고 더 많이 막는 쪽이 남는다'(){
  const{p,H,t}=pal(),q=full(h('paladin'));S.PERKS.ward.f(q);q.rules=p.rules=[{c:'always',s:'가호'}];H[0]=q;S.setH(H);await S.turn(q);await S.turn(p);await S.turn(p);
  t.skills[0].to=[1];await S.turn(t);assert.equal(p.hp,45);await S.turn(t);assert.equal(p.hp,35);
 },
 async '가호는 서약과 반동을 막지 않고, 서약을 어기지도 않는다'(){
  const{p}=pal(),b=e('tb');S.setE([b]);S.setOath('heal');await S.turn(p);S.setOath('hide');p.last=null;await S.turn(p);assert.equal(p.hp,50);assert.ok(p.ward);
  p.rules=[{c:'always',s:'가호'}];S.setOath('same');await S.turn(p);S.setOath(null);assert.equal(p.hp,48);assert.ok(p.ward);
  const g=full(h('gambler'));g.rules=[{c:'always',s:'올인'}];g.ward={n:3};S.setH([g]);S.setE([foe({},{hp:9999})]);for(let i=0;i<99&&g.hp==50;i++)await S.turn(g);assert.equal(g.hp,47);assert.ok(g.ward);
 },
 async '성스러운 망치: 내 가호가 남아 있으면 +3, 기본 규칙은 가호와 망치를 번갈아 쓴다'(){
  const{p,t}=pal();skill(p,'성스러운 망치').dmg=[5,5];await S.turn(p);assert.equal(t.hp,99);await S.turn(p);assert.equal(t.hp,91);assert.ok(p.ward);await S.turn(p);assert.equal(p.last,'가호');p.ward=null;await S.turn(p);assert.equal(t.hp,86);
  S.setH([p]);p.last=null;assert.equal(S.decide(p,[p],[t]).s.n,'가호');
 },
 async '두터운 가호: 절반을 막는다. 되갚는 빛: 가호가 깨지면 때린 적이 4 피해'(){
  const{p,H,t}=pal(),k=H[0];S.PERKS.ward.f(p);await S.turn(p);await S.turn(t);assert.equal(k.hp,45);assert.equal(t.hp,99);
  S.PERKS.back.f(p);p.last=null;await S.turn(p);await S.turn(t);assert.equal(t.hp,95);await S.turn(t);assert.equal(t.hp,95); // 가호가 없으면 되갚지 않음
  S.setE([t,foe()]);S.equip(k,'shovel');k.hp=20;t.hp=4;p.last=null;await S.turn(p);await S.turn(t);assert.ok(t.dead);assert.equal(S.getE().length,1);assert.equal(k.hp,18); // 5 맞고, 삽으로 3 회복
 },
 // ── 칼리버 X(docs/design/2026-12-31-caliber-x.md) ──
 '칼리버 X: 3스테이지에 성기사가 있을 때만 한가운데에서 길이 하나로 모이고, 충원 칸이 그 자리를 덮지 않는다'(){
  for(const[st,k,want]of[[3,'paladin',true],[3,'knight',false],[2,'paladin',false],[3,'caliber',false]]){S.setStage(st);S.setH([h('spear'),h(k)]);for(let i=0;i<200;i++){const m=S.genMap(),all=m.rows.flat(),x=all.filter(n=>n.sword);
   assert.equal(x.length,want?1:0);assert.ok(all.some(n=>n.type=='recruit'));if(!want){assert.ok(m.rows[3].length>1);continue}
   assert.deepEqual([m.rows[3].length,x[0]===m.rows[3][0],x[0].type],[1,true,'treasure']);assert.ok(m.rows[2].every(n=>n.conn.join()==x[0].id));assert.deepEqual([...x[0].conn].sort(),m.rows[4].map(n=>n.id).sort())}}S.setStage(1);
 },
 '칼리버 X: 쥐면 기술이 바뀌고, 체력·강화·장비·이름은 남고, 없어진 기술의 규칙은 지워진다'(){
  const p=h('paladin');S.equip(p,'sword');p.lv=3;for(const k of['ward','hp','dmg']){p.pend=1;S.takePerk(p,k)}p.pend=1;p.opts=['back','ev'];p.hp=17;p.rules=[{c:'always',s:'가호'},{c:'offPos',s:'move'},{c:'always',s:'성스러운 망치'}];const{max,bonus,ev,spd}=p;S.wield(p);
  assert.deepEqual(p.skills.map(s=>s.n),['검은 기도','종언']);assert.deepEqual([p.key,p.cls,p.gear,p.hp,p.max,p.bonus,p.ev,p.spd,p.lv],['caliber','성기사','sword',17,max,bonus,ev,spd,3]);
  assert.deepEqual(p.perks,['vow','hp','dmg']);assert.deepEqual(p.opts,['thirst','ev']);assert.equal(skill(p,'검은 기도').pray,4);assert.deepEqual(p.rules,[{c:'offPos',s:'move'}]);assert.equal(S.HEROES.caliber.skills[0].pray,3);
 },
 async '칼리버 X: 종언은 체력 8을 바치고 준 피해의 1/3을 되찾는다. 1은 남긴다'(){
  const p=full(h('caliber')),t=foe();S.setH([p]);S.setE([t]);skill(p,'종언').dmg=[10,10];p.rules=[{c:'always',s:'종언',p:'low'}];const go=async hp=>{p.hp=hp;t.hp=99;await S.turn(p);return[p.hp,99-t.hp]};
  assert.deepEqual(await go(40),[35,10]);assert.deepEqual(await go(8),[4,10]);assert.deepEqual(await go(1),[4,10]);
  t.ev=.75;await fixed(.5,async()=>assert.deepEqual(await go(40),[32,0]));t.ev=0;
  p.hp=40;t.hp=4;S.setE([t,foe()]);await S.turn(p);assert.equal(p.hp,33); // 남은 체력만큼만 준 것으로 친다
  p.hp=40;p.noheal=2;await S.turn(p);assert.equal(p.hp,32);
  p.noheal=0;S.PERKS.thirst.f(p);S.setE([t]);assert.deepEqual(await go(40),[37,10]);
 },
 async '칼리버 X: 빈사여도 종언은 쓴다. 바치는 것 없이 베고 되찾은 만큼 일어난다. 기도는 못 쓴다'(){
  const p=full(h('caliber')),t=foe();S.setH([p]);S.setE([t]);skill(p,'종언').dmg=[10,10];const lie=o=>Object.assign(p,{hp:0,dying:true,noheal:0,pray:0},o);
  for(const m of['def','atk']){S.setPolicy({m,p:''});lie();assert.equal(S.decide(p,[p],[t]).s.n,'종언')}S.setPolicy({m:'def',p:''});
  lie();t.hp=99;await S.turn(p);assert.deepEqual([p.hp,p.dying,99-t.hp],[3,false,10]);
  lie();t.hp=99;t.ev=.75;await fixed(.5,()=>S.turn(p));assert.deepEqual([p.hp,p.dying,99-t.hp],[0,true,0]);t.ev=0; // 빗나가면 못 일어난다
  lie({noheal:2});t.hp=99;await S.turn(p);assert.deepEqual([p.hp,p.dying,99-t.hp],[0,true,10]); // 얼어붙었으면 베기만 한다
  lie();assert.equal(use(p,'검은 기도',[p],[t]),null);for(const s of[skill(p,'종언'),skill((u=>(S.PERKS.thirst.f(u),u))(h('caliber')),'종언')])assert.ok(s.desc.includes('빈사여도 씀'));
 },
 async '칼리버 X: 검은 기도는 2턴간 주는 피해 2배, 받는 피해 1.5배이고, 전투가 끝나면 사라진다'(){
  const p=full(h('caliber')),t=foe();S.setH([p]);S.setE([t]);skill(p,'종언').dmg=[10,10];p.rules=[{c:'always',s:'검은 기도'},{c:'always',s:'종언'}];
  await S.turn(p);assert.deepEqual([p.last,p.hp],['검은 기도',47]);await S.turn(t);assert.equal(p.hp,32);
  for(const want of[20,20]){t.hp=99;await S.turn(p);assert.deepEqual([p.last,99-t.hp],['종언',want])}
  await S.turn(p);assert.equal(p.last,'검은 기도');S.freshen();p.hp=50;await S.turn(t);assert.equal(p.hp,40);
 },
 '칼리버 X: 멘트는 성격마다 한 줄씩이고, 말하지 않기로 한 것은 나오지 않는다'(){
  const{see,take,leave}=TALK.swordScenes;assert.deepEqual([see,take,leave].map(s=>s.lines.filter(Array.isArray).map(x=>x[0]).join()),['0,1','0,1','0']);for(const L of[see,take,leave].flatMap(s=>s.lines.filter(Array.isArray).map(x=>x[2]))){assert.equal(L.length,11);assert.equal(new Set(L).size,11);L.forEach((l,i)=>{assert.ok(l&&l==l.trim());assert.ok(!/요([.!?…]|$)/.test(l),l)})}
  for(const s of[see,take,leave])assert.ok(!/역병|아이온|마녀|시계|왕자|아코스|칼리버/.test(JSON.stringify(s)));
  const u=S.hero('paladin','이사','calm'),q=S.hero('knight','오스릭');for(const k in TALK.swordScenes)for(const x of[q,undefined])for(const l of TALK.sword(k,u,x)){assert.ok(l.s&&!/[{}]|undefined/.test(l.s),l.s);if(l.p)assert.equal(/^\(.*\)$/.test(l.s),!x)}
  assert.ok(TALK.sword('take',u,q).at(-1).s.includes('이사는 줍지'));assert.ok(TALK.sword('leave',q,u)[0].s.includes('오스릭은 '));
 },
 '칼리버 X: 검을 쥔 사람은 어느 대화에서나 「……OO……OO」로만 말한다'(){
  const u=S.hero('paladin','이사'),q=S.hero('knight','오스릭','brave');u.spr=S.HEROES.caliber.spr;const mine=L=>L.filter(l=>l.p==u).map(l=>l.s.replace(/^\((.*)\)$/,'$1'));let n=0;
  for(const t of TALK.traits){u.trait=t;const W=mine(TALK.sword('take',u,q));assert.equal(W[0],TALK.swordScenes.take.lines[0][2][TALK.traits.indexOf(t)]); // 써 둔 말은 그대로 나온다
   for(const L of[W,...Array(40).fill().map(()=>mine(TALK.start([u,q,S.hero('spear'),S.hero('archer')],-1).lines))])for(const s of L){n++;assert.ok(TALK.halting.test(s),s)}}
  for(const s of TALK.cursedScenes)for(const x of s.lines)if(x[0]=='u')assert.ok(TALK.halting.test(x[2].replace(/\{0\}/,'이사')),x[2]);assert.ok(n>400);
 },
 '칼리버 X: 야영지에서 말을 거는 장면은 성격마다 하나, 혼자일 때 하나. 한 원정에서 다시 나오지 않는다'(){
  const C=TALK.cursedScenes;assert.deepEqual(C.map(s=>s.lead),[...C.slice(0,-1).map(s=>s.lead),null]);assert.deepEqual(C.slice(0,-1).map(s=>s.lead).sort(),Object.keys(S.TRAITS).sort());
  for(const s of C){assert.ok(s.name&&s.pre&&s.end&&s.lines.some(x=>x[0]=='u'),s.name);assert.equal(s.lines.filter(x=>Array.isArray(x[2])).length,s.lead?1:0);for(const x of s.lines)if(Array.isArray(x[2])){assert.equal(x[2].length,11,s.name);assert.equal(new Set(x[2]).size,11,s.name)}
   for(const[t,l]of[[null,s.pre],[null,s.end],...s.lines.flatMap(x=>typeof x=='string'?[[null,x]]:Array.isArray(x[2])?x[2].map((l,i)=>[TALK.traits[i],l]):[[x[0]=='u'?null:s.lead,x[2]]])]){assert.ok(l&&l==l.trim());assert.ok(!/역병|아이온|마녀|시계|왕자|아코스|칼리버/.test(l),l);if(t!='stolid')assert.ok(!/요([.!?…]|$)/.test(l),l)}}
  const seen=new Set;for(let n=0;n<3000;n++){const u=S.hero('paladin','이사');u.spr=S.HEROES.caliber.spr;const H=[u,...['knight','spear','archer'].slice(0,n%4).map((k,i)=>S.hero(k,['오스릭','엘라','렌'][i]))],told=[];
   for(let r;r=TALK.cursed(H,u,told);){assert.ok(!told.includes(r.i));told.push(r.i);seen.add(r.i);assert.ok(r.lines.some(l=>l.p==u));for(const l of r.lines){assert.ok(l.s&&!/[{}]|undefined/.test(l.s),l.s);if(l.p){assert.ok(H.includes(l.p)&&l.p!=l.q);assert.equal(/^\(.*\)$/.test(l.s),!l.q,l.s)}}}
   assert.equal(told.length,n%4?new Set(H.slice(1).map(h=>h.trait)).size:1)}
  assert.equal(seen.size,12);
 },
 // ── 거머리 의사(docs/design/2026-12-28-leech-doctor.md) ──
 async '거머리: 한 번에 한 적에게만 붙고, 그 적의 차례가 두 번 오면 떨어진다'(){
  const{d,E}=lee(),[a]=E,did=async()=>{await S.turn(d);return d.last};assert.equal(await did(),'거머리');assert.deepEqual(E.map(x=>x.leech||0),[2,0]);assert.equal(await did(),'사혈침');
  a.again=true;await S.turn(a);a.again=false;assert.equal(a.leech,2); // 추가 행동에서는 줄지 않는다
  await S.turn(a);assert.equal(await did(),'사혈침');await S.turn(a);assert.ok(!a.leech);assert.equal(await did(),'거머리');
  a.leech=0;S.PERKS.cling.f(d);await S.turn(d);assert.equal(a.leech,3);
 },
 async '거머리: 체력이 절반 이하인 아군이 그 적을 맞히면 7 회복한다'(){
  const{k,d,E}=lee(),[a,b]=E,hit=async hp=>{k.hp=hp;await S.turn(k);return k.hp};
  assert.equal(await hit(10),10);await S.turn(d);
  for(const[hp,want]of[[26,26],[25,32],[1,8]])assert.equal(await hit(hp),want,`체력 ${hp}`);
  k.dying=true;assert.equal(await hit(0),7);assert.ok(!k.dying);
  a.ev=.75;await fixed(.5,async()=>assert.equal(await hit(20),20));a.ev=0; // 회피당하면 없음
  k.rules[0].p='back';assert.equal(await hit(20),20);k.rules[0].p='front'; // 다른 적을 때리면 없음
  b.hp=999;d.hp=20;await S.turn(d);assert.equal(d.last,'사혈침');assert.equal(d.hp,27); // 의사 자신도
  a.hp=1;assert.equal(await hit(20),27);assert.ok(a.dead); // 쓰러뜨려도
  S.PERKS.starve.f(d);await S.turn(d);assert.equal(b.leech,2);assert.equal(await hit(20),29);
 },
 async '거머리: 여럿을 치면 한 번만, 반격과 역병 피해로는 회복하지 않는다'(){
  const{d,s,E}=lee(),[a]=E;await S.turn(d);s.hp=20;await S.turn(s);assert.equal(s.hp,27);assert.deepEqual(E.map(x=>x.hp),[97,98]);
  const u=full(h('duelist')),p=full(h('plague'));u.ev=.75;u.hp=p.hp=20;S.setH([u,p]);a.leech=2;await fixed(.5,()=>S.turn(a));assert.equal(u.hp,20);assert.ok(a.hp<97&&a.leech);
  Object.assign(a,{plague:4,rotBy:p,stun:true,leech:2});await S.turn(a);assert.deepEqual([u.hp,p.hp],[20,20]);
 },
 async '거머리가 붙어 있는 동안 우리 편 치유 기술만 절반(올림)이 된다'(){
  const{k,d,p,E}=lee(),cure=async(hp,s)=>{k.hp=hp;p.rules=[{c:'always',s}];await S.turn(p);return k.hp};skill(p,'치유').heal=[7,7];
  assert.equal(await cure(10,'치유'),17);await S.turn(d);assert.equal(await cure(10,'치유'),14);k.stun=true;assert.equal(await cure(10,'정화'),13);
  const j=e('jk');skill(j,'꿰매기').heal=[7,7];j.max=99;j.hp=10;S.setE([E[0],j]);E[0].leech=2;await S.turn(j);assert.equal(j.hp,17); // 적의 치유는 그대로
  E[0].leech=0;assert.equal(await cure(10,'치유'),17);
 },
 async '거머리: 봉오리에는 붙지 않고, 다시 핀 적에게서는 떨어져 있다'(){
  S.setStage(3);const{d}=lee(),E=[e('tw'),e('pr')];S.setE(E);await S.turn(d);assert.equal(E[0].leech,2);E[0].dead=true;S.tidy();assert.ok(E[0].bud);
  await S.turn(d);assert.equal(d.last,'거머리');assert.ok(!E[0].leech);assert.equal(E[1].leech,2);S.bloom(E[0]);assert.ok(!E[0].bud&&!E[0].leech);S.setStage(1);
 },
 async '거머리: 얼어붙으면 회복하지 못하고, 의사의 가면은 회복을 늘리고, 서약은 어기지 않는다'(){
  const{k,d}=lee(),hit=async()=>{k.hp=20;await S.turn(k);return k.hp};await S.turn(d);k.noheal=1;assert.equal(await hit(),20);k.noheal=0;S.equip(k,'mask');assert.equal(await hit(),30);
  const t=e('tb');t.hp=t.max=999;S.setE([t]);S.setOath('heal');await S.turn(d);assert.equal(d.last,'거머리');k.gear=null;assert.equal(await hit(),27);assert.equal(d.hp,50);S.setOath(null);
 },
 // ── 난이도(docs/design/2026-12-28-difficulty.md) ──
 '보스전만 적 체력이 오른다'(){
  const hp=(st,type,row)=>{S.setStage(st);const x=S.genEnemies(type,row,false)[0];S.setStage(1);return x.max};
  assert.deepEqual([1,2,3,4].map(s=>hp(s,'boss',7)),[132,97,98,140]);assert.deepEqual([1,2,3,4].map(s=>hp(s,'combat',2)),[25,30,37,61]);assert.equal(S.genEnemies('boss',7).at(-1).max,110);
 },
 '출전할 때 같은 직업은 한 명까지 고른다'(){
  S.setH([]);assert.ok(S.canPick('knight'));S.setH([h('knight')]);assert.ok(!S.canPick('knight'));assert.ok(S.canPick('spear'));S.setH(['knight','spear','archer','priest'].map(h));assert.ok(!S.canPick('leech'));
 },
 '고양·도발·기절 같은 전투 상태는 다음 전투로 넘어가지 않는다'(){
  const b=full(h('bugler')),k=full(h('knight')),K=['buff','taunt','stun','stance','braced'];S.setH([k,b]);S.setE([foe()]);for(const x of K)k[x]=2;
  S.freshen();assert.deepEqual(K.filter(x=>k[x]),[]);
 },
 async '나팔수의 경적: 적 1·2번을 함께 치고 기절은 따로 굴린다. 방패를 넘고, 강화하면 30%'(){
  const b=full(h('bugler')),k=full(h('knight')),H=[k,b];assert.deepEqual(names(use(b,'경적',H,[e('gd'),e('st'),e('wh')],'low')),['gate_guard','gate_sentry']);assert.deepEqual(names(use(b,'경적',H,[e('st')])),['gate_sentry']);
  b.rules=[{c:'always',s:'경적'}];const go=async r=>{const E=[foe(),foe(),foe()];S.setH(H);S.setE(E);await(r==null?S.turn(b):fixed(r,()=>S.turn(b)));return E};
  assert.deepEqual((await go(.1)).map(t=>[99-t.hp,!!t.stun]),[[1,true],[1,true],[0,false]]);assert.ok((await go(.2)).every(t=>!t.stun));
  S.PERKS.blast.f(b);assert.equal(skill(b,'경적').all,true);assert.deepEqual((await go(.2)).map(t=>!!t.stun),[true,true,false]);assert.ok((await go(.35)).every(t=>!t.stun));
  let one=0;for(let i=0;i<300;i++){const[x,y]=await go();one+=!!x.stun!=!!y.stun}assert.ok(one>60,one);
 },
 '기술과 강화 설명의 숫자가 실제 수치와 같다'(){
  const span=a=>a.join('~'),nums=u=>[u.riposte,...u.skills.flatMap(s=>[s.dmg,s.heal,s.keg])].filter(Boolean).map(span);
  const check=(u,why)=>{for(const s of u.skills){for(const a of[s.dmg,s.heal,s.keg])if(a)assert.ok(s.desc.includes(span(a)),`${why} ${s.n}: ${s.desc}`);
   if(s.stance)assert.ok(s.desc.includes(span(u.riposte))&&s.desc.includes(`+${u.stanceEv*100}%`),`${why} ${s.desc}`);if(s.leech)assert.ok(s.desc.includes(`${s.amt} 회복`),`${why} ${s.desc}`);
   if(s.stun)assert.ok(s.desc.includes(`${Math.round(s.stun*100)}% 기절`),`${why} ${s.desc}`);if(s.all)assert.ok(/동시에|모두/.test(s.desc),`${why} ${s.desc}`)}};
  for(const k in S.HEROES){check(h(k),k);for(const[id,p]of Object.entries(S.PERKS))if(p.c==k){const u=h(k),v=p.v;if(/~/.test(v[2]))assert.ok(nums(u).includes(v[2]),`${id} 전: ${v[2]}`);p.f(u);check(u,id);if(/~/.test(v[3]))assert.ok(nums(u).includes(v[3]),`${id} 후: ${v[3]}`);if(v[0]=='stun')assert.ok(u.skills.some(s=>s.stun&&`${Math.round(s.stun*100)}%`==v[3])&&p.d.includes(v[3]),`${id} 후: ${v[3]}`)}}
 },
 // ── 장비(docs/design/2026-12-27-gear.md) ──
 '장비를 차면 최대 체력만 오르고, 뺐다 껴도 체력이 차지 않는다'(){
  S.setBag([]);const u=h('knight');u.max=30;u.hp=5;for(let i=0;i<3;i++){S.equip(u,'plate');assert.deepEqual([u.hp,u.max],[5,38]);S.unequip(u);assert.deepEqual([u.hp,u.max],[5,30])}
  S.equip(u,'plate');u.hp=38;S.unequip(u);assert.deepEqual([u.hp,u.max],[30,30]);
 },
 '징 박힌 장화: 회피 5%'(){assert.equal(S.evNow(wear('knight','boots')),.05)},
 async '묘지기의 삽: 쓰러뜨리면 모두 체력 3 회복, 봉오리는 안 침'(){
  S.setStage(3);const a=wear('archer','shovel'),k=full(h('knight')),t=e('tw'),o=foe();a.rules=[{c:'always',s:'단검',p:'front'}];k.hp=a.hp=20;t.hp=1;S.setH([a,k]);S.setE([t,o]);
  await S.turn(a);assert.deepEqual([a.hp,k.hp],[23,23]);const b=S.getE()[0];assert.ok(b.bud);b.hp=1;await S.turn(a);assert.ok(!S.getE().includes(b));assert.deepEqual([a.hp,k.hp],[23,23]);
  o.hp=99;await S.turn(a);assert.deepEqual([a.hp,k.hp],[23,23]);S.setStage(1);
 },
 async '묘지기의 삽: 반격과 역병으로 쓰러뜨려도 회복한다'(){
  const d=wear('duelist','shovel'),t=foe({},{hp:1});d.ev=1;S.setH([d]);S.setE([t,foe()]);for(let i=0;i<60&&!t.dead;i++){d.hp=20;await S.turn(t)}assert.ok(t.dead);assert.equal(d.hp,23);
  const p=wear('plague','shovel'),k=full(h('knight')),r=foe();p.hp=k.hp=20;p.rules=[{c:'always',s:'역병 포자'}];S.setH([k,p]);S.setE([r,foe()]);r.taunt=9;await S.turn(p);assert.ok(r.plague);r.hp=1;await S.turn(r);assert.ok(r.dead);assert.deepEqual([k.hp,p.hp],[23,23]);
 },
 async '성수 적신 천: 기절하지 않는다'(){
  const t=foe({stun:99});for(const[u,want]of[[wear('knight','cloth'),false],[full(h('knight')),true]]){S.setH([u]);S.setE([t]);await S.turn(t);assert.equal(!!u.stun,want);assert.equal(u.hp,40)}
 },
 '가라앉은 창날: 근접 공격이 방패병을 넘는다'(){
  const a=h('knight'),s=wear('spear','tip'),E=[e('gd'),e('st')];assert.deepEqual(names(use(s,'꿰뚫기',[a,s],E)),['gate_guard','gate_sentry']);assert.ok(!use(s,'꿰뚫기',[a,s],E).blocked);
 },
 async '위병의 방패 조각: 1번 자리에서만 받는 피해 -1, 최소 1'(){
  const u=wear('knight','shard'),b=full(h('spear')),t=foe();S.setH([u,b]);S.setE([t]);await S.turn(t);assert.equal(u.hp,41);
  t.skills[0].dmg=[1,1];await S.turn(t);assert.equal(u.hp,40);t.skills[0].dmg=[10,10];t.skills[0].to=[1];S.setH([b,u]);await S.turn(t);assert.equal(u.hp,30);
 },
 async '정원사의 낫: 쓰러뜨린 적은 봉오리를 남기지 않는다'(){
  S.setStage(3);for(const[u,want]of[[wear('knight','sickle'),0],[full(h('knight')),1]]){const t=e('tw');t.hp=1;u.rules=[{c:'always',s:'방패 강타',p:'front'}];S.setH([u]);S.setE([t,foe()]);await S.turn(u);assert.ok(t.dead);assert.equal(S.getE().filter(x=>x.bud).length,want)}S.setStage(1);
 },
 async '깃털 망토: 여럿을 치는 공격만 절반'(){
  const u=wear('knight','mantle'),b=full(h('spear')),t=foe({to:[0,1],all:true,dmg:[11,11]});S.setH([u,b]);S.setE([t]);await S.turn(t);assert.deepEqual([u.hp,b.hp],[44,39]);
  u.taunt=5;await S.turn(t);assert.deepEqual([u.hp,b.hp],[38,39]);t.skills=[{n:'y',from:[0],to:[0],dmg:[10,10]}];await S.turn(t);assert.equal(u.hp,28);
 },
 async '시들지 않는 꽃: 전투마다 한 번, 라운드가 끝나면 체력 8로 일어난다'(){
  const u=wear('knight','flower'),b=full(h('spear')),down=()=>{u.hp=b.hp=0;u.dying=b.dying=true};S.setH([u,b]);S.setE([foe()]);down();await S.roundEnd();assert.deepEqual([u.hp,!!u.dying,b.hp,b.dying],[8,false,0,true]);
  down();await S.roundEnd();assert.ok(u.dying);S.freshen();await S.roundEnd();assert.equal(u.hp,8);
 },
 async '녹슨 곁쇠: 두 라운드 만에 나온다'(){
  S.setStage(4);const H=[...['knight','spear','archer'].map(h),wear('priest','pick')],n=e('nu');S.setH(H.slice());S.setE([n]);S.jail(n,H[3]);await S.roundEnd();assert.equal(S.cells().length,1);await S.roundEnd();assert.equal(S.cells().length,0);assert.deepEqual(S.getH(),H);S.setStage(1);
 },
 async '의사의 가면: 받는 치유 +3, 얼어붙지 않는다'(){
  const run=async m=>{const k=m?wear('knight','mask'):full(h('knight')),p=full(h('priest')),t=foe({noheal:true});p.rules=[{c:'always',s:'치유'}];p.skills.find(s=>s.n=='치유').heal=[5,5];S.setH([k,h('spear'),p]);S.setE([t]);await S.turn(t);assert.equal(!!k.noheal,!m);k.noheal=0;await S.turn(p);return k.hp};
  assert.equal(await run(true),48);assert.equal(await run(false),45);
 },
 async '광대의 방울: 전투마다 첫 차례에만 두 번 행동한다'(){
  const u=wear('knight','bell'),t=foe({},{hp:999,max:999});skill(u,'방패 강타').dmg=[5,5];u.rules=[{c:'always',s:'방패 강타'}];S.setH([u]);S.setE([t]);S.freshen();
  await S.turn(u);assert.equal(t.hp,989);await S.turn(u);assert.equal(t.hp,984);S.freshen();await S.turn(u);assert.equal(t.hp,974);
 },
 async '광대의 방울: 두 번째 행동에서는 도발이 줄지 않는다'(){
  const run=async u=>{u.rules=[{c:'always',s:'도발'}];S.setH([u]);S.setE([foe()]);S.freshen();await S.turn(u);u.rules=[];await S.turn(u);return u.taunt};
  assert.equal(await run(wear('knight','bell')),await run(full(h('knight'))));
 },
 async '광대의 방울: 갇혀서 지나간 차례에는 쓰이지 않는다'(){
  S.setStage(4);const u=wear('knight','bell'),n=e('nu');n.hp=n.max=999;skill(u,'방패 강타').dmg=[5,5];u.rules=[{c:'always',s:'방패 강타'}];S.setH([u,h('spear'),h('archer')]);S.setE([n]);S.freshen();S.jail(n,u);await S.turn(u);assert.equal(n.hp,999);
  for(let i=0;i<3;i++)await S.roundEnd();assert.equal(S.cells().length,0);await S.turn(u);assert.equal(n.hp,989);S.setStage(1);
 },
 '장비 뽑기: 스테이지 장비와 공통 장비를 가려 뽑고, 가진 것은 피한다'(){
  const common=['boots','cloak','plate','rosary','sword'],by={1:['chain','cloth','shovel'],2:['chain','shard','tip'],3:['flower','mantle','sickle'],4:['bell','mask','pick']};
  const seen=st=>{const o=new Set;for(let i=0;i<300;i++)o.add(S.rollGear(st));return[...o].sort()};
  S.setBag([]);S.setH([h('knight')]);assert.deepEqual(seen(0),common);for(const n in by)assert.deepEqual(seen(+n),by[n]);
  S.setBag(['cloth']);S.setH([wear('knight','chain')]);assert.deepEqual(seen(1),['shovel']);S.setBag(['cloth','shovel']);assert.deepEqual(seen(1),by[1]);S.setBag([]);
 },
 '장비마다 이름·짧은 설명·긴 설명이 있다'(){assert.equal(Object.keys(S.GEAR).length,16);for(const[k,g]of Object.entries(S.GEAR))assert.ok(g.n&&g.d&&g.x,k)},
 // ── 파티 방침과 개별 규칙 (docs/design/2026-12-29-party-policy.md) ──
 '처음에는 개별 규칙이 없고, 처음 방침은 직업의 기본 규칙 그대로다'(){for(const k in S.HEROES){const u=h(k);assert.deepEqual(u.rules,[],k);assert.deepEqual(S.polRules(u),S.HEROES[k].rules,k)}},
 '방침의 규칙은 그 직업이 가진 기술과 있는 조건만 쓴다'(){for(const m of['def','atk'])for(const p of['','low','front','strong','elite','late']){S.setPolicy({m,p});for(const k in S.HEROES){const u=h(k),r=S.polRules(u);assert.ok(r.length);for(const x of r)assert.ok(S.COND[x.c]&&(x.s=='move'||skill(u,x.s)),k)}}},
 '공격적: 기사는 도발하지 않고, 사제는 30% 이하에서만 치유한다'(){
  const H=['knight','spear','archer','priest'].map(h),E=[e('sk'),e('hk')];H[2].hp=H[2].max*.45;const act=i=>S.decide(H[i],H,E).s.n;
  assert.equal(act(0),'도발');assert.equal(act(3),'치유');S.setPolicy({m:'atk',p:''});assert.equal(act(0),'방패 강타');assert.equal(act(3),'성광');
  H[2].hp=H[2].max*.25;assert.equal(act(3),'치유');H[2].hp=H[2].max;H[0].hp=0;H[0].dying=true;assert.equal(act(3),'치유');
 },
 '노릴 적: 네 사람의 대상이 한 번에 바뀐다'(){
  const H=['knight','spear','archer','priest'].map(h),E=[e('sk'),e('hk'),e('st'),e('nc')];E[3].hp=1;E[1].skills=[{n:'x',from:[0],to:[0],dmg:[90,90]}];
  const aim=(p,i=2)=>{S.setPolicy({m:'def',p});return S.decide(H[i],H,E).targets[0]};
  assert.equal(aim(''),E[3]);assert.equal(aim('low'),E[3]);assert.equal(aim('front'),E[0]);assert.equal(aim('strong'),E[1]);assert.equal(aim('strong',0),E[1]);
 },
 '노릴 적은 기술과 짝을 이루는 대상을 덮어쓰지 않는다'(){S.setPolicy({m:'def',p:'front'});const p=k=>S.polRules(h(k)).map(r=>r.p);assert.deepEqual(p('hunter'),['back','pulled']);assert.deepEqual(p('lantern'),['front','mark']);assert.deepEqual(p('plague'),['plHigh','plLow','plHigh']);assert.deepEqual(p('archer'),['front',undefined])},
 '개별 규칙이 방침보다 먼저고, 맞는 줄이 없으면 방침대로 한다'(){
  const H=['knight','spear','archer','priest'].map(h),E=[e('sk'),e('hk')],k=H[0];S.setPolicy({m:'atk',p:'front'});
  k.rules=[{c:'allyDying',s:'도발'}];assert.equal(S.decide(k,H,E).s.n,'방패 강타');H[3].dying=true;assert.equal(S.decide(k,H,E).s.n,'도발');
  const a=H[2];a.rules=[{c:'always',s:'조준 사격',p:'back'}];assert.equal(S.decide(a,H,E).targets[0],E[1]);a.rules=[{c:'always',s:'단검'}];assert.equal(S.decide(a,H,E).s.n,'조준 사격'); // 자리가 안 맞는 줄은 건너뛴다
 },
 '대상 「방침대로」: 방침의 노릴 적을, 각자 알아서면 그 기술의 기본 대상을 따른다'(){
  const H=['archer','knight'].map(h),E=[e('sk'),e('hk')],a=H[0],k=H[1];E[1].hp=1;a.rules=[{c:'always',s:'단검',p:'pol'}];k.rules=[{c:'always',s:'방패 강타',p:'pol'}];
  assert.equal(S.decide(k,H,E).targets[0],E[0]);S.setPolicy({m:'def',p:'low'});assert.equal(S.decide(k,H,E).targets[0],E[1]);S.setPolicy({m:'atk',p:'front'});assert.equal(S.decide(k,H,E).targets[0],E[0]);assert.equal(S.decide(a,H,E).targets[0],E[0]);
 },
 '조건 겹치기: 둘 다 맞아야 한다'(){
  const H=['knight','spear','archer','priest'].map(h),k=H[0],t=()=>S.decide(k,H,E).s.n;let E=[e('sk')];S.setPolicy({m:'atk',p:''});k.rules=[{c:'allyDying',c2:'foeOne',s:'도발'}];
  assert.equal(t(),'방패 강타');H[1].dying=true;assert.equal(t(),'도발');E=[e('sk'),e('hk')];assert.equal(t(),'방패 강타');
 },
 '새 조건: 적의 수는 봉오리를 빼고 세고, 옆 아군만 본다'(){
  const H=['knight','spear','archer','priest'].map(h),C=(c,u,E=[])=>S.COND[c].f(u,H,E),b={bud:2,hp:9,max:9,skills:[]};
  assert.ok(C('foe3',H[0],[e('sk'),e('sk'),e('sk')]));assert.ok(!C('foe3',H[0],[e('sk'),e('sk'),b]));assert.ok(C('foeOne',H[0],[e('sk'),b]));assert.ok(!C('foeOne',H[0],[]));
  H[0].hp=H[0].max/2;assert.ok(C('nbHurt',H[1]));assert.ok(!C('nbHurt',H[2]));assert.ok(!C('nbHurt',H[0]));H[0].dying=true;assert.ok(C('nbDying',H[1]));assert.ok(!C('nbDying',H[2]));
 },
 async '첫 차례와 세 번째 차례마다: 전투마다 새로 세고, 기절한 차례는 세지 않는다'(){
  const k=full(h('knight')),t=foe({dmg:[0,0]},{hp:9999,max:9999});skill(k,'방패 강타').stun=0;S.setH([k]);S.setE([t]);S.setPolicy({m:'atk',p:''});S.freshen();
  const seen=[];k.rules=[{c:'first',s:'도발'},{c:'third',s:'도발'}];const go=async()=>{k.taunt=0;await S.turn(k);seen.push(k.last)};
  await go();await go();k.stun=true;await go();await go();await go();await go();await go();assert.deepEqual(seen,['도발','방패 강타',null,'도발','방패 강타','방패 강타','도발']);
  S.freshen();seen.length=0;await go();assert.deepEqual(seen,['도발']);
 },
 '강령술사는 1스테이지 보스전에만 나온다'(){
  S.setStage(1);const has=(t,r,x)=>S.genEnemies(t,r,x).some(u=>u.fkey=='nc');
  for(let r=0;r<7;r++)for(const t of['combat','elite'])for(let i=0;i<60;i++)assert.ok(!has(t,r),t+r);assert.ok(!has('combat',5,true));assert.ok(has('boss',7));
 },
 // ── 이름이 새겨지는 묘비(docs/design/2026-12-29-tombstone.md) ──
 '묘비: 1스테이지 보스전은 셋으로 시작하고, 그만큼 튼튼하고 세다'(){
  S.setStage(1);const E=S.genEnemies('boss',7);assert.deepEqual(E.map(u=>[u.fkey,u.max,u.bonus]),[['sk',132,5],['hk',172,5],['nc',110,5]]);assert.equal(E[2].name,'망자의 군주');
 },
 async '묘비: 군주의 첫 차례에 아무 자리에나 하나 솟고, 서 있는 동안에는 저주를 건다'(){
  const at=new Set;for(let i=0;i<80;i++){const{l,t}=tomb();assert.equal(S.decide(l,S.getE(),S.getH()).s.raise,true);await S.turn(l);assert.equal(S.getE().length,4);at.add(S.getE().indexOf(t()));
   assert.equal(t().hp,12);assert.equal(t().max,12);assert.ok(!t().who);const n=S.decide(l,S.getE(),S.getH());assert.ok(!n||n.move||['저주','지팡이질'].includes(n.s.n))}
  assert.deepEqual([...at].sort(),[0,1,2,3]);
  const{l,E}=tomb([e('sk'),e('hk'),e('sk'),e('nc')]);assert.notEqual(S.decide(l,E,S.getH()).s.raise,true,'적이 넷이면 설 자리가 없다');
 },
 async '묘비: 라운드가 끝날 때마다 새겨지고, 세 라운드면 빈사가 되어 다음 차례를 놓친다'(){
  let last;for(let i=0;i<40;i++){const{H,l,t}=tomb();await S.turn(l);H.forEach(h=>h.hp=50);await S.roundEnd();const w=t().who,b=t();assert.ok(H.includes(w));assert.equal(b.k,1);await S.roundEnd();assert.equal(b.k,2);assert.equal(b.who,w);assert.equal(w.hp,50);
   await S.roundEnd();assert.ok(!t());assert.equal(S.getE().length,3);assert.ok(w.dying&&w.stun&&w.hp==0);assert.ok(!l.stun);assert.deepEqual(H.filter(h=>h!=w).map(h=>h.hp),[50,50,50]);
   const n=w.n||0;await S.turn(w);assert.equal(w.n||0,n);assert.ok(!w.stun);
   await S.turn(l);await S.roundEnd();assert.notEqual(t().who,w,'바로 앞 사람과 빈사인 사람은 뺀다')}
 },
 async '묘비: 부수면 이름이 지워지고 군주가 다음 차례를 놓친 뒤 새로 세운다'(){
  const{H,E,l,t}=tomb();await S.turn(l);await S.roundEnd();const b=t(),w=b.who;b.hp=1;const a=H[2];a.rules=[{c:'foeTomb',s:'조준 사격',p:'tomb'}];await S.turn(a);
  assert.ok(!t());assert.equal(S.getE().length,3);assert.ok(l.stun);assert.equal(w.hp,50);await S.turn(l);assert.ok(!t()&&!l.stun);await S.roundEnd();assert.equal(w.hp,50);await S.turn(l);assert.ok(t()&&t()!=b);
 },
 async '묘비: 군주가 쓰러지거나 이름의 주인이 숨을 거두면 사라진다'(){
  let x=tomb();await S.turn(x.l);x.l.dead=true;S.tidy();assert.deepEqual(S.getE(),x.E.filter(u=>!u.lord&&!u.tomb));assert.equal(S.getE().length,2);
  x=tomb([e('nc')]);await S.turn(x.l);assert.equal(S.getE().length,2);x.l.dead=true;S.tidy();assert.equal(S.getE().length,0,'군주만 남았다면 이긴다');
  x=tomb();await S.turn(x.l);await S.roundEnd();x.t().who.dead=true;S.tidy();assert.ok(!x.t());assert.ok(!x.l.stun);assert.equal(S.getE().length,3);
 },
 async '묘비: 이미 빈사인 사람은 한 대 맞은 것으로 친다'(){
  for(const[r,dead]of[[.1,true],[.9,false]]){const{H,l,t}=tomb();await S.turn(l);await S.roundEnd();const w=t().who;w.hp=0;w.dying=true;await fixed(r,async()=>{await S.roundEnd();await S.roundEnd()});assert.equal(!S.getH().includes(w),dead);assert.ok(!t())}
 },
 async '묘비: 기절·역병·표식·거머리가 걸리지 않고, 차례도 없고, 적의 수에 들지 않는다'(){
  const{H,E,l,t}=tomb([e('nc')]);await S.turn(l);const b=t();b.hp=b.max=999;b.ev=0;if(S.getE()[0]!=b)S.getE().reverse();
  assert.ok(!S.turnOrder().includes(b));assert.ok(S.COND.foeOne.f(H[0],H,S.getE()));assert.ok(!S.COND.foe3.f(H[0],H,[e('sk'),e('hk'),b]));
  const hit=async(k,n)=>{const u=full(h(k));u.rules=[{c:'always',s:n,p:'tomb'}];const s=skill(u,n);if(s.stun)s.stun=1;const p=[h('knight'),h('knight'),u,h('knight')];if(!s.from.includes(2)){p[2]=p[0];p[0]=u}S.setH(p);await S.turn(u);return u};
  await hit('knight','방패 강타');await hit('plague','역병 포자');assert.ok(b.hp<999);assert.ok(!b.stun&&!b.plague);
  for(const[k,n]of[['lantern','비추기'],['leech','거머리']]){const u=h(k),p=[h('knight'),h('spear'),u];assert.equal(S.useSkill(u,skill(u,n),p,[b,l],'front').targets[0],l)}
  const p=h('plague');assert.equal(S.useSkill(p,skill(p,'역병 포자'),[h('knight'),p],[b,Object.assign(l,{plague:4})],'plLow').targets[0],l);
 },
 async '묘비: 갈고리로 끌어올 수 있고, 적은 묘비와 자리를 바꾸지 않는다'(){
  const{l,t}=tomb();await S.turn(l);const b=t(),E=[e('sk'),e('hk'),l,b];S.setE(E);const u=full(h('hunter'));u.rules=[{c:'foeTomb',s:'갈고리 투척',p:'tomb'}];b.hp=99;S.setH([h('knight'),u]);await S.turn(u);assert.equal(S.getE().indexOf(b),1);
  assert.equal(S.decide(l,[e('sk'),l,b],[h('knight')]).s.n,'지팡이질');
 },
 '묘비: 조건 「묘비가 서 있음」과 대상 「묘비부터」, 닿지 않으면 체력 낮은 적'(){
  const b=Object.assign(e('sk'),{tomb:true,hp:12}),a=e('sk'),c=e('hk'),k=h('knight');a.hp=5;assert.ok(S.COND.foeTomb.f(k,[k],[a,b]));assert.ok(!S.COND.foeTomb.f(k,[k],[a,c]));assert.equal(S.COND.foeTomb.st,1);
  assert.equal(use(k,'방패 강타',[k],[a,b],'tomb').targets[0],b);assert.equal(use(k,'방패 강타',[k],[a,c,b],'tomb').targets[0],a);
 },
 '묘비: 이름의 절반(한 글자면 받침을 뺀다)'(){assert.deepEqual(['오스릭','마렌','아그네스','렌'].map(S.halfName),['오스','마','아그','레'])},
 async '묘비: 정신을 붙드는 장비는 차례를 지키고, 전투가 끝나지 않는 일은 없다'(){
  const k=Object.entries(S.GEAR).find(([,g])=>g.nostun)[0],{H,l,t}=tomb();H.forEach(u=>S.equip(u,k));await S.turn(l);for(let i=0;i<3;i++)await S.roundEnd();const w=H.find(u=>u.dying);assert.ok(w&&!w.stun);
  let long=0;for(let i=0;i<150;i++){const P=['knight','spear','archer','priest'].map(k=>S.hero(k,k));P.forEach(u=>S.autoLevel(u,2));S.setH(P);S.setE(S.genEnemies('boss',7));await S.fight();if(S.rounds()>=60)long++}assert.ok(long<3,'60라운드를 넘긴 판 '+long);
 },
 // ── 입장 대화 (docs/design/2026-12-29-party-talk.md) ──
 '입장 대화: 성격마다 장면이 하나씩, 누구나 나올 수 있는 장면이 하나'(){
  assert.deepEqual(TALK.traits,Object.keys(S.TRAITS));assert.deepEqual(TALK.scenes.map(s=>s.lead),[null,...TALK.scenes.slice(1).map(s=>s.lead)]);
  assert.deepEqual(TALK.scenes.slice(1).map(s=>s.lead).sort(),Object.keys(S.TRAITS).sort());
 },
 '입장 대화: 받아치는 말은 성격마다 한 줄씩 있고, 빈 줄이 없다'(){
  for(const s of TALK.scenes){assert.ok(s.name&&s.pre&&s.end);for(const x of s.lines){if(typeof x=='string'){assert.ok(x);continue}
   const[p,q,t]=x;assert.ok(p>=0&&p<4&&(q==null||q>=0&&q<4&&q!=p),s.name);if(Array.isArray(t)){assert.equal(t.length,11,s.name+' '+t[0]);t.forEach(l=>assert.ok(l&&l==l.trim(),s.name))}else assert.ok(t&&s.lead&&p==0,s.name)}}
 },
 '입장 대화: 숨겨 둔 진실을 말하지 않고, 해요체는 우직한 사람만 쓴다'(){
  const all=TALK.scenes.flatMap(s=>[[null,s.pre],[null,s.end],...s.lines.flatMap(x=>typeof x=='string'?[[null,x]]:Array.isArray(x[2])?x[2].map((l,i)=>[TALK.traits[i],l]):[[s.lead,x[2]]])]);
  for(const[t,l]of all){assert.ok(!/역병|아이온|마녀|시계|왕자/.test(l),l);if(t!='stolid')assert.ok(!/요([.!?…]|$)/.test(l),l)}
 },
 '입장 대화: 일을 벌이는 사람은 그 성격이고, 바로 앞에서 본 장면은 다시 나오지 않는다'(){
  const party=(...tr)=>tr.map((t,i)=>S.hero(['knight','spear','archer','priest'][i],'이름'+i,t)),seen=new Set;
  for(let n=0;n<4000;n++){const H=party(...[0,0,0,0].map(()=>S.pick(TALK.traits))),last=n%12,r=TALK.start(H,last),s=TALK.scenes[r.i],first=r.lines[1+s.lines.findIndex(x=>x[0]===0)];seen.add(r.i);
   assert.notEqual(r.i,last);assert.equal(r.lines.length,s.lines.length+2);if(s.lead)assert.equal(first.p.trait,s.lead);else{assert.equal(first.p,H[0]);assert.equal(first.q,H[3])}
   for(const l of r.lines){assert.ok(l.s&&!/[{}]|undefined/.test(l.s),l.s);if(l.p){assert.ok(H.includes(l.p)&&l.p!=l.q);assert.equal(/^\(.*\)$/.test(l.s),!l.q,l.s)}}}
  assert.equal(seen.size,12);const same=party('calm','calm','calm','calm');assert.equal(TALK.start(same,0).i,TALK.scenes.findIndex(s=>s.lead=='calm'));assert.equal(TALK.start(same,TALK.start(same,0).i).i,0);
 },
 '대화: 묻는 말에는 물음표가 있고(문 앞의 노인만 뺀다), 장면마다 첫 지문이 다르다'(){
  const old=new Set(TALK.gateScenes.flatMap(s=>s.lines.filter(x=>x[0]==='B').map(x=>x[2])));
  for(const s of[...TALK.scenes,...TALK.bossScenes,...TALK.gateScenes,...TALK.cursedScenes,...Object.values(TALK.swordScenes)])for(const x of s.lines)if(Array.isArray(x))for(const l of[x[2]].flat())
   if(!old.has(l))assert.ok(!/([습입십닙합됩갑]니까|누구야|뭐야|어디야|왜 그래|어쩌라고)\./.test(l),l);
  assert.equal(new Set(TALK.scenes.map(s=>s.pre.split('.')[0])).size,12);for(const k of['bossScenes','gateScenes'])assert.equal(new Set(TALK[k].map(s=>s.pre)).size,12,k);
  for(const s of TALK.scenes){const c={};for(const x of s.lines)if(Array.isArray(x)&&x[1]!=null){const k=[x[0],x[1]].sort().join();c[k]=(c[k]||0)+1}assert.ok(Math.max(...Object.values(c))>=3,s.name)} // 두 사람이 세 번 이상 주고받는다
 },
 '입장 대화: 영웅마다 초상화 칸과 별명이 있다'(){for(const k in S.HEROES){const i=TALK.faces.indexOf(S.HEROES[k].spr);assert.ok(i>=0&&TALK.nicks[i]?.length==2&&/분$/.test(TALK.nicks[i][1]),k)}
  assert.equal(TALK.nicks.length,TALK.faces.length-1);assert.equal(new Set(TALK.nicks.flat()).size,TALK.nicks.length*2)},
 '입장 대화: 서로 별명으로 부르고, 이름은 「~라고 했나」로만 나온다'(){
  const T=TALK.scenes.flatMap(s=>s.lines.flatMap(x=>typeof x=='string'?[]:[x[2]].flat().map(l=>[x[1],l])));let nick=0,name=0;
  for(const[q,l]of T){if(!l.includes('{'))continue;assert.notEqual(q,null,'속마음에서는 부르지 않는다: '+l);if(/\{n[kh]\}/.test(l))nick++;else{assert.ok(/\{n:이라고\/라고\} 했/.test(l),l);name++}}
  assert.ok(nick>10&&name>4,nick+' '+name);
  const keys=Object.keys(S.HEROES).filter(k=>k!='caliber'),seen=new Set;for(let n=0;n<6000;n++){const at=n%keys.length,H=[0,1,2,3].map(i=>S.hero(keys[(at+i*3)%keys.length],['오스릭','이사','카일','엘라'][i],S.pick(TALK.traits)));
   for(const l of TALK.start(H,n%12).lines)if(l.q){const[a,b]=TALK.nicks[TALK.faces.indexOf(l.q.spr)];if(l.s.includes(a)||l.s.includes(b))seen.add(l.q.key);if(l.s.includes(l.q.name+(['오스릭','카일'].includes(l.q.name)?'이라고 했':'라고 했')))seen.add(l.q.name);for(const h of H)assert.ok(!l.s.includes(h.name)||l.s.includes('라고 했'),l.s)}}
  for(const k of[...keys,'오스릭','이사','카일','엘라'])assert.ok(seen.has(k),k);
 },
 '대화: 말투. 신중한·우직한·독실한·냉정한 사람과 망자의 군주는 욕하지 않고, 요즘 욕과 말더듬은 없다'(){
  for(const s of[...TALK.scenes,...TALK.bossScenes,...TALK.gateScenes,...TALK.cursedScenes,...Object.values(TALK.swordScenes)])for(const x of s.lines){if(typeof x=='string')continue;[x[2]].flat().forEach((l,i,a)=>{const t=x[0]=='B'?'B':a.length>1?TALK.traits[i]:s.lead;
   assert.ok(!/씨발|시발|미친|개새|병신|좆|존나|대박|[ㄱ-ㅎㅏ-ㅣ]/.test(l),l);assert.ok(!/(^|[ (])([가-힣]), \2/.test(l),'말더듬: '+l);
   if(['careful','stolid','devout','calm','B'].includes(t))assert.ok(!/새끼|염병|제기랄|빌어먹|지랄|뒈지|뒈질/.test(l),t+': '+l)})}
 },
 // ── 1스테이지 보스 앞 대화 (docs/design/2026-12-29-boss-talk.md) ──
 '보스 앞 대화: 성격마다 장면이 하나씩, 혼자 남았을 때의 장면이 하나. 갈라지는 말은 성격마다 한 줄'(){
  assert.deepEqual(TALK.bossScenes.map(s=>s.lead).sort(),[...Object.keys(S.TRAITS),null].sort());assert.ok(TALK.faces.includes(S.FOES.nc.spr));
  for(const s of TALK.bossScenes){assert.ok(s.name&&s.pre&&s.end);assert.ok(s.lines.some(x=>x[0]=='B'));for(const x of s.lines){if(typeof x=='string'){assert.ok(x);continue}
   const[p,q,t]=x;assert.ok(['B',0,1,2].includes(p)&&(q==null||['B',0,1].includes(q)&&q!=p),s.name);if(p==2)assert.equal(q,null,s.name+': 세 번째 사람은 속마음만');
   if(Array.isArray(t)){assert.equal(t.length,11,s.name+' '+t[0]);t.forEach(l=>assert.ok(l&&l==l.trim(),s.name))}else assert.ok(t&&(p==='B'||p===0&&s.lead),s.name)}}
 },
 '보스 앞 대화: 진실을 말하지 않고, 망자의 군주는 늘 높임말, 해요체는 우직한 사람만, 사람 수를 말하지 않는다'(){
  for(const s of TALK.bossScenes)for(const[t,l]of[[null,s.pre],[null,s.end],...s.lines.flatMap(x=>typeof x=='string'?[[null,x]]:Array.isArray(x[2])?x[2].map((l,i)=>[TALK.traits[i],l]):[[x[0]=='B'?'B':s.lead,x[2]]])]){
   assert.ok(!/역병|아이온|마녀|시계|왕자/.test(l),l);if(t!='stolid')assert.ok(!/요([.!?…]|$)/.test(l),l);if(t=='B')assert.ok(/(니다|니까|니다만|십시오|부터……)[.?]?$/.test(l),l);if(s.lead)assert.ok(!/[셋넷]|[세네] (사람|명)/.test(l),l)}
 },
 '보스 앞 대화: 넷이든 둘이든 이어지고, 혼자면 혼자 남은 장면이 나온다'(){
  const names=['오스릭','엘라','렌','아그네스'],party=(...tr)=>tr.map((t,i)=>S.hero(['knight','spear','archer','priest'][i],names[i],t)),lord=S.mk(S.FOES.nc,'e',1),seen=new Set;
  for(let n=0;n<6000;n++){const c=1+n%4,H=party(...Array(c).fill().map(()=>S.pick(TALK.traits))),r=TALK.boss(H,n%12,lord),s=TALK.bossScenes[r.i],L=r.lines;seen.add(r.i);
   if(c==1)assert.equal(s.lead,null);else assert.ok(H.some(h=>h.trait==s.lead));
   assert.equal(L.length,s.lines.length+2-(c==2?s.lines.filter(x=>x[0]===2).length:0));
   for(const l of L){assert.ok(l.s&&!/[{}]|undefined/.test(l.s),l.s);if(l.p){assert.ok((l.p==lord||H.includes(l.p))&&l.p!=l.q);assert.equal(/^\(.*\)$/.test(l.s),!l.q,l.s)}}
   const k=r.known;assert.equal(!!k,s.known!=null);if(k){assert.ok(H.includes(k));if(s.lead)assert.ok(L.some(l=>l.p==lord&&l.s.includes(k.name)||l.p==k&&l.s.includes(k.name)),s.name)}}
  assert.equal(seen.size,12);
  const two=party('calm','cruel'),i=TALK.boss(two,-1,lord).i;for(let n=0;n<50;n++)assert.notEqual(TALK.boss(two,i,lord).i,i);const same=party('calm','calm');assert.equal(TALK.boss(same,TALK.boss(same,-1,lord).i,lord).i,TALK.bossScenes.findIndex(s=>s.lead=='calm'));
 },
 '보스 앞 대화: 이름 뒤의 조사가 받침을 따른다'(){
  const lord=S.mk(S.FOES.nc,'e',1),said=(t,n)=>TALK.boss([S.hero('knight',n,t),S.hero('spear','브란',t)],-1,lord).lines.map(l=>l.s).join(' ');
  const has=(t,a)=>{let all='';for(let i=0;i<40;i++)all+=said(t,a[0]);assert.ok(a.slice(1).every(x=>all.includes(x)),all.slice(0,300))};
  has('stolid',['엘라','엘라요.','브란이오.']);has('brave',['엘라','엘라다.','브란이다.']);has('stubborn',['엘라','엘라야.','브란이야.']);
 },
 async '보스 앞 대화: 이름이 알려진 사람이 첫 묘비에 새겨지고, 그 뒤로는 무작위다'(){
  const seen=new Set;for(let i=0;i<60;i++){const{H,l,t:T}=tomb();await S.turn(l);const t=T();S.setCalled(H[2]);await S.roundEnd();assert.equal(t.who,H[2]);t.hp=0;t.dead=true;S.tidy();l.stun=false;await S.turn(l);await S.roundEnd();const w=S.getE().find(e=>e.tomb).who;assert.notEqual(w,H[2]);seen.add(w.key)}
  assert.equal(seen.size,3);
  for(let i=0;i<20;i++){const{H,l,t:T}=tomb();await S.turn(l);const t=T();S.setCalled(H[2]);H[2].dying=true;await S.roundEnd();assert.notEqual(t.who,H[2],'빈사면 다른 사람')}
  const{l,t:T}=tomb();await S.turn(l);const t=T();S.setCalled(S.hero('knight','떠난 사람'));await S.roundEnd();assert.ok(S.getH().includes(t.who));
 },
 // ── 2스테이지 입장 대화: 문 앞의 노인 (docs/design/2026-12-30-gate-talk.md) ──
 '문 앞의 노인: 성격마다 장면이 하나씩, 혼자일 때가 하나. 갈라지는 말은 성격마다 한 줄이고 겹치지 않는다'(){
  assert.deepEqual(TALK.gateScenes.map(s=>s.lead).sort(),[...Object.keys(S.TRAITS),null].sort());const all=[];
  for(const s of TALK.gateScenes){assert.ok(s.name&&s.pre&&s.end);assert.ok(s.lines.some(x=>x[0]=='B'));assert.equal(s.lines.filter(x=>Array.isArray(x[2])).length,2,s.name);for(const x of s.lines){if(typeof x=='string'){assert.ok(x);continue}
   const[p,q,t]=x;assert.ok(['B',0,1,2].includes(p)&&(q==null||['B',0,1].includes(q)&&q!=p),s.name);if(p==2)assert.equal(q,null,s.name+': 세 번째 사람은 속마음만');
   if(Array.isArray(t)){assert.equal(t.length,11,s.name+' '+t[0]);t.forEach(l=>assert.ok(l&&l==l.trim(),s.name));all.push(...t)}else assert.ok(t&&(p==='B'||p===0&&s.lead),s.name)}}
  assert.equal(all.length,264);assert.equal(new Set(all).size,264);
 },
 '문 앞의 노인: 정체를 말하지 않고, 노인은 짧은 반말, 해요체는 우직한 사람만, 사람 수와 별명은 말하지 않는다'(){
  for(const s of TALK.gateScenes)for(const[t,l]of[[null,s.pre],[null,s.end],...s.lines.flatMap(x=>typeof x=='string'?[[null,x]]:Array.isArray(x[2])?x[2].map((l,i)=>[TALK.traits[i],l]):[[x[0]=='B'?'B':s.lead,x[2]]])]){
   assert.ok(!/역병|아이온|마녀|시계|왕자|문지기|눈을|눈이|눈빛/.test(l),l);if(t!='stolid')assert.ok(!/요([.!?…]|$)/.test(l),l);if(t=='B')assert.ok(/(다|라|군|구나|는가|그대는|적어서|없으니)\.$/.test(l),l);
   assert.ok(!/\{n/.test(l),l);if(s.lead)assert.ok(!/[셋넷]|[세네] (사람|명)/.test(l),l)}
 },
 '문 앞의 노인: 넷이든 둘이든 이어지고, 혼자면 혼자일 때의 장면이 나온다. 묘비에 새길 이름은 넘기지 않는다'(){
  const names=['오스릭','엘라','렌','아그네스'],party=(...tr)=>tr.map((t,i)=>S.hero(['knight','spear','archer','priest'][i],names[i],t)),old={name:'문 앞의 노인'},seen=new Set;
  for(let n=0;n<6000;n++){const c=1+n%4,H=party(...Array(c).fill().map(()=>S.pick(TALK.traits))),r=TALK.gate(H,n%12,old),s=TALK.gateScenes[r.i],L=r.lines;seen.add(r.i);
   if(c==1)assert.equal(s.lead,null);else assert.ok(H.some(h=>h.trait==s.lead));assert.equal(r.known,undefined);
   assert.equal(L.length,s.lines.length+2-(c==2?s.lines.filter(x=>x[0]===2).length:0));
   for(const l of L){assert.ok(l.s&&!/[{}]|undefined/.test(l.s),l.s);if(l.p){assert.ok((l.p==old||H.includes(l.p))&&l.p!=l.q);assert.equal(/^\(.*\)$/.test(l.s),!l.q,l.s)}}}
  assert.equal(seen.size,12);
 },
 // ── 골라 가는 강화 (docs/design/2026-12-30-boons.md) ──
 async '강화: 근접·원거리 피해는 제 기술에만, 소수점은 확률로 올리고, 적에게는 걸리지 않는다'(){
  const hit=async(k,n,b,r=.5)=>{S.setBoon(b);const u=full(h(k)),t=foe();skill(u,n).dmg=[10,10];u.rules=[{c:'always',s:n,p:'front'}];const m=k=='archer'?[full(h('knight')),full(h('spear')),u]:[u];S.setH(m);S.setE([t]);await fixed(r,()=>S.turn(u));return 99-t.hp};
  assert.equal(await hit('knight','방패 강타',{}),10);assert.equal(await hit('knight','방패 강타',{melee:4}),12);assert.equal(await hit('knight','방패 강타',{far:4}),10);
  assert.equal(await hit('archer','조준 사격',{far:4}),12);assert.equal(await hit('archer','조준 사격',{melee:4}),10);
  assert.equal(await hit('knight','방패 강타',{melee:1},.4),10);assert.equal(await hit('knight','방패 강타',{melee:1},.6),11);
  S.setBoon({melee:4,far:4,crit:5});const{H,t}=pal();await fixed(.5,()=>S.turn(t));assert.equal(H[0].hp,40);
 },
 async '강화: 치명타 피해와 기절'(){
  const go=async(b,r,crit)=>{S.setBoon(b);const u=full(h('knight')),t=foe();u.crit=crit;Object.assign(skill(u,'방패 강타'),{dmg:[10,10]});u.rules=[{c:'always',s:'방패 강타'}];S.setH([u]);S.setE([t]);await fixed(r,()=>S.turn(u));return[99-t.hp,!!t.stun]};
  assert.equal((await go({},.5,1))[0],15);assert.equal((await go({crit:5},.5,1))[0],23);
  assert.equal((await go({},.45,-1))[1],false);assert.equal((await go({stun:5},.45,-1))[1],true);
  S.setBoon({stun:5});const s=full(h('spear')),t=foe();S.setH([s]);S.setE([t]);await fixed(.01,()=>S.turn(s));assert.ok(!t.stun,'기절이 없는 기술에는 붙지 않는다');
 },
 async '강화: 앞줄·뒷줄 방어는 자리를 따르고, 피해는 1보다 작아지지 않는다'(){
  const go=async(b,i,dmg)=>{S.setBoon(b);const{H,t}=pal();t.skills[0].to=[i];t.skills[0].dmg=[dmg,dmg];await fixed(.4,()=>S.turn(t));return 50-H[i].hp};
  assert.equal(await go({front:5},1,20),17);assert.equal(await go({front:5},2,20),20);assert.equal(await go({rear:5},2,20),14);assert.equal(await go({rear:5},1,20),20);assert.equal(await go({rear:5},3,1),1);
 },
 async '강화: 빈사에서 죽을 확률은 50%, 버티기를 끝까지 올리면 41%, 고집 센 사람은 그대로'(){
  const die=async(b,r,dp)=>{S.setBoon(b);const{H,t}=pal(),k=H[0];k.dying=true;k.hp=0;if(dp)k.deathP=dp;await fixed(r,()=>S.turn(t));return!!k.dead};
  assert.equal(await die({},.49),true);assert.equal(await die({},.51),false);assert.equal(await die({hold:3},.42),false);assert.equal(await die({hold:3},.4),true);assert.equal(await die({hold:3},.3,.2),false);
 },
 async '강화: 치유, 반격, 체력·회피·속도. 원정 도중에 만든 사람(고용)에게도 걸린다'(){
  const a=S.hero('duelist','a','calm');S.setBoon({hp:5,ev:5,spd:3});const b=S.hero('duelist','b','calm');assert.deepEqual([b.max-a.max,b.hp-a.hp,Math.round((b.ev-a.ev)*100),b.spd-a.spd],[5,5,5,3]);
  const cure=async x=>{S.setBoon(x);const p=full(h('priest')),k=full(h('knight')),m=full(h('spear'));k.hp=5;skill(p,'치유').heal=[8,8];S.setH([k,m,p]);S.setE([foe()]);await fixed(.5,()=>S.turn(p));return k.hp-5};assert.equal(await cure({}),8);assert.equal(await cure({heal:5}),10);
  const back=async x=>{S.setBoon(x);const d=full(h('duelist')),t=foe();d.riposte=[10,10];d.ev=1;S.setH([d]);S.setE([t]);await fixed(.5,()=>S.turn(t));return 99-t.hp};assert.equal(await back({}),10);assert.equal(await back({melee:4}),12);
 },
 async '수상한 조각: 정예와 보스에게서만, 정해 둔 확률로 나온다'(){
  const at=async(r,t)=>{let n;await fixed(r,async()=>{n=S.coinOf(t)});return n};assert.deepEqual([await at(.69,'elite'),await at(.7,'elite'),await at(.89,'boss'),await at(.9,'boss'),await at(0,'combat')],[8,0,15,0,0]);
  await fixed(0,async()=>assert.deepEqual([1,2,3].map(n=>S.coinOf('elite',n)),[8,12,16]));
 },
 '강화: 강화 열두 가지는 세 번에서 다섯 번까지, 단계마다 효과가 다르게 적힌다'(){
  const B=Object.values(S.BOON);assert.equal(B.length,12);for(const b of B){assert.ok(b.m>=3&&b.m<=5&&b.n&&b.t,b.n);assert.equal(new Set(Array.from({length:b.m+1},(_,l)=>b.v(l))).size,b.m+1,b.n)}
  assert.equal(S.BOON.hold.v(3),'41%');assert.equal(S.BOON.crit.v(5),'2.25배');
 },
 // ── 정예의 특성 (docs/design/2026-12-30-elite-traits.md) ──
 '특성: 한 묶음에서 하나까지, 스테이지마다 정해 둔 개수만큼. 3스테이지에는 불사가 없다'(){
  for(const st of[1,2,3,4]){S.setStage(st);const n=[0,0,0,0];for(let i=0;i<4000;i++){const t=S.rollTr();n[t.length]++;assert.equal(new Set(t.map(k=>S.ELITE[k].g)).size,t.length);assert.ok(st!=3||!t.includes('undy'))}
   [1,2,3].forEach(k=>assert.ok(Math.abs(n[k]/4000-(S.ELITE_N[st][k-1]||0))<.04,`${st} ${n}`))}S.setStage(1);
 },
 '특성: 지도의 정예 칸마다 정해져 있고, 정예 전투의 적 하나만 갖는다'(){
  for(const st of[1,2,3,4]){S.setStage(st);for(let i=0;i<60;i++){for(const n of S.genMap().rows.flat())assert.equal(!!n.tr,n.type=='elite');
   for(const row of[0,2,5]){const t=S.rollTr(),E=S.genEnemies('elite',row,undefined,t),x=E.filter(u=>u.tr);assert.equal(x.length,1);assert.equal(x[0].tr,t);if(t.includes('hunt'))assert.ok(!x[0].skills.some(s=>s.all&&s.dmg));if(t.includes('undy'))assert.ok(!x[0].wall)}
   assert.equal(S.genEnemies('elite',5,undefined,['iron'])[0].tr[0],'iron');assert.ok(S.genEnemies('elite',5,undefined,['curse'])[1].tr)}}S.setStage(1);
 },
 async '버티는 특성: 철갑은 세 라운드, 불사는 다른 적이 있을 때 세 번, 흡혈은 준 만큼, 재생은 15%'(){
  const k=full(h('knight')),o=foe({dmg:[1,1]}),hit=async t=>{k.rules=[{c:'always',s:'방패 강타',p:'elite'}];skill(k,'방패 강타').dmg=[10,10];skill(k,'방패 강타').stun=0;const b=t.hp;await S.turn(k);return b-t.hp};
  let t=foe({},{tr:['iron']});S.setH([k]);S.setE([t,o]);for(let i=0;i<3;i++){assert.equal(await hit(t),3);await S.roundEnd()}assert.equal(await hit(t),10);
  t=foe({},{tr:['undy'],hp:5,max:40});const E=[t,o];S.setE(E);for(let i=0;i<3;i++){t.hp=5;await hit(t);assert.ok(!t.dead&&t.hp==10&&t.stun,i)}t.hp=5;await hit(t);assert.ok(t.dead);
  t=foe({},{tr:['undy'],hp:5,max:40});S.setE([t]);await hit(t);assert.ok(t.dead);
  t=foe({},{tr:['undy'],hp:1,max:40,plague:4});S.setE([t,o]);await S.turn(t);assert.ok(!t.dead&&t.hp==10); // 역병으로 쓰러져도 일어난다
  t=foe({},{tr:['life'],hp:50});S.setE([t]);k.ev=0;await S.turn(t);assert.equal(t.hp,60);
  t=foe({},{tr:['regen'],hp:50,max:100});S.setE([t]);await S.roundEnd();assert.equal(t.hp,65);
 },
 async '때리는 특성: 광폭은 절반 아래에서 +5, 복수는 맞을 때마다 +1, 사냥꾼은 약해진 사람을 노리고 +4'(){
  const go=async(o,hp=50)=>{const a=full(h('knight')),b=full(h('spear'));b.hp=hp;const t=foe({to:[0,1]},o);S.setH([a,b]);S.setE([t]);await S.turn(t);return[50-a.hp,hp-b.hp]},sum=a=>a[0]+a[1];
  assert.equal(sum(await go({tr:['bers']})),10);assert.equal(sum(await go({tr:['bers'],hp:49})),15);assert.equal(sum(await go({tr:['rev'],rv:3})),13);
  for(let i=0;i<10;i++){assert.deepEqual(await go({tr:['hunt']},25),[0,14]);assert.deepEqual(await go({tr:['hunt']},40),[0,10])}
  const k=full(h('knight')),t=foe({},{tr:['rev']});S.setH([k]);S.setE([t]);k.rules=[{c:'always',s:'방패 강타'}];await S.turn(k);await S.turn(k);assert.equal(t.rv,2);
 },
 async '방해하는 특성: 반사는 근접에만 3, 저주는 치유 1/3, 선동은 다른 적만 +3'(){
  const k=full(h('knight')),a=full(h('archer')),p=full(h('priest')),x=full(h('spear')),t=foe({},{tr:['refl']});S.setH([k,x,a,p]);S.setE([t]);skill(k,'방패 강타').stun=0; /* 기절하면 t가 차례를 넘겨 선동을 볼 수 없다 */ k.rules=[{c:'always',s:'방패 강타'}];a.rules=[{c:'always',s:'조준 사격'}];
  await S.turn(k);await S.turn(a);assert.deepEqual([k.hp,a.hp],[47,50]);
  t.tr=['curse'];p.rules=[{c:'always',s:'치유'}];skill(p,'치유').heal=[9,9];k.hp=10;await S.turn(p);assert.equal(k.hp,13);t.tr=undefined;await S.turn(p);assert.equal(k.hp,22);
  const o=foe();t.tr=['cap'];S.setE([t,o]);k.hp=50;await S.turn(t);assert.equal(k.hp,40);await S.turn(o);assert.equal(k.hp,27);
 },
 async '반사로 숨을 거둔 사형집행인은 한 번 더 움직이지 않는다'(){
  const x=full(h('headsman')),b=full(h('spear')),t=foe({},{tr:['refl'],hp:1}),o=foe();x.hp=0;x.dying=true;x.deathP=1;x.rules=[{c:'always',s:'처형'}];S.setH([x,b]);S.setE([t,o]);await S.turn(x);
  assert.deepEqual(S.getH(),[b]);assert.deepEqual(S.getE(),[o]);assert.equal(o.hp,99);
 },
 '노릴 적: 정예부터와 정예는 나중에. 정예가 없으면 각자 알아서와 같다'(){
  const a=h('archer'),k=h('knight'),H=[k,h('spear'),a],E=[e('sk'),e('sp'),e('ar')];S.setStage(1);S.setH(H);S.setE(E);E[1].tr=['cap'];E[0].hp=9;E[1].hp=5;E[2].hp=7;
  const to=(u,m,p)=>{S.setPolicy({m,p});return E.indexOf(S.decide(u,H,E).targets[0])};
  assert.equal(to(a,'atk','elite'),1);assert.equal(to(k,'atk','elite'),1);assert.equal(to(a,'atk','late'),2);assert.equal(to(k,'atk','late'),0);
  E[1].tr=undefined;S.setPolicy({m:'def',p:''});const def=S.polRules(k);for(const p of['elite','late']){S.setPolicy({m:'def',p});assert.deepEqual(S.polRules(k),def)}
 },
 // ── 폭파공 (docs/design/2027-01-01-ranged-dealers.md 2장) ──
 async '화약통: 던질 때는 피해가 없고, 라운드가 끝날 때 그 자리와 양옆이 맞는다. 피할 수 없고 반사도 없다'(){
  const{b,E}=boom([foe({},{ev:1,tr:['refl']}),foe({},{ev:1}),foe({},{ev:1}),foe({},{ev:1})]);await S.turn(b);assert.deepEqual(lost(E),[0,0,0,0]);assert.equal(S.kegs().length,1);
  await S.roundEnd();assert.deepEqual(lost(E),[4,4,4,0]);assert.equal(b.hp,50);assert.equal(S.kegs().length,0);await S.roundEnd();assert.deepEqual(lost(E),[4,4,4,0]);
 },
 async '화약통은 사람이 아니라 자리에 떨어진다'(){
  let{b,E}=boom();const[w,x,y,z]=E;await S.turn(b);w.dead=true;S.tidy();await S.roundEnd();assert.deepEqual(lost([x,y,z]),[4,4,4]); // 2번에 던졌는데 앞이 비어 모두 당겨졌다
  ({b,E}=boom());b.rules=[{c:'always',s:'화약통',p:'back'}];await S.turn(b);E.splice(1);await S.roundEnd();assert.deepEqual(lost(E),[0]); // 4번에 던졌는데 하나만 남았다
 },
 async '던진 화약통은 폭파공이 쓰러지거나 갇혀도 터진다. 쓰러진 사람은 거머리로 회복하지 않는다'(){
  let{b,H,E}=boom();for(const t of E)Object.assign(t,{leech:2,leechAmt:7});b.hp=10;await S.turn(b);b.dead=true;S.tidy();assert.ok(!H.includes(b));await S.roundEnd();assert.deepEqual(lost(E),[4,4,4,0]);assert.equal(b.hp,10);
  S.setStage(4);const n=Object.assign(e('nu'),{hp:99,max:99});({b,H,E}=boom([foe(),n,foe()]));await S.turn(b);S.jail(n,b);assert.ok(!H.includes(b));await S.roundEnd();assert.deepEqual(lost(E),[4,4,4]);assert.equal(S.cells()[0].need,4);S.setStage(1);
 },
 async '폭발에는 표식, 고양, 장비, 강화, 거머리, 치명타가 다른 원거리 공격처럼 듣는다'(){
  const go=async(f,r=.5)=>{const x=boom();f(x);await S.turn(x.b);await fixed(r,()=>S.roundEnd());return{...x,d:lost(x.E)}};
  assert.deepEqual((await go(({E})=>Object.assign(E[0],{mark:2,markAmt:3}))).d,[7,4,4,0]);
  assert.deepEqual((await go(({b})=>{b.buff=3})).d,[6,6,6,0]);assert.deepEqual((await go(({b})=>S.equip(b,'sword'))).d,[6,6,6,0]);
  assert.deepEqual((await go(({b})=>{b.crit=1})).d,[6,6,6,0]);
  assert.equal((await go(({b,E})=>{b.hp=10;Object.assign(E[2],{leech:2,leechAmt:7})})).b.hp,17);
  S.setBoon({far:4});assert.deepEqual((await go(({b})=>{skill(b,'화약통').keg=[10,10]})).d,[12,12,12,0]);S.setBoon({melee:4});assert.deepEqual((await go(({b})=>{skill(b,'화약통').keg=[10,10]})).d,[10,10,10,0]);
 },
 async '폭발이 라운드 끝에서 가장 먼저다: 새길 묘비를 부수고, 새 봉오리는 그 라운드에 자라지 않고, 가위는 폭발 피해까지 센다'(){
  const{H,E,l}=tomb([e('sk'),e('nc')]);await S.turn(l);const t=S.getE().find(u=>u.tomb);assert.ok(t);t.k=2;t.who=H[0];t.hp=1;for(const x of S.getE())if(x!==t)x.hp=x.max=99;const b=full(h('bomber'));H.splice(1,1,b);skill(b,'화약통').keg=[4,4];b.rules=[{c:'always',s:'화약통',p:'tomb'}];
  l.stun=false;await S.turn(b);await S.roundEnd();assert.ok(!S.getE().includes(t));assert.ok(!H[0].dying&&H[0].hp==50);assert.ok(l.stun);
  S.setStage(3);let x=boom([Object.assign(e('tw'),{hp:1}),Object.assign(e('tw'),{hp:99,max:99}),Object.assign(e('bb'),{hp:99,max:99})]);await S.turn(x.b);await S.roundEnd();assert.equal(S.getE()[0].bud,S.BUD_T);assert.equal(x.b.prune,1);
  S.getE()[0].hp=4;x.b.rules=[{c:'always',s:'화약통',p:'bud'}];await S.turn(x.b);await S.roundEnd();assert.ok(!S.getE().some(u=>u.bud));S.setStage(1); // 봉오리도 맞는다
 },
 async '한 라운드에 둘을 던지면 하나씩 터지고, 다음 전투에는 남지 않는다'(){
  const{b,E}=boom();S.equip(b,'bell');S.freshen();await S.turn(b);assert.equal(S.kegs().length,2);await S.roundEnd();assert.deepEqual(lost(E),[8,8,8,0]);
  await S.turn(b);assert.equal(S.kegs().length,1);S.freshen();assert.equal(S.kegs().length,0);
 },
 async '폭발로 적이 모두 쓰러지면 그 라운드에 이긴다'(){const{H}=boom([foe({},{hp:3}),foe({},{hp:3})]);for(const u of H)u.stun=u.key!='bomber';assert.ok(await S.fight());assert.equal(S.rounds(),1)},
 '많이 휘말리는 자리: 셋 이상이면 2번, 둘이면 1번. 묘비는 세지 않고, 파티 방침이 덮어쓰지 않는다'(){
  const at=E=>{const{b,H}=boom(E);return E.indexOf(S.decide(b,H,E).targets[0])};assert.deepEqual([4,3,2,1].map(n=>at(Array.from({length:n},()=>foe()))),[1,1,0,0]);
  const t=()=>foe({},{tomb:true});assert.equal(at([foe(),t(),foe(),foe()]),1);assert.equal(at([foe(),t(),foe()]),1);
  for(const p of['low','front','strong']){S.setPolicy({m:'def',p});assert.equal(S.polRules(h('bomber'))[0].p,'most')}
 },
 '폭파공: 1번에서는 물러나고, 물러날 수 없으면 망치를 쓴다'(){
  const b=h('bomber'),E=[foe()];assert.ok(S.decide(b,[b,h('spear')],E).move);assert.equal(S.decide(b,[b],E).s.n,'망치');
 },
 async '폭파공의 강화: 화약 듬뿍은 4~6, 귀울림은 떨어진 자리의 적만 20% 기절'(){
  for(const ks of[['powder','ring'],['ring','powder']]){const{b,E}=boom();for(const k of ks)S.PERKS[k].f(b);const s=skill(b,'화약통');assert.deepEqual(s.keg,[4,6]);assert.ok(/4~6/.test(s.desc)&&/20%/.test(s.desc));await S.turn(b);await fixed(.19,()=>S.roundEnd());assert.deepEqual(E.map(t=>!!t.stun),[false,true,false,false])}
  const{b,E}=boom();S.PERKS.ring.f(b);await S.turn(b);await fixed(.21,()=>S.roundEnd());assert.ok(!E.some(t=>t.stun));
 },
 // ── 쇠뇌 사수 (같은 문서 3장) ──
 async '쇠뇌: 장전된 채로 시작해 쏘고, 장전하고, 다시 쏜다. 빗나가도 장전해야 한다'(){
  const{x,E}=bow(),did=async()=>{await S.turn(x);return x.last};S.freshen();assert.deepEqual([await did(),await did(),await did()],['쇠뇌','장전','쇠뇌']);assert.equal(99-E[0].hp,32);
  for(const t of E)t.ev=.75;const b=lost(E);S.freshen();await fixed(.5,()=>S.turn(x));assert.equal(x.last,'쇠뇌');assert.deepEqual(lost(E),b);assert.equal(await did(),'장전');
 },
 async '쇠뇌는 바로 뒤의 적을 꿰뚫어 절반(올림)을 준다. 노린 적이 피해도 뒤는 맞는다'(){
  const go=async(f,E=[foe(),foe(),foe()])=>{const y=bow(E);f(y.E);await fixed(.5,()=>S.turn(y.x));return lost(y.E)};
  assert.deepEqual(await go(E=>{E[0].hp=98;E[0].max=98}),[16,8,0]);assert.deepEqual(await go(E=>{E[2].hp=98;E[2].max=98}),[0,0,16]);
  assert.deepEqual(await go(E=>{E[0].hp=E[0].max=98;E[0].ev=.75}),[0,8,0]);assert.deepEqual(await go(E=>{E[0].hp=E[0].max=98;E[1].ev=.75}),[16,0,0]);
  const y=bow([foe(),foe()]);skill(y.x,'쇠뇌').dmg=[15,15];y.E[0].hp=98;await fixed(.5,()=>S.turn(y.x));assert.equal(99-y.E[1].hp,8);
 },
 '쇠뇌는 방패병에게 막히지 않고, 봉오리와 묘비도 꿰뚫는다'(){
  const x=h('xbow'),H=[h('knight'),h('spear'),x],g=e('gd'),b=e('st'),r=p=>S.useSkill(x,x.skills[0],H,[g,b,e('wl')],p);assert.deepEqual(names(r('front')),['gate_guard','gate_sentry']);assert.deepEqual(names(r('back')),['wail']);assert.ok(!r('back').blocked);
  const E=[foe(),foe({},{bud:2}),foe(),foe({},{tomb:true})];assert.deepEqual(S.useSkill(x,x.skills[0],H,E,'front').targets,[E[0],E[1]]);E.splice(1,1);assert.deepEqual(S.useSkill(x,x.skills[0],H,E.slice(1),'front').targets,[E[1],E[2]]);
 },
 async '기절하거나 끌려가도 장전은 그대로 남는다'(){
  const{x,H}=bow();await S.turn(x);await S.turn(x);assert.equal(x.last,'장전');x.stun=true;await S.turn(x);S.setH([x,...H.filter(u=>u!==x)]);assert.ok(S.decide(x,S.getH(),S.getE()).move);S.setH([H[0],H[1],x]);assert.equal(S.decide(x,S.getH(),S.getE()).s.n,'쇠뇌');
  assert.equal(S.decide(x,[x],S.getE()).s.n,'개머리판');
 },
 async '쇠뇌 사수의 강화: 굵은 화살은 16~22, 날랜 손은 노린 적을 쓰러뜨리면 바로 장전된다'(){
  const{x,E}=bow([foe({},{hp:1}),foe({},{hp:60}),foe()]);S.PERKS.thick.f(x);S.PERKS.quick.f(x);const s=skill(x,'쇠뇌');assert.deepEqual(s.dmg,[16,22]);assert.ok(/16~22/.test(s.desc));s.dmg=[16,16];
  await S.turn(x);assert.equal(E.length,2);await S.turn(x);assert.equal(x.last,'쇠뇌');await S.turn(x);assert.equal(x.last,'장전');
 },
};
(async()=>{let bad=0;for(const[n,f]of Object.entries(tests)){S.setPolicy?.({m:'def',p:''});S.setBoon({});try{await f();console.log('ok  ',n)}catch(x){bad++;console.log('FAIL',n,'\n    ',String(x.message).split('\n').slice(0,6).join(' '))}}
 console.log(bad?`${bad}개 실패`:'모두 통과');process.exit(bad?1:0)})();
