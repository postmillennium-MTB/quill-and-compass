const fs=require('fs');
function mkP(){const f=function(){};return new Proxy(f,{get(t,k){if(k===Symbol.toPrimitive)return()=>0;if(k==='length')return 0;if(k==='getContext')return()=>mkP();if(k==='getBoundingClientRect')return()=>({left:0,top:0,width:960,height:600});if(k==='then')return undefined;return mkP()},set(){return true},apply(){return mkP()}})}
global.window=global;global.addEventListener=()=>{};
global.document={getElementById:()=>mkP(),createElement:()=>mkP(),createTextNode:()=>mkP(),querySelectorAll:()=>mkP(),addEventListener(){}};
global.requestAnimationFrame=()=>0;
(0,eval)(fs.readFileSync(__dirname+'/../build/game.js','utf8'));
const Q=window.QC;let fails=0;
function ok(c,m){if(!c){console.log('FAIL',m);fails++}else console.log('ok  ',m)}
const S=()=>Q.S;
function path(from,to){const q=[[from]],seen={[from]:1};while(q.length){const p=q.shift(),c=p[p.length-1];if(c===to)return p;for(const e of Q.ROOMS[c].exits){if(!seen[e.to]){seen[e.to]=1;q.push(p.concat(e.to))}}}return null}
function step(e){const m=(e.a+e.b)/2;const t={W:[0,m],E:[320,m],N:[m,0],S:[m,200]}[e.side];Q.walk(t[0],t[1],14)}
function goto(id){
  let guard=0;
  while(S().room!==id&&guard++<20){
    const p=path(S().room,id);if(!p){console.log('no path',S().room,id);fails++;return}
    const e=Q.ROOMS[S().room].exits.find(x=>x.to===p[1]);
    const before=S().room;step(e);
    if(S().room===before){console.log('  blocked at',before,'->',p[1],'|',S().last.slice(0,60));return false}
  }
  return S().room===id;
}
// graph sanity: every exit has a reverse exit
for(const id of Q.ROOM_IDS)for(const e of Q.ROOMS[id].exits){if(!Q.ROOMS[e.to].exits.some(x=>x.to===id))console.log('FAIL no reverse',id,'->',e.to),fails++}
for(const id of Q.ROOM_IDS){Q.newGame();Q.enter(id,[160,170]);Q.render(1000)}
ok(true,'all rooms render');
Q.newGame();
['map','compass','jar','tea'].forEach(i=>Q.run('hand',i));ok(S().score===4,'score 4: '+S().score);
ok(goto('garden'),'cottage->garden by walking');
Q.use('feather','gnome');Q.use('jar','log');ok(S().f.ink===1,'ink '+S().score);
ok(goto('cross'),'garden->cross');
goto('garden');goto('cross');
Q.run('hand','base');ok(S().f.trowel===1,'trowel '+S().score);
Q.combine('feather','inkjar');ok(S().f.quill===1,'quill');
ok(goto('pond'),'->pond');Q.run('hand','button');ok(S().f.button===1,'button');
ok(goto('falls'),'->falls');Q.run('hand','spoon');ok(S().f.spoon===1,'spoon');
ok(goto('grove'),'->grove');
Q.run('talk','hazel');console.log('  opts',Q.opts());
Q.pickT('Sell the trowel');Q.pickT('provenance');Q.pickT('Sell for 2');ok(S().acorns===2,'2 acorns');
Q.pickT('Sell the button');Q.pickT('Sell for 1');ok(S().acorns===3,'3 acorns');
Q.pickT('Buy the pinecone');ok(S().inv.includes('cone')&&S().acorns===0,'cone bought, acorns 0');
Q.pickT('Goodbye');ok(!S().dlg,'dialog closed');
console.log('  score',S().score);
ok(goto('bridge'),'->bridge (bridge reachable from grove?)');
console.log('  at',S().room);
// blocked north before moose moves
const b=goto('peak');console.log('  peak via bridge before sneeze reachable?',b,S().room);
goto('bridge');
Q.run('talk','moose');Q.pickT('tea');Q.pickT('Hand over');ok(S().f.gaveTea===1,'tea given');Q.pickT('Goodbye');
console.log('  tickle:',Q.use('feather','moose').slice(0,80));ok(S().f.sneezed===1&&S().inv.includes('bell'),'sneezed, bell');
ok(goto('fairy'),'->fairy');
console.log('  bell:',(Q.use('bell','fennel')||'').slice(0,60));
console.log('  opts',Q.opts());
Q.pickT('map went blank');Q.pickT('Where would I find');Q.pickT('I see');Q.pickT('Goodbye');
Q.use('cone','fennel');console.log('  opts',Q.opts());Q.pickT('fix the compass');
ok(S().f.sparkle===1,'sparkle');Q.pickT('Thank');Q.pickT('Goodbye');
console.log('  score before ink tour',S().score);
let guard=0;
while(guard++<40){
  const todo=Q.ROOM_IDS.filter(r=>!S().inked[r]&&r!=='peak'&&r!=='farshore'&&!Q.ROOMS[r].inside);if(!todo.length)break;
  // nearest
  todo.sort((a,b)=>path(S().room,a).length-path(S().room,b).length);
  if(!goto(todo[0]))break;
  Q.combine('feather','map');
}
S().acorns=1;ok(goto('grotto'),'->grotto');console.log('  wish:',String(Q.use('acorn','pool')).slice(0,70));ok(S().f.wished===1&&S().acorns===1,'wish granted, acorn returned');
console.log('  score before peak',S().score,'inked',Object.keys(S().inked).length);
ok(goto('peak'),'->peak');Q.combine('feather','map');
ok(S().over===true,'finale');ok(S().score===61,'act one score 61: '+S().score);
/* ----- Act Two ----- */
S().over=false;                       /* KEEP LOOKING */
ok(goto('mine'),'->mine');Q.run('boot','rubble');ok(S().f.knock===1,'knock answered');
ok(goto('camp'),'->camp');Q.run('hand','line');ok(S().inv.includes('sock'),'sock taken');
ok(goto('owl'),'->owl');Q.use('sock','lantern');ok(S().f.night===1&&!S().inv.includes('sock'),'night falls');
Q.run('talk','owl');Q.pickT('Where is Master');Q.pickT('Goodnight');ok(S().f.owlTold===1,'owl told');
ok(goto('marsh'),'->marsh');
Q.run('hand','frog1');Q.run('hand','frog2');ok(!S().f.choir&&!S().f.sang,'wrong cue resets the choir');
['frog1','frog3','frog1','frog2'].forEach(f=>Q.run('hand',f));ok(S().f.sang===1,'choir finished');
ok(goto('lake'),'->lake');Q.run('talk','otto');Q.pickT('Take me');ok(S().room==='farshore','ferried');
Q.combine('feather','map');
Q.run('hand','boat');ok(S().room==='lake','ferry back');Q.run('hand','boat');ok(S().room==='farshore','ferry again');
Q.run('talk','quill');Q.pickT('Ask me');Q.pickT('Moose Bridge');ok(Q.opts().includes('The Fairy Ring.'),'wrong answer restarts the quiz');
Q.endDialog();Q.run('talk','quill');Q.pickT('Ask me');Q.pickT('Fairy Ring');Q.pickT('Reed Marsh');Q.pickT('Owl Tree');ok(S().f.quizzed===1,'quiz passed');
Q.endDialog();Q.run('talk','quill');Q.pickT('Walk him home');
ok(S().f.home===1&&S().room==='cottage'&&S().over===true,'second ending');ok(S().score===83,'score 83: '+S().score);
/* ----- the side errand, run after both acts and again from a brand new game ----- */
function errand(){
  const run=(v,id)=>Q.run(v,id),use=(i,id)=>Q.use(i,id);
  ok(goto('loft'),'->loft');run('hand','pillow');ok(S().f.note===1,'note found');
  ok(goto('house'),'->house');run('hand','candles');ok(S().inv.includes('candle'),'candle taken');
  use('candle','hearth');ok(S().inv.includes('lit')&&!S().inv.includes('candle'),'candle lit');
  use('lit','window');ok(S().f.candleWin===1,'candle in window');
  run('hand','crock');ok(S().inv.includes('starter'),'Mildred taken');
  use('starter','hearth');ok(!S().f.baked,'hungry starter does not bake');
  ok(goto('pond'),'->mill');run('hand','mill');ok(S().inv.includes('flour'),'flour');
  Q.combine('starter','flour');ok(S().f.mildred===1&&!S().inv.includes('flour'),'Mildred fed');
  ok(goto('house'),'->house again');use('starter','hearth');ok(S().inv.includes('bread')&&!S().inv.includes('starter'),'bread baked');
  ok(goto('pond'),'->duck');run('talk','duck');ok(!S().f.whistle,'no whistle before bread');
  use('bread','duck');run('talk','duck');ok(S().inv.includes('whistle'),'apology accepted, whistle');
  ok(goto('grove'),'->grove');
  Q.setVerb('hand');Q.click(137,118);for(let i=0;i<600;i++)Q.tick(1/30);ok(S().room==='grove'&&S().f.treeOpen===1,'first click opens the door');
  Q.click(137,118);for(let i=0;i<600&&S().room==='grove';i++)Q.tick(1/30);ok(S().room==='tree','second click walks in');
  Q.combine('lit','map');ok(!S().f.read,'map not burnt');
  run('hand','nook');ok(!S().f.nook,'nook too dark');use('lit','nook');ok(S().inv.includes('survey'),'survey found');
  Q.combine('lit','survey');ok(S().f.read===1&&S().mapOpen,'secret writing read');Q.clickItem('map');S().mapOpen=false;
  run('talk','clerk');Q.pickT('Master Quill');Q.pickT('Thank');Q.pickT('Goodbye');ok(!S().dlg,'clerk talk closes');
  run('hand','lever');ok(S().f.season===1,'season changed');Q.render(3000);
  ok(goto('fox'),'->fox');use('whistle','fox');ok(S().inv.includes('chisel'),'fox hands over the chisel');
  ok(goto('pines'),'->pines');use('chisel','initials');ok(S().inv.includes('firstmap')&&S().f.mark===1,'W finished, first map');S().mapOpen=false;
  ok(goto('tree'),'->tree');ok(!Q.ROOMS.tree.exits[1].show(),'hatch shut');use('chisel','hatch');ok(S().f.hatch===1,'hatch open');
  ok(goto('crown'),'->crown');run('look','scope');ok(S().got.scope===1,'telescope');
  for(const id of ['house','loft','tree','crown']){ok(!Q.ROOMS[id].mx&&Q.ROOMS[id].inside,id+' is indoors, off the map')}
  Q.combine('feather','map');ok(!S().inked.crown,'indoors cannot be inked');
}
S().over=false;S().mapOpen=false;const before=S().score;errand();
ok(S().score===before+27&&S().score===110,'errand is worth 27, total 110: '+S().score);
Q.enter('cottage',[240,170]);Q.run('talk','quillhome');ok(Q.opts().includes('I found your first map.')&&Q.opts().includes('I left a candle in the window.'),'Quill notices');Q.endDialog();
Q.openMap();Q.render(100);
/* details: Master Quill's answers, and the five discoveries */
Q.run('talk','quillhome');['scarecrow','cup at the Camp','register','OOPS','my map'].forEach(q=>{Q.pickT(q);ok(!!S().dlg&&Q.opts().length>0,'Quill answers: '+q);Q.pickT(Q.opts()[0])});Q.pickT('Goodbye');ok(!S().dlg,'Quill talk closes');
[['cross','snail'],['orchard','hedgehog'],['pines','initials'],['bridge','kingfisher'],['peak','eagle']].forEach(([r,id])=>{Q.enter(r,[160,170]);const h=Q.hot(id);ok(h&&Q.run('look',id).length>20,'discovery '+id);Q.setVerb('look');Q.click(h.r[0]+h.r[2]/2,h.r[1]+h.r[3]/2);ok(S().last===Q.run('look',id)&&S().room===r,'click finds '+id)});
ok(S().score===110,'details add no points');
/* the ink cellar under the rug: independent of everything except holding the map */
function cellar(){
  const run=(v,id)=>Q.run(v,id),wait=s=>{for(let i=0;i<30*s;i++)Q.tick(1/30)},potion=()=>S().potion&&S().potion.k;
  const brewUp=(a,b)=>{run('hand',a);run('hand',b);run('hand','cauldron')};
  ok(goto('house'),'->house for the cellar');
  const hatch=Q.ROOMS.house.exits.find(e=>e.to==='cellar');ok(!hatch.show(),'trapdoor hidden under the rug');
  run('hand','rug');ok(S().f.rug===1&&hatch.show(),'rug moved');
  Q.enter('house',[100,172]);Q.walk(230,172,6);ok(S().room==='house','walking across the hatch does not drop you in');
  Q.setVerb('hand');Q.click(164,172);wait(6);ok(S().room==='cellar','clicking the hatch goes down: '+S().room);
  run('look','book');ok(S().f.book===1&&S().mapOpen,'book read');S().mapOpen=false;
  run('hand','goldbottle');ok(!S().inv.includes('gold'),'gold out of reach');
  run('hand','mousehole');ok(!S().f.mousemap,'too big for the mouse hole');
  run('hand','cinder');run('hand','cinder');run('hand','cauldron');ok(S().f.brew===1&&!potion(),'one colour is not a potion');
  run('boot','cauldron');ok(!S().f.brew,'boot empties the cauldron');
  brewUp('noon','cinder');ok(potion()==='float'&&S().f.brew===0,'floating');Q.render(4000);
  run('hand','goldbottle');ok(S().inv.includes('gold'),'gold taken while floating');
  brewUp('tide','cinder');ok(potion()==='small','small');Q.render(5000);
  run('hand','mousehole');ok(S().f.mousemap===1&&S().mapOpen,'mouse map');S().mapOpen=false;
  brewUp('noon','tide');ok(potion()==='frog','frog');Q.render(6000);
  Q.enter('marsh',[160,170]);ok(/baritone/.test(run('talk','frog1')),'the choir notices a frog');Q.enter('cellar',[60,170]);
  run('hand','tide');brewUp('noon','cinder');ok(S().f.brew===0&&potion()==='frog','sepia is poured away, not drunk');
  Q.combine('gold','map');ok(S().f.gilded===1,'map gilded');Q.openMap();S().mapOpen=false;
  wait(65);ok(!potion(),'potion wears off');
  Q.walk(0,165,8);ok(S().room==='house','stairs lead back up');
}
S().over=false;S().mapOpen=false;const beforeCellar=S().score;cellar();ok(S().score===beforeCellar+10&&S().score===120,'the cellar is worth 10, total 120: '+S().score);
/* leaving the talk right after feeding Fennel must not lose the compass */
Q.newGame();Q.enter('fairy',[110,170]);S().f.wokeF=1;S().inv.push('cone');Q.use('cone','fennel');Q.endDialog();
Q.run('talk','fennel');Q.pickT('fix the compass');ok(S().f.sparkle===1,'compass still fixable after walking away');
/* Hand on a painted path walks it */
Q.newGame();Q.enter('cross',[160,170]);Q.run('hand','pathe');for(let i=0;i<400&&S().room==='cross';i++)Q.tick(1/30);ok(S().room==='grove','hand on path walks it');
Q.newGame();ok(S().room==='house','a new game starts at home');errand();ok(S().score-(S().got.clue?2:0)===27,'errand alone, fresh game, is worth 27: '+S().score);
Q.newGame();ok(!S().potion,'no potion carried into a new game');Q.run('hand','map');cellar();ok(S().score===11,'cellar alone from a new game: '+S().score);
Q.newGame();ok(S().score===0,'reset');
console.log(fails?('FAILS: '+fails):'ALL PASS');process.exit(fails?1:0);
