// 정예의 특성마다 어떤 방침이 나은지 잰다(docs/design/2026-12-30-elite-traits.md). 정예 칸 하나를 레벨을 맞춘 파티가 체력 90%로 싸운다.
// 사용법: node tools/elite_sim.js <스테이지> [판수=400] [직업,직업,직업,직업] [특성+특성,...]   특성을 안 적으면 특성 없음과 열 가지를 하나씩
//   칸마다 남은 체력 %(승률 %). 태도 둘 가운데 나은 쪽을 적는다. 끝의 별표: 정예를 보고 바꾼 방침이 늘 하던 방침(약한 적·앞)보다 2 넘게 나음
const S=require('./battle_code.js'),[,,ST='1',N0,P,T]=process.argv,st=+ST,N=+N0||400,LV={1:2,2:4,3:5,4:7}[st],AIM={low:'약한 적',front:'앞에서',elite:'정예부터',late:'나중에'};
const party=P?P.split(','):['knight','spear','archer','priest'],sets=T?T.split(',').map(x=>x.split('+')):[[],...Object.keys(S.ELITE).filter(k=>S.ELITE[k].no!=st).map(k=>[k])];
(async()=>{S.setStage(st);console.log(`== ${st}스테이지 ${party} 레벨 ${LV}, ${N}판씩`);
 for(const tr of sets){const best={};
  for(const p in AIM)for(const m of['def','atk']){let hp=0,win=0;S.setPolicy({m,p});
   for(let i=0;i<N;i++){const H=party.map(k=>{const u=S.hero(k,k);S.autoLevel(u,LV);u.hp=Math.round(u.max*.9);return u}),mx=H.reduce((a,u)=>a+u.max,0);S.setH(H);S.setE(S.genEnemies('elite',4,false,tr.length?tr:undefined));
    if(await S.fight()){win++;hp+=S.getH().reduce((a,u)=>a+u.hp,0)/mx}}
   if(!best[p]||hp>best[p].hp)best[p]={hp,win,m}}
  const v=p=>100*best[p].hp/N,old=Math.max(v('low'),v('front')),now=Math.max(v('elite'),v('late'));
  console.log((tr.map(k=>S.ELITE[k].n).join('+')||'없음').padEnd(9,'　')+Object.keys(AIM).map(p=>`${AIM[p]} ${v(p).toFixed(0)}(${(100*best[p].win/N).toFixed(0)}) ${best[p].m=='atk'?'공':'방'}`).join('  ')+(now>old+2?'  *':''))}})();
process.on('unhandledRejection',e=>{console.log('FAIL',e.stack||e);process.exit(1)});
