/* ---------- home, the great oak, and a side errand: The First Survey ----------
   Items: candle, sourdough starter, teak-handled chisel, dog whistle, and two maps.
   Note under the pillow > candle lit at the hearth > door in the oak > survey found by candlelight
   and read over the flame > Mildred fed and baked > the duck is owed > whistle > fox > chisel > the W.
   Optional: nothing here blocks the main story. Nothing is consumed that cannot be had again. */

/* items */
(function(){
  var add_={starter:'Starter',flour:'Flour',bread:'Loaf',whistle:'Dog whistle',chisel:'Chisel',candle:'Candle',lit:'Lit candle',survey:'Old survey',firstmap:'First map'};
  for(var k in add_)ITEMS[k]=add_[k];
  var art={
    starter:[[3,6,10,9,7],[3,6,10,1,15],[5,9,6,4,15],[6,10,4,1,4],[4,3,8,3,14],[5,2,3,2,14],[6,3,1,1,15],[10,4,1,1,15],[2,5,12,1,6]],
    flour:[[4,4,8,11,7],[3,7,10,8,7],[5,5,6,9,15],[6,2,4,3,7],[5,4,6,1,6],[6,9,4,3,6]],
    bread:[[3,6,10,7,6],[4,5,8,9,6],[4,6,8,4,14],[5,6,1,4,6],[8,6,1,4,6],[11,7,1,3,6],[3,13,10,1,0]],
    whistle:[[2,6,9,5,14],[10,7,5,3,14],[4,7,2,2,0],[2,11,9,1,6],[10,10,5,1,6],[3,6,5,1,15],[1,5,2,2,7]],
    chisel:[[2,11,3,3,6],[4,9,3,3,6],[6,7,3,3,6],[3,11,2,1,14],[5,9,2,1,14],[8,6,2,2,14],[9,4,3,3,7],[11,2,3,3,15],[13,1,2,2,7]],
    candle:[[6,5,4,9,15],[9,5,1,9,7],[8,3,1,2,0],[4,14,8,1,14]],
    lit:[[6,7,4,7,15],[9,7,1,7,7],[8,5,1,2,0],[7,2,3,3,14],[8,1,1,2,12],[8,4,1,1,15],[4,14,8,1,14]],
    survey:[[2,5,12,6,14],[2,4,2,8,6],[12,4,2,8,6],[7,4,2,8,4],[4,7,3,1,6],[9,8,3,1,6]],
    firstmap:[[2,3,12,10,15],[3,4,3,3,14],[8,5,5,4,4],[9,8,3,3,6],[3,9,4,2,14],[2,11,12,1,2]]
  };
  for(var n in art){RECTS[n]=art[n];paintIcon(n)}
})();

/* ---------- documents ---------- */
var PAPER={
  survey:'Warmed over the candle, brown letters rise out of the blank paper. The lemon juice is recent. “Wren. If you can read this, you are ready. The mark goes where a W is waiting. Carve; do not dig. P.Q.”',
  first:'Master Quill’s first map, aged nine. The house is taller than the mountain, the duck is larger than the house, and one corner says HERE BE DOG. On the back, much newer: “Everyone’s first map is wrong. Keep yours anyway.”'
};
function openPaper(kind){
  if(S.mapOpen)closeMap();
  var c=$('papercv');use(c.getContext('2d'));drawPaper(kind);use(ctx);
  $('papertext').textContent=PAPER[kind];$('paper').hidden=false;S.mapOpen=true;
}

ITEMLOOK.starter=function(){return S.f.mildred?'Mildred, fed and visibly pleased, lifting her own lid an inch at a time. She wants somewhere warm.':'Mildred: a sourdough starter in a stoneware crock, and the only other member of the household. Nine days unfed. She has gone flat and pointed about it.'};
ITEMLOOK.flour='A cloth bag of flour from the mill. It has been resting for twenty years and is, against all odds, fine.';
ITEMLOOK.bread='A loaf, still warm, with a crust you could knock on. Somewhere to the west, a duck lifts its head.';
ITEMLOOK.whistle='A brass dog whistle engraved SEXTANT, COME HOME. You blow and hear nothing. Other parties hear plenty. (Choose Talk and click it to blow, or choose Hand and aim it.)';
ITEMLOOK.chisel='A chisel with a teak handle, darkened and shaped by fifty years of one thumb. On the end grain: P.Q. The edge would still shave you.';
ITEMLOOK.candle='A beeswax candle, unlit. It has potential and nothing else.';
ITEMLOOK.lit='A lit candle. You carry it with the care of someone who has a feather on their hat.';
ITEMLOOK.survey=function(){if(S.f.read){openPaper('survey');return PAPER.survey}return 'MY FIRST SURVEY (CONFIDENTIAL), tied with red thread. Half of it is drawn. The other half is strangely blank, and smells faintly of lemon.'};
ITEMLOOK.firstmap=function(){openPaper('first');return PAPER.first};

/* ---------- the actions ---------- */
function lightCandle(){del('candle');add('lit');S.f.lit=1;pts(1,'lit');return 'You touch the wick to the fire. It catches and stands up very straight, as candles do when they have been waiting.'}
function bake(){
  if(!S.f.mildred)return 'Mildred is cold and, more to the point, hungry. Warming a hungry starter only gets you a warm hungry starter. She wants flour.';
  del('starter');add('bread');S.f.baked=1;pts(2,'bread');
  return 'By the fire, Mildred doubles, then trebles, with the air of someone who has been waiting nine days to show off. You take half, bake it in the hearth oven, and put the rest of her back on the table. The house smells inhabited again. You now have a loaf.';
}
function wakeFox(){
  if(S.f.chisel)return '“Deal,” says the fox, without opening his eyes. “We had a DEAL.”';
  S.f.chisel=1;add('chisel');pts(3,'chisel');
  return 'You hear nothing. The fox, evidently, hears a brass band. He is upright before you finish. “I,” he says, with enormous dignity, “am NOT a DOG.” He vanishes into his door and returns. “Exhibit A. One chisel, teak handle. I did not steal it. I CAUGHT it. Take it, and never do that in my garden again.” He is asleep before you can agree.';
}
function blowWhistle(){
  if(S.room==='fox'){say(wakeFox());return}
  var w={
    house:'A single large bubble rises in the crock and pops. Mildred has opinions.',
    loft:'The mouse sits up, salutes, and returns to its crumb.',
    cellar:'Every bottle on the shelves rings one thin, sour note. Something in the mouse hole shouts.',
    cottage:'You hear nothing. Somewhere to the north, a squirrel drops a ledger.',
    garden:'Barnaby’s ceramic ears stay exactly where they are. You think.',
    cross:'Very far off, something barks once. There is no dog in the Vale. You have checked.',
    grove:'Hazel claps both paws over her ears. “That,” she says, “is going on your account.”',
    bridge:'Magnus opens one eye. “I am not coming,” he says. “I was never coming.”',
    pond:'The duck turns around, slowly, and looks at you until you put it away.',
    fairy:'Fennel, without opening an eye or pausing: “Sit.” You very nearly do.',
    marsh:'The frog choir stops, outraged, on a wrong note. The heron writes something down.',
    owl:S.f.night?'“I HEARD that,” says the owl. “During office hours.”':'One yellow eye opens, locates you, and shuts in the most insulting manner available.',
    camp:'The tent fills with the sound of a great many small legs standing to attention.',
    orchard:'The hedgehog rolls into a ball, apple and all.',
    lake:'The lantern fish surfaces, looks for the dog, finds you, and sinks.',
    farshore:S.f.home?'The mushroom quivers. There is nobody else left to annoy.':'Master Quill looks up sharply, then goes misty. “Sextant,” he says. “My first dog. She never once came to that.”',
    tree:'The beetle loses count. “Four hundred and... and... OH, FOR PITY’S SAKE.”',
    crown:'Every bird in the Vale lifts off at once, circles, and files back down looking put out.'
  };
  say(w[S.room]||'You blow. You hear nothing whatsoever. Something, somewhere, is very upset.');
}
function sideCombine(k){
  if(k==='flour|starter'){del('flour');S.f.mildred=1;pts(1,'mildred');return 'You tip in flour and a splash from your water flask. Mildred accepts, sighs, and sends up one long bubble. Fed. Now she wants warmth.'}
  if(k==='lit|survey'){
    if(!S.f.read){S.f.read=1;pts(2,'read')}
    openPaper('survey');return PAPER.survey;
  }
  if(k==='candle|survey')return 'You hold an unlit candle under the survey. Nothing happens, at room temperature.';
  if(k==='lit|map')return 'You are not holding nine days of your only work over an open flame.';
  if(k==='chisel|map'||k==='chisel|survey'||k==='chisel|firstmap')return 'A chisel and a map is how one gets a map with a window in it. No.';
  if(k==='bread|starter')return 'Mildred regards the loaf. It is a complicated family moment.';
  if(k==='feather|starter')return 'You will not be writing with sourdough. It would be legible only to yeast.';
}

/* ---------- the four interiors ---------- */
function frontSoft(a,b,to,zone,show){var e={side:'S',a:a,b:b,to:to,soft:true,zone:zone};if(show)e.show=show;return e}
var NOTE='In Master Quill’s hand: “Wren. If you are reading this you are making your bed, so something is badly wrong and I am very late. My first survey is in the great oak, where the light is poor. You will want a candle, and my chisel, which a certain sleeper is keeping. Feed Mildred. P.S. The duck has my whistle. He will want his due.”';

ROOMS.house={
  name:'Your House',short:'Your House',inside:'cottage',walk:{x0:3,x1:317,y0:134,y1:186},
  arrive:function(first){return first?"Thistlewick Vale, morning. The Great Map is blank, the compass is spinning, and Master Quill has been gone nine days. You are Wren, apprentice. This is, technically, your problem. Your things are somewhere in this room, and the front door is behind you, at the bottom of the screen.":"Home. It smells of woodsmoke and unfinished work."},
  exits:[frontSoft(128,196,'cottage',[128,184,68,16]),{side:'N',a:286,b:306,to:'loft',soft:true,zone:[282,10,30,118]}],
  hot:[
    hsp('rug','Rug',[92,164,136,22],[104,176],"A rag rug in concentric ovals. Master Quill calls it a contour map of nowhere.","You lift a corner. Dust, one collar stud, no answers.","The rug has been walked over by better talkers.","You kick the rug. A small weather system of dust forms and dissolves."),
    hsp('chart','Wall chart',[128,18,60,46],[158,142],function(){return 'Your wall chart of the Vale. Green squares are inked, tan are merely visited. '+mapped().filter(function(k){return S.inked[k]}).length+' green so far.'},"You straighten it. The Vale stops listing to the east.","You brief the chart on your progress. It was there.","Boot on a chart is how mountains acquire treads."),
    hsp('window','Window',[30,34,44,46],[50,142],function(){return S.f.candleWin?'Your candle in the window, burning for whoever is late.':'The window, with an empty brass holder on the sill. Master Quill left a candle there whenever he expected to be late. It has not been lit in nine days.'},"You open it, admit a wasp, and close it again.","You call out of the window. A duck, very far away, answers.","The glass is older than you and has done nothing wrong.",
      {lit:function(){if(S.f.candleWin)return 'There is already a candle there. Two would look like a party.';S.f.candleWin=1;pts(1,'window');return 'You set a candle in the holder, the way he did. You light it from your own and keep yours. Somewhere, you decide, it can be seen.'},candle:'Light it first. A dark candle in a window sends a very muddled message.'}),
    hsp('jar','Jam jar',[58,62,13,15],[50,142],ITEMLOOK.jar,function(){return take('jar','jar',1,"You take the jar. It clinks hopefully.")}),
    hsp('coat','Spare coat',[4,44,24,62],[22,150],"Master Quill's other coat, the mauve one, and his spare hat. He left in the warm one, which is something.","The pockets hold a pencil stub and a biscuit of historic interest.","You tell the coat you are managing. It hangs there, unconvinced.","You will not boot a man's coat in his absence, or for that matter in his presence."),
    hsp('calendar','Calendar',[188,34,20,24],[196,142],"Nine red crosses. The tenth square has a small drawing of a kettle and the words BACK BY THEN.","You add nothing. Crossing off today would feel like giving up on it.","You count aloud to nine. It does not improve.","Kicking a calendar does not move the date. You have tried, on exam weeks."),
    hsp('hearth','Hearth',[208,56,58,70],[236,142],"The hearth, lit, with a bread oven built into the side. It is the warmest spot in the Vale that does not belong to a fox.","Warm. The good kind of warm, that makes dough rise.","You talk to the fire. It agrees with a pop.","A boot near a fire is a boot with a future as charcoal.",
      {candle:lightCandle,lit:'It is already lit. Showing it the fire again is just bragging.',starter:bake,flour:'Flour into an open fire is a very short, very exciting bakery.'}),
    hsp('kettle','Kettle',[226,82,22,16],[236,142],"The kettle, on its hook, patiently not boiling.","Hot. You learn this in the traditional way.","You ask it to hurry. It has never been asked anything else.","You do not kick boiling water."),
    hsp('teapot','Good teapot',[88,30,24,16],[100,142],"The Good Teapot. Blue band, white belly. Under instruction from the note on the front door, you have not touched it, apart from the once.","You touch the Good Teapot. Nothing breaks. You will deny this.","You reassure it that nobody is going to touch it. Then you look at your hand.","Absolutely not. There are some things a career does not survive."),
    hsp('tea','Tea tin',[108,33,15,14],[114,142],ITEMLOOK.tea,function(){return take('tea','tea',1,"You take the tea. Master Quill will never know. And if he does, he will understand. Probably.")}),
    hsp('ladder','Loft ladder',[282,10,30,116],[280,148],"A ladder up to the loft, where you sleep, on the nights you sleep.","Up you go.","It creaks on the third rung whatever you say to it.","Kick the ladder and sleep downstairs forever."),
    hsp('drafting','Drafting table',[148,132,56,26],[176,164],"Master Quill's drafting table. Ink stains, pencil shavings and a teacup ring that is no longer allowed to be discussed.","It is a table. You are neither strong enough nor interested enough.","You ask the table what it has seen. A lot of mistakes, mostly yours.","You kick the table. A pencil rolls off and you feel unfairly judged by it."),
    hsp('map','Map',[155,132,30,11],[168,162],"A large map of Thistlewick Vale. It is blank. Not unfinished: blank, as if the Vale had been politely removed.",function(){return take('map','map',1,"You roll up the map and tuck it under your arm. It weighs nothing, which is exactly the problem.")},"You ask the map where everything went. It has nothing to say. Literally."),
    hsp('compass','Compass',[186,132,12,10],[192,162],"A brass compass. The needle spins like it has somewhere to be and no idea where.",function(){return take('compass','compass',1,"You pocket the compass. The needle keeps spinning in your pocket, which feels like a personal criticism.")}),
    hsp('kitchen','Kitchen table',[56,142,58,26],[90,180],"The kitchen table, scrubbed pale in one spot where bread gets made.","Gritty with old flour.","You say grace, briefly, to no particular loaf.","The table has one short leg already. Leave it the other three."),
    hsp('crock','Mildred',[83,120,24,26],[94,180],ITEMLOOK.starter,function(){if(!S.f.starter)return take('starter','starter',1,"You pick up Mildred, crock and all. She is heavier than she looks and smells reproachful.");return 'Mildred is resting. She has earned it.'},"“Morning, Mildred.” Blup.","You do not boot a living culture. Some of her is older than you.",
      {flour:function(){if(S.f.mildred)return 'She has eaten.';if(!S.f.starter){S.f.starter=1;add('starter');pts(1,'starter')}return sideCombine('flour|starter')}}),
    hsp('candles','Candles',[60,126,20,20],[70,180],"A box of beeswax candles. Master Quill buys them in quantity and lights them one at a time.",function(){return take('candle','candle',1,"You take a candle. It will need a flame.")},"You ask the candles to light the way. Unlit, they can only suggest it.","Candles kick poorly. They go everywhere."),
    hsp('paths','Front door',[128,184,68,16],[162,182],"Daylight from the front door falls across the boards. The Vale is out there, mostly.")
  ]
};

ROOMS.loft={
  name:'The Loft',short:'The Loft',inside:'cottage',walk:{x0:3,x1:317,y0:140,y1:186},
  arrive:function(first){return first?"The loft. Your bed, your early sketches, and a sloping ceiling that you have met with your head some four hundred times.":"The loft. Watch your head.";},
  exits:[frontSoft(140,188,'house',[136,182,58,18])],
  hot:[
    hsp('roundwin','Round window',[140,28,42,40],[160,150],function(){return 'A round window, facing '+(S.f.home?'the chimney smoke of a house with two people in it.':'the north road, which you have watched a great deal lately.')},"It does not open. It never has.","You fog the glass and draw a very small compass rose.","Round windows are expensive."),
    hsp('sketches','Your sketches',[196,46,58,48],[216,150],"Your first efforts: a duck, a moose that is mostly antler, and a mountain smaller than the house next to it. Master Quill pinned them up himself and said nothing, which you took badly at the time.","You straighten the moose. It does not help the moose.","You apologise to the duck in the drawing. Practice.","You are not kicking your own juvenilia. Others will do that."),
    hsp('bed','Bed',[20,104,94,56],[72,172],"Your bed, unmade. The patchwork quilt has one square of map linen.",function(){return S.f.note?"You make the bed, a little. It is a gesture.":"You start to make the bed, and something crackles under the pillow."},"You wish the bed good morning and resist its reply.","You kick the bedpost and hop for some time."),
    hsp('pillow','Pillow',[22,116,30,16],[46,172],function(){return S.f.note?'Your pillow, which has given up its secret.':'Your pillow. One corner of something papery pokes out from under it.'},function(){if(S.f.note)return 'Nothing else under there but feathers.';S.f.note=1;pts(1,'note');return 'Under the pillow: a folded note. '+NOTE},"The pillow has heard all of it before.","You punch it instead. It is traditional."),
    hsp('note','Quill’s note',[29,129,16,10],[46,172],NOTE,'You read it again. It has not become less specific about the duck.'),
    hsp('chest','Chest',[228,132,46,30],[224,170],"Your sea chest, although you have never seen the sea. Brass bands, one sticky hinge.","Winter socks, a broken protractor, a ribbon for second place in Contour Drawing.","You ask the chest for treasure. It offers socks.","It is stronger than your foot."),
    hsp('hatstand','Hat stand',[282,80,22,74],[278,164],"A hat stand holding your best hat, which is identical to your everyday hat.","You swap hats with yourself. Refreshing.","You compliment the hat. It takes it well.","The stand wobbles. So does your conscience."),
    hsp('mouse','Mouse',[106,162,22,12],[136,178],"A mouse with a crumb. You have an understanding: it takes crumbs, and you pretend it is a guest.","It moves precisely one mouse further away.","“Squeak,” you say. It looks embarrassed for you.","Never. It pays its way in company."),
    hsp('paths','Ladder down',[136,182,58,18],[164,184],"The ladder back down to the kitchen and its smells.")
  ]
};
ROOMS.loft.hot[4].show=function(){return !!S.f.note};

var SEASON_MSG=['The dial clicks round to AUTUMN. Outside, the Vale resumes falling correctly, and the beetle breathes out.','The dial clicks to WINTER. Outside, the leaves start falling white. “You have ordered snow,” says the beetle. “Somebody will have to shovel that.”','The dial clicks to SPRING. Outside, the falling leaves turn to pink blossom. “Do you know how long blossom takes to paint?” You do not. “LONGER.”','The dial clicks to SUMMER. Green leaves drift down, which green leaves do not do. The beetle pretends not to see.'];

ROOMS.tree={
  name:'Inside the Great Oak',short:'Inside the Oak',inside:'grove',walk:{x0:3,x1:317,y0:138,y1:186},
  arrive:function(first){return first?"Inside the oak it is round, warm and smells of wet paint. Drawers to the left, a stair to the right, and at the desk a large blue beetle in sleeve garters, painting a leaf. A brass sign: DEPARTMENT OF AUTUMN.":"The Department of Autumn. The beetle does not look up. It must be catching.";},
  exits:[frontSoft(130,190,'grove',[130,184,60,16]),{side:'N',a:262,b:298,to:'crown',soft:true,zone:[256,4,50,70],show:function(){return !!S.f.hatch}}],
  hot:[
    hsp('rings','Growth rings',[60,166,200,30],[100,178],"The floor is the tree's own growth rings. Somebody has labelled a few: GOOD ACORNS. BAD WINTER. THE YEAR OF THE GOOSE.","You trace a ring. Slow year.","The floor keeps its age to itself, despite displaying it.","You kick the floor of a tree from inside the tree. Think about that."),
    hsp('drawers','Filing drawers',[18,28,88,64],[60,148],"Forty-eight tiny drawers, one per autumn: RED, GOLD, BROWN, and one marked MISCELLANEOUS CRUNCH.","You open one. A single perfect leaf, stamped RELEASED. You close it with respect.","The drawers are not taking enquiries.","Forty-eight years of records. The beetle's eye finds you before your boot leaves the floor."),
    hsp('chute','Leaf chute',[144,0,28,44],[158,150],"Painted leaves float up the chute, against every law but this department's.","You catch one, feel the beetle stare, and put it back in the updraft.","You shout up the chute. It rains one apologetic leaf.","It is well above boot height."),
    hsp('stair','Spiral stair',[232,62,68,72],[236,150],"A spiral stair climbing the inside of the trunk to a hatch.","The steps are sound. The hatch at the top is the question.","The stair creaks a number. You think it is the step count.","Kicking the stair you are about to trust is poor planning."),
    hsp('hatch','Hatch',[258,4,46,28],[236,150],function(){return S.f.hatch?'The hatch, open, with sky and green light beyond. Up you go.':'A plank hatch, swollen shut in its frame. It needs persuading with something thin, sharp and well made.'},"You push. It does not. Something with an edge would help.","“Open,” you tell it. It is a hatch of few words.","It is above your head. Your boot declines.",
      {chisel:function(){if(S.f.hatch)return 'It is already open.';S.f.hatch=1;pts(1,'hatch');return 'You run the teak chisel round the swollen edge, twice, the way he taught you to sharpen and never to pry. You pry. The hatch gives, and daylight drops down the stair.'}}),
    hsp('nook','Dark nook',[216,88,42,46],[228,148],function(){return S.f.nook?'An empty nook, and a clean ring in the dust where something sat for years.':'Black as a well under the stair. Something might be in there. It is far too dark to say.'},function(){return S.f.nook?'Only dust.':'You grope about and find something small, hard and offended. You withdraw. A light would help.'},"You say hello into the dark. The dark has nothing on file.","You do not put boots where you cannot see.",
      {lit:function(){if(S.f.nook)return 'You have what was there.';S.f.nook=1;add('survey');pts(2,'nook');return 'You hold the candle into the nook. A woodlouse files a complaint, and behind it lies a rolled map tied with red thread, labelled in a child’s careful hand: MY FIRST SURVEY (CONFIDENTIAL).'},candle:'An unlit candle sheds exactly no light on the matter.'}),
    hsp('lamp','Glow lamp',[2,62,16,22],[20,150],"A glow-worm in a jar, on the night shift.","The worm dims, pointedly.","It blinks a word you choose to read as hello.","It is somebody's colleague."),
    hsp('clerk','Burdock',[146,86,30,40],[168,176],"Burdock, Deputy Clerk of Autumn: a stout blue beetle in sleeve garters, with six arms' worth of work.","It shakes your hand with a spare one without stopping.",function(){startDialog('burdock','start');return null},"You do not boot a civil servant.",
      {bread:'“Not at the desk,” says Burdock. “Crumbs get into the October files.”',starter:'“Is that FERMENTING? Near the PAPER?”',lit:'“NAKED FLAME,” says Burdock, “in a LEAF OFFICE.” You hold it very still and a long way off.'}),
    hsp('desk','Desk',[112,124,86,36],[124,178],"Stacks of finished leaves, a rubber stamp reading FALL, and three pots of paint.","The stamp leaves FALL on your thumb. It is not coming off.","The stacks rustle in order of seniority.","A kicked desk is a week of autumn all at once."),
    hsp('lever','Season lever',[32,104,56,48],[72,166],function(){return 'A brass lever and a dial. It currently reads '+['AUTUMN','WINTER','SPRING','SUMMER'][season()]+'. A card: DO NOT ADJUST. (SERIOUSLY.)'},function(){S.f.season=(season()+1)%4;pts(1,'season');return SEASON_MSG[S.f.season]},"The lever does not take verbal instructions, which is wise.","Boot the lever and get all four at once. No."),
    hsp('paths','Door out',[130,184,60,16],[160,182],"The door back out to the Grove and its aggressive accounting.")
  ]
};

function scope(){
  var v=['Your own roof. '+(S.f.candleWin?'A candle in the window, tiny and stubborn.':'The window is dark.'),
    S.f.sneezed?'Moose Bridge: Magnus, off to one side, nursing his nose.':'Moose Bridge: Magnus, sitting on the only crossing, sighing at the river.',
    'Mill Pond. The duck is looking directly back up the telescope. You move on quickly.',
    S.f.sparkle?'Misty Peak, clear as a bell: cairn, pennant, plaque.':'Misty Peak: fog, in very large quantity.',
    'Fox Hollow: a fox asleep in the sun, paws going. Chasing.',
    S.f.home?'Your own chimney, smoking. Somebody down there is making tea.':'The hill beyond the fox’s door. Whatever is under it, a telescope cannot reach.'];
  var i=((S.f.scopeN|0)%v.length+v.length)%v.length;S.f.scopeN=i+1;pts(1,'scope');return 'Through the telescope: '+v[i];
}
ROOMS.crown={
  name:'The Oak Crown',short:'Oak Crown',inside:'grove',walk:{x0:3,x1:317,y0:156,y1:186},
  arrive:function(first){return first?"The top of the great oak. A plank platform, a brass telescope, and the whole Vale laid out underneath you like a map that has had the decency to stay drawn.":"The crown of the oak. The Vale is still where you left it.";},
  exits:[frontSoft(136,192,'tree',[136,184,56,16])],
  hot:[
    hsp('farpeak','Misty Peak',[184,56,70,50],[200,168],"The Peak, from a flattering angle.","It is several miles away.","Your voice gets about as far as the second branch.","You kick in its general direction."),
    hsp('farcot','Your cottage',[32,98,24,22],[44,174],"Your roof, the size of a thumbnail. You could ink it from here, if you were allowed to work from a tree.","You cover it with your thumb. Briefly powerful.","You shout “Home!” A pigeon objects.","Kicking distant houses has never yet worked."),
    hsp('farmill','The mill',[72,98,24,22],[84,168],"The mill, and a white speck in front of it that is, unmistakably, judging you.","Too far to knock.","You wave at the duck. You regret it.","Distance protects you both."),
    hsp('farbridge','The bridge',[106,104,34,24],[124,168],"Moose Bridge, with one extremely small moose.","You pinch the moose between finger and thumb. He would not care for it.","You wave. An antler may have moved.","No."),
    hsp('farfox','Fox Hollow',[256,104,42,24],[260,168],"A green hill with a round dark door and an orange comma asleep beside it.","Out of reach, as the fox prefers.","You whisper “chasing.” Far below, a paw twitches.","The fox has suffered enough."),
    hsp('chime','Wind chime',[86,28,26,56],[104,170],"A chime of old brass pencil-holders, strung on map twine. It plays one chord, slightly flat.","You still it. The whole canopy seems to notice, so you let go.","It answers in the same chord. It only has the one.","It hangs well out of reach, by design."),
    hsp('kite','Kite',[254,32,34,44],[258,170],"A red and yellow kite, long since snagged. On its tail: PROPERTY OF P.Q., AGE 8.","You tug the tail. The kite has made its home here now.","You tell it there will be other winds.","It has had enough setbacks."),
    hsp('scope','Telescope',[186,128,40,46],[178,178],scope,scope,"You speak into the wrong end. Nothing is magnified.","It is brass, borrowed and irreplaceable."),
    hsp('nest','Nest',[34,146,32,20],[66,178],"Three speckled eggs in a nest lined with a strip of blank map.","You do not touch. A small furious bird confirms your decision.","You whisper congratulations.","Unthinkable."),
    hsp('paths','Hatch down',[136,184,56,16],[164,182],"The hatch back down to the Department.")
  ]
};
ROOM_IDS.push('house','loft','tree','crown');

/* ---------- doorways from outside ---------- */
ROOMS.cottage.exits.push({side:'N',a:240,b:254,to:'house',soft:true,zone:[234,94,28,40]});
ROOMS.grove.exits.push({side:'N',a:130,b:144,to:'tree',soft:true,zone:[124,104,28,36],show:function(){return !!S.f.treeOpen}});
ROOMS.grove.hot.push(hsp('oakdoor','Door in the oak',[124,104,28,36],[137,144],
  function(){return S.f.treeOpen?'The door in the oak stands open, spilling lamplight and the smell of wet paint.':'A round-topped plank door, almost lost in the bark, with a brass plate: DEPARTMENT OF AUTUMN. STAFF ONLY. It is, unaccountably, your height.'},
  function(){S.f.treeOpen=1;pts(1,'treedoor');return 'You find the latch under a knot of bark and pull. The door swings out on hinges somebody keeps oiled. Warm light, wet paint, and a small voice: “FOUR HUNDRED AND TWELVE.” Click the doorway again to go in.'},
  'You knock and say hello. “Pull,” says a voice.',
  'You knock with your boot. “PULL,” says the voice, with feeling.'));
(function(){
  var old=SC.grove.props;
  SC.grove.props=function(t){
    var list=old(t);
    list.push({y:139,fn:function(){
      E(137,115,11,10,8);R(126,115,23,24,8);
      if(S.f.treeOpen){E(137,116,9,8,14);R(128,116,19,22,14);R(131,118,13,20,6);D(131,118,13,20,6,14);R(148,108,6,31,6);R(148,108,1,31,0)}
      else{E(137,116,9,8,6);R(128,116,19,22,6);R(133,109,1,29,0);R(141,109,1,29,0);R(134,119,7,3,14);R(143,126,2,2,14)}
      R(124,138,27,2,7);
    }});
    return list;
  };
  var pines=SC.pines.props;
  SC.pines.props=function(t){var list=pines(t);if(S.f.mark)list.push({y:177,fn:function(){R(26,124,1,3,14);R(23,128,1,1,14);E(32,134,3,3,0);R(31,132,3,1,14)}});return list};
  var cot=SC.cottage.props;
  SC.cottage.props=function(t){var list=cot(t);if(S.f.candleWin)list.push({y:2,fn:function(){R(216,101,2,5,15);flame(217,101,t,2)}});return list};
})();

/* ---------- the errand's hooks in the older places ---------- */
function use_(room,id,item,fn){patch(room,id,'u',item,typeof fn==='string'?function(){return fn}:fn)}
patch('grove','oak','v','look',function(){return "An enormous oak, the source of most of the Vale's acorns and therefore most of Hazel's power. At the foot of the trunk, half hidden behind her merchandise, is a door."});
patch('cottage','window','v','look',function(){if(S.f.candleWin)return 'The window, with your candle in it. From out here it looks as though somebody is home and waiting, which is accurate.'});
patch('pond','mill','v','look',function(){if(!S.f.flour)return "A little stone mill, long retired. The door is not quite shut, and something pale and sack-shaped slumps just inside."});
patch('pond','mill','v','hand',function(){if(!S.f.flour)return take('flour','flour',1,"You ease the door. Inside, forgotten since the mill retired, sits a cloth bag of flour. You leave a polite note, then remember you have no pencil, and leave a polite thought.")});
use_('pond','duck','bread',function(){del('bread');S.f.duckFed=1;pts(1,'duck');return 'The duck eats the entire loaf without breaking eye contact. Then it waits. You recognise the pose: the bread has been received. The apology is still outstanding.'});
patch('pond','duck','v','talk',function(){
  if(!S.f.duckFed||S.f.whistle)return;
  S.f.whistle=1;add('whistle');pts(2,'whistle');return '“I am sorry,” you say, and are surprised to mean it: for the acorn, the staring, all of it. The duck weighs this. It takes one step to the left, revealing the brass whistle it has been standing on all week.';
});
use_('fox','fox','whistle',wakeFox);
patch('burrow','shelves','v','look',function(){if(S.f.chisel)return 'The acorn caps, as before. A fresh label on the top shelf reads EXHIBIT A: ON PERMANENT LOAN. UNDER PROTEST.'});
use_('pines','initials','chisel',function(){
  if(S.f.mark)return 'The W is finished. More strokes would make it an M, and you would never hear the end of it.';
  if(!S.f.read)return 'You could finish the W now, but you would be guessing what it is for, and a cartographer does not guess on bark.';
  S.f.mark=1;add('firstmap');pts(4,'mark');openPaper('first');
  return 'Two clean strokes, and the W is whole. Beside it a knot of bark pops out like a cork. Inside: a tin. Inside the tin: a map drawn in crayon.';
});
patch('pines','initials','v','look',function(){if(S.f.mark)return 'P.Q. + THE VALE, and below it a finished W. It looks as though it has always been there.'});
use_('garden','gnome','chisel','He is ceramic. Chisels and ceramics have a history, and it is short.');
use_('mine','rubble','chisel','A chisel against a cave-in is an optimistic choice.');
use_('orchard','scarecrow','chisel','You could improve its face. It would be a kindness. It would also be assault.');
use_('bridge','moose','bread','“Bread,” says Magnus. “Without tea. You are a monster.”');
use_('fairy','fennel','bread','Fennel, without looking: “Is it sweet? No. Rude.”');
use_('owl','owl','starter','The owl opens one eye at the crock. “A culture,” it murmurs. “I have wanted culture for years.” The eye closes.');
(function(){
  var no={starter:'“Is it alive? Then it is livestock. I do not do livestock.”',bread:'“Bread goes stale. Stale is depreciation. No.”',chisel:'“Teak. Initialled. That is not stock, that is evidence, and I do not buy evidence.”',candle:'“Fire. In a grove. No.”',lit:'“OUT.”',survey:'“A map of nowhere in particular. No.”',flour:'“Flour is future bread. I deal in present things.”',firstmap:'“Sentimental value only. Sentiment is not a currency.”'};
  Object.keys(no).forEach(function(k){use_('grove','hazel',k,'Hazel: '+no[k])});
})();

/* ---------- people ---------- */
DLG.burdock={name:'Burdock',nodes:{
  start:{say:'“Four hundred and twelve,” says the beetle, stamping a leaf. “Do not lose me my place.”',opts:function(){return [
    {t:'What are you counting?',go:'counting'},{t:'Why do the leaves fall in a pattern?',go:'pattern'},{t:'What does the lever do?',go:'lever'},
    {t:'Did Master Quill ever come in here?',go:'quill'},{t:'Goodbye.'}]}},
  counting:{say:'“Leaves. One autumn, each painted, stamped and released by hand. The squirrel thinks they are hers to sweep.”',opts:[{t:'I see.',go:'start'}]},
  pattern:{say:'“Because I drop them on a schedule. A random leaf is an unlicensed leaf.”',opts:[{t:'Naturally.',go:'start'}]},
  lever:{say:'“Season selector. Do not touch it. If you do touch it, touch it back. The Vale confuses easily.”',opts:[{t:'Understood.',go:'start'}]},
  quill:{say:'“As a boy. Left a map under my stair for safekeeping and has popped in to check on it every year since. Never takes it. Far too dark under there to find without a light, and I am not bringing one into a LEAF OFFICE.” A pause. “What you do is your own affair.”',opts:[{t:'Thank you.',go:'start'}]}
}};
(function(){
  var st=DLG.quillhome.nodes.start;
  st.opts.splice(st.opts.length-1,0,
    {t:'I found your first map.',go:'firstmap',if:function(){return !!S.f.mark}},
    {t:'I left a candle in the window.',go:'candle',if:function(){return !!S.f.candleWin}});
  DLG.quillhome.nodes.firstmap={say:'He holds it for a long while. “The duck,” he says at last, “is to scale. He was enormous then.” He hands it back. “Where is yours?”',opts:[{t:'Still being drawn.',go:'start'}]};
  DLG.quillhome.nodes.candle={say:'“I saw it.” He cannot have; he was under a mountain. He says it again, more firmly, and goes to put the kettle on. “I saw it.”',opts:[{t:'Good.',go:'start'}]};
})();

/* ---------- hints for the errand ---------- */
function errandHint(){
  var st=[
    [S.f.note,'look under the pillow in your loft (up the ladder at home).'],
    [S.f.candle,'take a candle from the kitchen table at home.'],
    [S.f.lit,'light the candle at your hearth.'],
    [S.f.treeOpen,'there is a door at the foot of the great oak in Squirrel Grove.'],
    [S.f.nook,'inside the oak, use the lit candle on the dark nook under the stair.'],
    [S.f.read,'choose Hand, then in your pack click the lit candle and then the old survey.'],
    [S.f.starter,'take Mildred, the sourdough starter, from your kitchen table.'],
    [S.f.flour,'Mildred needs flour. Try the door of the mill at Mill Pond.'],
    [S.f.mildred,'choose Hand, then in your pack click the flour and then the starter.'],
    [S.f.baked,'choose Hand, click the fed starter in your pack, then your hearth.'],
    [S.f.duckFed,'choose Hand, click the loaf in your pack, then the duck at Mill Pond.'],
    [S.f.whistle,'the duck is owed an apology. Talk to it.'],
    [S.f.chisel,'choose Hand, click the dog whistle in your pack, then the sleeping fox at Fox Hollow.'],
    [S.f.mark,'use the chisel on the carving in the big pine on the left of the Tall Pines.'],
    [S.f.hatch,'use the chisel on the stuck hatch inside the oak.'],
    [S.got.scope,'look through the telescope at the top of the oak.'],
    [S.got.season,'pull the season lever inside the oak.'],
    [S.f.candleWin,'put a lit candle in your window at home.']];
  for(var i=0;i<st.length;i++)if(!st[i][0])return st[i][1];
  return '';
}
