import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from roster import *
# ---------- Rivals: red corner recruits and the graphite heavies. Bold markings front and back, so packs read at a distance
def redc_relief(P,CH): return [(kneepad(P,CH['leg']),.013,1),(wrist(P,CH['arm'],CH['hand']),.0028,0)]
def redc_paint(p):
    paint_skin(p,'#b98262','#b04a38','#8a463b',.40,0,5);face(p,'#1f130e',.55,'#1f130e',.9);t,d=tights(p,'#111115',.42);v=p.z-.55*p.ax;w=((v*6.2)%1);p.lay(t*ss(0,.03,w)*ss(.42,.39,w)*ss(.035,.045,d),'#b5152a',.36,0,.0009)
    p.lay(t*ss(.034,.032,d),'#b5152a',.4,0,.0016);pads(p,kneepad(p.P,p.leg)*p.bodym,'#141418','#b5152a',kedge(p.z));tape(p,wrist(p.P,p.arm,p.hand),'#1b1b1f');boots(p,BLACK,'#b5152a','#8d1524',top=.44)
def steel_relief(P,CH): return [(kneepad(P,CH['leg']),.017,1),(elbow(P,CH['arm']),.008,1),(wrist(P,CH['arm'],CH['hand']),.0028,0)]
def singlet(p,low,scoop,flare,strap,back,top=1.84):
    sw=strap-np.abs(p.ax-.150-.10*np.clip(p.z-1.6,-.2,.15));body=np.where(p.y<0,scoop+flare*np.maximum(0,p.ax-.08)-p.z,back-p.z);d=np.minimum(np.maximum(body,np.minimum(sw,top-p.z)),np.minimum(p.z-low,(.62-p.arm)*.25));return d,(1-p.head)*p.bodym*ss(0,.002,d)
def steel_paint(p):
    paint_skin(p,'#bd8a66','#b04a38','#8a463b',.40,0,6);face(p,'#14100e',.0,'#14100e',.95);d,t=singlet(p,.97,1.40,1.6,.055,1.46);cloth(p,t);p.lay(t,'#2b2e35',.42,.1,.0022);p.h+=t*(weave(p)+folds(p)*.7);S=('#b9c0cb',.28,.85)
    p.lay(t*np.exp(-((d-.009)/.007)**6),*S,.0012);p.lay(t*ss(.040,.036,np.abs(p.x))*ss(.02,.024,d),*S,.0010);p.lay(t*ss(.016,.013,np.abs(p.x)),'#1a1c21',.4,0,0);s=ss(0,.01,np.abs(p.N[...,0])-.72);p.lay(t*s*ss(.02,.022,d),'#171920',.4,0,.0006)
    pads(p,kneepad(p.P,p.leg)*p.bodym,'#23262d','#b9c0cb',kedge(p.z));pads(p,elbow(p.P,p.arm),'#23262d','#b9c0cb',np.maximum(np.exp(-((p.fa+.24)/.02)**4),np.exp(-((p.fa-.265)/.02)**4)));tape(p,wrist(p.P,p.arm,p.hand),'#2a2b30');boots(p,'#23262d','#b9c0cb','#b9c0cb',top=.44)
SPEC.update(
 redc=dict(mix=wrestler(1,.08,1,.30,**{**base,'nose__nose_scale_horiz_incr':.6,'chin__chin_width_incr':.8}),boot=.44,relief=redc_relief,iris='#5a3a22',paint=redc_paint,hair=[dict(on='scalp',style=fade,col='#0a0605',tip='#3a2214',layers=8)]),
 steel=dict(mix=wrestler(1,.22,1,.38,race='asian',**{**base,'torso__torso_vshape_incr':.8,'arms__XX_upperarm_shoulder_muscle_incr':2.0}),boot=.44,relief=steel_relief,iris='#2a1a12',paint=steel_paint,hair=[dict(on='scalp',style=fade,col='#050404',tip='#1d1714',layers=8)]))
# ---------- Spectators (only ever rendered into the crowd atlas)
def fan(sex,race,muscle,weight,height,skin,shirt,pants,hair,tip,logo,sleeve=.55,long=False,beard=0):
    m={k.replace('-male-','-%s-'%sex):v for k,v in wrestler(muscle,weight,.6,height,race).items()}
    def relief(P,CH): return [((1-CH['head'])*(1-CH['hand'])*(P[:,2]>.10),.009,2),((1-CH['head'])*(1-CH['arm'])*(1-CH['leg']),.010,3)]
    def paint(p):
        paint_skin(p,skin,'#b0503c','#9a4c40',.6,0,3);face(p,hair,beard,hair,1)
        c=(1-p.head)*p.bodym*ss(0,.002,1.735-p.z);body=c*(1-ss(sleeve,sleeve+.02,p.ua)*p.arm)
        p.h*=1-np.clip(c,0,1)*(1-p.fore);p.lay(body*ss(1.02,1.022,p.z),shirt,.85,0,.002);p.h+=body*folds(p)*2.5;p.col*=(1-.25*body*fbm(p.P*np.array([1,1,2]),.08,3,4))[...,None]
        fr=ss(.1,.4,np.abs(p.N[...,1]))*ss(.16,.15,p.ax);q=np.stack([p.x,p.z-1.47],-1);r=np.hypot(q[...,0],q[...,1]);w='#f4f4f4' if logo!='#f4f4f4' else '#141414'
        p.lay(body*fr*np.exp(-((r-.085)/.012)**4),logo,.8,0,0);p.lay(body*fr*ss(0,.01,poly(q/.062,BOLT*.95)*.06),logo,.8,0,0)
        p.lay((1-p.arm)*np.maximum(p.bodym,p.bootm)*ss(1.022,1.02,p.z)*ss(.09,.095,p.z),pants,.85,0,.001);p.lay(p.bootm*ss(.095,.09,p.z),'#e8e8ea',.7,0,0)
    def st(P,N):
        t=ss(EYE[2]+.03,EYE[2]+.09,P[:,2]);b=ss(-.04,.04,P[:,1])
        return (.016+.02*t+(.10*b if long else 0)),np.stack([0*t,.3*b,(-1.4 if long else .1)*b],1)
    h=[dict(on='scalp',style=st,col=hair,tip=tip,layers=12)] if hair else []
    return dict(seat=False,mix=m,boot=.44,relief=relief,paint=paint,iris='#4a3222',hair=h)
SPEC.update(
 fan0=fan('male','caucasian',.5,.2,.1,'#c98f6e','#c3142a','#2b3a55','#2a180e','#6a4424','#f4f4f4'),
 fan1=fan('female','caucasian',.4,0,.0,'#d9a27e','#17181d','#22304a','#5a3418','#b07a3c','#ffc83c',.4,True),
 fan2=fan('male','african',.6,.1,.2,'#5e3725','#e9b02c','#1b1c20','#0a0706','#1c1410','#141414'),
 fan3=fan('male','asian',.4,.5,.0,'#c28f69','#f0f0f0','#38383c','#0b0908','#241c18','#c3142a',.6,False,.9),
 fan4=fan('female','african',.5,.1,.1,'#7a4a30','#0a8ea6','#17181d','#0a0706','#2c1c14','#f4f4f4',.35,True),
 fan5=fan('male','caucasian',.6,.6,.2,'#c08a68','#1c3f8c','#3a3126','#4a321f','#8a6238','#ffc83c',.6,False,1.))
if __name__=='__main__':
    for n in sys.argv[1:]: build(n,SPEC[n])
