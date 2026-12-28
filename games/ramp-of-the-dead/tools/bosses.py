import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from extras import *
front=lambda p,a=.2,b=.5: ss(a,b,-p.N[...,1])
SILVER=('#c9d0de',.22,.9)
# ---------- Gutter Jack: street brawler, purple mohawk, splattered tights, taped fists
def jack_relief(P,CH): return [(kneepad(P,CH['leg']),.014,1),(wrist(P,CH['arm'],CH['hand'],.30,1.24),.003,0)]
def jack_paint(p):
    paint_skin(p,'#c08d6b','#b04a38','#96503f',.46,1,7);face(p,'#2a1238',.9,'#2a1238',.55)
    d=waist(p,1.200)-p.z;t=(1-p.arm)*(1-p.head)*p.bodym*ss(0,.002,d);cloth(p,t);p.lay(t,'#3b1a5c',.55,0,.0015);p.h+=t*(weave(p)+folds(p)*1.6)
    p.col*=(1-.45*t*ss(.45,.75,fbm(p.P,.09,4,31)))[...,None]
    n=fbm(p.P*np.array([1,1,.6]),.05,4,33);sp=t*p.leg*ss(.60,.62,n);p.lay(sp,'#a8ea3a',.45,0,.0010)
    s=ss(-.02,.02,p.N[...,0]*np.sign(p.x)-.55);z=((p.z*9+.35*np.sin(p.y*30))%1);p.lay(t*p.leg*s*ss(0,.03,z)*ss(.45,.42,z),'#a8ea3a',.35,0,.0010)
    rip=t*p.leg*front(p)*ss(.68,.69,fbm(p.P*np.array([.6,1,3]),.05,3,35))*ss(.62,.70,p.z);p.lay(rip,'#a97657',.6,0,-.0025)
    p.lay(t*ss(.050,.047,d),'#101014',.35,0,.0028);st=(((np.arctan2(p.x,-p.y)*11)%1)-.5)**2+(((d-.025)*40))**2*.10;p.lay(t*ss(.050,.047,d)*ss(.06,.045,st),*SILVER,.003)
    pads(p,kneepad(p.P,p.leg)*p.bodym,'#141418','#a8ea3a',kedge(p.z));tape(p,wrist(p.P,p.arm,p.hand,.30,1.24),'#d9cfb8')
    # skull-and-crossbones style chest tattoo replaced by an original gutter-crown mark
    q=np.stack([p.x/.085,(p.z-1.50)/.06],-1);cr=poly(q,np.array([[-1,-.7],[1,-.7],[1.15,.8],[.5,.0],[0,1.],[-.5,.0],[-1.15,.8]],float))
    p.lay(p.bodym*(1-p.arm)*front(p,.1,.3)*np.exp(-((cr-.10)/.07)**4)*.85,'#1c2230',None,0,0,True)
    boots(p,'#17171b','#a8ea3a','#d9cfb8',top=.44)
    c=(p.kind==4).astype(np.float32);p.lay(c,'#7a22b8',.45,0,0);p.lay(c*ss(.35,.95,p.z),'#c56bff',.40,0,0);st=np.abs(fbm(np.stack([p.x*9,p.z*.35,p.x*0],-1),.05,3,44)-.5);p.col*=(1-.45*c*ss(.10,.0,st))[...,None];p.h+=c*.004*(st-.2)
def jack_hair(P,N):
    top=ss(EYE[2]+.02,EYE[2]+.07,P[:,2]);m=np.exp(-(P[:,0]/.024)**4)*top;ln=.005+.004*m;return ln,np.stack([0*ln,.25*m,1.0*m],1)
# ---------- Titan Maul: the giant, bald, black and molten orange singlet
def titan_relief(P,CH): return [(kneepad(P,CH['leg']),.020,1),(elbow(P,CH['arm']),.012,1),(wrist(P,CH['arm'],CH['hand'],.38,1.0),.008,0)]
def titan_paint(p):
    paint_skin(p,'#9a5f45','#9c3f2b','#7c3d30',.38,1,8);face(p,'#120b09',1.,'#120b09',.25)
    low=.90;strap=.060-np.abs(p.ax-.150-.10*np.clip(p.z-1.6,-.2,.15));body=np.where(p.y<0,1.30+1.9*np.maximum(0,p.ax-.08)-p.z,1.40-p.z);d=np.minimum(np.maximum(body,np.minimum(strap,1.84-p.z)),p.z-low)
    t=(1-ss(.0,.35,p.arm-.35))*(1-p.head)*p.bodym*ss(0,.002,d);cloth(p,t);p.lay(t,'#15151a',.38,0,.0025);p.h+=t*(leather(p)+folds(p)*.6);p.lay(t*np.exp(-((d-.012)/.010)**6),'#ff6a14',.30,0,.0016)
    # molten cracks
    n=np.abs(fbm(p.P,.10,4,41)-.5);cr=t*ss(.030,.012,n)*ss(1.30,1.05,p.z);p.lay(cr,'#ff7a1c',.30,0,-.0012);p.lay(cr*ss(.012,.004,n),'#ffd36a',.25,0,0)
    h=np.minimum(.085-p.ax,.030-np.abs(p.z-1.135));p.lay(t*np.exp(-((p.z-1.135)/.028)**6),'#0d0d10',.35,0,.002);p.lay(t*front(p)*ss(0,.002,h),'#c3c8d2',.24,.9,.004);p.lay(t*front(p)*np.exp(-((h-.008)/.0025)**2),'#ff6a14',.3,0,.001)
    pads(p,kneepad(p.P,p.leg)*p.bodym,'#17171c','#ff6a14',kedge(p.z));k=kneepad(p.P,p.leg)*front(p);p.lay(k*np.exp(-(((p.ax-.17)/.045)**4+((p.z-KNEE-.005)/.055)**4)),'#8d929c',.30,1,.006)
    pads(p,elbow(p.P,p.arm),'#17171c','#ff6a14',np.maximum(np.exp(-((p.fa+.24)/.02)**4),np.exp(-((p.fa-.265)/.02)**4)))
    w=wrist(p.P,p.arm,p.hand,.38,1.0);p.lay(w,'#1b1714',.42,0,.002);p.h+=w*leather(p)*1.4
    for s in(.44,.69,.94):p.lay(w*np.exp(-((p.fa-s)/.030)**6),'#ff6a14',.3,0,.002)
    boots(p,'#17171c','#ff6a14','#c3c8d2',top=.44)
def titan_beard(P,N):
    d=ss(EYE[2]-.04,EYE[2]-.13,P[:,2]);ln=.010+.062*d;return ln,np.stack([-P[:,0]*4*d,-.30+0*ln,-1.1+0*ln],1)
# ---------- The Phantom: masked technician in a full midnight suit
def ph_relief(P,CH): return vex_relief(P,CH)[:3]+[(wrist(P,CH['arm'],CH['hand'],.55,1.9),.0025,0)]
def ph_paint(p):
    paint_skin(p,'#b98a6c','#b04a38','#8f4238',.42,0,9);P=p.P;ez=EYE[2]
    # suit: torso, legs and sleeves, open at the chest
    v=np.where(p.y<0,(p.z-1.30)-1.25*p.ax,-1.);op=ss(0,.004,v)*(1-p.arm);d=1.72-p.z
    t=(1-p.head)*p.bodym*ss(0,.002,d)*(1-op);cloth(p,t*(1-p.arm)*ss(1.40,1.30,p.z));p.lay(t,'#1b1a4a',.30,0,.0015);p.h+=t*(weave(p)+folds(p)*.7)
    p.lay((1-p.head)*(1-p.arm)*p.bodym*np.exp(-((v+.010)/.009)**6)*ss(0,.002,d)*(p.y<.02),*SILVER,.0014)
    # silver diamond ladder on the thighs and sides
    sx=(p.ax-.165)/.050;sz=((p.z*7.2)%1-.5)*2.;dm=1-np.abs(sx)-np.abs(sz)*.95;q=t*p.leg*front(p,.1,.35)*ss(.62,.66,p.z)*ss(1.06,1.02,p.z);p.lay(q*ss(-.12,-.08,dm),'#0c0c22',.3,0,0);p.lay(q*ss(0,.05,dm),*SILVER,.0014);p.lay(q*ss(.42,.47,dm),'#6a5cff',.2,.2,.0008)
    s=ss(0,.01,p.N[...,0]*np.sign(p.x)-.62);p.lay(t*(1-p.arm)*s*ss(.0,.1,np.sin(p.z*46)),'#8f86ff',.28,.2,.0008)
    p.lay(t*np.exp(-((p.z-1.150)/.020)**6)*(1-p.arm),*SILVER,.0016)
    pads(p,kneepad(P,p.leg)*p.bodym,'#0e0e20','#c9d0de',kedge(p.z));g=wrist(P,p.arm,p.hand,.55,1.9);p.lay(g,'#dfe4ee',.36,0,.001);p.h+=g*leather(p);p.lay(p.arm*np.exp(-((p.fa-.60)/.035)**4),'#6a5cff',.3,.2,.002)
    # mask: half silver, half midnight, blank white-lit eyes
    m=headm(P,p.head)*p.bodym;p.lay(m,'#14133a',.26,0,0);p.h+=m*leather(p)*.6;ax,z,y=p.ax,p.z-ez,p.y;fr=ss(.02,-.03,y)
    blade=np.minimum(.030-np.abs(z-.55*(ax-.030))*1.0,ax-.006);nose=.012-ax+.10*np.clip(z,-.05,.1);chin=.024-np.abs(z+.118+.25*ax);top=np.minimum(.028-ax*.9,z-.052)
    for dd in(np.where(m>.5,blade,-1),np.where((m>.5)&(z>-.045)&(z<.06),nose,-1),np.where(m>.5,chin,-1),np.where(m>.5,top,-1)):
        p.lay(ss(0,.0012,dd)*m*ss(.04,-.01,y),*SILVER,.0016);p.lay(np.exp(-((dd-.0002)/.0014)**2)*m*ss(.04,-.01,y),'#6a5cff',.2,.3,.0010)
    eo=np.sqrt(((ax-EYE[0]+.001)/.0225)**2+((z-.25*(ax-EYE[0]))/.0105)**2);p.lay(np.exp(-((eo-1.12)/.13)**4)*m*fr,'#0a0a18',.3,0,.0018);keep=ss(1.02,.96,eo)*fr*p.head;p.lay(keep,'#1a1520',.5,0,-.0015)
    mo=np.sqrt((ax/.031)**2+((z+.080)/.019)**2);p.lay(np.exp(-((mo-1.12)/.13)**4)*m*fr,'#6a5cff',.2,.3,.0016);p.lay(ss(1.02,.96,mo)*fr*p.head,'#b17f60',.45,0,-.0015);p.lay(maskimg('lips',RES)*p.head*ss(1.,.9,mo),'#96493d',.35,0,.0002)
    p.lay(m*np.exp(-((p.z-(ez-.146))/.004)**4),*SILVER,.001)
    boots(p,'#dfe4ee','#6a5cff','#14133a',sole='#0b0b14',top=.44)
SPEC.update(
 jack=dict(crest=True,cresth=2.3,crestw=1.5,mix=wrestler(1,.22,1,.30,**{**base,'stomach__stomach_tone_incr':.5,'head__head_square':.2,'nose__nose_scale_horiz_incr':.4}),boot=.44,relief=jack_relief,paint=jack_paint,iris='#4f6a2a',hair=[dict(on='scalp',style=jack_hair,col='#2c0f45',tip='#a63fe0',layers=8),dict(on='beard',style=lambda P,N:(.008+.026*ss(EYE[2]-.07,EYE[2]-.13,P[:,2]),np.stack([0*P[:,2],-.2+0*P[:,2],-.9+0*P[:,2]],1)),col='#1a0a28',tip='#6d2b94',layers=9)]),
 titan=dict(mix=wrestler(1,.62,.85,.84,**{**base,'stomach__stomach_tone_incr':.4,'torso__torso_vshape_incr':.6,'arms__XX_upperarm_shoulder_muscle_incr':2.3,'head__head_square':.9,'neck__neck_scale_horiz_incr':1.9}),boot=.44,relief=titan_relief,paint=titan_paint,iris='#3a2214',hair=[dict(on='beard',style=titan_beard,col='#0a0504',tip='#3c1f12',layers=16)]),
 phantom=dict(mix=wrestler(1,-.12,1,.42,**{**base,'torso__torso_vshape_incr':1.,'arms__XX_upperarm_muscle_incr':1.6}),boot=.44,relief=ph_relief,paint=ph_paint,iris='#c8d6ff'))
if __name__=='__main__':
    for n in sys.argv[1:]: build(n,SPEC[n])
