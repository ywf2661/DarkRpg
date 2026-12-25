// 전투 규칙 테스트. 사용법: node tools/test_battle.js
const assert=require('assert'),S=require('./battle_code.js');
const h=k=>Object.assign(S.hero(k,k,'calm'),{ev:0}),e=k=>Object.assign(S.mk({...S.FOES[k]},'e'),{ev:0});
const use=(u,n,mine,foes,pk)=>S.useSkill(u,u.skills.find(s=>s.n==n),mine,foes,pk);
const names=r=>r&&r.targets.map(t=>t.spr);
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
   for(let r=1;r<7;r++)for(const t of['combat','elite']){const x=S.genEnemies(t,r);assert.equal(x.filter(u=>u.wall).length,1);assert.ok(x[0].wall);assert.equal(x.length,Math.min(4,(r<2?2:r<4?3:4)+(t=='elite'?1:0)));if(t=='elite')assert.ok(x.some(u=>u.hook))}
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
 async '서약을 어긴 사람만 4 피해'(){
  const run=async(oath,k,rules,{last=null,dying=false,stone=true}={})=>{
   const a=h('knight'),b=h('spear'),u=h(k),p=k=='priest'?[a,b,u]:[u,a,b],E=[e(stone?'tb':'st')];E[0].hp=E[0].max=999;
   for(const x of p)x.hp=x.max=100;u.hp=50;u.rules=rules;u.last=last;u.dying=dying;if(dying)u.hp=0;
   S.setH(p);S.setE(E);S.setOath(oath);await S.turn(u);S.setOath(null);return{u,others:[a,b]}};
  const heal=[{c:'always',s:'성광'}],cure=[{c:'always',s:'치유'}],taunt=[{c:'always',s:'도발'}],bash=[{c:'always',s:'방패 강타'}];
  let r=await run('hide','knight',taunt);assert.equal(r.u.hp,46);assert.ok(r.others.every(x=>x.hp==100));
  assert.equal((await run('hide','knight',bash)).u.hp,50);
  assert.equal((await run('hide','knight',taunt,{stone:false})).u.hp,50);
  assert.equal((await run('heal','priest',heal)).u.hp,50);
  r=await run('heal','priest',cure);assert.ok(r.u.hp>=52&&r.u.hp<=55); // 자신을 6~9 치유하고 4를 맞음
  assert.equal((await run('same','knight',bash,{last:'방패 강타'})).u.hp,46);
  r=await run('same','knight',bash);assert.equal(r.u.hp,50);assert.equal(r.u.last,'방패 강타');
  r=await run('hide','knight',taunt,{dying:true});assert.ok(!r.u.dead&&r.u.hp==0);
 },
 async '기절하거나 쉬면 같은 짓 기록이 풀린다'(){
  const u=h('knight');u.last='도발';u.stun=true;S.setH([u]);S.setE([e('st')]);await S.turn(u);assert.equal(u.last,null);
  u.last='도발';u.rules=[];await S.turn(u);assert.equal(u.last,null);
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
};
(async()=>{let bad=0;for(const[n,f]of Object.entries(tests)){try{await f();console.log('ok  ',n)}catch(x){bad++;console.log('FAIL',n,'\n    ',String(x.message).split('\n').slice(0,6).join(' '))}}
 console.log(bad?`${bad}개 실패`:'모두 통과');process.exit(bad?1:0)})();
