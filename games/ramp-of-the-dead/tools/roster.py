import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from build import *
base=dict(torso__torso_vshape_incr=.7,torso__torso_muscle_pectoral_incr=1.7,torso__torso_muscle_dorsi_incr=1.5,torso__torso_scale_depth_incr=.35,arms__XX_upperarm_muscle_incr=2.0,arms__XX_upperarm_shoulder_muscle_incr=1.9,arms__XX_lowerarm_muscle_incr=1.6,arms__XX_upperarm_scale_depth_incr=.35,legs__XX_upperleg_muscle_incr=1.3,legs__XX_lowerleg_muscle_incr=1.3,stomach__stomach_tone_incr=1,neck__neck_scale_horiz_incr=1.4,neck__neck_scale_depth_incr=1.1,head__head_square=.35,chin__chin_width_incr=.4)
B=np.clip
def limb(P,CH): # masks shared by relief and paint
    ax=np.abs(P[...,0]);z=P[...,2];return ax,z
def fa(P):
    s=np.where(P[...,0]>0,1,-1);return capsule(P*np.stack([s,np.ones_like(s),np.ones_like(s)],-1),j0('lowerarm_l'),j0('hand_l'))
def kneepad(P,leg): return leg*ss(KNEE-.085,KNEE-.075,P[...,2])*ss(KNEE+.095,KNEE+.085,P[...,2])
def elbow(P,arm): f=fa(P);return arm*ss(-.27,-.24,f)*ss(.30,.27,f)
def wrist(P,arm,hand,a=.70,b=1.22): f=fa(P);return arm*ss(a-.012,a+.012,f)*ss(b+.02,b-.02,f)
def headm(P,head): return head*ss(-.155,-.145,P[...,2]-EYE[2]+.25*np.clip(P[...,1]+.03,-1,.0)*-1*0)
def weave(p,s=.0028): return .00022*(np.sin(p.x/s*2.1+p.z/s*2.1)*np.sin(p.z/s*2.1-p.x/s*2.1))
def leather(p): return .0005*(fbm(p.P,.006,2,11)-.5)+.0009*(fbm(p.P*np.array([1,1,2.2]),.03,3,12)-.5)
def folds(p): return .0022*(np.abs(fbm(p.P*np.array([1,1,3]),.07,3,15)-.5)*-2+.4)
def boots(p,main,trim,lace,sole='#101012',top=.42,glow=None):
    m=p.bootm;z=p.z;p.lay(m,main,.36,0,0);p.h+=m*(leather(p)+.0025*np.sin(z*150)*np.exp(-((z-.13)/.035)**2)*ss(-.02,-.08,-p.y)*0);sx=p.ax-.215
    front=ss(.15,.45,-p.N[...,1])*ss(.10,.13,z)
    p.lay(m*front*np.exp(-(sx/.022)**6),np.clip(srgb(main)*.6,0,1),.6,0,-.001)
    zz=(z*38)%1;tri=np.abs(((z*19)%1)*2-1)*2-1
    for s in(1,-1):p.lay(m*front*np.exp(-((sx-s*.018*tri)/.0032)**2)*ss(top-.02,top-.03,z),lace,.75,0,.0025)
    p.lay(m*np.exp(-((z-(top-.012))/.013)**6),trim,.35,0,.002);p.lay(m*ss(.030,.024,z),sole,.8,0,0);p.lay(m*np.exp(-((z-.033)/.005)**2),trim,.45,0,.0015)
    side=1-front;p.lay(m*side*np.exp(-(((p.y+.03)-(z-.22)*.42)/.012)**4)*ss(.06,.08,z),trim,.35,0,.0015)
def pads(p,m,main,trim,edge):
    p.lay(m,main,.55,0,.0015);p.h+=m*(weave(p)+.0016*np.sin(p.z*230)*.5);p.lay(m*edge,trim,.5,0,.001)
def tape(p,m,c='#d8d4c8'):
    f=p.fa;p.lay(m,c,.82,0,.0012);q=((f*17+.7*np.arctan2(p.y,p.ax)*.3)%1);p.h+=m*.0011*ss(0,.12,q);p.col*=(1-.22*m*np.exp(-(q/.05)**2))[...,None];p.col*=(1-.12*m*fbm(p.P,.02,3,4))[...,None]
def kedge(z): return np.maximum(np.exp(-((z-(KNEE+.080))/.007)**4),np.exp(-((z-(KNEE-.070))/.007)**4))
def waist(p,f=1.210,b=1.285): return f+(b-f)*ss(-.09,.05,p.y) # sits at the hips in front, small of the back behind
def cloth(p,t): p.h*=1-np.clip(t,0,1) # skin relief does not show through gear
def trunkline(p,rise=1.205,cut=.98,flare=.75): # signed: >0 inside trunks
    return np.minimum(waist(p,rise)-p.z,p.z-(cut+flare*np.maximum(0,p.ax-.02)*.45))
# ---------- Crimson Vex
def vex_relief(P,CH):
    h=headm(P,CH['head']);ear=np.exp(-(((np.abs(P[:,0])-.09)/.03)**4+((P[:,1]+.0)/.045)**4+((P[:,2]-EYE[2]+.01)/.05)**4))*CH['head'];mouth=np.exp(-((P[:,0]/.036)**4+((P[:,2]-EYE[2]+.080)/.026)**4))*(P[:,1]<-.1);eye=np.exp(-(((np.abs(P[:,0])-EYE[0])/.026)**4+((P[:,2]-EYE[2])/.014)**4))*(P[:,1]<-.08)
    return [(np.clip(ear,0,1),0,22),(h*np.clip(1-mouth-eye,0,1),.0045,0),(kneepad(P,CH['leg']),.016,1),(elbow(P,CH['arm']),.009,1),(wrist(P,CH['arm'],CH['hand']),.003,0)]
def vex_paint(p):
    paint_skin(p,'#b87b58','#b04a38','#8f4238',.40,0,1);P=p.P;ez=EYE[2]
    d=waist(p,1.215)-p.z;t=(1-p.arm)*(1-p.head)*p.bodym*ss(0,.002,d);cloth(p,t);p.lay(t,'#0d0d11',.42,0,.0012);p.h+=t*(weave(p)+folds(p)*ss(.05,.2,np.abs(p.z-.8)+.03));
    # slashes down the thigh
    s=(p.z+1.9*(p.ax-.15)+.55*p.y);w=((s*8.5)%1);sl=t*p.leg*ss(.06,.10,p.ax)*ss(.60,.72,p.z)*ss(1.12,1.0,p.z);p.lay(sl*ss(.0,.03,w)*ss(.42,.38,w)*ss(.15,.02,np.abs(p.y+.02)-.05),'#c3142a',.30,0,.0010);p.lay(sl*(np.exp(-((w-.44)/.014)**2)+np.exp(-((w-.985)/.014)**2))*ss(.15,.02,np.abs(p.y+.02)-.05),'#d9dce2',.25,.85,.0010)
    p.lay(t*ss(.055,.052,d),'#a81024',.32,0,.0018);p.hem(np.where(t>0,d-.053,9),.0025,'#d9dce2');p.hem(np.where(t>0,d-.003,9),.0025,'#d9dce2')
    pads(p,kneepad(P,p.leg)*p.bodym,'#141418','#c3142a',kedge(p.z));k=kneepad(P,p.leg)*ss(.2,.5,-p.N[...,1]);p.lay(k*np.exp(-(((p.ax-.17)/.035)**4+((p.z-KNEE-.005)/.045)**4)),'#b3122a',.28,0,.003)
    pads(p,elbow(P,p.arm),'#121216','#c3142a',np.maximum(np.exp(-((p.fa+.24)/.02)**4),np.exp(-((p.fa-.265)/.02)**4)))
    g=wrist(P,p.arm,p.hand,.62,1.45);p.lay(g,'#131317',.40,0,.001);p.h+=g*leather(p);p.lay(p.arm*np.exp(-((p.fa-.65)/.03)**4),'#c3142a',.3,0,.002)
    # mask: black leather, red flame panels with chrome piping
    m=headm(P,p.head)*p.bodym;p.lay(m,'#0e0e12',.27,0,0);p.h+=m*leather(p)*.7
    ax,z,y=p.ax,p.z-ez,p.y;fr=ss(.02,-.03,y)
    flame=np.maximum(.034-np.abs(z-.006-.62*(ax-.030)-.012*np.sin(ax*95))*1.35-np.maximum(0,.012-ax)*2-np.maximum(0,ax-.075)*1.2,0);
    chin=.020-np.abs(z+.112+.35*ax);cheek=np.minimum(ax-.040-(z+.05)*.25,.018-np.abs(z+.055+1.1*(ax-.065)))
    top=np.minimum(.020-ax*1+.0,z-.045)
    for dd in(flame*m-.004,np.where(m>.5,cheek,-1),np.where(m>.5,chin,-1),np.where((m>.5)&(y<.05),top,-1)):
        dd=dd-.0*fr;p.lay(ss(0,.0012,dd)*m*ss(.03,-.02,y),'#c8152c',.22,0,.0016);p.lay(np.exp(-((dd-.0002)/.0016)**2)*m*ss(.03,-.02,y),'#e4e7ee',.2,.9,.0012)
    eo=np.sqrt(((ax-EYE[0]+.001)/.0225)**2+((z-.18*(ax-EYE[0])+.000)/.0118)**2);mo=np.sqrt((ax/.031)**2+((z+.080)/.021)**2)
    for q,s in((eo,.011),(mo,.02)):
        p.lay(np.exp(-((q-1.12)/.13)**4)*m*fr,'#e4e7ee',.2,.9,.0018)
    keep=np.clip(ss(1.02,.96,eo)+ss(1.02,.96,mo),0,1)*fr*p.head;sk=srgb('#b97f5e');p.lay(keep*ss(1.02,.96,mo),sk,.45,0,-.0015);p.lay(keep*ss(1.02,.96,eo),'#1c1210',.5,0,-.0015);p.lay(maskimg('lips',RES)*p.head*ss(1.0,.9,mo),'#96493d',.35,0,.0002)
    p.lay(m*np.exp(-((p.z-(ez-.146))/.004)**4),'#e4e7ee',.2,.9,.001);lace=m*ss(.02,.04,y);tw=np.abs(((z*28)%1)*2-1)*2-1
    for s in(1,-1):p.lay(lace*np.exp(-((p.x-s*.014*tw)/.0028)**2)*ss(-.13,-.12,z)*ss(.03,.02,z),'#c8152c',.6,0,.002)
    boots(p,'#101014','#c3142a','#e6e6ea',top=.44);c=(p.kind==4).astype(np.float32);p.lay(c,'#c8152c',.24,0,0);p.lay(c*ss(.72,.8,p.z),'#e4e7ee',.2,.9,0);p.lay(c*(np.abs(np.sin(p.x*140))>.96),'#5d0812',.4,0,-.001)
# ---------- Volt Ace
def volt_relief(P,CH): return [(kneepad(P,CH['leg']),.013,1),(wrist(P,CH['arm'],CH['hand']),.0025,0),(wrist(P,CH['arm'],CH['hand'],.10,.16)*0,0,0)]
BOLT=np.array([[.0,1.],[.42,1.],[.16,.45],[.52,.45],[-.28,-1.],[-.02,-.08],[-.42,-.08]])
def poly(q,pts):
    d=np.full(q.shape[:-1],1e9);ins=np.zeros(q.shape[:-1],bool);n=len(pts)
    for i in range(n):
        a,b=pts[i],pts[(i+1)%n];e=b-a;w=q-a;t=np.clip((w@e)/(e@e),0,1);d=np.minimum(d,np.linalg.norm(w-t[...,None]*e,axis=-1));c=((a[1]>q[...,1])!=(b[1]>q[...,1]))&(q[...,0]<(b[0]-a[0])*(q[...,1]-a[1])/(b[1]-a[1]+1e-12)+a[0]);ins^=c
    return np.where(ins,d,-d)
def volt_paint(p):
    paint_skin(p,'#c98e69','#c4604a','#a85a4c',.43,0,2);face(p,'#4a321f',.35,'#4a321f',.75)
    d=waist(p,1.205)-p.z;t=(1-p.arm)*(1-p.head)*p.bodym*ss(0,.002,d);cloth(p,t);p.lay(t,'#067f93',.34,0,.0012);p.h+=t*(weave(p)+folds(p)*ss(.05,.2,np.abs(p.z-.8)+.03))
    side=ss(-.01,.01,p.N[...,0]*np.sign(p.x)-.62);wave=.03*np.sin(p.z*22);p.lay(t*p.leg*ss(.0,.004,p.N[...,0]*np.sign(p.x)-.55+wave),'#e9f2f5',.32,0,.0006);p.lay(t*p.leg*np.exp(-((p.N[...,0]*np.sign(p.x)-.55+wave)/.035)**4),'#0a1a22',.3,0,.001)
    q=np.stack([(p.x-np.sign(p.x)*.155)*np.sign(p.x)/.105,(p.z-.84)/.155],-1);b=poly(q,BOLT)*.1;fr=ss(.2,.4,-p.N[...,1])*t*p.leg;p.lay(fr*ss(-.0125,-.0105,b),'#0a1a22',.3,0,.0008);p.lay(fr*ss(0,.002,b),'#ffd634',.25,.15,.0014)
    p.lay(t*ss(.057,.054,d),'#0a1a22',.35,0,.0016);p.lay(t*np.exp(-((d-.028)/.008)**4),'#e9f2f5',.3,0,.001)
    pads(p,kneepad(p.P,p.leg)*p.bodym,'#e9f0f2','#0a8ea6',kedge(p.z));tape(p,wrist(p.P,p.arm,p.hand,.66,1.24));p.lay(p.arm*np.exp(-((p.fa-.69)/.03)**4),'#0a8ea6',.6,0,.001)
    boots(p,'#e6ecee','#0a8ea6','#0a1a22',sole='#0b0f14',top=.44)
def volt_hair(P,N):
    top=ss(EYE[2]+.03,EYE[2]+.10,P[:,2]);ln=.010+.040*top*ss(.04,-.10,P[:,1])+.012*top;c=np.stack([.35*np.sin(P[:,0]*60)*.4+.25,.55+0*ln,.55*ss(.0,-.1,P[:,1])],1);return ln,c*np.maximum(top,.15)[:,None]
# ---------- Gold Rush
def gold_relief(P,CH): return [(kneepad(P,CH['leg']),.018,1),(elbow(P,CH['arm']),.008,1),(wrist(P,CH['arm'],CH['hand'],.45,.98),.006,0)]
GOLD=('#e7a92f',.24,1.)
def gold_paint(p):
    paint_skin(p,'#6d412a','#7a2f1e','#6a3029',.36,0,3);face(p,'#120c0a',.9,'#120c0a',.95)
    d=trunkline(p,1.205,.90,0);t=(1-p.arm)*(1-p.head)*p.bodym*ss(0,.002,d);cloth(p,t);p.lay(t,'#121014',.30,0,.0022);p.h+=t*(weave(p)+folds(p)*.8)
    p.lay(t*np.exp(-((d-.012)/.009)**6),*GOLD,.0012);sw=t*p.leg*ss(.0,.01,p.N[...,0]*np.sign(p.x)-.45);p.lay(sw*ss(.0,.05,np.sin((p.z*1.0+p.y*.7)*62)),*GOLD,.0010)
    q=np.stack([p.x,(p.z-1.075)],-1);r=np.linalg.norm(q,axis=-1);fr=ss(.3,.5,-p.N[...,1])*t;p.lay(fr*np.exp(-((r-.040)/.005)**4),*GOLD,.0015);star=poly(q/.034,np.array([[np.sin(k*np.pi/5)*(1 if k%2==0 else .42),np.cos(k*np.pi/5)*(1 if k%2==0 else .42)] for k in range(10)]));p.lay(fr*ss(0,.05,star),*GOLD,.0018)
    pads(p,kneepad(p.P,p.leg)*p.bodym,'#17141a','#e7a92f',kedge(p.z));k=kneepad(p.P,p.leg)*ss(.2,.5,-p.N[...,1]);p.lay(k*np.exp(-(((p.ax-.17)/.040)**4+((p.z-KNEE-.005)/.050)**4)),*GOLD,.004)
    pads(p,elbow(p.P,p.arm),'#17141a','#e7a92f',np.maximum(np.exp(-((p.fa+.24)/.02)**4),np.exp(-((p.fa-.265)/.02)**4)));w=wrist(p.P,p.arm,p.hand,.45,.98);p.lay(w,*GOLD,.002);p.h+=w*.0016*np.sin(p.fa*110)
    boots(p,'#d99a26','#121014','#121014',top=.44);p.metal=np.where(p.bootm>0,np.where(p.col[...,0]>.6,.75,0),p.metal)
# ---------- The Iron King
def king_relief(P,CH): return [(kneepad(P,CH['leg']),.018,1),(wrist(P,CH['arm'],CH['hand'],.30,.98),.008,0)]
def king_paint(p):
    paint_skin(p,'#ad7553','#a8432f','#8a463b',.38,1,4);face(p,'#1a1210',1.,'#1a1210',.9)
    # tattoo sleeve on the left arm and chest
    P=p.P;u=p.ua;ang=np.arctan2(p.y+.03,(p.ax-.33)+.9*(p.z-1.57));f=np.sin(ang*3+u*13+2.2*np.sin(u*9))+.8*np.sin(u*21-ang*2);tm=(p.x>0)*np.maximum(p.arm*ss(.25,.35,p.fa*-1+.62+.0),ss(.12,.15,p.ax)*ss(1.44,1.50,p.z)*ss(1.75,1.70,p.z)*(1-p.head));p.lay(tm*np.maximum(ss(.30,.22,np.abs(f)),ss(1.15,1.25,f))*.88,'#14181f',None,0,0,True)
    d=trunkline(p,1.205,.985,1.0);t=(1-p.arm)*(1-p.head)*p.bodym*ss(0,.002,d);cloth(p,t);p.lay(t,'#17181d',.30,0,.0025);p.h+=t*(leather(p)+folds(p)*.6);p.lay(t*np.exp(-((d-.010)/.008)**6),*GOLD,.0014)
    p.lay(t*ss(.2,.5,-p.N[...,1])*0,'#000000')
    pads(p,kneepad(P,p.leg)*p.bodym,'#1b1b20','#8d929c',kedge(p.z));k=kneepad(P,p.leg)*ss(.2,.5,-p.N[...,1]);p.lay(k*np.exp(-(((p.ax-.17)/.042)**4+((p.z-KNEE-.005)/.052)**4)),'#8d929c',.30,1,.005);p.lay(k*np.exp(-((np.hypot(p.ax-.17,p.z-KNEE-.005)-.022)/.004)**4),*GOLD,.001)
    w=wrist(P,p.arm,p.hand,.30,.98);p.lay(w,'#1a1512',.42,0,.002);p.h+=w*leather(p)*1.5
    for s in(.38,.62,.88):p.lay(w*np.exp(-((p.fa-s)/.028)**6),'#8d929c',.28,1,.002)
    stud=((p.fa*9)%1-.5)**2+(((np.arctan2(p.y+.12,p.ax-.5)*3)%1)-.5)**2;p.lay(w*ss(.04,.03,stud),*GOLD,.0025)
    boots(p,'#15151a','#8d929c','#5b5f68',top=.44);p.metal=np.where((p.bootm>0)&(p.col[...,2]>.45),.9,p.metal)
    # championship belt
    c=(p.kind==3).astype(np.float32);s,z=p.x,p.z;p.lay(c,'#120d0b',.42,0,0);p.h+=c*leather(p);main=1-np.sqrt((s/.128)**2+(z/.100)**2)
    def plate(m,e):
        p.lay(c*ss(0,.02,m),*GOLD,.004);p.lay(c*np.exp(-((m-.10)/.045)**4),'#a86f14',.35,1,-.0015);bead=((e*1)%1-.5);p.lay(c*np.exp(-((m-.19)/.030)**4)*ss(.25,.05,bead**2*4),'#ffe9b0',.15,1,.002)
    plate(main,np.arctan2(z/.1,s/.128)*34/(2*np.pi))
    ray=np.sin(np.arctan2(z,s)*16);p.lay(c*ss(.24,.27,main)*ss(-.1,.1,ray),'#f4c65a',.2,1,.0010);p.lay(c*ss(.24,.27,main)*ss(.1,-.1,ray),'#b57a1c',.34,1,0)
    cr=np.maximum.reduce([poly(np.stack([s/.055,(z-.012)/.045],-1),np.array([[-1,-.7],[1,-.7],[1.12,.75],[.5,.05],[0,1.0],[-.5,.05],[-1.12,.75]],float))]);p.lay(c*ss(-.10,-.06,cr),'#3b0a10',.25,.2,.0005);p.lay(c*ss(0,.04,cr),'#fff0c4',.12,1,.003)
    for gx,gz,cc in((0,-.052,'#d0122e'),(-.055,-.040,'#1560d8'),(.055,-.040,'#1560d8'),(0,.066,'#d0122e')):
        r=np.hypot(s-gx,z-gz);p.lay(c*ss(.0125,.0115,r),*GOLD,.002);p.lay(c*ss(.0095,.0085,r),cc,.05,.0,.002)
    for q in(1,-1):
        m2=1-np.maximum(np.abs((s-q*.235)/.052),np.abs(z/.070));plate(m2,(s+z)*70);r=np.hypot(s-q*.235,z);p.lay(c*np.exp(-((r-.028)/.004)**4),'#fff0c4',.15,1,.002);p.lay(c*ss(.018,.016,r),'#d0122e',.06,0,.003)
def king_hair(P,N): 
    ln=.014+.016*ss(EYE[2]+.02,EYE[2]+.1,P[:,2]);return ln,np.stack([0*ln,1.0+0*ln,-.25+0*ln],1)*.9
def king_beard(P,N):
    d=ss(EYE[2]-.05,EYE[2]-.13,P[:,2]);ln=.010+.040*d;return ln,np.stack([0*ln,-.25+0*ln,-1.0+0*ln],1)
def fade(P,N): t=ss(EYE[2]+.045,EYE[2]+.09,P[:,2]);return .004+.009*t,N*0
SPEC=dict(
 vex=dict(mix=wrestler(1,.0,1,.30,**base),boot=.44,relief=vex_relief,paint=vex_paint,iris='#5a3a22',crest=True),
 volt=dict(mix=wrestler(1,-.30,1,.22,**{**base,'torso__torso_vshape_incr':1.,'arms__XX_upperarm_muscle_incr':1.4}),boot=.44,relief=volt_relief,paint=volt_paint,iris='#2f6fa8',hair=[dict(on='scalp',style=volt_hair,col='#2b190e',tip='#a8743a',layers=18)]),
 gold=dict(mix=wrestler(1,.22,1,.32,race='african',**base),boot=.44,relief=gold_relief,paint=gold_paint,iris='#3a2214',hair=[dict(on='scalp',style=fade,col='#060404',tip='#1c1410',layers=8),dict(on='beard',style=lambda P,N:(.007+0*P[:,2],N*0),col='#060404',tip='#191110',layers=7)]),
 king=dict(mix=wrestler(1,.50,.85,.72,**{**base,'stomach__stomach_tone_incr':.6,'torso__torso_vshape_incr':.5,'head__head_square':.7,'head__head_age_incr':.35}),boot=.44,relief=king_relief,paint=king_paint,iris='#41566a',belt=True,hair=[dict(on='scalp',style=king_hair,col='#0b0706',tip='#33241b',layers=9),dict(on='beard',style=king_beard,col='#0b0706',tip='#4a3426',layers=12)]))
if __name__=='__main__':
    for n in sys.argv[1:]: build(n,SPEC[n])
