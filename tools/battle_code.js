// autobattle.html의 실제 전투 코드를 잘라 와서 연출만 빼고 Node에서 쓸 수 있게 한다.
// balance_sim.js(조합 밸런스)·campaign_sim.js(이어 하는 원정)·test_battle.js(규칙 테스트)가 같이 쓴다.
// 줄 단위 패턴으로 잘라 오므로, autobattle.html의 함수 경계가 바뀌면 아래 cut() 패턴도 고쳐야 한다.
const fs=require('fs'),path=require('path');
const L=fs.readFileSync(path.join(__dirname,'../prototype/autobattle.html'),'utf8').replace(/\r/g,'').split('\n');
const find=(re,from=0)=>{for(let i=from;i<L.length;i++)if(re.test(L[i]))return i;throw re};
const cut=(a,b)=>{const i=find(a);return L.slice(i,find(b,i)+1).join("\n")};
const code=[
 cut(/^const R=\(a,b\)/,/^function autoLevel/),
 cut(/^function genMap/,/^ return\{rows/)+'\n}',
 cut(/^function equip/,/^function unequip/),
 cut(/^const canPick=/,/^const canPick=/),
 cut(/^function genEnemies/,/^ return e;/)+'\n}',
 cut(/^const fxKind=/,/^const RANGED=/),
 cut(/^function useSkill/,/^ const d=.*t\.riposte/)+'\n}',
].join("\n").split("\n").filter(l=>!/^(const (BG|IMG|T|setPose)=|let (clkOff|H,E)|function hitstop)/.test(l)).join("\n");
const stub=`
const noop=()=>{};let paused=false,speed=1,focus,banner,active,pts=[],fxs=[],floats=[],corpses=[];
const T=()=>0,sleep=async()=>{},wait=async()=>{},float=()=>{floats=[{}]},fxAdd=noop,burst=noop,sfx=noop,impactFx=noop,preFx=noop,setPose=noop,tombFx=noop,hitstop=noop,log=noop;
const josa=(n,a,b)=>a;const IMG=new Proxy({},{get:()=>({height:100,width:500})});const ux=()=>0,uy=()=>0;
let H=[],E=[],sel;
`;
const tail=`
let rounds=0; // 마지막 전투의 라운드 수
async function fight(){let round=0;const at=H.slice();
 freshen();
 while(H.length&&E.length&&round<60){round++;
  for(const u of turnOrder()){if(!H.length||!E.length)break;if(!u.dead)await turn(u)}
  if(H.length&&E.length)await roundEnd()}
 rounds=round;lineUp(at);
 for(const h of H){h.stance=0;h.taunt=0;h.buff=0;h.stun=false;h.mark=0;h.braced=0}
 freshen();
 for(const h of H)if(h.dying){h.dying=false;h.inj=(h.inj||0)+1;h.max=Math.max(6,h.max-4);h.hp=1}
 return E.length==0&&H.length>0}
module.exports={PRAY,ELITE,ELITE_N,rollTr,crown,has,BOON,DROP,coinOf,setBoon:x=>boon=x,TRAITS,polRules,setPolicy:x=>policy=x,TRAP,GEAR,ITEMS,equip,unequip,freshen,rollGear:typeof rollGear=='undefined'?null:rollGear,genMap,wield,canPick,HEROES,FOES,PERKS,COND,OATHS,hero,mk,autoLevel,genEnemies,pickOath,useSkill,stuck:typeof stuck=='undefined'?null:stuck,decide,rageOf,tidy,roundEnd,lineUp,bloom,turnOrder,evNow,BUD_HP,BUD_T,halfName:typeof halfName=='undefined'?null:halfName,turn,jail,CELL_NEED,CELL_T,CELL_HURT,mainSkill,gainXp,rollOpts,takePerk,pick,R,fight,MAXLV,
 setBag:x=>bag=x,setCalled:x=>called=x,setH:x=>H=x,setE:x=>E=x,getH:()=>H,rounds:()=>rounds,getE:()=>E,cells:()=>cells,getSlot:()=>slot,setSlot:x=>slot=x,setLast:x=>lastAct=x,setStage:x=>stage=x,setOath:x=>oath=x};
`;
const m={exports:{}};new Function('module',stub+code+tail)(m);
module.exports=m.exports;
