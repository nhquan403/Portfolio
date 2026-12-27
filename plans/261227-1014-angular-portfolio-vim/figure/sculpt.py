import numpy as np, json, base64, sys
from skimage.measure import marching_cubes
import fast_simplification as fs
V=lambda *a:np.array(a,float)
ln=lambda q:np.sqrt((q*q).sum(-1))
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def ell(p,c,r,rz=0):
    q=p-V(*c)
    if rz: c_,s_=np.cos(rz),np.sin(rz); q=np.stack([q[...,0]*c_+q[...,1]*s_,-q[...,0]*s_+q[...,1]*c_,q[...,2]],-1)
    r=V(*r); a=ln(q/r); b=ln(q/r**2); return a*(a-1)/np.maximum(b,1e-6)
def cap(p,a,b,ra,rb=None):
    rb=ra if rb is None else rb; a=V(*a);b=V(*b);d=b-a; t=np.clip(((p-a)@d)/(d@d),0,1); return ln(p-a-t[...,None]*d)-(ra+(rb-ra)*t)
def tube(p,pts,rs,m=7,g=.085,n=90):
    # swept lock with grooves that run along its length
    from scipy.interpolate import CubicSpline,PchipInterpolator
    from scipy.spatial import cKDTree
    u=np.linspace(0,1,len(pts)); C=CubicSpline(u,np.array(pts,float)); t=np.linspace(0,1,n); c=C(t); T=C(t,1); T/=ln(T)[:,None]; R=PchipInterpolator(u,rs)(t)
    q=p.reshape(-1,3); _,k=cKDTree(c).query(q); k=np.clip(k,0,n-1); w=((q-c[k])*T[k]).sum(-1); dt=np.clip(w/np.maximum(ln(C(t,1))[k],1e-6),-1/(n-1),1/(n-1)); tt=np.clip(t[k]+dt,0,1)
    v=q-C(tt); tg=C(tt,1); tg/=ln(tg)[:,None]; rr=PchipInterpolator(u,rs)(tt); side=np.cross(tg,V(0,0,1)); side/=np.maximum(ln(side),1e-6)[:,None]; up=np.cross(side,tg)
    a=np.arctan2((v*side).sum(-1),(v*up).sum(-1)); return (ln(v)-rr*(1-g*(.5-.5*np.cos(a*m+tt*1.2))**3)).reshape(p.shape[:-1])
# ---- head
def cran(p):
    d=smin(ell(p,(0,.16,-.06),(.88,.84,.88)),ell(p,(0,-.29,.08),(.775,.64,.74)),.3)
    return smin(d,ell(p,(0,-.74,.36),(.3,.16,.26)),.3)
def head(p):
    d=cran(p); x=np.abs(p[...,0]); m=np.stack([x,p[...,1],p[...,2]],-1)
    e=ell(m,(.93,-.1,-.05),(.13,.23,.17)); e=smax(e,-ell(m,(1.05,-.08,.05),(.07,.14,.1)),.05); d=smin(d,e,.06)
    d=smin(d,ell(p,(0,-.2,.86),(.085,.075,.1)),.1)
    return smin(d,cap(p,(0,-.6,-.12),(0,-1.2,-.06),.27,.17),.12)
def bowl(p):
    # rough shape of the fringe cut, only used to shade what lies under it
    a=np.abs(np.arctan2(p[...,0],p[...,2])); h=.27-.3*ss(.8,1.5,a)-.45*ss(1.8,2.6,a); return smax(cran(p)-.12,(h-p[...,1])*.8,.05)
def hair(p):
    # the short layer under it: sideburns and nape
    a=np.abs(np.arctan2(p[...,0],p[...,2])); h=.45-.62*ss(.98,1.14,a)+.3*ss(1.3,1.42,a)-.66*ss(1.6,2.35,a)
    return smax(cran(p)-.03,(h-p[...,1])*.8,.03)
# ---- shirt
def torso(p):
    q=p.copy(); d=cap(q,(-.32,-.17,-.02),(.32,-.17,-.02),.235)
    d=smin(d,ell(p,(0,-.6,.0),(.485,.78,.385)),.22); d=smin(d,cap(p,(0,.02,-.03),(0,-.2,-.03),.24),.16)
    f=.012*np.sin(p[...,1]*13+p[...,0]*7*np.sign(p[...,0]))*ss(.2,.5,np.abs(p[...,0]))*ss(-.2,-.5,p[...,1])
    return d+f
def shirt(p):
    d=torso(p); pl=smax(smax(d-.022,np.abs(p[...,0])-.075,.02),-p[...,2],.02); d=smin(d,pl,.012)
    d=smax(d,(-1.0+.05*np.cos(p[...,0]*5)-p[...,1]),.04); return smax(d,-cap(p,(0,.0,.0),(0,.6,.02),.235),.03)
def collar(p):
    q=p-V(0,.09,-.01); y=q[...,1]-q[...,2]*-.16; r=np.sqrt(q[...,0]**2+q[...,2]**2)-.285-y*-.12
    d=np.maximum(np.abs(r)-.024,np.abs(y)-.095)-.012
    g=np.abs(q[...,0])-.018-.22*np.maximum(y+.04,0); return smax(d,-smax(g,-q[...,2],.02),.022)
def pants(p):
    m=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); y=m[...,1]
    d=smin(ell(m,(0,-.98,0),(.41,.26,.32)),cap(m,(.2,-1.02,0),(.235,-1.7,0),.205,.172),.07); d=d+.008*np.sin(y*30+m[...,2]*8)*ss(-1.4,-1.55,y)
    d=smax(d,-1.7-y,.02); r_=np.sqrt((m[...,0]-.232)**2+m[...,2]**2); c=ln(np.stack([np.maximum(np.abs(r_-.165)-.012,0),np.maximum(np.abs(y+1.66)-.045,0)],-1))-.02
    return smin(d,c,.012)
def shoe(p):
    m=np.stack([np.abs(p[...,0])-.25,p[...,1]+1.8,p[...,2]],-1); d=smin(ell(m,(0,-.02,.17),(.165,.12,.21)),ell(m,(0,.02,-.04),(.15,.15,.17)),.12)
    return smax(d,-.07-m[...,1],.02)
# ---- arm, hanging down from the shoulder
def sleeve(p):
    y=p[...,1]; d=cap(p,(0,0,0),(0,-.5,0),.185,.165); d=d+.010*np.sin(y*34+p[...,0]*9)*ss(-.22,-.4,y)*ss(-.62,-.52,y)
    d=smax(d,-.58-y,.03); r=np.sqrt(p[...,0]**2+p[...,2]**2); c=ln(np.stack([np.maximum(np.abs(r-.15)-.012,0),np.maximum(np.abs(y+.585)-.05,0)],-1))-.024
    return smin(d,c,.012)
def fore(p):
    d=cap(p,(0,-.45,0),(0,-.99,0),.12,.07); h=ell(p,(0,-1.115,.004),(.096,.125,.052)); d=smin(d,h,.075)
    d=smin(d,ell(p,(.045,-1.09,.022),(.05,.075,.042)),.05)
    for x,l,t,r in((-.07,.125,-.16,.0255),(-.0245,.16,-.05,.0285),(.0225,.168,.03,.029),(.068,.145,.13,.0285)):
        a=(x,-1.185,0); b=(x+np.sin(t)*l*.55,-1.185-l*.55,.012); c=(x+np.sin(t)*l*.85,-1.185-l,.045)
        d=smin(d,np.minimum(cap(p,a,b,r+.002,r),cap(p,b,c,r,r*.86)),.016)
    th=np.minimum(cap(p,(.06,-1.07,.018),(.125,-1.15,.04),.036,.031),cap(p,(.125,-1.15,.04),(.145,-1.225,.06),.031,.026))
    return smin(d,th,.035)
def bake(f,lo,hi,h,keep,occ):
    ax=[np.arange(a,b+h,h) for a,b in zip(lo,hi)]; g=np.stack(np.meshgrid(*ax,indexing='ij'),-1); v=f(g)
    vs,fc,_,_=marching_cubes(v,0,spacing=(h,)*3); vs=vs+V(*lo); vs,fc=fs.simplify(vs.astype(np.float32),fc[:,::-1].astype(np.int32),target_count=keep); vs=vs.astype(float)
    e=.004; N=lambda q:np.stack([f(q+V(e,0,0))-f(q-V(e,0,0)),f(q+V(0,e,0))-f(q-V(0,e,0)),f(q+V(0,0,e))-f(q-V(0,0,e))],-1)
    n=N(vs); n/=np.maximum(ln(n),1e-9)[:,None]; vs-=n*f(vs)[:,None]*.8
    fn=np.cross(vs[fc[:,1]]-vs[fc[:,0]],vs[fc[:,2]]-vs[fc[:,0]]); 
    if (fn*n[fc[:,0]]).sum()<0: fc=fc[:,::-1]
    ao=np.zeros(len(vs)); w=1.
    for i,s in enumerate((.04,.1,.2,.34,.5)): ao+=w*np.clip(s-occ(vs+n*s),0,None)/s; w*=.72
    ao=np.clip(1-ao*.42,.22,1); S=np.abs(vs).max(); b=lambda a:base64.b64encode(a.tobytes()).decode()
    return dict(s=round(S,5),p=b((vs/S*32767).astype('<i2')),n=b((n*127).astype('i1')),a=b((ao*255).astype('u1')),i=b(fc.astype('<u2'))),len(vs)
HS=.77; HY=.93
hd=lambda p:np.minimum(head(p),np.minimum(hair(p),bowl(p))); bodyocc=lambda p:np.minimum(np.minimum(np.minimum(shirt(p),pants(p)),np.minimum(collar(p),shoe(p))),hd((p-V(0,HY,0))/HS)*HS)
headocc=lambda p:np.minimum(hd(p),np.minimum(shirt(p*HS+V(0,HY,0)),collar(p*HS+V(0,HY,0)))/HS)
armocc=lambda p:np.minimum(sleeve(p),fore(p))
out={}
for k,f,lo,hi,h,keep,o in (('head',head,(-1.2,-1.3,-1.1),(1.2,1.2,1.15),.03,9000,headocc),('hair',hair,(-1.2,-.9,-1.2),(1.2,1.6,1.25),.032,5000,headocc),
  ('shirt',shirt,(-.8,-1.4,-.6),(.8,.3,.6),.026,7000,bodyocc),('pants',pants,(-.55,-1.8,-.45),(.55,-.6,.45),.024,5000,bodyocc),('shoe',shoe,(-.5,-2.,-.35),(.5,-1.5,.5),.02,3000,bodyocc),
  ('sleeve',sleeve,(-.26,-.7,-.26),(.26,.24,.26),.017,3800,armocc),('fore',fore,(-.2,-1.45,-.2),(.3,-.3,.2),.0095,7600,armocc)):
    out[k],n=bake(f,lo,hi,h,keep,o); print(k,n)
# where the face actually is, so features lie on the skin
def fz(x,y):
    z=np.linspace(.2,1.2,1200); d=head(np.stack([np.full_like(z,x),np.full_like(z,y),z],-1)); i=np.where(d<0)[0]; return float(z[i[-1]])
line=lambda P:[[round(x,3),round(y,3),round(fz(x,y),4)] for x,y in P]
out['face']=dict(eye=line([(.33,-.1)])[0],brow=line([(.19,.165),(.27,.19),(.35,.196),(.44,.182),(.52,.14)]),smile=line([(-.17,-.41),(-.09,-.455),(0,-.472),(.09,-.455),(.17,-.41)]),mouth=line([(0,-.45)])[0],cheek=line([(.52,-.3)])[0])
out['btn']=[]
for y in (-.08,-.27,-.46,-.65,-.84):
    z=np.linspace(0,.8,800); d=shirt(np.stack([0*z,0*z+y,z],-1)); out['btn'].append([y,round(float(z[np.where(d<0)[0][-1]]),4)])
s=json.dumps(out,separators=(',',':')); open('figure.json','w').write(s); print(len(s)//1024,'KB')
