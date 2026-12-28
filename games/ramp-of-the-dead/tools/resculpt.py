"""Ringside Ramp 2026 character overhaul. Reference: approved seven wrestler concept sheets.
New shape target combinations, body sculpt and material finish; original compatible CC0 rig.
Run from game root: RR_RES=1536 python tools/resculpt.py vex volt gold jack titan phantom king
"""
from bosses import *
# Each silhouette is a separate sculpt; no common body-shape template.
def M(muscle, weight, ideal, height, race='caucasian', **shape):
    return wrestler(muscle,weight,ideal,height,race=race,**shape)
SHAPES={
'vex':M(.83,.05,.85,.30,torso__torso_vshape_incr=.34,torso__torso_muscle_pectoral_incr=.52,torso__torso_muscle_dorsi_incr=.42,arms__XX_upperarm_muscle_incr=.56,arms__XX_upperarm_shoulder_muscle_incr=.48,arms__XX_lowerarm_muscle_incr=.46,legs__XX_upperleg_muscle_incr=.45,legs__XX_lowerleg_muscle_incr=.40,stomach__stomach_tone_incr=.32,neck__neck_scale_horiz_incr=.35,head__head_rectangular=.37,chin__chin_width_incr=.32,chin__chin_prominent_incr=.16,nose__nose_scale_depth_incr=.17),
'volt':M(.71,-.30,.76,.22,torso__torso_vshape_incr=.48,torso__torso_muscle_pectoral_incr=.35,torso__torso_muscle_dorsi_incr=.35,arms__XX_upperarm_muscle_incr=.34,arms__XX_upperarm_shoulder_muscle_incr=.38,arms__XX_lowerarm_muscle_incr=.30,legs__XX_upperleg_muscle_incr=.42,legs__XX_lowerleg_muscle_incr=.28,stomach__stomach_tone_incr=.23,neck__neck_scale_horiz_incr=.16,head__head_oval=.33,head__head_age_decr=.22,chin__chin_width_decr=.20,cheek__XX_cheek_bones_incr=.35,nose__nose_greek_incr=.32,nose__nose_scale_horiz_decr=.20,mouth__mouth_angles_up=.15,forehead__forehead_temple_incr=.18),
'gold':M(.93,.42,.72,.32,'african',torso__torso_vshape_incr=.22,torso__torso_muscle_pectoral_incr=.82,torso__torso_muscle_dorsi_incr=.66,torso__torso_scale_depth_incr=.30,arms__XX_upperarm_muscle_incr=.85,arms__XX_upperarm_shoulder_muscle_incr=.72,arms__XX_lowerarm_muscle_incr=.62,legs__XX_upperleg_muscle_incr=.90,legs__XX_lowerleg_muscle_incr=.47,stomach__stomach_tone_incr=.28,neck__neck_scale_horiz_incr=.55,head__head_square=.48,chin__chin_width_incr=.55,cheek__XX_cheek_volume_incr=.20,nose__nose_width3_incr=.18,mouth__mouth_angles_up=.10,mouth__mouth_lowerlip_volume_incr=.15),
'jack':M(.73,-.45,.55,.30,torso__torso_vshape_incr=.20,torso__torso_muscle_pectoral_incr=.32,arms__XX_upperarm_muscle_incr=.32,arms__XX_lowerarm_muscle_incr=.56,arms__XX_upperarm_shoulder_muscle_incr=.24,legs__XX_upperleg_muscle_incr=.26,stomach__stomach_tone_incr=.29,neck__neck_scale_horiz_incr=.12,head__head_diamond=.43,head__head_age_incr=.25,cheek__XX_cheek_inner_decr=.36,cheek__XX_cheek_bones_incr=.48,chin__chin_prominent_incr=.28,nose__nose_hump_incr=.47,nose__nose_scale_depth_incr=.26,mouth__mouth_angles_down=.22,eyes__XX_eye_bag_incr=.18),
'titan':M(.92,.94,.55,.84,torso__torso_muscle_pectoral_incr=.73,torso__torso_muscle_dorsi_incr=.70,torso__torso_scale_depth_incr=.72,torso__torso_scale_horiz_incr=.35,torso__measure_waist_circ_incr=.77,torso__measure_hips_circ_incr=.30,arms__XX_upperarm_muscle_incr=1.0,arms__XX_upperarm_shoulder_muscle_incr=1.0,arms__XX_lowerarm_muscle_incr=.85,arms__XX_upperarm_scale_depth_incr=.40,legs__XX_upperleg_muscle_incr=.95,legs__XX_lowerleg_muscle_incr=.62,stomach__stomach_pregnant_incr=.46,neck__neck_scale_horiz_incr=1.0,neck__neck_scale_depth_incr=.68,head__head_round=.32,head__head_square=.48,head__head_fat_incr=.42,chin__chin_width_incr=.68,cheek__XX_cheek_volume_incr=.42,nose__nose_scale_horiz_incr=.35,mouth__mouth_angles_down=.20),
'phantom':M(.79,-.12,.85,.42,torso__torso_vshape_incr=.44,torso__torso_muscle_pectoral_incr=.42,torso__torso_muscle_dorsi_incr=.44,arms__XX_upperarm_muscle_incr=.47,arms__XX_upperarm_shoulder_muscle_incr=.46,arms__XX_lowerarm_muscle_incr=.40,legs__XX_upperleg_muscle_incr=.53,legs__XX_lowerleg_muscle_incr=.29,stomach__stomach_tone_incr=.22,neck__neck_scale_horiz_incr=.24,head__head_rectangular=.28,head__head_scale_horiz_decr=.08,chin__chin_width_incr=.18),
'king':M(.95,.43,.70,.72,torso__torso_vshape_incr=.18,torso__torso_muscle_pectoral_incr=.76,torso__torso_muscle_dorsi_incr=.78,torso__torso_scale_depth_incr=.33,arms__XX_upperarm_muscle_incr=.85,arms__XX_upperarm_shoulder_muscle_incr=.77,arms__XX_lowerarm_muscle_incr=.62,legs__XX_upperleg_muscle_incr=.71,legs__XX_lowerleg_muscle_incr=.50,stomach__stomach_tone_incr=.19,neck__neck_scale_horiz_incr=.67,neck__neck_scale_depth_incr=.49,head__head_square=.61,head__head_age_incr=.92,chin__chin_width_incr=.66,chin__chin_prominent_incr=.24,cheek__XX_cheek_inner_decr=.18,nose__nose_hump_incr=.22,nose__nose_scale_depth_incr=.21,mouth__mouth_angles_down=.22,eyes__XX_eye_bag_incr=.25)
}
# Reference height silhouette targets; preserve the original rig scale and reach.
HEIGHT={'vex':2.03,'volt':1.98,'gold':2.04,'jack':1.98,'titan':2.35,'phantom':2.05,'king':2.26}
# New hair silhouettes, notably Volt's textured swept fringe and the King's fuller grey beard.
def volt_crop(P,N):
    z=P[:,2];top=ss(EYE[2]+.02,EYE[2]+.10,z);front=ss(.03,-.10,P[:,1])
    length=.006+.035*top*front+.014*top+.008*top*np.sin(P[:,0]*120+P[:,1]*61)**2
    return length,np.stack([.80*top,.34*top,-.20*top],1)
def king_crop(P,N):
    q=ss(EYE[2]+.02,EYE[2]+.10,P[:,2]);return .006+.019*q,np.stack([-.22*q,.80*q,-.10*q],1)
def king_full_beard(P,N):
    q=ss(EYE[2]-.045,EYE[2]-.13,P[:,2]);return .011+.043*q,np.stack([P[:,0]*-.7*q,-.25*q,-.85*q],1)
def jack_crest(P,N):
    q=np.exp(-(P[:,0]/.036)**4)*ss(EYE[2]+.02,EYE[2]+.08,P[:,2]);return .005+.080*q,np.stack([.55*np.sin(P[:,1]*95)*q,-.28*q,.86*q],1)

# Additional raised seam and costume-panel detail, drawn at physical scale.
def improved_paint(name, original):
    def paint(p):
        original(p)
        P=p.P; z=p.z; a=legc(p); bloodless=p.skin*p.bodym
        if name in ('vex','phantom'):
            ax=p.ax;dz=z-EYE[2];fr=ss(.035,-.018,p.y);eo=np.sqrt(((ax-EYE[0]+.001)/.022)**2+((dz-.15*(ax-EYE[0]))/.012)**2)
            m=headm(P,p.head)*p.bodym*(1-ss(1.08,.88,eo)*fr)
            if name=='vex': m*=1-vex_open(P)
            dark='#16151b' if name=='vex' else '#36204b';trim='#b82b38' if name=='vex' else '#c7c5d0'
            p.lay(m,dark,.47,.04,.0007);p.h+=m*leather(p)
            K=Decal((0,.13,-.16,.14),1400)
            K.poly((0,.055),(.033,.127),(.048,.126),(.013,.039),(0,.012))
            K.poly((.016,.022),(.045,.039),(.095,.086),(.091,.062),(.055,.018),(.025,.010))
            K.poly((.012,-.009),(.039,-.020),(.079,-.009),(.103,.028),(.102,.006),(.082,-.035),(.043,-.043),(.015,-.023))
            K.poly((.057,-.038),(.089,-.027),(.095,-.060),(.070,-.127),(.056,-.132),(.069,-.076))
            if name=='phantom':
                K.poly((0,.134),(.014,.098),(.009,.014),(.006,-.132),(0,-.145))
                K.poly((.030,-.060),(.054,-.087),(.040,-.147),(.024,-.148))
            motif=m*K.at(ax,dz)*fr;p.lay(motif,trim,.34,.35 if name=='phantom' else .10,.0018)
            p.lay(m*np.exp(-((eo-1.18)/.18)**4)*fr,trim,.40,.14,.0012)
        if name in ('vex','volt','phantom'):
            t=(1-p.arm)*(1-p.head)*p.bodym*ss(0,.004,waist(p)-z)
            seam=t*np.exp(-((np.abs(a)-2.5)/.026)**4)
            p.lay(seam,'#261b28' if name=='phantom' else '#172329' if name=='volt' else '#240d13',.56,0,.0015)
            # leather grain, woven stretch inserts, needlework and seam ridges
            p.h+=t*(.00060*(noise(P,.0026,81)-.5)+.00036*np.sin(z*530)*np.sin(a*90))
            p.rough=np.where(t>.5,np.clip(p.rough+.10,.26,.66),p.rough)
        if name=='jack':
            # old scar, not an injury, and canvas utility pockets with stitched borders
            scar=np.exp(-((p.x-.085+.34*(z-1.50))/.0021)**2)*ss(1.39,1.42,z)*ss(1.61,1.58,z)*front(p)*bloodless
            p.lay(scar,'#a77761',.65,0,.0007,True)
            b=p.bodym*(1-p.arm)*ss(.86,.87,z)*ss(1.05,1.04,z)*ss(.63,.67,a)*ss(1.35,1.31,a)
            p.lay(b*np.exp(-((z-.88)/.0035)**4),'#24291e',.8,0,.003)
        if name in ('gold','king'):
            # small raised gold topstitch, not additional decoration over skin
            t=(1-p.arm)*(1-p.head)*p.bodym*ss(0,.004,trunkline(p,1.205,.965,.75))
            edge=t*np.exp(-((waist(p,1.205)-z-.024)/.0032)**4)
            p.lay(edge,'#b58b49',.44,.55,.0012)
        # Subtle skin chroma, fine pores and broad realistic roughness, rather than painted six-pack shadows.
        skin=p.skin*p.bodym
        q=fbm(P,.030,3,90); micro=noise(P,.0018,seed=33)
        p.col*= (1+skin*(.075*(q-.5)+.030*(micro-.5)))[...,None]
        p.rough=np.where(skin>.6,np.clip(.53+.07*(q-.5)+.045*(micro-.5),.42,.65),p.rough)
        p.h+=skin*.00012*(micro-.5)
    return paint
# Final physique pass: sculpt mass, not painted shadows. The approved leaders are
# powerfully built athletes (Volt noticeably leaner than Vex, Gold substantially heavier).
MASS={
 'vex':{'torso/torso-muscle-pectoral-incr':1.05,'torso/torso-muscle-dorsi-incr':.80,'arms/@-upperarm-muscle-incr':1.24,'arms/@-upperarm-shoulder-muscle-incr':1.02,'arms/@-lowerarm-muscle-incr':.95,'legs/@-upperleg-muscle-incr':.85,'neck/neck-scale-horiz-incr':.62,'stomach/stomach-tone-incr':.55},
 'volt':{'torso/torso-muscle-pectoral-incr':.82,'torso/torso-muscle-dorsi-incr':.64,'arms/@-upperarm-muscle-incr':.87,'arms/@-upperarm-shoulder-muscle-incr':.80,'arms/@-lowerarm-muscle-incr':.80,'legs/@-upperleg-muscle-incr':.80,'neck/neck-scale-horiz-incr':.40,'stomach/stomach-tone-incr':.45},
 'gold':{'torso/torso-muscle-pectoral-incr':1.22,'torso/torso-muscle-dorsi-incr':1.0,'arms/@-upperarm-muscle-incr':1.43,'arms/@-upperarm-shoulder-muscle-incr':1.15,'arms/@-lowerarm-muscle-incr':1.05,'legs/@-upperleg-muscle-incr':1.23,'neck/neck-scale-horiz-incr':.87,'stomach/stomach-tone-incr':.46},
 'jack':{'torso/torso-muscle-pectoral-incr':.70,'arms/@-upperarm-muscle-incr':.75,'arms/@-lowerarm-muscle-incr':.91,'arms/@-upperarm-shoulder-muscle-incr':.66,'stomach/stomach-tone-incr':.46},
 'titan':{'torso/torso-muscle-pectoral-incr':1.20,'arms/@-upperarm-muscle-incr':1.45,'arms/@-upperarm-shoulder-muscle-incr':1.45,'arms/@-lowerarm-muscle-incr':1.25,'legs/@-upperleg-muscle-incr':1.25},
 'phantom':{'torso/torso-muscle-pectoral-incr':.89,'torso/torso-muscle-dorsi-incr':.76,'arms/@-upperarm-muscle-incr':.96,'arms/@-upperarm-shoulder-muscle-incr':.90,'arms/@-lowerarm-muscle-incr':.83,'stomach/stomach-tone-incr':.47},
 'king':{'torso/torso-muscle-pectoral-incr':1.13,'torso/torso-muscle-dorsi-incr':1.0,'arms/@-upperarm-muscle-incr':1.23,'arms/@-upperarm-shoulder-muscle-incr':1.12,'arms/@-lowerarm-muscle-incr':.98,'stomach/stomach-tone-incr':.40}}
for name,m in MASS.items(): SHAPES[name].update(m)
for name,mix in SHAPES.items():
    s=SPEC[name];s['mix']=mix;s['height_target']=HEIGHT[name];s['resculpt']=name;s['paint']=improved_paint(name,s['paint'])
SPEC['volt']['hair']=[dict(on='scalp',style=volt_crop,col='#2a1b13',tip='#8b6747',layers=18)]
SPEC['jack']['cresth']=1.30;SPEC['jack']['crestw']=1.05;SPEC['jack']['hair'][0].update(style=jack_crest,layers=22)
SPEC['king']['hair']=[dict(on='scalp',style=king_crop,col='#373638',tip='#9d9b99',layers=14),dict(on='beard',style=king_full_beard,col='#777575',tip='#e0deda',layers=16)]
if __name__=='__main__':
    for name in sys.argv[1:]:
        assert all(os.path.isfile(D+'targets/'+q+'.target.gz') for key in SPEC[name]['mix'] for q in ([key.replace('@','l'),key.replace('@','r')] if '@' in key else [key])), name
        build(name,SPEC[name])
