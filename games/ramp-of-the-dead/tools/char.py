"""Builds one skinned wrestler GLB: body, gear, hair and painted PBR textures. Base mesh/rig/weights: MakeHuman CC0."""
import sys,json,os,io,struct,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from human import *
from PIL import Image
from scipy import ndimage as ndi
import scipy.sparse as sp
RES=int(os.environ.get('RR_RES',2048)) # 1024 for quick drafts
G=json.load(open(D+'mesh_metadata/basemesh_vertex_groups.json'))
RIG=json.load(open(D+'rigs/standard/rig.game_engine.json')); W=json.load(open(D+'rigs/standard/weights.game_engine.json'))['weights']
grp=lambda g:np.array([i for a,b in G[g] for i in range(a,b+1)])
BONES=[b for b in RIG if b!='Root']
def order():
    out=[]
    def rec(p):
        for b in BONES:
            if (RIG[b]['parent'] if RIG[b]['parent']!='Root' else '')==p: out.append(b);rec(b)
    rec('');return out
BONES=order(); PAR=[BONES.index(RIG[b]['parent']) if RIG[b]['parent']!='Root' else -1 for b in BONES]
def joints(V):
    J=[]
    for b in BONES:
        h=RIG[b]['head'];s=h['strategy']
        J.append(V[grp(h['cube_name'])].mean(0) if s=='CUBE' else V[h.get('vertex_indices') or [h['vertex_index']]].mean(0))
    return np.array(J)
def weights(n):
    M=np.zeros((n,len(BONES)),np.float32)
    for b,l in W.items():
        if b in BONES:
            a=np.array(l); M[a[:,0].astype(int),BONES.index(b)]=a[:,1]
    M[M.sum(1)==0,0]=1
    return M/M.sum(1,keepdims=True)
_rng=np.random.default_rng(7);_g=_rng.random((48,48,48)).astype(np.float32)
def noise(P,s,seed=0):
    q=(P/s+seed*7.31).reshape(-1,3).T%48
    return ndi.map_coordinates(_g,q,order=1,mode='grid-wrap').reshape(P.shape[:-1])
def fbm(P,s,o=4,seed=0): return sum(noise(P,s/2**i,seed+i)/2**i for i in range(o))/sum(.5**i for i in range(o))
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a+1e-9),0,1))
def srgb(h): return np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)/255
def capsule(P,a,b):
    d=b-a;L=np.linalg.norm(d);return ((P-a)@(d/L))/L
CANON=wrestler(1,0,1,.45)
V0,T0,F0,FT0=shape(CANON); J0=joints(V0); j0=lambda b:J0[BONES.index(b)]
WT=weights(len(V0))
wsum=lambda pre:WT[:,[i for i,b in enumerate(BONES) if b.startswith(tuple(pre))]].sum(1)
HAND=('hand','index','middle','ring','pinky','thumb')
CH=dict(arm=wsum(('upperarm','lowerarm')+HAND),fore=wsum(('lowerarm',)+HAND),hand=wsum(HAND),head=wsum(('head',)),leg=wsum(('thigh','calf','foot','ball')))
def adjacency(F,n):
    e=np.array([(f[i],f[(i+1)%len(f)]) for f in F for i in range(len(f))]);A=sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)).tocsr();A=((A+A.T)>0).astype(float);return sp.diags(1/np.maximum(1,np.asarray(A.sum(1)).ravel()))@A
def normals(V,F):
    N=np.zeros_like(V);t=tris(F);c=np.cross(V[t[:,1]]-V[t[:,0]],V[t[:,2]]-V[t[:,0]])
    for k in range(3): np.add.at(N,t[:,k],c)
    return N/np.maximum(1e-12,np.linalg.norm(N,axis=1,keepdims=True))
def tris(F): return np.array([(f[0],f[i],f[i+1]) for f in F for i in range(1,len(f)-1)])
def raster(uv,t,ch,res):
    """uv (n,2), t (m,3), ch (n,k) -> image (res,res,k), coverage. Row 0 is v=0 flipped to the top-left glTF convention."""
    out=np.zeros((res,res,ch.shape[1]),np.float32);cov=np.zeros((res,res),bool)
    p=np.stack([uv[:,0]*res-.5,(1-uv[:,1])*res-.5],1)
    for a,b,c in t:
        A,B,C=p[a],p[b],p[c];lo=np.floor(np.minimum(np.minimum(A,B),C)).astype(int);hi=np.ceil(np.maximum(np.maximum(A,B),C)).astype(int)
        lo=np.maximum(lo,0);hi=np.minimum(hi,res-1);d=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1])
        if abs(d)<1e-9 or (hi<lo).any(): continue
        X,Y=np.meshgrid(np.arange(lo[0],hi[0]+1),np.arange(lo[1],hi[1]+1))
        u=((X-A[0])*(C[1]-A[1])-(C[0]-A[0])*(Y-A[1]))/d;v=((B[0]-A[0])*(Y-A[1])-(X-A[0])*(B[1]-A[1]))/d
        m=(u>=-.02)&(v>=-.02)&(u+v<=1.02)
        if m.any():
            y,x=Y[m],X[m];uu,vv=u[m][:,None],v[m][:,None];out[y,x]=ch[a]*(1-uu-vv)+ch[b]*uu+ch[c]*vv;cov[y,x]=True
    return out,cov
def maskimg(n,res):
    return np.asarray(Image.open(D+f'textures/mpfb_{n}.jpg').convert('L').resize((res,res),Image.LANCZOS),np.float32)/255
Z=lambda b:j0(b)[2]
KNEE,ANK,HIPZ=Z('calf_l'),Z('foot_l'),Z('thigh_l');EYE=V0[grp('helper-l-eye')].mean(0);HEADTOP=V0[:13380,2].max()

class Paint:
    def __init__(s,P,N,ch): 
        s.P,s.N=P,N;s.__dict__.update(ch);s.x,s.y,s.z=P[...,0],P[...,1],P[...,2];s.ax=np.abs(s.x);sh=P.shape[:2]
        s.col=np.zeros(sh+(3,),np.float32);s.rough=np.full(sh,.5,np.float32);s.metal=np.zeros(sh,np.float32);s.h=np.zeros(sh,np.float32);s.skin=np.ones(sh,np.float32)
        side=np.where(s.x>0,1,-1)
        for nm,(a,b) in dict(ua=('upperarm_l','lowerarm_l'),fa=('lowerarm_l','hand_l')).items():
            Q=P*np.stack([side,np.ones_like(side),np.ones_like(side)],-1);setattr(s,nm,capsule(Q,j0(a),j0(b)))
    def lay(s,m,c=None,r=None,me=None,h=0,keep=False):
        m=np.clip(m,0,1)
        if c is not None:
            c=srgb(c) if isinstance(c,str) else c; s.col=s.col*(1-m[...,None])+c*m[...,None]
        if r is not None: s.rough=s.rough*(1-m)+r*m
        if me is not None: s.metal=s.metal*(1-m)+me*m
        s.h=s.h+m*h
        if not keep: s.skin=s.skin*(1-m)
    def hem(s,d,w=.004,c=None,h=.0012):  # d = signed distance to an edge (metres)
        s.lay(np.exp(-(d/w)**4),c,None,None,h)
def paint_skin(p,tone,blush,lip,sweat=.42,hairy=0,seed=0):
    P=p.P;ax,y,z=p.ax,p.y,p.z;front=ss(.1,.6,-p.N[...,1]);torso=(1-p.arm)*(1-p.head)
    base=srgb(tone);big=fbm(P,.16,3,seed);fine=fbm(P,.018,3,seed+3)
    c=base*(1+.16*(big-.5)+.13*(fine-.5))[...,None]
    red=np.clip(ss(.55,.75,fbm(P,.07,3,seed+9))*.35+np.exp(-((z-KNEE)/.05)**2)*p.leg*.3+np.exp(-((p.fa)/.12)**2)*p.arm*.35+p.hand*.3+np.exp(-((z-EYE[2]+.05)/.04)**2)*p.head*.45,0,1)*.42
    c=c*(1-red[...,None])+c*srgb(blush)/base.max()*red[...,None]
    # muscle relief on top of the sculpted mesh
    nav=1.262;H=np.zeros_like(z)
    for zi,hh,wd in((1.225,.030,.036),(1.292,.026,.038),(1.350,.025,.039),(1.405,.022,.040)):
        H+=.0045*np.exp(-(((ax-.045)/(.036))**2+((z-zi)/(hh*1.35))**2))
    H*=front*torso
    H-=.0009*np.exp(-(ax/.012)**2)*ss(1.17,1.22,z)*ss(1.60,1.50,z)*front*torso
    H-=.0018*np.exp(-(((z-1.462)-.055*np.cos((ax-.115)*16)*-1-.02)/.011)**2)*ss(.02,.05,ax)*ss(.215,.17,ax)*front*torso  # under-pec line
    sh=(P-j0('upperarm_l')*np.array([1,1,1]))if 0 else None;H-=.0022*np.exp(-((p.ua-.50+.10*np.cos((p.y+.03)*30))/.055)**2)*p.arm*ss(.35,.45,p.ua+.0)  # deltoid tie-in
    H-=.0011*np.exp(-((p.y+.028)/.015)**2)*p.arm*ss(.45,.6,p.ua)*ss(1.0,.9,p.ua)  # biceps / triceps split
    for k in range(4): # serratus / ribs
        l=(z-(1.44-.042*k))+.75*(ax-.15);H+=.0011*np.exp(-(l/.019)**2)*ss(.115,.14,ax)*ss(.215,.18,ax)*torso*ss(.05,.4,1-np.abs(y+.03)*6)
    H-=.0016*np.exp(-(((z-1.09)-1.15*(ax-.035))/.012)**2)*ss(.03,.06,ax)*ss(.16,.13,ax)*front*torso  # V-line
    back=ss(.2,.7,p.N[...,1])*torso
    H-=.0045*np.exp(-(ax/.017)**2)*back*ss(1.27,1.38,z)*ss(1.75,1.65,z);H+=.005*np.exp(-((ax-.035)/.018)**2)*back*ss(1.27,1.33,z)*ss(1.42,1.36,z)
    H-=.0035*np.exp(-(((z-1.50)+.55*(ax-.10))/.010)**2)*back*ss(.05,.09,ax)
    q=p.leg*ss(KNEE+.05,KNEE+.12,z)*front;H-=.004*np.exp(-((ax-.155-.12*(z-.75))/.009)**2)*q
    # veins on arms
    v=np.abs(fbm(P*np.array([1,1,.45]),.055,2,seed+20)-.5);H+=.0011*np.exp(-(v/.022)**2)*p.arm*ss(.35,.8,p.fa+p.arm-.6)
    H+=.00030*(noise(P,.0035,2)-.5)+.0004*(fine-.5)
    crease=np.clip(-ndi.gaussian_laplace(H,3)*0+(-H/.008),0,1);c=c*(1-.065*crease[...,None])
    p.lay(np.ones_like(z),c,None,0,0,True);p.h=p.h+H
    r=sweat+.16*(fbm(P,.03,3,seed+5)-.5)+.10*(big-.5);p.rough=np.clip(r+.08*p.hand,.24,.8)
    ln=maskimg('lips',RES);p.lay(ln*p.head*.8,lip,.38,0,0,True)
    p.lay(maskimg('aureolae',RES)*(1-p.head)*.7,base*np.array([.70,.52,.48]),None,0,.0006,True)
    p.lay(maskimg('fingernails',RES)*p.hand*.6,np.clip(base*1.12+.04,0,1),.3,0,0,True)
def face(p,brow,beard=0,beardcol=None,scalp=0,angry=0):
    ex,ez=EYE[0],EYE[2];X,z,y=p.ax,p.z,p.y;f=p.head*ss(-.06,-.09,y)
    b=np.exp(-((z-(ez+.0225-.004*angry+(.10+.34*angry)*(X-.018)-1.6*np.maximum(0,X-.045)**1.2))/.0052)**4)*ss(.008,.016,X)*ss(.063,.052,X)
    n=.55+.45*noise(p.P*np.array([1,1,.3]),.0022,4);p.lay(b*f*n*1.25,brow,.7,0,.0008,True)
    if angry: p.h-=.0016*angry*f*np.exp(-((X-.007-.10*(z-ez-.03))/.0022)**2)*ss(ez+.008,ez+.018,z)*ss(ez+.050,ez+.036,z) # frown lines
    p.lay(np.exp(-(((X-ex)/.021)**4+((z-ez)/.0125)**4))*f*.45,'#1c0f0c',None,None,0,True) # eye socket and lash line
    if beard:
        m=beard_mask(p.P)*p.head;p.lay(np.clip(m*beard*(.6+.6*noise(p.P,.0025,8)),0,1),beardcol,.75,0,.0004,True)
    if scalp: 
        m=scalp_mask(p.P)*p.head;p.lay(np.clip(m*scalp*(.65+.5*noise(p.P,.0022,5)),0,1),brow,.72,0,.0004,True)
def beard_mask(P):
    ax=np.abs(P[...,0]);y,z=P[...,1],P[...,2];ez=EYE[2]
    jaw=ss(ez-.045,ez-.062,z+(ax-.03)*-.35)*ss(-.015,-.04,y)*ss(ez-.165,ez-.14,z)
    mouth=np.exp(-((ax/.024)**4+((z-(ez-.0805))/.0085)**4));mus=np.exp(-((ax/.034)**4+((z-(ez-.062))/.010)**4))*ss(-.1,-.12,y)
    side=ss(.052,.060,ax)*ss(ez+.02,ez-.02,z)*ss(.0,-.03,y)*ss(ez-.12,ez-.08,z)
    return np.clip(np.maximum(np.maximum(jaw,mus),side)-mouth*1.4,0,1)*ss(.086,.080,ax+.25*np.maximum(0,y+.02))
def scalp_mask(P):
    ax=np.abs(P[...,0]);y,z=P[...,1],P[...,2];ez=EYE[2]
    line=ez+.066-.9*np.maximum(0,ax-.045)-ss(-.085,-.0,y)*.055-ss(.0,.06,y)*.075
    return ss(line-.003,line+.004,z)*(1-np.exp(-(((ax-.085)/.018)**4+((y+.012)/.03)**4+((z-ez+.01)/.035)**4)))
