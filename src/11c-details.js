/* ---------- details: things that move, small discoveries, and answers to old questions ----------
   Nothing here is worth points or blocks progress. */
function bird(x,y,t,c){var f=Math.sin(t*7+x)>0?-2:1;R(x,y,2,1,c);Ln(x-3,y+f,x,y,c);Ln(x+2,y,x+5,y+f,c)}
function flock(t,n,y0,c,speed){for(var i=0;i<n;i++){var x=((t*(speed||9)+i*97)%380)-30;bird(Math.round(x),y0+(i*13)%22+Math.round(Math.sin(t+i)*2),t,c)}}
function flutter(t,cx,cy,c,ph){var x=cx+Math.sin(t*0.7+ph)*24+Math.sin(t*2.3+ph)*5,y=cy+Math.sin(t*1.9+ph)*8,o=Math.sin(t*14+ph)>0?2:1;R(x-o,y-1,o,2,c);R(x+1,y-1,o,2,c);R(x,y-1,1,3,0)}
function dragonfly(t,cx,cy,ph){var x=cx+Math.sin(t*0.8+ph)*34,y=cy+Math.sin(t*2.1+ph)*5;R(x-4,y,8,1,9);R(x+3,y,2,1,11);if(Math.sin(t*30+ph)>0){R(x-1,y-3,3,2,15)}else{R(x-1,y+2,3,2,15)}}
function fireflies(t,n,x0,y0,w,h,seed){var r=rng(seed);for(var i=0;i<n;i++){var x=x0+r()*w+Math.sin(t*0.6+i)*7,y=y0+r()*h+Math.cos(t*0.8+i*2)*5;if(Math.sin(t*2.2+i*1.7)>0.1){R(x,y,1,1,14);if(i%3===0)R(x+1,y,1,1,10)}}}
var AMBIENT={
  cottage:function(t){flock(t,3,22,8,11);flutter(t,80,166,14,1)},
  garden:function(t){flutter(t,60,140,13,0);flutter(t,250,150,14,2);flutter(t,150,120,15,4)},
  cross:function(t){flock(t,2,30,0,14)},
  orchard:function(t){flutter(t,90,110,15,3);flutter(t,230,100,14,5);flock(t,2,16,8,7)},
  marsh:function(t){dragonfly(t,110,92,0);dragonfly(t,220,74,2)},
  pond:function(t){dragonfly(t,120,96,1)},
  fairy:function(t){fireflies(t,22,20,60,280,100,401)},
  camp:function(t){fireflies(t,9,20,70,280,80,402)},
  owl:function(t){if(S.f.night)fireflies(t,18,20,90,280,90,403)},
  peak:function(t){if(S.f.sparkle)flock(t,4,52,1,6)}
};
Object.keys(AMBIENT).forEach(function(id){
  var old=SC[id].props;
  SC[id].props=function(t){var list=old(t);list.push({y:302,fn:function(){AMBIENT[id](t)}});return list};
});

/* five things to find */
function discovery(room,h,y,draw){
  ROOMS[room].hot.push(h);
  var old=SC[room].props;
  SC[room].props=function(t){var list=old(t);list.push({y:y,fn:function(){draw(t)}});return list};
}
discovery('cross',hsp('snail','Snail',[94,148,16,10],[112,182],
  "A snail on top of the milestone, pointed firmly toward Somewhere. At this rate it arrives in spring.",
  "You turn it to face the other way. It considers this, and begins the long business of turning back.",
  "You wish it a good journey. An eyestalk dips.",
  "You would never. It has come so far."),
  179,function(){E(101,154,4,3,6);R(100,153,3,1,14);R(105,155,4,2,7);R(108,151,1,4,7);R(108,151,1,1,0)});
discovery('orchard',hsp('hedgehog','Hedgehog',[66,170,24,14],[100,184],
  "A hedgehog with a windfall apple stuck on its back. It did not plan this and is making the best of it.",
  "You lift the apple off. The hedgehog looks bereft, so you put it back.",
  "“Snf,” says the hedgehog, which covers most situations.",
  "Boot against hedgehog is a contest with one winner."),
  182,function(t){var b=Math.sin(t*1.4)>0.6?1:0;E(77,178,9,5,6);for(var i=0;i<8;i++)R(70+i*2,172+(i%3),1,2,0);R(85,178+b,4,3,7);R(88,179+b,1,1,0);R(70,182,3,2,0);R(81,182,3,2,0);E(75,170,3,3,4);R(75,166,1,2,2)});
discovery('pines',hsp('initials','Carving',[14,112,22,18],[56,176],
  "Carved in the bark: P.Q. + THE VALE, inside a lopsided heart. Below it, much lower down and much newer: a single W, not yet finished.",
  "You trace the unfinished W. Somebody left you room to complete it.",
  "You read it out. The pine keeps the confidence.",
  "Not the tree with your initial on it."),
  176,function(){R(17,115,1,3,7);R(21,115,1,3,7);R(18,118,3,1,7);R(19,120,1,1,7);R(24,115,1,4,7);R(26,115,1,4,7);R(20,124,1,3,14);R(22,125,1,2,14);R(24,124,1,3,14);R(21,127,3,1,14)});
discovery('bridge',hsp('kingfisher','Kingfisher',[22,116,22,20],[40,160],
  "A kingfisher on a stake in the river, blue and orange and entirely uninterested in the moose. It has seen him sit there all week.",
  "It moves to the far side of the stake, which is the same distance away with more contempt.",
  "You compliment its colors. It already knew.",
  "It is over water. You are not."),
  141,function(t){var n=Math.sin(t*0.8)>0.85?2:0;R(32,128,2,12,6);E(33,124,4,4,1);E(34,126,2,2,6);E(36,120+n,3,3,9);R(39,120+n,6,1,0);R(37,119+n,1,1,15)});
discovery('peak',hsp('eagle','Eagle',[40,30,34,18],[60,150],
  "An eagle turning slow circles. It is the only surveyor in the Vale with a better vantage point than Master Quill, and it takes no notes.",
  "It is several hundred feet up.",
  "You call to it. It tilts one wing, which you choose to count.",
  "Gravity has been consulted, and says no."),
  301,function(t){var x=57+Math.sin(t*0.4)*12,y=38+Math.cos(t*0.4)*4;R(x-2,y,5,2,0);Ln(x-13,y-2,x-2,y,0);Ln(x+3,y,x+14,y-2,0);R(x+2,y-1,2,1,15)});

/* Master Quill answers the questions the Vale has been asking */
DLG.quillhome={name:'Master Quill',nodes:{
  start:{say:function(){return '“Yes?” says Master Quill, from behind your map.'},opts:[
    {t:'The scarecrow is wearing my hat.',go:'hat'},{t:'What about the cup at the Camp?',go:'cup'},
    {t:'You signed the register “before the kettle”.',go:'register'},{t:'The cave-in says OOPS.',go:'oops'},
    {t:'What do you think of my map?',go:'map'},{t:'Goodbye.'}]},
  hat:{say:'He does not look up. “MY hat. I made you a copy your first week. The orchard needed someone standing in it looking capable, and you were busy learning.” A page turns. “It was good practice for us both.”',opts:[{t:'Oh.',go:'start'}]},
  cup:{say:'“PLEASE LEAVE FOR MASTER. I wrote that. A person camps one night a year to watch the sun come up over the pines, and a person likes to find a cup where they left it.” A pause. “The spiders have been very good about it.”',opts:[{t:'I see.',go:'start'}]},
  register:{say:'“It means I intended to be home before the kettle boiled.” He considers the kettle. “I have since learned it was a very slow kettle, and still I lost.”',opts:[{t:'I see.',go:'start'}]},
  oops:{say:'“Barnaby Mulch staked a claim and started digging. I suggested a better angle.” Long silence. “He went home for lunch. The angle did not.”',opts:[{t:'Poor Barnaby.',go:'start'},{t:'Poor you.',go:'start'}]},
  map:{say:function(){var L=['“The grove is a quarter inch too far east.” Much later: “Otherwise it is very good.”','“You inked the duck?” “I inked the pond. The duck is implied.” He thinks about this and signs the map.','“The gnome is wrong.” “He moved.” “Then it is right.”'];return L[(S.n++)%L.length]},opts:[{t:'Thank you.',go:'start'}]}
}};
patch('cottage','quillhome','v','talk',function(){startDialog('quillhome','start');return null});

/* the neighbors notice that he is back */
function after(room,id,kind,key,line){patch(room,id,kind,key,function(){if(S.f.home)return val(line)})}
after('grove','hazel','v','look',"Hazel, at her ledger. A new entry reads QUILL, P.: RETURNED. BACK RENT ON ONE SHADOW. She has drawn a small star beside your name, and will deny it.");
after('bridge','moose','v','look',"Magnus, reclined beside the bridge with a full cup balanced on one antler. Master Quill has resumed the tea deliveries. He is almost unbearably content.");
after('fairy','fennel','v','look',function(){return "Fennel, glittering, practising the words “turn left” in front of a toadstool. Since Master Quill got back she has been asked to take a refresher course."});
after('mine','sign','v','look',"MULCH & SONS. HOLE IN THE GROUND. A fresh line has been chalked underneath: UNDER NEW ADVICE: NONE, THANK YOU.");
after('camp','logr','v','look',"A second log, facing the fire. The cup is gone. In its place, a ring in the moss and a note: COLLECTED. THANK YOU. P.Q.");
