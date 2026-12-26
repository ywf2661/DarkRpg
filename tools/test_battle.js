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
  r=await run('heal','priest',cure);assert.ok(r.u.hp>=52&&r.u.hp<=55); // 자신을 6~9 치유하고 4를 맞음
  assert.equal((await run('same','knight',bash,{last:'방패 강타'})).u.hp,48);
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
  for(const st of[1,2,3]){S.setStage(st);let n=0;for(let i=0;i<2000;i++){for(const[t,r]of[['combat',3],['elite',5],['boss',7]])assert.ok(!S.genEnemies(t,r).some(u=>u.trap));n+=S.genEnemies('combat',5).some(u=>u.trap)?1:0}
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
 '3스테이지 편성: 첫 두 구역에는 기도가 없고, 정예에는 위병이 앞에 선다'(){
  S.setStage(3);for(let i=0;i<100;i++){for(const r of[0,1])assert.ok(!S.genEnemies('combat',r).some(u=>u.spr=='thousand_prayers'));const x=S.genEnemies('elite',4);assert.equal(x.length,4);assert.ok(x[0].wall)}
  assert.deepEqual(S.genEnemies('boss',7).map(u=>u.spr),['moss_twig','web_weaver','thousand_prayers','bladed_bloom']);S.setStage(1);
 },
};
(async()=>{let bad=0;for(const[n,f]of Object.entries(tests)){try{await f();console.log('ok  ',n)}catch(x){bad++;console.log('FAIL',n,'\n    ',String(x.message).split('\n').slice(0,6).join(' '))}}
 console.log(bad?`${bad}개 실패`:'모두 통과');process.exit(bad?1:0)})();
