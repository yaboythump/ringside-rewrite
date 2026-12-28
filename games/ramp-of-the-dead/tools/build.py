import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from char import *
from scipy.spatial import cKDTree
ID=np.eye(3)
def bake_ao(V,tri,uv,res=1024,samples=48):
    import bpy
    bpy.ops.wm.read_factory_settings(use_empty=True)
    me=bpy.data.meshes.new('b');me.from_pydata(V.tolist(),[],tri.tolist());l=me.uv_layers.new();l.data.foreach_set('uv',uv[tri.ravel()].astype(np.float32).ravel())
    me.polygons.foreach_set('use_smooth',[True]*len(tri));o=bpy.data.objects.new('b',me);bpy.context.collection.objects.link(o)
    im=bpy.data.images.new('ao',res,res,float_buffer=True);im.colorspace_settings.name='Non-Color';m=bpy.data.materials.new('m');m.use_nodes=True;t=m.node_tree.nodes.new('ShaderNodeTexImage');t.image=im;m.node_tree.nodes.active=t;me.materials.append(m)
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=samples;w=bpy.data.worlds.new('w');s.world=w;w.light_settings.distance=.35
    bpy.context.view_layer.objects.active=o;o.select_set(True);s.render.bake.margin=6
    bpy.ops.object.bake(type='AO');a=np.empty(res*res*4,np.float32);im.pixels.foreach_get(a);return a.reshape(res,res,4)[::-1,:,0]
def fill(img,cov,it=12):
    d,ix=ndi.distance_transform_edt(~cov,return_indices=True);m=(d<it*2);out=img.copy();out[m]=img[ix[0][m],ix[1][m]];return out
def shells(V,N,F,mask,length,comb,layers,col,tip,seed,P):
    """Fur shells: stacked alpha-tested layers that read as short hair or a beard."""
    o=np.array([0,-.06,1.95])
    # faces turned away from the head's middle line (inside the lips) would stretch one hair over a wide patch
    out=lambda f:(lambda n,r:n@r>.30*np.linalg.norm(n)*np.linalg.norm(r))(np.cross(P[f[1]]-P[f[0]],P[f[2]]-P[f[0]]),P[f].mean(0)-o)
    fs=[f for f in F if max(mask[f])>.35 and np.mean(mask[f])>.3 and out(f)];ids=np.unique([i for f in fs for i in f]);mp={i:k for k,i in enumerate(ids)};t=tris(fs);t=np.vectorize(mp.get)(t)
    pv,pn,pu,pc,pt,src=[],[],[],[],[],[];c=np.array([0,-.06,1.95]);q=(P[ids]-c);q/=np.linalg.norm(q,axis=1,keepdims=True)
    uv=np.stack([np.arctan2(q[:,0],-q[:,1])*1.45,np.arcsin(np.clip(q[:,2],-1,1))*1.45],1)
    # the lookup wraps at the back of the head: faces that cross it get their own copies, so no streak shows
    cr=np.ptp(uv[t][...,0],axis=1)>3;wr=np.unique(t[cr]);wr=wr[uv[wr,0]<0];nid=np.arange(len(uv));nid[wr]=len(uv)+np.arange(len(wr));t[cr]=nid[t[cr]];uv=np.concatenate([uv,uv[wr]+[2*np.pi*1.45,0]]);ids=np.concatenate([ids,ids[wr]])
    for l in range(layers):
        k=(l+.35)/layers;ln=length[ids][:,None];pv.append(V[ids]+N[ids]*ln*k+comb[ids]*ln*k**1.6);nn=N[ids]+comb[ids]*.6*k;pn.append(nn/np.linalg.norm(nn,axis=1,keepdims=True))
        cut=.5+.44*k**1.15;a=np.clip(.5/cut*ss(.18,.55,mask[ids]),0,1);cc=(srgb(col)**2.2*(1-k)*.55+srgb(tip)**2.2*k)
        pu.append(uv);pc.append(np.concatenate([np.repeat(cc[None],len(ids),0)*(.8+.4*noise(P[ids],.012,seed))[:,None],a[:,None]],1));pt.append(t+l*len(ids));src.append(ids)
    return [np.concatenate(x) for x in(pv,pn,pu,pc,pt,src)]
def around(V,z,h,n,cx=0,cy=None,lo=-np.pi,hi=np.pi):
    s=V[np.abs(V[:,2]-z)<h];cy=s[:,1].mean() if cy is None else cy;A=np.linspace(lo,hi,n);R=[]
    for a in A:
        d=np.array([np.sin(a),-np.cos(a)]);R.append(((s[:,:2]-[cx,cy])@d).max())
    return A,np.array(R),cy
def build(name,spec):
    V,_,F,FT=shape(spec['mix']);T=T0;n=13380;P0=V0
    # --- gear thickness is real geometry
    N=normals(V[:n],[f for f in F if max(f)<n]);N=np.concatenate([N,np.zeros((len(V)-n,3))])
    A=adjacency([f for f in F if max(f)<n],len(V))
    if spec.get('resculpt'):
        # Rebuild surface contour: low-frequency muscle bellies, relaxed abdominals, subtle chest.
        # Reference-space masks preserve skinning and the original UV layout; rig joints are recomputed.
        name=spec['resculpt'];x,y,z=P0.T;ax=np.abs(x);torso=(1-CH['arm'])*(1-CH['head'])*ss(1.14,1.25,z)*ss(1.73,1.65,z)
        front=ss(.1,.65,-N[:,1]);back=ss(.1,.65,N[:,1])
        smooth=torso*front*ss(1.14,1.20,z)*ss(1.48,1.38,z)*.27
        for _ in range(2):
            S=A@V;V[:n]=V[:n]*(1-smooth[:n,None])+S[:n]*smooth[:n,None]
        ab={'vex':.95,'volt':.75,'gold':.72,'jack':.64,'titan':0.,'phantom':.7,'king':.50}[name]
        relief=np.zeros_like(z)
        for zi,amp in ((1.245,.0085),(1.315,.0095),(1.375,.0070)):
            relief+=ab*amp*np.exp(-((ax-.052)/.052)**2-((z-zi)/.034)**2)
        pec={'vex':.010,'volt':.008,'gold':.018,'jack':.006,'titan':.018,'phantom':.010,'king':.015}[name]
        relief+=pec*np.exp(-((ax-.11)/.10)**2-((z-1.54)/.062)**2)
        relief*=torso*front
        V[:n]+=N[:n]*relief[:n,None]
        scale=spec['height_target']/V[:n,2].max();V*=scale
        N=normals(V[:n],[f for f in F if max(f)<n]);N=np.concatenate([N,np.zeros((len(V)-n,3))])

    # stretch fabric spans the seat instead of following every contour
    seat=ss(.0,.03,P0[:,1])*ss(.095,.045,np.abs(P0[:,0]))*ss(.93,.99,P0[:,2])*ss(1.34,1.27,P0[:,2])*(1-CH['arm'])
    for m,h,smooth in ([(seat,.004,14)] if spec.get('seat',True) else [])+spec['relief'](P0,CH):
        for _ in range(smooth):
            S=A@V;V[:n]=V[:n]*(1-m[:n,None])+S[:n]*m[:n,None]
        V[:n]+=N[:n]*(m*h)[:n,None]
    bt=spec['boot'];TI=grp('helper-tights');isT=np.zeros(len(V),bool);isT[TI]=1;isE=np.zeros(len(V),bool);isE[grp('helper-l-eye')]=1;isE[grp('helper-r-eye')]=1
    body=[(f,ft) for f,ft in zip(F,FT) if max(f)<n and not all(P0[i,2]<bt-.02 and CH['leg'][i]>.5 for i in f)]
    boot=[(f,ft) for f,ft in zip(F,FT) if all(isT[f]) and all(P0[i,2]<bt+.034 for i in f)]
    eyes=[(f,ft) for f,ft in zip(F,FT) if all(isE[f])]
    bv=np.unique([i for f,_ in boot for i in f]);top=bv[P0[bv,2]>bt-.004];be=np.array([sorted((f[i],f[(i+1)%len(f)])) for f,_ in boot for i in range(len(f))]);bu,bc=np.unique(be,axis=0,return_counts=True);rim=np.unique(bu[bc==1]);rim=rim[P0[rim,2]>bt-.10];top=np.setdiff1d(top,rim);V[top,2]-=(P0[top,2]-bt);V[rim,2]=np.median(V[rim,2]-P0[rim,2])+bt;
    TN=np.zeros_like(V);tn=normals(V,[f for f,_ in boot]);At=adjacency([f for f,_ in boot],len(V))
    low=ss(.16,.08,P0[:,2])
    for _ in range(3): Sx=At@V;V[bv]=V[bv]*(1-.6*low[bv,None])+Sx[bv]*.6*low[bv,None]
    V[bv]+=tn[bv]*(.013+.004*(np.sin((P0[bv,2])*95)>.0)*ss(.2,.3,P0[bv,2])*0)[...,None]
    sole=ss(.045,.02,P0[bv,2]);V[bv,2]=np.maximum(V[bv,2],0)*(1-sole)+sole*np.maximum(0,V[bv,2]*.6)
    V[bv]+=tn[bv]*np.array([1,1,0])*(sole*.007)[:,None]
    # --- UV atlas: boots and eyes move into the space the bare feet left free
    uv=T.copy();btv=np.unique([i for _,ft in boot for i in ft]);b=T[btv];lo,hi=b.min(0),b.max(0);uv[btv]=(b-lo)/(hi-lo)*[.345,.165]+[.008,.006]
    for g,x in(('helper-l-eye',.80),('helper-r-eye',.89)):
        s=set(grp(g).tolist());ev=np.unique([i for f,ft in eyes if f[0] in s for i in ft]);b=T[ev];uv[ev]=(b-b.min(0))/(b.max(0)-b.min(0))*.075+[x,.915]
    pos,nrm,tuv,src,kind,tri,p0=[],[],[],[],[],[],[];off=0
    def add(faces,k):
        nonlocal off
        key={};tt=[];NN=normals(V,[f for f,_ in faces])
        for f,ft in faces:
            r=[]
            for i,j in zip(f,ft):
                if (i,j) not in key: key[(i,j)]=off+len(key)
                r.append(key[(i,j)])
            tt+=[(r[0],r[q],r[q+1]) for q in range(1,len(r)-1)]
        ks=np.array(list(key));pos.append(V[ks[:,0]]);nrm.append(NN[ks[:,0]]);tuv.append(uv[ks[:,1]]);src.append(ks[:,0]);kind.append(np.full(len(ks),k));tri.append(np.array(tt));p0.append(P0[ks[:,0]]);off+=len(ks)
    add(body,0);add(boot,1);add(eyes,2)
    tree=cKDTree(V[:n])
    def grid(X,U,Q,k,flip=False): # X (a,b,3)
        nonlocal off
        a,bb=X.shape[:2];i=np.arange(a*bb).reshape(a,bb);q=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4)
        if flip:q=q[:,::-1]
        t=np.concatenate([q[:,[0,1,2]],q[:,[0,2,3]]]);x=X.reshape(-1,3);c=np.cross(x[t[:,1]]-x[t[:,0]],x[t[:,2]]-x[t[:,0]]);m=np.zeros_like(x)
        for z in range(3):np.add.at(m,t[:,z],c)
        pos.append(x);nrm.append(m/np.maximum(1e-9,np.linalg.norm(m,axis=1,keepdims=True)));tuv.append(U.reshape(-1,2));kind.append(np.full(len(x),k));p0.append(Q.reshape(-1,3));tri.append(t+off);off+=len(x)
        src.append(spec_src(x,k))
    def spec_src(x,k): return tree.query(x)[1] if k==3 else np.full(len(x),int(np.argmax(V0[:n,2])))
    if spec.get('belt'):
        zc=V[grp('joint-pelvis')].mean(0)[2]+.035;m=96;An,R,cy=around(V[:n][CH['arm'][:n]<.1],zc,.05,m);R=ndi.gaussian_filter1d(R,2.5,mode='wrap')+.012;arc=np.concatenate([[0],np.cumsum(np.hypot(np.diff(R*np.sin(An)),np.diff(R*np.cos(An))))]);arc-=arc[-1]/2
        rows=np.linspace(-1,1,7);X=np.zeros((m,9,3));Uv=np.zeros((m,9,2));Q=np.zeros((m,9,3))
        big=np.exp(-(arc/.155)**4);sd=np.exp(-((np.abs(arc)-.235)/.055)**4);hh=.052+.062*big+.026*sd
        prof=[(-1,-.010),(-1,.002)]+[(r,.006+.010*b0) for r,b0 in((-.7,1),(0,1.35),(.7,1))]+[(1,.002),(1,-.010)];prof=prof[:2]+[(-.35,.018)]*0+prof[2:]
        prof=[(-1,-.012),(-1,.003),(-.82,.013),(-.4,.018),(0,.020),(.4,.018),(.82,.013),(1,.003),(1,-.012)]
        for c,(v,o) in enumerate(prof):
            r=R+o+.010*big*(abs(v)<.95);X[:,c]=np.stack([r*np.sin(An),cy-r*np.cos(An),zc+v*hh*np.where(v>0,1.0,.92)-.02*np.cos(An)],1);Uv[:,c]=np.stack([.775+(arc/arc[-1]*.5+.5)*.215,np.full(m,.8335+(v*.5+.5)*.075)],1);Q[:,c]=np.stack([arc,np.full(m,-9.),v*hh],1)
        grid(X,Uv,Q,3)
    if spec.get('crest'):
        hd=V[:n][CH['head'][:n]>.9];hd=hd[np.abs(hd[:,0])<.03];c0=V[grp('joint-head')].mean(0)[1:]+[.012,.075];m=40;B=np.linspace(-.95,2.35,m);R=np.array([((hd[:,1:]-c0)@[-np.cos(b+np.pi*0)*1 if 0 else np.sin(b-np.pi/2+np.pi/2-np.pi/2+0)*1,np.cos(b-np.pi/2+np.pi/2-np.pi/2+0)*0]).max() for b in B]) if 0 else np.array([((hd[:,1:]-c0)@[np.sin(b),np.cos(b)]).max() for b in B])
        R=ndi.gaussian_filter1d(R,1.5);saw=1-((B-B[0])/(B[-1]-B[0])*7)%1;hh=(.012+.040*np.sin(np.pi*np.linspace(.08,.95,m))**.7*(.62+.38*saw))*spec.get('cresth',1)
        for sgn in(1,-1):
            X=np.zeros((m,4,3));Uv=np.zeros((m,4,2));Q=np.zeros((m,4,3))
            for c,(k,w) in enumerate(((-.3,.013),(.3,.010),(.75,.006),(1,0))):
                r=R+hh*k;X[:,c]=np.stack([np.full(m,sgn*w*spec.get('crestw',1)),c0[0]+r*np.sin(B),c0[1]+r*np.cos(B)],1);Uv[:,c]=np.stack([.775+np.linspace(0,1,m)*.215,np.full(m,.8335+(k+.3)/1.3*.036+(.038 if sgn>0 else 0))],1);Q[:,c]=np.stack([B*.1,np.full(m,-9.),np.full(m,k)],1)
            grid(X,Uv,Q,4,flip=sgn<0)
    pos,nrm,tuv,src,kind,tri,p0=[np.concatenate(x) for x in(pos,nrm,tuv,src,kind,tri,p0)]
    # --- paint in texture space
    ch=np.concatenate([p0,nrm,kind[:,None],np.stack([CH[k][src] for k in('arm','fore','hand','head','leg')],1),pos],1)
    I,cov=raster(tuv,tri,ch,RES);K=np.round(I[...,6]).astype(int);cov2=cov
    p=Paint(I[...,:3],I[...,3:6]/np.maximum(1e-6,np.linalg.norm(I[...,3:6],axis=-1,keepdims=True)),dict(arm=I[...,7],fore=I[...,8],hand=I[...,9],head=I[...,10],leg=I[...,11],kind=K))
    p.bodym=(K==0).astype(np.float32);p.bootm=(K==1).astype(np.float32);spec['paint'](p)
    e=K==2
    if e.any():
        for sg in(1,-1):
            m=e&(np.sign(p.x)==sg);c=EYE*[sg,1,1];d=p.P[m]-c;d/=np.linalg.norm(d,axis=1,keepdims=True);a=np.arccos(np.clip(d@np.array([sg*.03,-1,-.02])/1.0006,-1,1))
            iris=ss(.40,.36,a);pup=ss(.17,.14,a);col=srgb('#d9cfc6')*(1-.25*ss(.6,1.3,a))[:,None]+np.array([.08,-.02,-.02])*ss(.5,1.2,a)[:,None];ic=srgb(spec['iris'])*(.65+.6*ss(.36,.2,a))[:,None];col=col*(1-iris[:,None])+ic*iris[:,None];col*=(1-pup[:,None]*.97);col*=1-.55*np.exp(-((a-.385)/.03)**2)[:,None]
            p.col[m]=col;p.rough[m]=.10;p.metal[m]=0;p.h[m]=0
    # tangent-space normals from painted height
    Pw=I[...,12:15];du=np.linalg.norm((np.roll(Pw,-1,1)-np.roll(Pw,1,1))/2,axis=-1);dv=np.linalg.norm((np.roll(Pw,-1,0)-np.roll(Pw,1,0))/2,axis=-1);h=fill(p.h,cov)
    same=lambda a,b:(np.roll(cov,a,(0,1))&np.roll(cov,b,(0,1))&(np.roll(K,a,(0,1))==K)&(np.roll(K,b,(0,1))==K))
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))/2/np.clip(du,2e-4,.01)*same((0,-1),(0,1));gy=(np.roll(h,-1,0)-np.roll(h,1,0))/2/np.clip(dv,2e-4,.01)*same((-1,0),(1,0))
    nm=np.stack([-np.clip(gx,-1.6,1.6),np.clip(gy,-1.6,1.6),np.ones_like(gx)],-1);nm/=np.linalg.norm(nm,axis=-1,keepdims=True)
    if spec.get('resculpt'):
        # Soft local geometric occlusion. Ignore coincident UV seam copies.
        d,ix=cKDTree(pos).query(pos,k=40);v=pos[ix]-pos[:,None,:]
        dot=np.sum(v*nrm[:,None,:],axis=-1)/np.maximum(d,1e-6)
        occ=np.maximum(dot,0.)*np.exp(-d/.065)*(d>.002)
        vao=np.clip(1.-occ.sum(1)*.018,.74,1.).astype(np.float32)
        ar,acov=raster(tuv,tri,vao[:,None],RES);ao=fill(ar[...,0],acov);ao=np.where(acov,ao,1.)
    else:
        ao=bake_ao(pos,tri,tuv);ao=np.asarray(Image.fromarray(ao).resize((RES,RES),Image.BICUBIC));ao=np.clip(ao,0,1)
    col=fill(np.clip(p.col*(.91+.09*ao[...,None]**1.2),0,1),cov);orm=fill(np.stack([ao,np.clip(p.rough,.05,1),np.clip(p.metal,0,1)],-1),cov);nm=fill(nm*.5+.5,cov);nm[~(ndi.distance_transform_edt(~cov)<24)]=[.5,.5,1]
    im=lambda a,r:Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).resize((r,r),Image.LANCZOS)
    tex=[im(col,2048),im(orm,1024),im(nm,1024)]
    # --- hair
    H=None;hs=[]
    NB=normals(V[:n],[f for f in F if max(f)<n]);NB=np.concatenate([NB,np.zeros((len(V)-n,3))]);BF=[f for f in F if max(f)<n]
    for q in spec.get('hair',[]):
        mk=(scalp_mask(P0) if q['on']=='scalp' else beard_mask(P0))*(CH['head']>.5)*(np.arange(len(V))<n);ln,cb=q['style'](P0,NB);hs.append(shells(V,NB,BF,mk,ln*np.ones(len(V)),cb,q.get('layers',14),q['col'],q['tip'],3,P0))
    if hs:
        o=0;t=[]
        for x in hs: t.append(x[4]+o);o+=len(x[0])
        H=[np.concatenate([x[i] for x in hs]) for i in(0,1,2,3)]+[np.concatenate(t),np.concatenate([x[5] for x in hs])]
    write(name,spec,V,pos,nrm,tuv,tri,src,tex,H,kind,mantle(V,spec) if spec.get('mantle') else None)
    print(name,'tris',len(tri),'hair',0 if H is None else len(H[4]),'verts',len(pos),'height',V[:n,2].max().round(2),flush=True)
def mantle(V,spec):
    """Entrance mantle: a shoulder cape draped over the body plus a long cloak hanging behind it."""
    n=13380;b=V[:n];tree=cKDTree(b[:,:2]);yc=-.005;P=[];U=[];S=[];T=[];off=0;JV=joints(V);zn=JV[BONES.index('neck_01')][2];hw=JV[BONES.index('upperarm_l')][0]/.232
    def sheet(X,Uv,src):
        nonlocal off
        a,c=X.shape[:2];i=np.arange(a*c).reshape(a,c);q=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4);P.append(X.reshape(-1,3));U.append(Uv.reshape(-1,2));S.append(src);T.append(np.concatenate([q[:,[0,1,2]],q[:,[0,2,3]]])+off);off+=a*c
    na,nr=72,14;th=np.linspace(-2.62,2.62,na);r=np.linspace(0,1,nr) # angle from straight back; the gap is at the chest
    ex=lambda t:hw*np.hypot(.365*np.sin(t),np.where(np.cos(t)>0,.205,.150)*np.cos(t))
    A,Rr=np.meshgrid(th,r,indexing='ij');rho=.085*hw+(ex(A)-.085*hw)*Rr;x=rho*np.sin(A);y=yc+rho*np.cos(A);z=np.zeros_like(x);body=b[:,2]<zn+.02
    tb=cKDTree(b[body][:,:2]);bz=b[body][:,2]
    for i in np.ndindex(x.shape):
        k=tb.query_ball_point([x[i],y[i]],.030);z[i]=bz[k].max() if k else np.nan
    for i in range(na):
        c=z[i];ok=~np.isnan(c);z[i]=np.interp(r,r[ok],c[ok]) if ok.any() else zn-.1
    floor=zn-.035-.21*hw*Rr**1.7*np.where(np.cos(A)>0,1,.8);z=np.maximum(z,floor);raw=z;z=np.maximum(ndi.gaussian_filter(z,(2.2,1.3)),raw-.006);z=np.minimum(z,zn+.01);z=ndi.gaussian_filter(z,(1.2,.8))+.036-.030*Rr**3;w=1+.02*np.sin(A*11)*Rr;x*=w;y=yc+(y-yc)*w
    X=np.stack([x,y,z],-1);near=cKDTree(b[body]);ids=np.nonzero(body)[0][near.query(X.reshape(-1,3))[1]];sheet(X,np.stack([(A+2.62)/5.24,1-Rr*.333],-1),WT[ids])
    nh,nv=64,30;t2=np.linspace(-1.75,1.75,nh);v=np.linspace(0,1,nv);A,Vv=np.meshgrid(t2,v,indexing='ij');top=zn-.095;zz=top*(1-Vv)+.05*Vv;torso=b[CH['arm'][:n]<.2]
    prof=np.interp(zz,np.linspace(0,top,24),[np.max(torso[np.abs(torso[:,2]-q)<.05][:,1],initial=.10) for q in np.linspace(0,top,24)]);prof=np.maximum(prof,.13);back=np.maximum(prof+.045,.17+.27*Vv);sidew=.27+.17*Vv
    fold=.026*np.sin(A*8.5+.6)*ss(.05,.7,Vv)+.012*np.sin(A*19)*ss(.2,1,Vv);sx=(sidew+fold)*np.sin(A);sy=.0+(back+fold)*np.cos(A)*np.where(np.cos(A)>0,1,.35);X=np.stack([sx,sy,zz],-1)
    wt=np.zeros((nh*nv,len(BONES)),np.float32);ix=lambda q:BONES.index(q);zf=zz.ravel()/top;k=ss(.55,.95,zf);wt[:,ix('spine_03')]=k;wt[:,ix('spine_01')]=(1-k)*ss(.30,.7,zf);low=1-wt.sum(1);side=ss(-.12,.12,sx.ravel());leg=.30*low*ss(.55,.1,zf);wt[:,ix('pelvis')]=low-leg;wt[:,ix('thigh_l')]=leg*side;wt[:,ix('thigh_r')]=leg*(1-side)
    sheet(X,np.stack([(A+1.75)/3.5,.60*(1-Vv)],-1),wt)
    P,U,S,T=[np.concatenate(q) for q in(P,U,S,T)];c=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]);N=np.zeros_like(P)
    for k in range(3):np.add.at(N,T[:,k],c)
    N/=np.maximum(1e-9,np.linalg.norm(N,axis=1,keepdims=True));out=P-np.array([0,yc,1.2])
    if (N*out).sum()<0: N=-N;T=T[:,::-1]
    col,ro,me=spec['mantle'](None);im=lambda a:Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8))
    return P,N,U,T,S,im(col),im(np.stack([np.ones_like(ro),ro,me],-1))
def hairtex(res=256):
    r=np.random.default_rng(3);a=np.zeros((res,res));Y,X=np.mgrid[:res,:res]
    n=900;pts=r.random((n,2))*res;t=cKDTree(np.concatenate([pts+[i*res,j*res] for i in(-1,0,1) for j in(-1,0,1)]));d,_=t.query(np.stack([Y.ravel(),X.ravel()],1));a=(1-np.clip(d/6.4,0,1)).reshape(res,res)**.55
    g=np.full((res,res,4),255,np.uint8);g[...,3]=(a*255).astype(np.uint8);v=(r.random((res,res))*60+195);g[...,:3]=ndi.gaussian_filter(v,(3,.6),mode='wrap')[...,None];return Image.fromarray(g)
class GLB:
    def __init__(s): s.b=bytearray();s.j=dict(asset=dict(version='2.0',generator='Ringside Ramp character builder'),scene=0,scenes=[dict(nodes=[])],nodes=[],meshes=[],skins=[],materials=[],textures=[],images=[],samplers=[dict(magFilter=9729,minFilter=9987,wrapS=10497,wrapT=10497)],accessors=[],bufferViews=[],buffers=[])
    def view(s,d,target=None):
        while len(s.b)%4:s.b.append(0)
        v=dict(buffer=0,byteOffset=len(s.b),byteLength=len(d));target and v.update(target=target);s.b+=d;s.j['bufferViews'].append(v);return len(s.j['bufferViews'])-1
    def acc(s,a,ty,target=None,norm=False):
        ct={np.dtype('float32'):5126,np.dtype('uint32'):5125,np.dtype('uint16'):5123,np.dtype('uint8'):5121}[a.dtype];x=dict(bufferView=s.view(a.tobytes(),target),componentType=ct,count=len(a),type=ty)
        if norm:x['normalized']=True
        if ty=='VEC3' and ct==5126 or ty=='SCALAR' and ct==5126:x['min']=np.atleast_1d(a.min(0)).tolist();x['max']=np.atleast_1d(a.max(0)).tolist()
        s.j['accessors'].append(x);return len(s.j['accessors'])-1
    def tex(s,im,fmt='JPEG',q=88):
        f=io.BytesIO();im.convert('RGB' if fmt=='JPEG' else 'RGBA').save(f,fmt,**(dict(quality=q,subsampling=0) if fmt=='JPEG' else {}));s.j['images'].append(dict(bufferView=s.view(f.getvalue()),mimeType='image/'+fmt.lower()));s.j['textures'].append(dict(source=len(s.j['images'])-1,sampler=0));return len(s.j['textures'])-1
    def save(s,path):
        while len(s.b)%4:s.b.append(0)
        s.j['buffers']=[dict(byteLength=len(s.b))];s.j={k:v for k,v in s.j.items() if v!=[]};j=json.dumps(s.j,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
        open(path,'wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(s.b))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(s.b),0x004E4942)+bytes(s.b))
YUP=np.array([[1,0,0],[0,0,1],[0,-1,0]],np.float32) # z-up facing -y -> y-up facing +z
def write(name,spec,V,pos,nrm,uv,tri,src,tex,H,kind,M=None):
    g=GLB();J=joints(V)@YUP.T;f=lambda a:np.ascontiguousarray(a,np.float32)
    for i,b in enumerate(BONES): g.j['nodes'].append(dict(name=b,translation=(J[i]-(J[PAR[i]] if PAR[i]>=0 else 0)).tolist()))
    for i in range(len(BONES)):
        c=[k for k in range(len(BONES)) if PAR[k]==i]
        if c:g.j['nodes'][i]['children']=c
    ib=np.repeat(np.eye(4,dtype=np.float32)[None],len(BONES),0);ib[:,3,:3]=-J;g.j['skins']=[dict(joints=list(range(len(BONES))),inverseBindMatrices=g.acc(f(ib.reshape(-1,16)),'MAT4'),skeleton=0)]
    def skin(src):
        w=WT[src] if src.ndim==1 else src;o=np.argsort(-w,1)[:,:4];v=np.take_along_axis(w,o,1);v/=v.sum(1,keepdims=True);v=np.round(v*255);v[:,0]+=255-v.sum(1);return o.astype(np.uint8),v.astype(np.uint8)
    def prim(P,Nn,U,T,s,mat,C=None):
        j,w=skin(s);a=dict(POSITION=g.acc(f(P@YUP.T),'VEC3',34962),NORMAL=g.acc(f(Nn@YUP.T),'VEC3',34962),TEXCOORD_0=g.acc(f(np.stack([U[:,0],1-U[:,1]],1)),'VEC2',34962),JOINTS_0=g.acc(j,'VEC4',34962),WEIGHTS_0=g.acc(w,'VEC4',34962,True))
        if C is not None:a['COLOR_0']=g.acc(f(C),'VEC4',34962)
        return dict(attributes=a,indices=g.acc(T.astype(np.uint32).ravel(),'SCALAR',34963),material=mat)
    c,o,m=[g.tex(t,q=q) for t,q in zip(tex,(88,85,90))]
    g.j['materials']=[dict(name=name,pbrMetallicRoughness=dict(baseColorTexture=dict(index=c),metallicRoughnessTexture=dict(index=o)),occlusionTexture=dict(index=o),normalTexture=dict(index=m))];bl=(kind[tri[:,0]]==3);P=[prim(pos,nrm,uv,tri[~bl],src,0)]
    if bl.any():
        u,inv=np.unique(tri[bl],return_inverse=True);g.j['materials'].append(dict(g.j['materials'][0],name='belt'));P.append(prim(pos[u],nrm[u],uv[u],inv.reshape(-1,3),src[u],1))
    if M is not None:
        c,o=g.tex(M[5]),g.tex(M[6]);g.j['materials'].append(dict(name='mantle',doubleSided=True,pbrMetallicRoughness=dict(baseColorTexture=dict(index=c),metallicRoughnessTexture=dict(index=o))));P.append(prim(M[0],M[1],M[2],M[3],M[4],len(g.j['materials'])-1))
    if H is not None:
        h=g.tex(hairtex(),'PNG');g.j['materials'].append(dict(name='hair',alphaMode='MASK',alphaCutoff=.5,pbrMetallicRoughness=dict(baseColorTexture=dict(index=h),metallicFactor=0,roughnessFactor=.55)));P.append(prim(H[0],H[1],H[2],H[4],H[5],len(g.j['materials'])-1,H[3]))
    g.j['meshes']=[dict(name=name,primitives=P)];g.j['nodes'].append(dict(name='mesh',mesh=0,skin=0));g.j['scenes'][0]['nodes']=[0,len(BONES)];g.save(f'out/{name}.glb')
    json.dump(dict(joints={b:J[i].tolist() for i,b in enumerate(BONES)},parent=PAR),open(f'out/{name}.json','w'))
