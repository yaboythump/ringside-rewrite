import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from roster import *
# ---------- Rivals
def rival_relief(P,CH): return [(kneepad(P,CH['leg']),.016,1),(elbow(P,CH['arm']),.008,1),(wrist(P,CH['arm'],CH['hand']),.0025,0)]
def rival_paint(main,trim,pat,skin,brow,beard,hairc,scalp,singlet):
    def f(p):
        paint_skin(p,skin,'#b04a38','#8a463b',.40,0,6 if singlet else 5);face(p,brow,beard,hairc,scalp);front=ss(.2,.5,-p.N[...,1])
        low=1.0 if singlet else .93
        d=np.minimum((1.60 if singlet else waist(p,1.205))-p.z,p.z-low)
        if singlet: # deep scooped singlet with shoulder straps
            strap=.052-np.abs(p.ax-.135-.10*np.clip(p.z-1.6,-.2,.15));body=np.where(p.y<0,1.33+2.2*np.maximum(0,p.ax-.08)-p.z,1.42-p.z);d=np.minimum(np.maximum(body,np.minimum(strap,1.80-p.z)),p.z-low)
        t=(1-ss(.0,.35,p.arm-.35))*(1-p.head)*p.bodym*ss(0,.002,d);cloth(p,t);p.lay(t,main,.36,0,.002);p.h+=t*(weave(p)+folds(p)*.7)
        p.lay(t*np.exp(-((d-.010)/.008)**6),trim,.35,0,.0012)
        if pat=='chevron':
            v=((p.z*7+p.ax*7)%1);p.lay(t*ss(.03,.05,d)*ss(.0,.03,v)*ss(.36,.33,v)*ss(1.02,1.08,p.z),trim,.35,0,.0006)
        else:
            s=ss(.0,.01,p.N[...,0]*np.sign(p.x)-.5);p.lay(t*s*ss(.02,.022,d),trim,.35,0,.0006);p.lay(t*s*ss(.0,.1,np.sin(p.z*120))*ss(.02,.022,d),main,.35,0,0)
        pads(p,kneepad(p.P,p.leg)*p.bodym,'#15161a',trim,kedge(p.z));pads(p,elbow(p.P,p.arm),main,trim,np.maximum(np.exp(-((p.fa+.24)/.02)**4),np.exp(-((p.fa-.265)/.02)**4)));tape(p,wrist(p.P,p.arm,p.hand),'#2a2b30' if singlet else '#d8d4c8')
        boots(p,main if singlet else '#141418',trim,'#e6e6ea',top=.44)
    return f
SPEC.update(
 redc=dict(mix=wrestler(1,.12,1,.30,**{**base,'nose__nose_scale_horiz_incr':.6,'chin__chin_width_incr':.8}),boot=.44,relief=rival_relief,iris='#5a3a22',paint=rival_paint('#a3111f','#f0f0f2','chevron','#bd8260','#2a1a12',1.,'#2a1a12',0,False),hair=[dict(on='beard',style=lambda P,N:(.012+.014*ss(EYE[2]-.08,EYE[2]-.14,P[:,2]),N*0-np.array([0,0,.6])),col='#1a0f09',tip='#5a3018',layers=8)]),
 steel=dict(mix=wrestler(1,.05,1,.36,race='asian',**base),boot=.44,relief=rival_relief,iris='#2a1a12',paint=rival_paint('#2c3f63','#c3ccd8','side','#c28f69','#14100e',.0,'#14100e',.95,True),hair=[dict(on='scalp',style=fade,col='#050404',tip='#1d1714',layers=8)]))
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
