'use strict';
// Original Ringside Ramp roster. Models face -Z; arms pivot at shoulder, legs at hip.
// Each part is merged into vertex-coloured geometry by game.js, with independently animated limbs.
window.CHARACTERS = (() => {
  const C={ink:0x161923,steel:0xaab5c3,white:0xe4e8ef,red:0xe62c40,teal:0x13b9cc,gold:0xfbb62d,purple:0x8045bb,orange:0xe56b2a};
  const part=(shape,c,x,y,z,w,h,d,rx=0,rz=0)=>[shape,c,x,y,z,w,h,d,rx,rz];
  const ball=(...a)=>part('ball',...a),box=(...a)=>part('box',...a),tube=(...a)=>part('tube',...a);
  const configs=[
    {name:'Crimson Vex',role:'All-rounder',skin:0xd69d79,main:C.ink,accent:C.red,metal:0x454954,mask:true,width:1.1,style:'vex',power:1,agility:1},
    {name:'Volt Ace',role:'High flyer',skin:0xe0a881,main:0x166a79,accent:0x55e5e7,metal:C.white,hair:0x33282c,width:.88,style:'volt',power:.91,agility:1.25},
    {name:'Gold Rush',role:'Powerhouse',skin:0x8c4d32,main:0x252129,accent:C.gold,metal:0xe2a329,hair:0x17151b,width:1.22,style:'gold',power:1.2,agility:.9},
    {name:'The Iron King',role:'Heavyweight',skin:0xc88b65,main:0x262630,accent:C.gold,metal:0x727580,hair:0x302128,beard:true,width:1.34,style:'iron'},
    {name:'Gutter Jack',role:'Brawler',skin:0xd19b7c,main:0x38214d,accent:0xa8eb39,metal:0x8660a7,hair:0x9d44c4,beard:true,width:1.05,style:'gutter'},
    {name:'Titan Maul',role:'Powerhouse',skin:0xad674e,main:0x28272d,accent:0xff6819,metal:0x626571,hair:0x2a1b18,beard:true,width:1.42,style:'titan'},
    {name:'The Phantom',role:'Technician',skin:0xc29b83,main:0x25234b,accent:0xd3d5e9,metal:0x817bc5,mask:true,width:.96,style:'phantom'},
    {name:'Red Corner',role:'Rival',skin:0xb97958,main:0x391e29,accent:0xcf3344,metal:0x94585b,hair:0x302125,width:1.03,style:'rival'},
    {name:'Steel Syndicate',role:'Rival',skin:0x956045,main:0x29333b,accent:0x9cadbb,metal:0x62727f,hair:0x221c1b,width:1.16,style:'steel'}
  ];
  function model(c){
    const {skin:s,main:m,accent:a,metal:k,width:w,style}=c, ink=C.ink;
    const body=[
      ball(m,0,.90,0,.33*w,.22,.215), ball(m,0,1.15,0,.43*w,.41,.23),
      ball(s,-.20*w,1.40,-.03,.25*w,.25,.24),ball(s,.20*w,1.40,-.03,.25*w,.25,.24),
      ball(m,0,1.25,.08,.43*w,.36,.25),tube(m,0,.94,0,.335*w,.22,.205),
      tube(k,0,.95,0,.341*w,.07,.212),box(a,0,.95,-.22,.20,.11,.044),
      ball(s,0,1.66,0,.14,.20,.15),
      ball(c.mask?m:s,0,1.93,0,.235,.265,.219),
      ball(c.mask?m:s,0,1.81,-.035,.185,.14,.19),
      ball(c.mask?m:s,-.23,1.91,0,.051,.076,.049),ball(c.mask?m:s,.23,1.91,0,.051,.076,.049)
    ];
    // Fitted gear wraps around the shoulders and the large original back mark.
    for(const side of [-1,1]){
      body.push(box(m,side*.275*w,1.43,-.167,.15,.40,.13,0,-side*.18),
        box(a,side*.265*w,1.38,.241,.115,.55,.042,0,side*.40),
        box(k,side*.36*w,1.56,.035,.145,.095,.30,0,side*.12));
    }
    if(style==='vex'){
      body.push(box(a,-.11,1.30,.286,.43,.105,.043,0,.48),box(a,.07,1.17,.282,.49,.106,.04,0,-.64),
        box(a,0,2.077,.04,.093,.226,.296),box(a,-.12,1.96,-.187,.17,.083,.055,0,.32),
        box(a,.12,1.96,-.187,.17,.083,.055,0,-.32),box(a,0,1.95,.219,.1,.30,.044));
    }else if(style==='volt'||style==='phantom'){
      body.push(box(k,0,1.30,.280,.34,.34,.045,0,Math.PI/4),box(a,0,1.30,.31,.23,.23,.035,0,Math.PI/4),
        box(m,0,1.30,.332,.135,.135,.03,0,Math.PI/4),box(k,-.30*w,1.25,-.21,.10,.57,.05,0,-.14),
        box(k,.30*w,1.25,-.21,.10,.57,.05,0,.14));
      if(style==='phantom'){
        body.push(box(k,0,2.05,-.18,.31,.20,.14),box(k,0,1.96,.19,.12,.37,.06),box(k,-.37,1.55,.10,.14,.48,.27,0,-.35),box(k,.37,1.55,.10,.14,.48,.27,0,.35));
      }
    }else{
      body.push(box(a,-.14*w,1.32,.27,.10,.58,.04,0,.34),box(a,.14*w,1.32,.27,.10,.58,.04,0,-.34),
        box(a,0,1.06,.252,.26,.10,.04),box(a,-.18*w,1.31,-.21,.13,.44,.053,0,-.40),
        box(a,.18*w,1.31,-.21,.13,.44,.053,0,.40));
    }
    if(c.mask){
      const eye=style==='phantom'?k:a;
      for(const j of [-1,1]){body.push(box(eye,j*.108,1.98,-.207,.15,.085,.054,0,-j*.23),box(ink,j*.108,1.978,-.24,.105,.044,.027,0,-j*.23))}
      body.push(ball(s,0,1.805,-.17,.105,.071,.066),box(ink,0,1.805,-.234,.11,.032,.018));
    }else{
      body.push(ball(c.hair,0,2.10,.025,.238,.145,.215),box(c.hair,-.13,2.14,-.01,.20,.14,.18,0,.43),
        ball(s,0,1.92,-.205,.055,.063,.055),box(ink,-.092,1.973,-.202,.10,.035,.035,0,.12),
        box(ink,.092,1.973,-.202,.10,.035,.035,0,-.12),box(0x61352b,0,1.80,-.21,.105,.032,.018));
      if(c.beard)body.push(ball(c.hair,0,1.795,-.13,.17,.13,.13),box(c.hair,0,1.88,-.198,.14,.035,.035));
      if(style==='volt')body.push(box(a,-.14,2.13,-.082,.15,.084,.16,0,.6));
    }
    const arm=[ball(s,0,-.09,0,.204*w,.21,.19),tube(s,0,-.24,0,.16*w,.31,.15),ball(s,0,-.41,-.015,.146*w,.15,.14),
      tube(s,0,-.51,-.04,.137*w,.27,.137,.12),tube(m,0,-.48,-.045,.144*w,.12,.145),
      tube(k,0,-.62,-.065,.144*w,.10,.14),ball(m,0,-.71,-.095,.135*w,.13,.135),box(a,0,-.70,-.18,.18,.09,.047)];
    if(['iron','titan','gold','phantom'].includes(style))arm.push(ball(k,0,.02,0,.245*w,.16,.22),box(a,0,.085,-.115,.26*w,.084,.17),box(k,0,-.50,.015,.30*w,.23,.34));
    if(style==='gutter')arm.push(tube(0xcdbda2,0,-.44,-.02,.16*w,.35,.16));
    const leg=[tube(m,0,-.22,0,.17*w,.43,.16),ball(k,0,-.43,-.08,.155*w,.14,.13),tube(m,0,-.64,0,.145*w,.36,.15),
      box(m,0,-.82,-.075,.27*w,.15,.39),box(a,0,-.70,-.151,.135,.26,.035),box(k,0,-.875,-.075,.282*w,.055,.4),
      box(a,0,-.43,-.183,.16,.075,.035)];
    return {...c,body,arm,leg,shoulder:.43*w,hip:.18*w};
  }
  const models=configs.map(model);
  return Object.freeze({models, heroes:models.slice(0,3),bosses:models.slice(3,7),rivals:models.slice(7)});
})();
