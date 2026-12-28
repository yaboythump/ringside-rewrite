import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from extras import *
front=lambda p,a=.2,b=.5: ss(a,b,-p.N[...,1])
SILVER=('#c4cad6',.24,.9)
def wrap2(a): return np.where(a<-2.2,a+2*np.pi,a)
def metal_trim(p,c='#d9a13a'): g=(p.bootm>0)&(np.abs(p.col-srgb(c)).sum(-1)<.25);p.metal=np.where(g,.9,p.metal);p.rough=np.where(g,.28,p.rough)
# ---------- Gutter Jack: wiry street brawler, scruffy mohawk, torn camouflage trousers with hazard stripes
def jack_relief(P,CH):
    z=P[:,2];n=np.sin(z*46+3*np.sin(P[:,0]*21)+2*np.sin(P[:,1]*27));t=(1-CH['arm'])*ss(1.20,1.185,z+.05*ss(.05,-.09,P[:,1])*0)*ss(.38,.40,z);cuff=ss(.50,.43,z)
    return [(t,.004,10),(t*np.clip(.78+.22*n,0,1.1)*ss(1.20,1.08,z)+t*.25,.017,1),(t*cuff,.012,1),(wrist(P,CH['arm'],CH['hand'],.28,1.30),.003,0)]
def jack_paint(p):
    paint_skin(p,'#b98667','#b04a38','#8d4b3d',.44,.5,7);face(p,'#2b1c12',.8,'#2b1c12',.62,1);P=p.P;a=wrap2(legc(p));left=ss(-.002,.002,p.x)
    p.lay(p.bodym*(1-p.arm)*(1-p.head)*ss(1.22,1.26,p.z)*ss(.735,.75,fbm(P*np.array([1,.6,3]),.05,3,51))*.45,'#8f3a2c',None,0,0,True) # scrapes
    d=waist(p,1.195)-p.z;t=(1-p.arm)*(1-p.head)*p.bodym*ss(0,.002,d);cloth(p,t);p.lay(t,'#4a4d33',.86,0,.0015)
    for sd,c,k in((31,'#2c3020',.52),(37,'#6b6a48',.60),(43,'#1c1f17',.62)): p.lay(t*ss(k,k+.015,fbm(P*np.array([1,1,.75]),.10,3,sd)),c,.86,0,0)
    p.h+=t*(weave(p)*2+folds(p)*2.4);p.col*=(1-.42*t*ss(.45,.80,fbm(P,.12,4,61)))[...,None]
    p.lay(t*np.exp(-((a-1.62)/.018)**4)*ss(1.16,1.15,p.z),'#25281c',.9,0,.0016);fly=t*np.exp(-(p.x/.004)**4)*ss(1.04,1.05,p.z)*front(p);p.lay(fly,'#1c1f17',.9,0,-.001)
    # rips: frayed holes showing skin
    H=Decal((-1.7,1.7,.42,1.16),1300);G2=Decal((-1.7,1.7,.42,1.16),1300)
    H.poly((-.75,.955),(.55,.985),(.70,.955),(.45,.915),(-.60,.905)).poly((-.65,.735),(.35,.765),(.75,.70),(.55,.585),(-.35,.575),(-.80,.65));G2.poly((-.70,.640),(.45,.665),(.80,.615),(.50,.555),(-.55,.545)).poly((-.4,.90),(.25,.912),(.30,.888),(-.35,.878))
    H.im=rough(H.im,13,3);G2.im=rough(G2.im,13,4);hole=np.where(p.x<0,H.at(a,p.z),G2.at(a,p.z))*t;edge=np.exp(-((hole-.5)/.42)**2);th=ss(.55,.75,np.abs(np.sin(p.z*330+4*noise(P,.02,3))))*ss(.35,.65,noise(P*np.array([1,1,.2]),.02,8))
    p.lay(ss(.45,.6,hole),'#9b694e',.55,0,-.003);p.lay(ss(.5,.7,hole)*th*.75,'#a9a68c',.9,0,.001);p.lay(edge*t*.9,'#b3ad90',.95,0,.0012)
    # hazard panel on the left thigh, rear pocket and right shin band
    hz=lambda m,s=1:(p.lay(m,'#d9ae1c',.6,0,.0016),p.lay(m*ss(.46,.50,((p.z+s*.085*a)*17)%1),'#15150f',.6,0,0))
    hz(t*left*ss(.52,.56,a)*ss(1.36,1.32,a)*ss(.905,.91,p.z)*ss(1.135,1.13,p.z));pk=t*left*ss(.85,.89,a)*ss(1.75,1.71,a)*ss(.79,.795,p.z)*ss(.895,.89,p.z);p.lay(pk,'#5a4a34',.85,0,.004);p.lay(pk*np.exp(-((p.z-.865)/.004)**4),'#2a2318',.85,0,-.002)
    hz(t*(1-left)*ss(.515,.52,p.z)*ss(.575,.57,p.z));bk=ss(.25,.5,p.N[...,1]);po=t*bk*ss(.040,.044,p.ax)*ss(.142,.138,p.ax)*ss(1.02,1.024,p.z)*ss(1.135,1.131,p.z);p.lay(po,'#3a3d29',.86,0,.003);hz(po*(1-left)*1.);p.col*=(1-.35*t*ss(.5,.72,fbm(P,.035,3,66)))[...,None]
    be=t*ss(.044,.041,d);p.lay(be,'#17130f',.45,0,.0045);p.h+=be*leather(p)*1.5;st=(((np.arctan2(p.x,-p.y)*9)%1)-.5)**2*.10+((d-.022)*30)**2;p.lay(be*ss(.05,.035,st),'#7a7d80',.35,.9,.002)
    bx,bz=np.abs(p.x),np.abs(d-.022);bu=np.maximum(bx/.030,bz/.024);p.lay(be*front(p)*ss(1.0,.95,bu)*ss(.66,.71,bu),'#9ea2a6',.32,.95,.005);p.lay(be*front(p)*ss(.12,.09,bx/.030)*ss(1,.9,bz/.024),'#9ea2a6',.32,.95,.005)
    tape(p,wrist(P,p.arm,p.hand,.28,1.30),'#1a1a1c');boots(p,'#131214','#1c1a1c','#2e2b2c',sole='#0b0a0b',top=.44)
    for z in(.30,.36,.41): p.lay(p.bootm*np.exp(-((p.z-z-.02*np.sin(a*2))/.006)**4)*.7,'#d9ae1c' if z==.36 else '#201e20',.7,0,.0015)
    c=(p.kind==4).astype(np.float32);p.lay(c,'#1c110a',.65,0,0);p.lay(c*ss(.3,.95,p.z),'#6a4628',.6,0,0);st=np.abs(fbm(np.stack([p.x*9,p.z*.35,p.x*0],-1),.05,3,44)-.5);p.col*=(1-.55*c*ss(.10,.0,st))[...,None];p.h+=c*.004*(st-.2)
def jack_hair(P,N):
    top=ss(EYE[2]+.03,EYE[2]+.08,P[:,2])+.8*ss(.03,.06,P[:,1])*ss(EYE[2]-.02,EYE[2]+.05,P[:,2]);m=np.exp(-(P[:,0]/.030)**4)*np.clip(top,0,1);ln=.004+.062*m;return ln,np.stack([.7*np.sin(P[:,1]*90)*m,.45*np.sin(P[:,1]*55+2)*m+.15*m,.75*m],1)
# ---------- Titan Maul: huge, bald and bearded, black singlet with claw marks and rust-orange sides
def titan_relief(P,CH): return [(kneepad(P,CH['leg']),.022,1),(wrist(P,CH['arm'],CH['hand'],.52,1.12),.005,0)]
def titan_paint(p):
    paint_skin(p,'#b27a5c','#a3462f','#8a463a',.38,1,8);face(p,'#1a100b',1.,'#1a100b',.18,1.2);P=p.P;fur=ss(.50,.72,noise(P*np.array([1,1,.30])+.004*np.sin(P*90),.0019,12))*ss(.34,.60,fbm(P,.045,3,13))
    p.lay(p.bodym*front(p,.0,.4)*np.exp(-(((p.ax)/.13)**4+((p.z-1.53)/.11)**4))*(1-p.arm)*fur*.26,'#2a1810',.7,0,.0004,True)
    low=.86;d,t=singlet(p,low,1.43,2.6,.040,1.56,1.86);cloth(p,t);p.lay(t,'#17171a',.62,0,.0025);p.h+=t*(leather(p)*1.6+weave(p)*2+folds(p)*.8);O='#d0621c'
    s=ss(-.01,.01,np.abs(p.N[...,0])-.74)*ss(1.42,1.40,p.z);p.lay(t*s,O,.6,0,.0008);p.lay(t*np.exp(-((np.abs(p.N[...,0])-.74)/.035)**4)*ss(1.42,1.40,p.z),'#0d0d0f',.6,0,-.001)
    C=Decal((-.26,.26,.98,1.40),1300) # three torn claw marks
    for x in(-.115,.0,.115): C.poly((x+.100,1.330),(x+.070,1.318),(x+.018,1.235),(x-.020,1.160),(x-.080,1.030),(x-.010,1.115),(x+.030,1.180),(x+.066,1.250))
    C.im=rough(C.im,7,5,5);cw=C.at(p.x,p.z)*front(p,.0,.25);B2=Decal((-.26,.26,1.0,1.50),1300)
    for x in(-.12,.0,.12): B2.poly((x+.12,1.46),(x+.075,1.46),(x-.115,1.06),(x-.065,1.06))
    B2.im=rough(B2.im,5,6,5);cw=np.maximum(cw,B2.at(p.x,p.z)*ss(.0,.25,p.N[...,1]));p.lay(t*cw,O,.55,0,.0016);p.lay(t*np.exp(-((cw-.5)/.36)**2)*.8,'#0a0a0b',.7,0,-.0014)
    p.col*=(1-.45*t*ss(.52,.70,fbm(P,.045,4,71)))[...,None];p.lay(t*np.exp(-((d-.008)/.007)**6),O,.5,0,.0018)
    k=kneepad(P,p.leg)*p.bodym;a=wrap2(legc(p));pads(p,k,'#1a1a1d','#0e0e10',kedge(p.z));sh=k*ss(-1.35,-1.25,a)*ss(1.35,1.25,a);p.lay(sh*ss(.36,.32,np.abs(a-.05+3*(p.z-KNEE))),'#17171a',.4,0,.003);p.lay(sh*ss(.40,.44,np.abs(a-.05+3*(p.z-KNEE))),O,.55,0,.002);p.col*=(1-.4*k*ss(.5,.7,fbm(P,.03,4,72)))[...,None]
    tape(p,wrist(P,p.arm,p.hand,.52,1.12),'#19191c');boots(p,'#141315','#1d1b1d','#3a3738',sole='#2a1a10',top=.44)
def titan_beard(P,N):
    d=ss(EYE[2]-.04,EYE[2]-.13,P[:,2]);ln=.010+.050*d;return ln,np.stack([-P[:,0]*3*d,-.32+0*ln,-1.0+0*ln],1)
# ---------- The Phantom: full mask, bare chest, violet sleeves and lightning tights
def ph_relief(P,CH):
    h=headm(P,CH['head']);m=h*(P[:,1]<-.04);mouth=np.exp(-((P[:,0]/.046)**4+((P[:,2]-EYE[2]+.080)/.034)**4))*m
    return [(ear(P,CH),0,22),(np.clip(mouth,0,1),.003,30),(h*np.clip(1-eyeholes(P),0,1),.0050,0),(sleeve(P,CH['arm']),.0022,0),(wrist(P,CH['arm'],CH['hand'],1.0,1.9),.0028,0)]
def uarm(P): s=np.where(P[...,0]>0,1,-1);return capsule(P*np.stack([s,np.ones_like(s),np.ones_like(s)],-1),j0('upperarm_l'),j0('lowerarm_l'))
def sleeve(P,arm): return arm*ss(.52,.55,uarm(P))
def ph_paint(p):
    paint_skin(p,'#bd8c6d','#b04a38','#8f4238',.40,0,9);P=p.P;ez=EYE[2];a=wrap2(legc(p));VI='#4b1f86';t,d=tights(p,VI,.30,.15);p.col*=(1+t*.22*(fbm(P,.05,3,8)-.5))[...,None]
    L=Decal((-2.3,4.0,.40,1.26))
    L.poly((.10,1.17),(.62,1.17),(.30,1.05),(.62,1.05),(-.45,.93),(-.05,1.035),(-.32,1.03)).poly((2.3,1.13),(1.35,.98),(1.75,.975),(.60,.80),(1.15,.945),(.75,.95),(1.7,1.13)).poly((2.35,.93),(1.35,.79),(1.75,.775),(.15,.61),(1.05,.755),(.62,.765),(1.75,.93)).poly((-.95,.86),(-.35,.72),(-.62,.725),(-.05,.60),(-1.0,.715),(-.72,.72)).poly((2.2,.67),(1.2,.56),(1.55,.55),(.65,.45),(1.95,.535),(1.55,.56)).poly((-.9,.60),(-.1,.52),(-.35,.51),(.5,.43),(-.8,.495),(-.55,.51))
    L.poly((3.9,.98),(3.0,.84),(3.4,.835),(2.55,.66),(2.95,.80),(2.6,.81),(3.3,.98)).poly((3.9,.74),(3.2,.62),(3.5,.61),(2.8,.48),(3.05,.60),(2.8,.61),(3.4,.74))
    E=Decal((-.18,.18,1.02,1.22),900);c,n=(0,1.125),40;ring=lambda r,x=0,y=0:[(c[0]+x+r*np.cos(q),c[1]+y+r*np.sin(q)) for q in np.linspace(0,2*np.pi,n,False)] # eclipse emblem
    for k in range(8): q=k*np.pi/4+np.pi/8;E.poly((c[0]+.105*np.cos(q),c[1]+.105*np.sin(q)*.8),(c[0]+.050*np.cos(q+.28),c[1]+.050*np.sin(q+.28)),(c[0]+.050*np.cos(q-.28),c[1]+.050*np.sin(q-.28)))
    E.poly(*ring(.056)).poly(*ring(.044,.008,.006),on=0);bk=ss(.2,.45,p.N[...,1]);q=np.maximum(L.at(a,p.z)*(1-bk*ss(1.0,1.03,p.z)),E.at(p.x,p.z)*bk)*t;p.lay(q,*SILVER,.0016);p.lay(t*np.exp(-((q-.5)/.34)**2)*.6,'#1d0a3a',.35,0,-.0008)
    p.lay(t*ss(.044,.042,d),*SILVER,.0025);p.hem(np.where(t>0,d-.045,9),.0025,'#1d0a3a',-.001)
    sl=sleeve(P,p.arm)*(1-ss(1.0,1.02,p.fa)*p.arm);cloth(p,sl);p.lay(sl,VI,.30,.15,.0014);p.h+=sl*(weave(p)+folds(p)*.8);an=np.arctan2(p.y-(-.03),(p.z-np.interp(p.ax,[.23,.446,.60],[1.684,1.446,1.297])));S=Decal((-3.2,3.2,-1.2,1.2));al=np.where(p.fa>0,p.fa,p.ua-1)
    S.poly((-2.2,-.42),(-1.0,-.05),(-1.45,-.02),(-.4,.35),(-1.9,.05),(-1.45,.02)).poly((-1.0,.25),(-2.0,.55),(-1.65,.58),(-2.4,.92),(-1.1,.62),(-1.4,.58)).poly((.4,-.40),(1.6,-.02),(1.2,.0),(2.2,.40),(.8,.10),(1.2,.05)).poly((2.2,.30),(1.2,.60),(1.5,.62),(.6,.95),(2.1,.68),(1.75,.64));q=S.at(an,al)*sl;p.lay(q,*SILVER,.0014);p.lay(p.arm*np.exp(-((p.ua-.535)/.030)**4),*SILVER,.0018)
    g=wrist(P,p.arm,p.hand,1.0,1.9);p.lay(g,'#e6e7ea',.5,0,.0012);p.h+=g*leather(p)*.8;p.lay(p.arm*np.exp(-((p.fa-1.02)/.035)**4),'#cfd1d6',.5,0,.003)
    m=headm(P,p.head)*p.bodym;p.lay(m,'#55208f',.26,.12,.002);p.h+=m*leather(p)*.5;ax,z=p.ax,p.z-ez;fr=ss(.05,-.01,p.y);K=Decal((0,.13,-.17,.14),1600)
    K.poly((0,.132),(.012,.10),(.020,.055),(.010,.020),(.007,-.050),(0,-.060)).poly((.020,.018),(.046,.030),(.074,.060),(.066,.105),(.052,.062),(.030,.040)).poly((.012,-.014),(.034,-.022),(.062,-.012),(.092,.034),(.100,.082),(.104,.020),(.080,-.026),(.050,-.046),(.022,-.040)).poly((.018,-.060),(.050,-.060),(.082,-.040),(.100,-.010),(.094,-.054),(.062,-.082),(.028,-.082)).poly((0,-.085),(.010,-.098),(.012,-.150),(0,-.156)).poly((.030,-.100),(.060,-.098),(.084,-.074),(.074,-.112),(.046,-.140),(.030,-.146))
    r=K.at(ax,z)*m*fr;Bk=Decal((-.1,.1,-.16,.14));Bk.poly((0,.13),(.018,.05),(.075,.06),(.022,.012),(.05,-.09),(0,-.03),(-.05,-.09),(-.022,.012),(-.075,.06),(-.018,.05));r=np.maximum(r,Bk.at(p.x,z)*m*ss(.0,.03,p.y));p.lay(r,*SILVER,.0022);p.lay(m*np.exp(-((r-.5)/.32)**2)*.75,'#1d0a3a',.3,0,-.001)
    eo=np.sqrt(((ax-EYE[0]+.001)/.0215)**2+((z-.28*(ax-EYE[0]))/.0098)**2);p.lay(np.exp(-((eo-1.13)/.13)**4)*m*fr,'#150826',.35,0,.0016);p.lay(ss(1.03,.97,eo)*fr*p.head,'#1a1218',.5,0,-.0015);p.lay(m*np.exp(-((p.z-(ez-.146))/.004)**4),*SILVER,.001)
    tw=np.abs(((z*28)%1)*2-1)*2-1
    for s in(1,-1):p.lay(m*ss(.03,.05,p.y)*np.exp(-((p.x-s*.010*tw)/.0024)**2)*ss(-.13,-.12,z)*ss(-.03,-.04,z),'#c4cad6',.5,0,.002)
    boots(p,'#aeb4c0','#d6dae2','#5a249a',sole='#7e8490',top=.44);bm=p.bootm*(p.col[...,2]-p.col[...,1]<.12);p.metal=np.maximum(p.metal,bm*.55);p.rough=np.where(bm>0,.33,p.rough)
# ---------- The Iron King: silver-bearded champion. Belt and mantle are worn for the entrance only
def king_relief(P,CH): return [(kneepad(P,CH['leg']),.018,1),(wrist(P,CH['arm'],CH['hand'],.52,1.10),.006,0)]
def king_paint(p):
    paint_skin(p,'#b98563','#a8432f','#8f4f42',.38,1,4);face(p,'#6d6a68',.75,'#8d8a87',.62,.8);P=p.P;a=wrap2(legc(p));u=(a-1.10)*.115
    d=trunkline(p,1.205,.965,.85);t=(1-p.arm)*(1-p.head)*p.bodym*ss(0,.002,d);cloth(p,t);p.lay(t,'#131316',.40,0,.0025);p.h+=t*(leather(p)+folds(p)*.6)
    S=Decal((-.18,.18,.90,1.25));S.poly((-.16,1.20),(-.10,1.20),(-.03,1.10),(.01,1.00),(-.05,1.07),(-.11,1.13)).poly((-.03,1.20),(.03,1.20),(.05,1.11),(.04,1.02),(.015,1.12)).poly((.10,1.20),(.14,1.20),(.12,1.08),(.075,1.01),(.095,1.10)).line([(-.17,1.155),(-.10,1.085),(-.05,1.00)],.006)
    C=Decal((-.16,.16,.98,1.22),1000);C.poly((-.062,1.195),(.062,1.195),(.066,1.12),(.040,1.065),(0,1.025),(-.040,1.065),(-.066,1.12)).poly((-.050,1.183),(.050,1.183),(.053,1.122),(.032,1.075),(0,1.043),(-.032,1.075),(-.053,1.122),on=0).poly((0,1.170),(.030,1.150),(.026,1.095),(0,1.060)) # shield on the seat
    for s in(1,-1):
        for k in range(5): q=.25+k*.34;x,y=s*(.088+.018*np.sin(q*1.5)),1.05+k*.028;C.poly((x-s*.010,y),(x+s*.016,y+.008),(x+s*.012,y+.030),(x-s*.006,y+.018))
    bk=ss(.2,.45,p.N[...,1]);q=np.maximum(S.at(u,p.z)*(1-bk*ss(.13,.12,p.ax)),C.at(p.x,p.z)*bk)*t;p.lay(q,*GOLD,.0022);p.lay(t*np.exp(-((d-.007)/.005)**6),*GOLD,.0014)
    k=kneepad(P,p.leg)*p.bodym;pads(p,k,'#17171a','#d9a13a',kedge(p.z));D=Decal((-.13,.13,-.10,.10),700);D.poly((-.105,.050),(-.060,.040),(0,-.052),(.060,.040),(.105,.050),(.050,-.010),(0,-.080),(-.050,-.010)).poly((0,.062),(.020,.022),(0,-.022),(-.020,.022));p.lay(k*D.at(a*.10,p.z-KNEE-.004),*GOLD,.004)
    w=wrist(P,p.arm,p.hand,.52,1.10);p.lay(w,'#161417',.40,0,.002);p.h+=w*leather(p)*1.5
    for s in(.545,1.07):p.lay(w*np.exp(-((p.fa-s)/.022)**6),*GOLD,.002)
    boots(p,'#141316','#d9a13a','#c79a3e',top=.44);metal_trim(p)
    # championship belt: a hexagonal plate with a shield inside a laurel wreath
    c=(p.kind==3).astype(np.float32);s,z=p.x,p.z;p.lay(c,'#120f0e',.42,0,0);p.h+=c*leather(p);hx=lambda x,y,w,h:1-np.maximum(np.abs(y)/h,(np.abs(x)/w+np.abs(y)/h*.42)/1.06)
    def plate(m,b=.05):
        p.lay(c*ss(0,.02,m),*GOLD,.004);p.lay(c*ss(b,b+.02,m),'#17130f',.38,.3,-.0015);p.lay(c*np.exp(-((m-b*2.6)/(b*.22))**4),*GOLD,.0015)
    plate(hx(s,z,.135,.104))
    W2=Decal((-.13,.13,-.10,.10),1200);sh=[(-.040,.050),(-.020,.056),(0,.068),(.020,.056),(.040,.050),(.041,.004),(.026,-.032),(0,-.058),(-.026,-.032),(-.041,.004)];W2.poly(*sh)
    for q in(1,-1):
        for i in range(7):
            f=-1.15+i*.36;r=.069;x,y=q*r*np.cos(f)*1.05,r*np.sin(f)*.95+.002
            for o in(.62,-.45): g=f+np.pi/2+o;g=np.arctan2(np.sin(g),q*np.cos(g));l=.024;n=(-np.sin(g)*.0052,np.cos(g)*.0052);W2.poly((x,y),(x+l*.5*np.cos(g)+n[0],y+l*.5*np.sin(g)+n[1]),(x+l*np.cos(g),y+l*np.sin(g)),(x+l*.5*np.cos(g)-n[0],y+l*.5*np.sin(g)-n[1]))
    p.lay(c*W2.at(s,z),*GOLD,.004);I=Decal((-.13,.13,-.10,.10),1200);I.poly(*[(x*.80,y*.80) for x,y in sh]);p.lay(c*I.at(s,z),'#8a5f18',.30,1,-.001);H=Decal((-.13,.13,-.10,.10),1200);H.poly((0,.050),(.030,.036),(.030,.004),(.018,-.022),(0,-.040));p.lay(c*H.at(s,z),'#f3cf7c',.18,1,.002)
    for q in(1,-1):
        plate(hx(s-q*.235,z,.060,.070),.08);M=Decal((-.06,.06,-.07,.07),600);M.poly((-.018,.026),(.018,.026),(.018,-.004),(0,-.028),(-.018,-.004));p.lay(c*M.at(s-q*.235,z),*GOLD,.003);p.lay(c*np.exp(-(((s-q*.165)/.004))**4)*ss(.05,.045,np.abs(z)),*GOLD,.002)
def king_mantle(D):
    """Paint for the entrance mantle. Returns colour, roughness and metal maps; u runs round the back, v from collar to hem."""
    n=1024;V,U=np.mgrid[:n,:n].astype(np.float32)/n;q=np.stack([U,V,U*0],-1);col=np.tile(srgb('#111013'),(n,n,1))*(.75+.5*fbm(q,.05,4,81))[...,None];g=np.zeros((n,n),np.float32)
    A=Decal((0,1,0,1),n);B=lambda x:min(x,1-x)
    for f in(1,-1):
        X=lambda x:x if f>0 else 1-x;A.line([(X(.012),0),(X(.012),1)],.012).line([(X(.105),0),(X(.105),.60)],.004)
        for i in range(7): y=.05+i*.083;A.curl(X(.058),y,.036,0 if f>0 else np.pi,f*(5.2 if i%2 else -5.2),.012);A.poly((X(.030),y+.042),(X(.058),y+.030),(X(.086),y+.046),(X(.058),y+.058))
    A.line([(0,.014),(1,.014)],.014).line([(.10,.10),(.90,.10)],.004)
    for i in range(9): x=.15+i*.0875;A.curl(x,.056,.028,0,(5.2 if i%2 else -5.2),.010)
    for s in(1,-1): # laurel wreath
        for i in range(9):
            f=-1.35+i*.30;r=.115;x,y=.5+s*r*np.cos(f)*1.0,.46+r*np.sin(f)*.62
            for o in(.6,-.5): h=f+np.pi/2+o;h=np.arctan2(np.sin(h),s*np.cos(h));l=.048;m=(-np.sin(h)*.010,np.cos(h)*.007);A.poly((x,y),(x+l*.5*np.cos(h)+m[0],y+l*.33*np.sin(h)+m[1]),(x+l*np.cos(h),y+l*.62*np.sin(h)),(x+l*.5*np.cos(h)-m[0],y+l*.33*np.sin(h)-m[1]))
    A.poly((.445,.492),(.5,.505),(.555,.492),(.555,.455),(.5,.418),(.445,.455));A.poly((.458,.485),(.5,.495),(.542,.485),(.542,.458),(.5,.429),(.458,.458),on=0);A.poly((.5,.485),(.53,.478),(.53,.460),(.5,.438))
    # shoulder cape takes the top third
    A.line([(0,.665),(1,.665)],.020)
    for i in range(12): x=.045+i*.0827;A.curl(x,.735,.036,0,(5.4 if i%2 else -5.4),.013);A.poly((x+.041,.685),(x+.056,.73),(x+.041,.79),(x+.026,.73))
    A.line([(0,.80),(1,.80)],.006).line([(0,.985),(1,.985)],.024);g=np.asarray(A.im.filter(ImageFilter.GaussianBlur(.8)),np.float32)/255
    col=col*(1-g[...,None])+srgb('#c99536')*g[...,None]*(.85+.3*fbm(q,.02,3,82))[...,None];return col,.62-.32*g,g*.9
def king_hair(P,N):
    ln=.006+.010*ss(EYE[2]+.02,EYE[2]+.1,P[:,2]);return ln,np.stack([0*ln,.6+0*ln,-.1+0*ln],1)*.9
def king_beard(P,N):
    d=ss(EYE[2]-.05,EYE[2]-.13,P[:,2]);ln=.009+.030*d;return ln,np.stack([0*ln,-.25+0*ln,-.9+0*ln],1)
SPEC.update(
 jack=dict(seat=False,crest=True,cresth=.8,crestw=1.3,mix=wrestler(1,-.40,1,.30,**{**base,'stomach__stomach_tone_incr':1.2,'head__head_square':.1,'nose__nose_scale_horiz_incr':.4,'arms__XX_upperarm_muscle_incr':1.1,'arms__XX_upperarm_shoulder_muscle_incr':1.1,'torso__torso_muscle_pectoral_incr':1.0}),boot=.44,relief=jack_relief,paint=jack_paint,iris='#4a4a30',hair=[dict(on='scalp',style=jack_hair,col='#150c07',tip='#6a4628',layers=20),dict(on='beard',style=lambda P,N:(.006+.012*ss(EYE[2]-.07,EYE[2]-.13,P[:,2]),np.stack([0*P[:,2],-.2+0*P[:,2],-.7+0*P[:,2]],1)),col='#150c07',tip='#5a3c22',layers=8)]),
 titan=dict(mix=wrestler(1,.92,.7,.84,**{**base,'stomach__stomach_tone_incr':0,'stomach__stomach_pregnant_incr':.62,'torso__measure_waist_circ_incr':.9,'torso__measure_hips_circ_incr':.4,'torso__torso_vshape_incr':0,'arms__XX_upperarm_shoulder_muscle_incr':2.0,'head__head_square':.9,'neck__neck_scale_horiz_incr':1.9}),boot=.44,relief=titan_relief,paint=titan_paint,iris='#3a2214',hair=[dict(on='beard',style=titan_beard,col='#0a0504',tip='#3c2214',layers=16)]),
 phantom=dict(mix=wrestler(1,-.12,1,.42,**{**base,'torso__torso_vshape_incr':.7}),boot=.44,relief=ph_relief,paint=ph_paint,iris='#6d5a4a'),
 king=dict(mix=wrestler(1,.40,.9,.72,**{**base,'stomach__stomach_tone_incr':.8,'torso__torso_vshape_incr':.45,'head__head_square':.7,'head__head_age_incr':.7}),boot=.44,relief=king_relief,paint=king_paint,iris='#5a6a74',belt=True,mantle=king_mantle,hair=[dict(on='scalp',style=king_hair,col='#4a4745',tip='#b9b6b2',layers=9),dict(on='beard',style=king_beard,col='#6a6764',tip='#e6e3df',layers=12)]))
if __name__=='__main__':
    for n in sys.argv[1:]: build(n,SPEC[n])
