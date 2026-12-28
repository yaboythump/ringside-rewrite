import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from build import *
from PIL import ImageDraw,ImageFilter
base=dict(torso__torso_vshape_incr=.45,torso__torso_muscle_pectoral_incr=1.4,torso__torso_muscle_dorsi_incr=1.0,torso__torso_scale_depth_incr=.35,arms__XX_upperarm_muscle_incr=1.7,arms__XX_upperarm_shoulder_muscle_incr=1.5,arms__XX_lowerarm_muscle_incr=1.6,arms__XX_upperarm_scale_depth_incr=.35,legs__XX_upperleg_muscle_incr=1.3,legs__XX_lowerleg_muscle_incr=1.3,stomach__stomach_tone_incr=1,neck__neck_scale_horiz_incr=1.4,neck__neck_scale_depth_incr=1.1,head__head_square=.35,chin__chin_width_incr=.4)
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
BOLT=np.array([[.0,1.],[.42,1.],[.16,.45],[.52,.45],[-.28,-1.],[-.02,-.08],[-.42,-.08]])
def poly(q,pts):
    d=np.full(q.shape[:-1],1e9);ins=np.zeros(q.shape[:-1],bool);n=len(pts)
    for i in range(n):
        a,b=pts[i],pts[(i+1)%n];e=b-a;w=q-a;t=np.clip((w@e)/(e@e),0,1);d=np.minimum(d,np.linalg.norm(w-t[...,None]*e,axis=-1));c=((a[1]>q[...,1])!=(b[1]>q[...,1]))&(q[...,0]<(b[0]-a[0])*(q[...,1]-a[1])/(b[1]-a[1]+1e-12)+a[0]);ins^=c
    return np.where(ins,d,-d)
# ---------- decals: artwork drawn flat, then wrapped round a limb or projected on the front of the body
class Decal:
    """box is (u0,u1,v0,v1). Shapes are given in those units; look it up with any two coordinate maps."""
    def __init__(s,box,res=1100):
        s.box=box;s.k=res/(box[3]-box[2]);s.im=Image.new('L',(int((box[1]-box[0])*s.k),res),0);s.d=ImageDraw.Draw(s.im)
    def pt(s,p): return [((u-s.box[0])*s.k,(s.box[3]-v)*s.k) for u,v in p]
    def poly(s,*p,on=255): s.d.polygon(s.pt(p),fill=on);return s
    def line(s,p,w,on=255):
        q=s.pt(p);r=w*s.k/2;s.d.line(q,fill=on,width=max(1,int(2*r)),joint='curve')
        for x,y in(q[0],q[-1]): s.d.ellipse((x-r,y-r,x+r,y+r),fill=on)
        return s
    def curl(s,x,y,r,a0,turn,w,grow=.16,on=255): # tapering spiral, the building block of the scrollwork
        n=60
        for i in range(n):
            t=i/(n-1);a=a0+turn*t;q=r*(1-t)**(1-grow);ww=w*(1-.65*t)*s.k/2;px,py=s.pt([(x+q*np.cos(a),y+q*np.sin(a))])[0];s.d.ellipse((px-ww,py-ww,px+ww,py+ww),fill=on)
        return s
    def at(s,u,v,soft=1.2):
        a=np.asarray(s.im.filter(ImageFilter.GaussianBlur(soft)),np.float32)/255
        return ndi.map_coordinates(a,[(s.box[3]-v)*s.k,(u-s.box[0])*s.k],order=1,mode='constant').astype(np.float32)
def rough(im,amp,seed,s=9): # torn, hand-cut edges
    n=np.random.default_rng(seed).random((2,)+im.size[::-1]).astype(np.float32);n=[ndi.gaussian_filter(q,s) for q in n];n=[(q-q.mean())/q.std()*amp for q in n];Y,X=np.mgrid[:im.size[1],:im.size[0]]
    return Image.fromarray(ndi.map_coordinates(np.asarray(im,np.float32),[Y+n[0],X+n[1]],order=1).astype(np.uint8))
def legc(p):
    """angle round the leg: 0 front, +pi/2 outside, pi back, -pi/2 inside"""
    A,B2,C=j0('thigh_l'),j0('calf_l'),j0('foot_l');z=p.z;cx=np.where(z>B2[2],np.interp(z,[B2[2],A[2]],[B2[0],A[0]]),np.interp(z,[C[2],B2[2]],[C[0],B2[0]]));cy=np.interp(z,[C[2],B2[2],A[2]],[.02,.01,.02])
    return np.arctan2(p.ax-cx,-(p.y-cy))
def emboss(p,m,c,r=None,me=None,h=.0010): p.lay(m,c,r,me,h)
def tights(p,c,rgh,me=0,rise=1.215,h=.0012,fold=1.):
    d=waist(p,rise)-p.z;t=(1-p.arm)*(1-p.head)*p.bodym*ss(0,.002,d);cloth(p,t);p.lay(t,c,rgh,me,h);p.h+=t*(weave(p)+fold*folds(p)*ss(.05,.2,np.abs(p.z-.8)+.03));return t,d
def ear(P,CH): return np.clip(np.exp(-(((np.abs(P[:,0])-.09)/.03)**4+((P[:,1]+.0)/.045)**4+((P[:,2]-EYE[2]+.01)/.05)**4))*CH['head'],0,1)
def eyeholes(P): return np.exp(-(((np.abs(P[:,0])-EYE[0])/.026)**4+((P[:,2]-EYE[2])/.014)**4))*(P[:,1]<-.08)
GOLD=('#d9a13a',.27,1.);BLACK='#101013'
# ---------- Crimson Vex: black and scarlet mask with the mouth bare, two-tone chevron tights
def vex_open(P): x,y,z=P[...,0],P[...,1],P[...,2]-EYE[2];return ss(.046,.041,np.abs(x)-.10*np.clip(-z-.06,0,.1))*ss(-.047,-.052,z+.12*np.abs(x))*ss(-.05,-.07,y)
def vex_relief(P,CH):
    h=headm(P,CH['head']);return [(ear(P,CH),0,22),(h*np.clip(1-vex_open(P)-eyeholes(P),0,1),.0045,0),(wrist(P,CH['arm'],CH['hand'],.62,1.16),.003,0)]
def vex_paint(p):
    paint_skin(p,'#b67c5a','#b04a38','#93493c',.40,0,1);P=p.P;ez=EYE[2];a=legc(p);a=np.where(a<-2.6,a+2*np.pi,a);R=np.pi
    t,d=tights(p,'#0f0f13',.40)
    L=Decal((-2.7,3.8,.40,1.30));Q=Decal((-2.7,3.8,.40,1.30)) # his right leg, his left leg
    for z,w in((1.17,.075),(1.03,.085),(.86,.090),(.70,.085),(.555,.07)): L.poly((2.5,z+.06),(.95,z-w*.55),(-.55,z+.055),(-.75,z+.015),(.95,z-w*1.45),(2.5,z-.035))
    L.poly((3.8,1.3),(3.0,1.3),(2.6,1.02),(3.8,.90))
    Q.poly((-1.4,1.30),(.95,1.30),(2.1,.93),(1.0,.80),(-.5,1.02)).poly((2.6,1.06),(1.25,.80),(.2,.73),(1.4,.60),(2.8,.80)).poly((1.7,.66),(.1,.655),(-.9,.54),(.4,.46),(1.8,.56)).poly((-1.4,.88),(-.3,.80),(-1.2,.70)).poly((3.8,1.0),(3.1,.97),(2.7,.62),(3.8,.52))
    for z in(1.10,.90,.72,.55): Q.poly((2.6,z+.055),(2.6,z+.025),(.5,z-.055),(.5,z-.035),on=0)
    red=np.where(p.x<0,L.at(a,p.z),Q.at(a,p.z))*t;back=ss(.15,.45,p.N[...,1]);V=Decal((-.22,.22,.9,1.26));V.poly((-.20,1.215),(-.13,1.215),(0,1.10),(.13,1.215),(.20,1.215),(0,1.015));red=red*(1-back*ss(1.0,1.03,p.z))+V.at(p.x,p.z)*t*back
    emboss(p,red,'#b5152a',.34);p.h-=t*.0009*np.exp(-((red-.5)/.35)**2)
    p.lay(t*ss(.030,.028,d),'#17171c',.5,0,.0016);p.hem(np.where(t>0,d-.030,9),.002,'#050506',-.001)
    tape(p,wrist(P,p.arm,p.hand,.62,1.16),'#1a1a1e')
    m=headm(P,p.head)*p.bodym;op=vex_open(P);m=m*(1-op);p.lay(m,'#121216',.34,0,.002);p.h+=m*leather(p)*.7;ax,z=p.ax,p.z-ez;fr=ss(.05,-.01,p.y)
    K=Decal((0,.13,-.16,.14),1500)
    K.poly((0,.016),(.013,.030),(.048,.128),(.030,.136),(0,.060)).poly((.011,.010),(.030,.021),(.060,.030),(.085,.062),(.088,.094),(.060,.052),(.028,.034),(.008,.024)).poly((.012,-.012),(.034,-.020),(.060,-.010),(.090,.030),(.094,.006),(.070,-.030),(.040,-.040),(.010,-.030)).poly((.052,-.044),(.078,-.030),(.098,-.004),(.094,-.050),(.074,-.100),(.052,-.110),(.066,-.076))
    r=K.at(ax,z)*m*fr;bk=Decal((-.1,.1,-.16,.14));bk.poly((-.085,.11),(-.05,.11),(0,.03),(.05,.11),(.085,.11),(0,-.04)).poly((-.08,.0),(-.05,.0),(0,-.07),(.05,0),(.08,0),(0,-.12));r=np.maximum(r,bk.at(p.x,z)*m*ss(.0,.03,p.y))
    emboss(p,r,'#c3162c',.28,0,.0016);p.lay(m*np.exp(-((r-.5)/.30)**2)*.8,'#2a0308',.4,0,-.0008)
    e=np.exp(-((op-.5)/.42)**2)*p.head*fr*ss(-.125,-.115,z);p.lay(e,'#b5152a',.3,0,.002)
    eo=np.sqrt(((ax-EYE[0]+.001)/.0215)**2+((z-.16*(ax-EYE[0]))/.0112)**2);p.lay(np.exp(-((eo-1.14)/.12)**4)*m*fr,'#c3162c',.3,0,.0016);p.lay(ss(1.03,.97,eo)*fr*p.head,'#1c1210',.5,0,-.0015)
    st=beard_mask(P)*op*p.head;p.lay(st*.30*(.5+.7*noise(P,.0022,5)),'#2a1a14',None,None,0,True)
    boots(p,'#a81426','#c3162c','#0d0d10',sole='#17090b',top=.44)
# ---------- Volt Ace: metallic turquoise tights, gold lightning, white boots
def volt_relief(P,CH): return [(wrist(P,CH['arm'],CH['hand'],.62,1.18),.0028,0)]
def volt_paint(p):
    paint_skin(p,'#cd9a77','#c4604a','#ab6254',.42,0,2);face(p,'#5a3d26',.22,'#5a3d26',.95)
    a=legc(p);a=np.where(a<-2.2,a+2*np.pi,a);t,d=tights(p,'#07808a',.27,.42);g=noise(p.P,.0032,6);p.rough=p.rough+t*.16*(g-.5);p.col*=(1+t*.30*(noise(p.P,.0045,9)-.5)+t*.18*(fbm(p.P,.05,3,8)-.5))[...,None]
    L=Decal((-2.3,4.0,.40,1.30));L.poly((.55,1.185),(1.75,1.215),(1.00,1.05),(1.62,1.065),(.72,.925),(1.22,.935),(-.10,.70),(.52,.885),(.05,.875),(.72,1.010),(.10,1.000)).poly((1.75,.70),(.70,.605),(1.15,.605),(.35,.46),(1.62,.590),(1.20,.590)).poly((1.95,1.00),(1.35,.86),(1.70,.86),(1.15,.72),(2.05,.845),(1.75,.85))
    L.poly((2.9,1.215),(3.9,1.215),(3.3,1.04),(3.85,1.06),(2.9,.86),(3.35,.88),(2.45,.62),(2.75,.835),(2.35,.82),(2.8,1.00),(2.35,.98)) # rear slash
    b=L.at(a,p.z);b2=np.zeros_like(b);y='#f2cf27';emboss(p,b*t,y,.26,.10,.0014);p.lay(t*np.exp(-((b-.5)/.34)**2)*.75,'#054a52',.35,0,-.0008)
    pipe=np.exp(-((a-2.05)/.045)**4)*ss(1.20,1.19,p.z)*(1-b);p.lay(t*pipe,y,.3,0,.0012);p.lay(t*np.exp(-((p.ax-.105)/.0035)**4)*ss(1.08,1.12,p.z)*ss(.2,.5,-p.N[...,1])*0,y)
    p.lay(t*ss(.030,.028,d),'#0a8f99',.3,.3,.0016);p.lay(t*np.exp(-((d-.033)/.0035)**4),y,.3,0,.0012)
    tape(p,wrist(p.P,p.arm,p.hand,.62,1.18),'#e9ebe9');boots(p,'#e4e6e4','#d3d7d6','#b9bfc0',sole='#c9cdcc',top=.44)
def volt_hair(P,N):
    top=ss(EYE[2]+.03,EYE[2]+.10,P[:,2]);ln=.007+.020*top*ss(.05,-.10,P[:,1])+.009*top;c=np.stack([.6*np.sin(P[:,0]*70)*.5+.35,.10+.35*np.sin(P[:,0]*110+P[:,1]*60),.35*ss(.0,-.1,P[:,1])],1);return ln,c*np.maximum(top,.15)[:,None]
# ---------- Gold Rush: black trunks with gold scrollwork
def gold_relief(P,CH): return [(kneepad(P,CH['leg']),.018,1),(wrist(P,CH['arm'],CH['hand'],.62,1.10),.004,0)]
def scroll(D,x,y,s,f=1):
    D.curl(x,y,.052*s,0 if f>0 else np.pi,f*5.6,.017*s).curl(x+f*.030*s,y+.062*s,.040*s,-1.2 if f>0 else np.pi+1.2,-f*5.0,.014*s).curl(x-f*.012*s,y-.070*s,.036*s,1.4 if f>0 else np.pi-1.4,-f*4.8,.013*s);return D
def gold_paint(p):
    paint_skin(p,'#6f442c','#7a2f1e','#74382e',.36,0,3);face(p,'#120c0a',.95,'#120c0a',.95);a=legc(p);a=np.where(a<-2.2,a+2*np.pi,a);u=(a-.80)*.115
    d=trunkline(p,1.205,.965,.75);t=(1-p.arm)*(1-p.head)*p.bodym*ss(0,.002,d);cloth(p,t);p.lay(t,'#121115',.36,0,.0022);p.h+=t*(weave(p)+folds(p)*.7)
    S=Decal((-.16,.16,.90,1.25));scroll(S,.01,1.095,1.0);scroll(S,-.045,1.02,.7,-1);S.line([(-.095,1.215),(-.070,1.12),(-.085,1.03),(-.06,.94)],.010).line([(.10,1.215),(.085,1.12),(.10,1.02),(.09,.94)],.010)
    q=S.at(u,p.z)*t;C=Decal((-.16,.16,1.0,1.22)) # rear crest
    C.poly((0,1.20),(.055,1.175),(.115,1.195),(.085,1.12),(.045,1.075),(0,1.035),(-.045,1.075),(-.085,1.12),(-.115,1.195),(-.055,1.175)).poly((0,1.172),(.04,1.155),(.075,1.165),(.055,1.12),(0,1.07),(-.055,1.12),(-.075,1.165),(-.04,1.155),on=0).poly((0,1.155),(.022,1.128),(0,1.095),(-.022,1.128))
    bk=ss(.2,.45,p.N[...,1]);q=np.maximum(q*(1-bk*ss(.13,.12,p.ax)),C.at(p.x,p.z)*t*bk);p.lay(q,*GOLD,.0024);p.h+=q*.0006*np.sin((p.x+p.z)*900)
    p.lay(t*np.exp(-((np.minimum(p.z-(.965+.3375*np.maximum(0,p.ax-.02)),9)-.006)/.004)**4),*GOLD,.0012)
    k=kneepad(p.P,p.leg)*p.bodym;pads(p,k,'#c8922f','#141216',np.maximum(np.exp(-((p.z-(KNEE+.083))/.007)**4),np.exp(-((p.z-(KNEE-.073))/.007)**4)));p.metal=p.metal+k*.8*(p.col[...,0]>.4);p.rough=p.rough*(1-k*.45)
    J=Decal((-.16,.16,-.09,.09),700);scroll(J,-.045,.0,.62);scroll(J,.055,.004,.60,-1);J.line([(-.13,-.05),(-.10,.0),(-.12,.055)],.010);p.lay(k*J.at(a*.10,p.z-KNEE-.004),'#141216',.4,0,.0016)
    w=wrist(p.P,p.arm,p.hand,.62,1.10);p.lay(w,'#dba63c',.30,.85,.002);p.h+=w*.0014*np.sin(p.fa*95)
    boots(p,'#121115','#d9a13a','#121115',sole='#0c0b0d',top=.44);g=(p.bootm>0)&(p.col[...,0]>.55);p.metal=np.where(g,.9,p.metal);p.rough=np.where(g,.28,p.rough)
def fade(P,N): t=ss(EYE[2]+.045,EYE[2]+.09,P[:,2]);return .004+.007*t,N*0
SPEC=dict(
 vex=dict(mix=wrestler(1,.0,1,.30,**base),boot=.44,relief=vex_relief,paint=vex_paint,iris='#5a3a22'),
 volt=dict(mix=wrestler(1,-.34,1,.22,**{**base,'torso__torso_vshape_incr':.7,'arms__XX_upperarm_muscle_incr':1.2,'arms__XX_upperarm_shoulder_muscle_incr':1.2}),boot=.44,relief=volt_relief,paint=volt_paint,iris='#4a5a3a',hair=[dict(on='scalp',style=volt_hair,col='#2a190e',tip='#8a6038',layers=16)]),
 gold=dict(mix=wrestler(1,.34,1,.32,race='african',**{**base,'torso__torso_muscle_pectoral_incr':1.7,'arms__XX_upperarm_muscle_incr':2.0}),boot=.44,relief=gold_relief,paint=gold_paint,iris='#3a2214',hair=[dict(on='scalp',style=fade,col='#060404',tip='#1c1410',layers=8),dict(on='beard',style=lambda P,N:(.008+0*P[:,2],N*0),col='#060404',tip='#191110',layers=7)]))
if __name__=='__main__':
    for n in sys.argv[1:]: build(n,SPEC[n])
