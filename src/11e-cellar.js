/* ---------- the ink cellar, under the kitchen rug ----------
   Three flasks, any two make a potion (all three make Sepia). Effects are temporary and only change how Wren is drawn
   and a few replies. Floating reaches the gold ink; being small gets you into the mouse hole.
   Flasks never run out and nothing is consumed, so nothing down here can be locked out. */

ITEMS.gold='Gold ink';
RECTS.gold=[[5,6,7,8,14],[6,7,1,6,15],[5,9,7,3,4],[7,4,3,2,14],[7,2,3,2,6],[5,14,7,1,6],[12,3,1,3,15],[11,4,3,1,15]];
paintIcon('gold');
ITEMLOOK.gold='Gold ink, heavy for its size. The label, in Master Quill’s hand: FOR THE LAST LINE.';

PAPER.book='THE STILLROOM BOOK. To be SMALL, marry the sea to a coal. To be LIGHT, let the coal and the midday agree. To go GREEN ABOUT THE GILLS, drown the midday in the sea. All three make SEPIA, which is not for drinking. Everything wears off. In the margin: “What is out of reach is only out of reach of heavy people. The mouse keeps the best maps, but you are too large to borrow one.”';
PAPER.mouse='A map of this cellar, drawn on the back of a label, to scale: the mouse’s scale. The cheese is the centre of the world. The cauldron is a mountain. There is a cat, firmly crossed out. In the east stands a vast brown BOOT with warning lines round it, and underneath, very small and very neat: KICKS THINGS.';

/* ---------- brewing ---------- */
var POUR={1:'A glug of Cinder. The water turns a confident red and smells of struck matches.',2:'A glug of Tide. The water turns deep blue, and you would swear it has a horizon.',4:'A glug of Noon. The water turns yellow and gives off a little warmth of its own.',
  3:'Sea and coal meet, argue, and settle on PURPLE. Stir no further.',5:'Coal and midday agree on ORANGE, at once and with enthusiasm. Bubbles leave the surface and keep going up.',6:'The midday drowns in the sea. GREEN. Something in the cauldron says “ribbit”, which is not an ingredient.',
  7:'All three. The colours give up and become SEPIA, a thorough, scholarly brown.'};
var BREWS={3:['small','The purple goes down like blackcurrant and keeps going. The ceiling leaves. The table legs become architecture. You are, for the moment, the height of a teacup.'],
  5:['float','The orange tastes of marmalade. Your boots lose interest in the floor, and you hang a yard up, turning gently.'],
  6:['frog','The green is exactly as bad as it looks. There is a wet pop. You are a frog. You have kept the hat.']};
function effect(){return S.potion?S.potion.k:null}
function pour(bit){
  var b=brew();
  if(b&bit)return 'There is a good measure of that in already. More of the same is only more.';
  S.f.brew=b|bit;return POUR[S.f.brew];
}
function ladle(){
  var b=brew();
  if(BREWS[b]){S.f.brew=0;S.potion={k:BREWS[b][0],left:60};pts(1,'potion_'+BREWS[b][0]);return BREWS[b][1]}
  if(b===7){S.f.brew=0;return 'You raise a ladle of Sepia, remember the book, and pour the whole lot down the floor drain. The drain will be scholarly for weeks.'}
  if(b)return 'One colour on its own is only coloured water. It wants company.';
  return 'Clean water, hot, waiting for an idea. The flasks are on the right.';
}
function tip(){
  if(!brew())return 'The cauldron rings like a cheap bell. Your toe files a complaint.';
  S.f.brew=0;return 'A firm boot tips the brew down the floor drain, and the drain burps in colour. Fresh water trickles in from somewhere.';
}
function potionTick(dt){
  if(!S.potion)return;
  S.potion.left-=dt;
  if(S.potion.left<=0){S.potion=null;say('The potion wears off with a small pop. You are the usual size, weight and colour again.')}
}
function cellarCombine(k){
  if(k==='gold|map'){
    if(S.f.gilded)return 'The border is gilded already. A second line would be showing off.';
    S.f.gilded=1;pts(2,'gilded');return 'You draw one gold line round the edge of the Great Map, in a single breath, the way he does. It catches the light. The last line, drawn early: you have always done things in your own order.';
  }
  if(k==='feather|gold')return 'A little gold on the nib. Very fine. It wants a map.';
}

/* ---------- under the rug ---------- */
var house=ROOMS.house;
house.hot.forEach(function(h){
  if(h.id!=='rug')return;
  h.show=function(){return !S.f.rug};
  h.v.look='A rag rug in concentric ovals. Master Quill calls it a contour map of nowhere. It sounds hollow when you cross the middle.';
  h.v.hand=function(){S.f.rug=1;pts(1,'rug');return 'You drag the rug aside and roll it up. Under it, square and plainly not wanting to be found, is a trapdoor. You haul it open by the iron ring. Stone steps go down. (Click the opening to follow them.)'};
});
house.hot.unshift(
  {id:'rugroll',n:'Rolled rug',r:[94,166,40,16],at:[104,180],show:function(){return !!S.f.rug},v:{
    look:'The rug, rolled up like a very flat pastry.',hand:'You could put it back, and then you would only have to find the trapdoor again.',
    talk:'You thank it for keeping the secret. It kept it from you.',boot:'It unrolls an inch and thinks better of it.'}},
  {id:'trapdoor',n:'Trapdoor',r:[140,154,48,28],at:[164,180],show:function(){return !!S.f.rug},v:{
    look:'An open trapdoor with stone steps going down. Up comes a smell of oak gall, hot copper and, faintly, frog.'}});
house.exits.push({side:'E',a:166,b:180,to:'cellar',soft:true,zone:[140,162,48,20],go:[164,174],land:[212,174],show:function(){return !!S.f.rug}});

ROOMS.cellar={
  name:'The Ink Cellar',short:'Ink Cellar',inside:'cottage',walk:{x0:3,x1:317,y0:140,y1:186},
  arrive:function(first){return first?"Stone steps, cool air, and bottles to the ceiling. A cauldron simmers, three fat flasks wait on a table and a book lies open on a stand. You were always told this was where the coal lived.":"The Ink Cellar. Something bubbles hello.";},
  exits:[{side:'W',a:140,b:186,to:'house',soft:true,zone:[0,20,66,118]}],
  hot:[
    hsp('pathw','Stairs up',[0,20,66,118],[30,160],"The steps back up to the kitchen and its ordinary colours."),
    hsp('goldbottle','Top shelf bottle',[188,8,42,28],[208,150],"A small stoppered bottle, alone on the top shelf and lettered in red: GOLD. FOR THE LAST LINE.",
      function(){if(effect()!=='float')return 'It is a full yard beyond your fingertips. Jumping is undignified and also does not work.';return take('gold','gold',2,'You drift up, collect the bottle and drift back, feeling that this is how shelves should have worked all along. You have the gold ink.')},
      "You ask it to come down. It has heard that one.","You kick the wall below it. The bottle rattles, and you stop at once."),
    hsp('mousehole','Mouse hole',[125,114,26,24],[138,148],"A neat arch at the foot of the wall, with a mat the size of a stamp. Something inside is scratching away with a very small pen.",
      function(){if(effect()!=='small')return 'You could get one finger in, and the finger would not be welcome.';S.f.mousemap=1;pts(2,'mousemap');openPaper('mouse');return PAPER.mouse},
      function(){return effect()==='small'?'“Come in, then,” says a voice. “Wipe your feet.”':'You say hello. The scratching stops, then carries on, pointedly.'},
      "Considering what may be written about you in there, no."),
    hsp('book','Stillroom book',[80,108,40,30],[100,160],function(){S.f.book=1;openPaper('book');return PAPER.book},function(){S.f.book=1;openPaper('book');return PAPER.book},"You read a line aloud. The cauldron listens with visible alarm, and you stop.","Four generations of recipes. Not with that boot."),
    hsp('cauldron','Cauldron',[154,126,48,44],[142,170],function(){var n=['clear water','red','blue','PURPLE','yellow','ORANGE','GREEN','SEPIA'][brew()];return 'A round black cauldron over a little burner. At the moment it holds '+n+'.'+(BREWS[brew()]?' It smells finished. Use Hand to drink.':'')},ladle,"You hum to it. It simmers on the off-beat.",tip),
    hsp('cinder','Flask of Cinder',[230,88,24,34],[240,146],"A fat flask of red, labelled CINDER, with a little coal-fire on it.",function(){return pour(1)},"It is warm, and it crackles if you lean close.","Glass, and full of the red one. Think about your boots."),
    hsp('tide','Flask of Tide',[257,88,24,34],[266,146],"A fat flask of blue, labelled TIDE, with a wave. It goes in and out twice a day.",function(){return pour(2)},"Put your ear to it and you hear the sea, which is some distance away.","It sloshes resentfully."),
    hsp('noon','Flask of Noon',[284,88,24,34],[284,146],"A fat flask of yellow, labelled NOON, with a small sun. It casts its own shadow.",function(){return pour(4)},"It does not speak, but it does brighten.","You would be kicking the middle of the day."),
    hsp('shelves','Potion shelves',[114,42,118,56],[170,150],"Dozens of bottles in Master Quill's labelling: TUESDAY FOG. MOSS (CHEERFUL). MOSS (OTHERWISE). ESSENCE OF LATE FEE.","You shake one gently. Something inside shakes back.","A bottle marked ECHO repeats it, a little better than you said it.","One kick, forty potions, all at once. You would be found as a purple floating frog."),
    hsp('herbs','Drying herbs',[66,8,48,34],[96,148],"Oak gall, woad and onion skins, hung up to dry: colours, before they know they are colours.","You crumble a leaf and are blue to the second knuckle.","They rustle. It is the draught.","They are over your head, and dignified about it."),
    hsp('antler','Antler',[240,10,50,38],[232,150],"A single antler on a plaque: GIVEN FREELY. DO NOT ASK HIM ABOUT IT.","It is higher than you are, and you have promised nothing about asking him.","It has nothing to add to the plaque.","Out of range, fortunately for Magnus's feelings."),
    hsp('toad','Lodger',[240,50,32,34],[232,150],"A toad in a roomy jar with air holes and a little chair. The label says LODGER. PAYS IN FLIES.","You tap the glass. He turns his chair round.",function(){return effect()==='frog'?'“Room’s taken,” says the toad, at once.':'He says nothing, which is how you know he is up to date with the rent.'},"You do not evict by boot. There are procedures."),
    hsp('bat','Bat',[140,2,26,24],[152,148],"A bat, asleep upside down. One eye is not quite doing its share.","Far too high, and it knows.","You whisper. It whispers back something about people who come down stairs.","You would miss, and it would remember."),
    hsp('barrel','Ink barrel',[292,148,28,36],[276,180],"A barrel stencilled INK, BLACK, ORDINARY. Everything else down here is showing off.","The tap is stiff and labelled NOT ON THE FLOOR, with a floor underneath that says otherwise.","It sloshes. That is all the conversation it has.","It is full. You find this out through your toes.")
  ]
};
ROOM_IDS.push('cellar');

/* ---------- the frog, noticed ---------- */
[1,2,3].forEach(function(n){patch('marsh','frog'+n,'v','talk',function(){if(effect()==='frog')return '“Ribbit,” you say, fluently. The choir hears you out, confers, and files you under baritone.'})});
patch('marsh','heron','v','look',function(){if(effect()==='frog')return 'The heron considers you at length, in a manner you recognise from people at buffets.'});
use_('grove','hazel','gold','Hazel: “Gold? In a grove? Squirrels bury things. You would never see it again.”');

/* ---------- hints ---------- */
function cellarHint(){
  var st=[
    [S.f.rug,'the rug in your house sounds hollow. Move it with Hand.'],
    [S.visited.cellar,'go down the trapdoor in your house.'],
    [S.f.book,'read the book on the stand in the cellar.'],
    [S.f.gold,'choose Hand. Pour Cinder and Noon into the cauldron, use Hand on the cauldron to drink, then reach for the top shelf while you float.'],
    [S.f.mousemap,'choose Hand. Pour Cinder and Tide, drink from the cauldron, then use Hand on the mouse hole while you are small.'],
    [S.f.gilded,'choose Hand, then in your pack click the gold ink and then the map.'],
    [S.got.potion_frog,'there is a third pair. Try Tide and Noon.']];
  for(var i=0;i<st.length;i++)if(!st[i][0])return st[i][1];
  return '';
}
