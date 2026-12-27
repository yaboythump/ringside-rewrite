"""MakeHuman base (CC0) -> shaped body in metres, z up, facing -y, feet at z=0."""
import gzip, json, numpy as np, os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../an/anny/data/mpfb2/')
def obj():
    V=[];T=[];F=[];FT=[]
    for l in open(D+'3dobjs/base.obj'):
        p=l.split()
        if not p: continue
        if p[0]=='v': V.append([float(x) for x in p[1:4]])
        elif p[0]=='vt': T.append([float(x) for x in p[1:3]])
        elif p[0]=='f':
            a=[q.split('/') for q in p[1:]]; F.append([int(q[0])-1 for q in a]); FT.append([int(q[1])-1 for q in a])
    return np.array(V),np.array(T),F,FT
def target(name):
    i=[];d=[]
    for l in gzip.open(D+'targets/'+name+'.target.gz','rt'):
        p=l.split()
        if len(p)==4 and p[0][0]!='#': i.append(int(p[0]));d.append([float(x) for x in p[1:]])
    return np.array(i,int),np.array(d,float).reshape(-1,3)
def shape(mix):
    V,T,F,FT=obj()
    for n,w in mix.items():
        names=[n.replace('@','l'),n.replace('@','r')] if '@' in n else [n]
        for q in names:
            i,d=target(q); V[i]+=w*d
    V=np.stack([V[:,0],-V[:,2],V[:,1]],1)/10
    V[:,2]-=V[:13380,2].min()
    return V,T,F,FT
def wrestler(muscle=1.,weight=0.,ideal=1.,height=.4,race='caucasian',**extra):
    m={}
    def macro(w):
        m[f'macrodetails/{race}-male-young']=1
        ws=[('averageweight',1-abs(weight)),('maxweight' if weight>0 else 'minweight',abs(weight))]
        for wn,wv in ws:
            for mn,mv in(('maxmuscle',muscle),('averagemuscle',1-muscle)):
                k=wv*mv
                if k<=0: continue
                m[f'macrodetails/universal-male-young-{mn}-{wn}']=k
                m[f'macrodetails/height/male-young-{mn}-{wn}-maxheight']=k*height
                m[f'macrodetails/proportions/male-young-{mn}-{wn}-idealproportions']=k*ideal
    macro(0)
    m.update({k.replace('__','/').replace('_','-').replace('XX','@'):v for k,v in extra.items()})
    return m
