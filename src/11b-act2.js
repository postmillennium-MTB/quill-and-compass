/* ---------- Act Two: Descent Not Recorded (opens once the Peak is inked) ----------
   Four puzzles, four different skills: knock (Boot), make night fall (lateral item use),
   conduct the frogs (sequence), and answer from memory of the map (geography).
   Every flag lives in S.f, so saves carry it, and every dialogue can be left and re-entered. */
function act2(){return !!S.inked.peak}
/* replace one verb (or item use) on an existing hotspot; fn returns undefined to keep the old reply */
function patch(room,id,kind,key,fn){
  ROOMS[room].hot.forEach(function(h){
    if(h.id!==id)return;
    var bag=h[kind]||(h[kind]={}),old=bag[key];
    bag[key]=function(){var r=fn();if(r!==undefined)return r;if(old!==undefined)return val(old);
      return kind==='v'?defv(key,h):'You try the '+nm(key)+' on the '+h.n.toLowerCase()+'. It is not that sort of problem.'};
  });
}

/* 1. knock on the cave-in */
patch('mine','rubble','v','boot',function(){
  if(!act2()||S.f.home)return;
  if(!S.f.knock){S.f.knock=1;pts(2,'knock');return "You boot the rubble three times. A long pause. Then, from far behind it: knock. Knock. KNOCK. A muffled voice follows. “Not this way! I have tried this way. Ask the owl.”"}
  return "You knock again. “Still the OWL,” says the rubble, in Master Quill's marking-your-homework voice.";
});

/* 2. make night fall at the Owl Tree */
patch('camp','line','v','hand',function(){
  if(!act2()||S.f.sock)return;
  S.f.sock=1;add('sock');pts(1,'sock');return "You unpeg the red sock. It is thick, opaque and the exact shape of a lantern cosy. You tell yourself this is what it was for.";
});
function hangSock(){
  if(S.f.night)return "The lantern is already wearing a sock. One is the limit.";
  if(!act2())return "You size up the lantern and the sock. There is no reason to plunge an owl into darkness. Yet.";
  del('sock');S.f.night=1;pts(2,'night');delete thumbCache.owl;prepBG();
  return "You lob the sock. It drops neatly over the lantern. The Owl Tree, which had been taking its daylight entirely from that one lamp, falls into night. Stars come out. Two large yellow eyes open. “FINALLY,” says the owl. “Office hours.”";
}
patch('owl','lantern','u','sock',hangSock);
patch('owl','lantern','v','look',function(){if(S.f.night)return "The lantern, wearing one red sock. It glows like an embarrassed coal."});
patch('owl','owl','v','look',function(){if(S.f.night)return "The owl, wide awake, eyes like two egg yolks, spectacles on. It has the air of someone with a queue, although you are the queue."});
patch('owl','owl','v','talk',function(){if(S.f.night){startDialog('owl','start');return null}});

/* 3. conduct the frog choir: soloist, latecomer, soloist, alto */
var SONG=[1,3,1,2],FROGV={1:'soloist delivers a huge opening note',2:'alto comes in, solemnly flat',3:'latecomer blurts an answer'};
function conduct(n){
  if(!S.f.owlTold||S.f.sang)return;
  var i=S.f.choir||0;
  if(n!==SONG[i]){S.f.choir=n===SONG[0]?1:0;return "You point. The "+FROGV[n]+" in the wrong place and the choir collapses into coughing. The heron closes its eyes."+(S.f.choir?" The soloist, unbothered, begins again.":" From the top.")}
  i++;S.f.choir=i;
  if(i<SONG.length)return "You point, and the "+FROGV[n]+". ("+i+" of "+SONG.length+".) The heron does not wince, which is high praise.";
  S.f.sang=1;pts(4,'choir');
  return "The alto finishes the phrase, late and magnificent. For one full second the marsh is silent. Then, from the reeds, somebody applauds with two wet paws: an otter in a ferryman's cap. “Beautiful,” he sniffs. “Been waiting on that ending since spring. I'll be at the lake.”";
}
[1,2,3].forEach(function(n){patch('marsh','frog'+n,'v','hand',function(){return conduct(n)})});
patch('marsh','heron','v','look',function(){
  if(S.f.owlTold&&!S.f.sang)return "The heron is holding the score under one wing. You read it upside down: “SOLOIST opens. LATECOMER answers. SOLOIST again. ALTO, as ever, last.” Put a hand to each frog in turn to cue it.";
});
(function(){
  var old=SC.marsh.props;
  SC.marsh.props=function(t){
    var list=old(t),done=S.f.sang?4:(S.f.choir||0);
    if(done)list.push({y:301,fn:function(){for(var i=0;i<done;i++){var x=132+i*16,y=58+Math.round(Math.sin(t*3+i)*3);E(x,y+8,3,2,14);R(x+3,y-2,1,10,14);R(x+3,y-2,4,2,14)}}});
    return list;
  };
})();

/* 4. Bramwell the ferryman, and the far shore */
function otterDraw(x,y,t){
  var b=Math.round(Math.sin(t*0.9));y+=b;
  E(x,y,7,9,6);E(x,y+3,4,5,14);E(x,y-12,6,5,6);E(x,y-10,3,2,7);R(x-3,y-14,1,2,0);R(x+2,y-14,1,2,0);R(x,y-11,1,1,0);
  R(x-6,y-19,12,3,1);R(x-4,y-21,8,2,1);R(x-1,y-20,2,1,14);R(x-9,y-2,3,6,6);R(x+7,y-2,3,6,6);
}
function crossLake(){
  if(!S.f.ferried){S.f.ferried=1;pts(2,'ferry')}
  enterRoom('farshore',[150,170]);return S.last;
}
(function(){
  var old=SC.lake.props;
  SC.lake.props=function(t){var list=old(t);if(S.f.sang)list.push({y:131,fn:function(){otterDraw(128,122,t)}});return list};
})();
ROOMS.lake.hot.push({id:'otto',n:'Bramwell',r:[118,100,22,26],at:[124,150],show:function(){return !!S.f.sang},v:{
  look:"Bramwell the ferryman: an otter in a peaked cap, sitting in his own boat as though he had never left it, and daring you to mention that he had.",
  hand:"You offer your paw. He checks it for acorns, out of habit, and shakes it.",
  talk:function(){startDialog('bramwell','start');return null},
  boot:"You are about to get into a small boat with this otter over very deep water. You reconsider."}});
patch('lake','boat','v','hand',function(){if(S.f.ferried)return crossLake();if(S.f.sang){startDialog('bramwell','start');return null}});
patch('lake','boat','v','look',function(){if(S.f.sang)return "The little rowboat, now with a ferryman in it. He needs no oars. He has a tail."});

SC.farshore={
  bg:function(){
    use(bgX);var r=rng(311),x,i;
    R(0,0,W,200,0);ceilTeeth(312,8,0,24,46,17);
    R(0,126,W,74,8);D(0,126,W,74,8,0);speck(313,110,0,128,320,200,[7,0,6,8]);
    /* the landing and the black water below it */
    R(0,184,W,16,1);D(0,184,W,16,1,0);for(i=0;i<22;i++){x=r()*320;R(x,186+r()*12,8+r()*14,1,9)}
    /* one very large glowing mushroom, and a shelf of smaller ones */
    R(262,78,10,62,7);E(267,76,36,16,5);ED(267,70,28,8,13,5);for(i=0;i<6;i++)E(244+i*9,74+(i%3)*4,2,1,15);
    for(i=0;i<9;i++){x=14+i*13+r()*6;R(x,132-r()*10,2,10,7);E(x+1,128-r()*4,5,3,i&1?11:14)}
  },
  props:function(t){
    var list=[{y:150,fn:function(){
      /* the camp that was only meant to last four days: kettle, crate, chalk tally */
      R(182,136,30,14,6);R(182,136,30,1,0);R(182,143,30,1,0);E(197,131,7,5,7);R(203,128,6,2,7);R(194,124,6,2,0);
      for(var i=0;i<9;i++){R(96+i*5+(i>4?6:0),96,1,10,15)}Ln(94,104,118,98,15);
    }},
    {y:182,fn:function(){P([[24,180],[72,180],[66,192],[30,192]],6);R(24,179,48,2,14);otterDraw(48,176,t)}}];
    if(!S.f.home)list.push({y:152,fn:function(){quillDraw(146,150,t)}});
    return list;
  },
  fg:function(){}
};
function quillDraw(x,y,t){
  R(x-7,y-22,14,20,5);R(x-7,y-22,14,2,13);R(x-6,y-2,5,3,0);R(x+1,y-2,5,3,0);
  R(x-4,y-30,8,8,12);R(x-6,y-23,12,7,15);R(x-3,y-16,6,4,15);R(x-3,y-27,2,2,0);R(x+2,y-27,2,2,0);
  R(x-8,y-32,16,2,2);R(x-5,y-37,10,5,2);R(x+6,y-10+Math.round(Math.sin(t*1.5)),5,5,15);
}
ROOMS.farshore={
  name:"The Far Shore",short:"Far Shore",mx:3,my:-3,walk:{x0:3,x1:317,y0:140,y1:180},exits:[],
  arrive:function(first){return S.f.home?"The Far Shore. A cold kettle, a chalk tally, and nobody who needs rescuing.":(first?"The Far Shore. A giant mushroom, a chalk tally that stopped at nine, and an old man in a mauve coat guarding a kettle. Master Quill looks up. “You're late,” he says, and then has to blow his nose for a long time.":"The Far Shore. Master Quill is still here, pretending he has not been watching for the boat.")},
  hot:[
    hsp('tally','Chalk tally',[92,92,44,18],[112,146],"Nine chalk strokes. Above them, crossed out: 4 DAYS.","You add a stroke out of politeness, then rub it off out of hope.","You count the strokes aloud. Quill says, “Don't.”","Boot and chalk. The tally survives; your toecap now says 1."),
    hsp('kettle','Kettle',[184,120,32,30],[206,162],"A kettle with no tea, no fire and no prospects. He has been boiling it in his imagination.","Stone cold.","The kettle keeps its own counsel.","It rings like a small, disappointed bell."),
    hsp('quill','Master Quill',[136,112,22,40],[126,160],
      "Master Quill: thinner, beardier, and clutching a teacup with nothing in it. He surveyed the Vale from memory once. Nine days in the dark, and the memory has gone soft.",
      "He accepts a hug the way a cat does.",
      function(){startDialog('quill','start');return null},
      "You do not boot your employer. You have thought about this before and reached the same answer."),
    hsp('boat','Bramwell’s boat',[24,154,50,38],[80,176],"Bramwell, whittling, with the meter running.",
      function(){enterRoom('lake',[130,166]);return S.last},"“Hop in when you like,” says Bramwell. (Use Hand on the boat.)","Never boot your only way home.")
  ]
};
ROOMS.farshore.hot[2].show=function(){return !S.f.home};
ROOM_IDS.push('farshore');

/* Master Quill, home again */
ROOMS.cottage.hot.push({id:'quillhome',n:'Master Quill',r:[264,116,22,42],at:[250,166],show:function(){return !!S.f.home},v:{
  look:"Master Quill, home, in his own doorway, inspecting the teapot and then you.",
  hand:"He hands you the teacup to wash. Things are back to normal.",
  talk:function(){var L=["“The grove is a quarter inch too far east,” says Master Quill, holding your map. Then, much later: “Otherwise it is very good.”","“You inked the duck?” “I inked the pond. The duck is implied.” He thinks about this and signs the map.","“About my teapot.” You both look at the horizon for a while."];return L[(S.n++)%L.length]},
  boot:"Absolutely not. You only just got him back."}});
(function(){
  var old=SC.cottage.props;
  SC.cottage.props=function(t){var list=old(t);if(S.f.home)list.push({y:156,fn:function(){quillDraw(275,154,t)}});return list};
  var night=SC.owl.props;
  SC.owl.props=function(t){
    var list=night(t);
    if(S.f.night)list.push({y:97,fn:function(){E(180,70,3,3,14);E(192,70,3,3,14);R(180,70,1,1,0);R(192,70,1,1,0);E(256,62,8,9,4);R(252,70,12,3,12)}});
    return list;
  };
  var sky=SC.owl.bg;
  SC.owl.bg=function(){
    sky();
    if(!S||!S.f.night)return;
    var r=rng(317),i;
    /* darken everything, then hang stars and a moon over it */
    for(var y=0;y<200;y++)for(var x=(y&1);x<320;x+=2)R(x,y,1,1,y<108?1:0);
    for(i=0;i<40;i++)R(r()*320,r()*60,1,1,i&1?15:14);
    E(70,30,12,12,15);E(76,27,10,10,1);
  };
})();

/* the ending */
function finale2(){
  S.dlg=null;renderDlg();S.f.home=1;pts(5,'home');delete thumbCache.cottage;
  enterRoom('cottage',[240,168]);S.over=true;
  $('endtitle').textContent='DESCENT RECORDED';
  $('endtext').textContent='Bramwell rows. Master Quill narrates the route incorrectly and you correct him twice. At the cottage he studies your map for a very long time, takes out his own pen, and adds one line beneath the plaque entry in his notebook: DESCENT RECORDED BY W., CARTOGRAPHER. Not apprentice. Then he finds the teapot. Score: '+S.score+' of '+MAXS+'.'+(S.score<MAXS?' A few points are still lying around.':' That is every point there is.');
  $('endcard').hidden=false;
  return 'Home. Master Quill is safe, and you have a new job title.';
}

/* ---------- dialogue ---------- */
DLG.owl={name:'the Owl',nodes:{
  start:{say:'“Question,” says the owl, “singular. I bill by the plural.”',opts:[
    {t:'Where is Master Quill?',go:'where'},{t:'Who?',go:'who'},{t:'Goodbye.'}]},
  who:{say:'The owl removes its spectacles. “That,” it says, “is MY line.”',opts:[{t:'Sorry. A real question.',go:'start'}]},
  where:{
    enter:function(){if(!S.f.owlTold){S.f.owlTold=1;pts(1,'owlTold')}},
    say:'“Under the hill, the wrong side of a great deal of rock. Go round: across Lantern Lake. The ferryman is at the marsh and will not leave until the frogs FINISH a phrase, which they never have. The heron holds the score. Somebody with hands should conduct.”',
    opts:[{t:'Frogs. Right.',go:'start'},{t:'Goodnight.'}]}
}};
DLG.bramwell={name:'Bramwell',nodes:{
  start:{say:'“Far shore? There is an old gent over there who keeps shouting about tea. Fare is one finished song, and you are paid up.”',opts:[
    {t:'Take me across.',do:crossLake},{t:'Why did you leave your post?',go:'why'},{t:'Not yet.'}]},
  why:{say:'“Went to hear the end of a tune. Back at five. It has been five several times.”',opts:[{t:'Fair.',go:'start'}]}
}};
function quillWrong(){return 'Master Quill shuts his eyes. “No. If that were so I would be home by now. Again, from the start.”'}
function quizNode(text,right,wrongA,wrongB,next,slot){
  var o=[{t:wrongA,do:quillWrong,go:'q1'},{t:wrongB,do:quillWrong,go:'q1'}];
  o.splice(slot,0,{t:right,go:next});o.push({t:'Let me check my map first.'});
  return {say:text,opts:o};
}
DLG.quill={name:'Master Quill',nodes:{
  start:{say:function(){return S.f.quizzed?'“Well? Home.”':'“I cannot walk out on a route I cannot see, and I have lost the picture. You drew the Vale. Tell it back to me.”'},
    opts:function(){return S.f.quizzed?[{t:'Walk him home.',do:finale2},{t:'In a moment.'}]:[{t:'Ask me.',go:'q1'},{t:'What happened to you?',go:'what'},{t:'In a moment.'}]}},
  what:{say:'“A shortcut. It was going to take four days off the survey. It has added nine.” He looks into the empty cup. “Do not write that down.”',opts:[{t:'I see.',go:'start'}]},
  q1:quizNode('“At the Crossroads. I go north. Where am I?”','The Fairy Ring.','Squirrel Grove.','Moose Bridge.','q2',1),
  q2:quizNode('“Good. South of Mill Pond?”','The Reed Marsh.','The Gnome Garden.','The Waterfall.','q3',2),
  q3:quizNode('“Last one. I am at the Waterfall and I walk east.”','The Owl Tree.','Fox Hollow.','The Birch Trail.','done',0),
  done:{enter:function(){S.f.quizzed=1;pts(4,'quiz')},
    say:'He is silent for some time. “Yes,” he says quietly. “That is exactly where they are.” He stands, knees first, and picks up the kettle.',
    opts:[{t:'Walk him home.',do:finale2},{t:'In a moment.'}]}
}};
