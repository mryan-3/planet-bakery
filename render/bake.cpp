// Renders one planet cake, or a ride from rides/, to a see-through image: <program> out.pam width samples detail
// The width is for an Earth-sized picture; Saturn comes out wider, at the same scale.
#include "cake.h"
#include "mesh.h"
#include <chrono>
#include <cstring>
extern "C"{typedef void*OD;typedef void*OF_;OD oidnNewDevice(int);void oidnCommitDevice(OD);OF_ oidnNewFilter(OD,const char*);void oidnSetSharedFilterImage(OF_,const char*,void*,int,size_t,size_t,size_t,size_t,size_t);void oidnSetFilterBool(OF_,const char*,bool);void oidnCommitFilter(OF_);void oidnExecuteFilter(OF_);int oidnGetDeviceError(OD,const char**);}
// ---- the studio: soft boxes around the cake ----
float boxLight(V d,V at,float w,float h,float soft){V c=norm(at),u=norm(cross(V(0,1,.01f),c)),v=cross(c,u);float t=dot(d,c);if(t<=0)return 0;float a=fabsf(dot(d,u)/t),b=fabsf(dot(d,v)/t);return sstep(w,w-soft,a)*sstep(h,h-soft,b);}
const M3 LEAN=rotZ(cfg::TILT); // the camera leans, and the lights lean with it, so only the cake looks tilted
V env(V d){d=LEAN*d;V c=mix(V(.20f,.16f,.13f),V(.30f,.33f,.40f),d.y*.5f+.5f);
  c=c+V(1,.95f,.87f)*21.f*boxLight(d,V(.50f,.80f,.80f),.27f,.21f,.05f);
  c=c+V(.95f,.98f,1)*3.0f*boxLight(d,V(-.25f,1,-.15f),.8f,.5f,.2f);
  c=c+V(.88f,.95f,1)*5.5f*boxLight(d,V(-1,.35f,.35f),.16f,.75f,.07f);
  c=c+V(1,.90f,.75f)*9.f*boxLight(d,V(.75f,.35f,-1),.40f,.60f,.12f);
  c=c+V(1,.94f,.86f)*1.3f*boxLight(d,V(.15f,-.05f,1),.55f,.30f,.25f); // gentle front fill
  c=c+V(1,.97f,.93f)*7.f*boxLight(d,V(.30f,-.80f,.55f),.40f,.09f,.05f); // low strip, for the shine on the glaze
#ifdef SUN
  c=c+V(1,.96f,.88f)*6.5f*boxLight(d,V(.45f,.75f,1.1f),.55f,.40f,.2f); // it is the Sun, after all
#endif
  return c;}
const int EW=512,EH=256;std::vector<float> eM,eC;float eSum;
void envInit(){eC.resize(EW*EH);eM.resize(EH);float tot=0;for(int y=0;y<EH;y++){float th=(y+.5f)/EH*PI,s=0;for(int x=0;x<EW;x++){float ph=(x+.5f)/EW*2*PI;V c=env(V(sinf(th)*sinf(ph),cosf(th),sinf(th)*cosf(ph)));s+=(c.x+c.y+c.z)/3*sinf(th);eC[y*EW+x]=s;}tot+=s;eM[y]=tot;}eSum=tot;}
float envPdf(V d){float th=acosf(clampf(d.y,-1,1)),ph=atan2f(d.x,d.z);if(ph<0)ph+=2*PI;int y=std::min(EH-1,int(th/PI*EH)),x=std::min(EW-1,int(ph/(2*PI)*EW));float w=eC[y*EW+x]-(x?eC[y*EW+x-1]:0);return w/eSum*EW*EH/(2*PI*PI*std::max(1e-4f,sinf(th)));}
V envSample(Rng&g){int y=std::lower_bound(eM.begin(),eM.end(),g.f()*eSum)-eM.begin();y=std::min(y,EH-1);auto b=eC.begin()+y*EW;int x=std::min(EW-1,int(std::lower_bound(b,b+EW,g.f()*b[EW-1])-b));float th=(y+g.f())/EH*PI,ph=(x+g.f())/EW*2*PI;return V(sinf(th)*sinf(ph),cosf(th),sinf(th)*cosf(ph));}
// ---- surfaces ----
void basis(V n,V&t,V&b){t=norm(fabsf(n.x)>.7f?cross(V(0,1,0),n):cross(V(1,0,0),n));b=cross(n,t);}
V cosDir(V n,Rng&g){V t,b;basis(n,t,b);float r=sqrtf(g.f()),p=2*PI*g.f();float x=r*cosf(p),y=r*sinf(p);return norm(t*x+b*y+n*sqrtf(std::max(0.f,1-r*r)));}
float schlick(float c){return .04f+.96f*powf(clampf(1-c,0,1),5);}
float D(float nh,float a){float a2=a*a,q=nh*nh*(a2-1)+1;return a2/(PI*q*q);}
float G1(float c,float a){float a2=a*a;return 2*c/(c+sqrtf(a2+(1-a2)*c*c));}
float dielectric(float c,float eta){float s2=eta*eta*(1-c*c);if(s2>=1)return 1;float ct=sqrtf(1-s2);float a=(eta*c-ct)/(eta*c+ct),b=(c-eta*ct)/(c+eta*ct);return .5f*(a*a+b*b);}
struct Bs{V n,wo,dif;float a,sp,ps;V f(V wi,float&pdf)const{float ni=dot(n,wi),no=std::max(1e-3f,dot(n,wo));if(ni<=0){pdf=0;return V();}V h=norm(wi+wo);float nh=std::max(0.f,dot(n,h)),oh=std::max(1e-4f,dot(wo,h)),d=D(nh,a);float F=std::min(1.f,sp*schlick(oh));
    pdf=(1-ps)*ni/PI+ps*d*nh/(4*oh);return dif*((1-F)*ni/PI)+V(F*d*G1(ni,a)*G1(no,a)/(4*no));}};
inline V soakIn(int m,V p){return m==CARAMEL?soak(p):V(1.5f,7.f,24.f);} // what the filling or sugar glass soaks up...
inline float cloudy(int m){return m==CARAMEL?SS:3.f;}                      // ...and how cloudy it is
V albedoInv(V A){auto f=[](float a){return 1-expf(-5.09406f*a+2.61188f*a*a-4.31805f*a*a*a);};return {f(A.x),f(A.y),f(A.z)};}
struct Out{V c,alb,nor;float a=0;};
Out path(V o,V d,Rng&g){Out R;V T(1),L;int med=-1;bool spec=true;float lastPdf=0;bool first=true;
  for(int b=0;b<72;b++){Hit h;bool hit=trace(o,d,1e9f,h);
    if(med>=0){if(!hit)med=-1;else{V SA=soakIn(med,o);float s=-logf(1-g.f())/cloudy(med);if(s<h.t){T=T*V(expf(-SA.x*s),expf(-SA.y*s),expf(-SA.z*s));o=o+d*s;d=g.dir();spec=true;float q=maxc(T);if(q<.3f){if(g.f()>q/.3f)break;T=T*(.3f/q);}continue;}
      T=T*V(expf(-SA.x*h.t),expf(-SA.y*h.t),expf(-SA.z*h.t));}}
    if(!hit){if(b==0)break;V e=env(d);float w=1;if(!spec){float pe=envPdf(d);w=lastPdf*lastPdf/(lastPdf*lastPdf+pe*pe);}V k=T*e*w;float m=maxc(k);L=L+(b>1&&m>8?k*(8/m):k);break;}
    if(b==0)R.a=1;
    const Tri&t=tris[h.id];V p=o+d*h.t,ng=norm(cross(t.e1,t.e2));V n=norm(t.n0*(1-h.u-h.v)+t.n1*h.u+t.n2*h.v);if(dot(ng,n)<0)ng=-ng;
    if(t.mat==CARAMEL||t.mat==SUGAR&&(t.xf&2)){bool in=dot(d,ng)<0;V nn=in?n:-n;if(dot(d,nn)>-1e-3f)nn=in?ng:-ng;float eta=in?1/1.46f:1.46f,c=std::min(1.f,-dot(d,nn));float F=dielectric(c,eta);if(first){R.alb=t.mat==CARAMEL?LIQUID:V(.9f,.75f,.5f);R.nor=n;first=false;}
      if(g.f()<F){d=norm(d+nn*(2*c));if(dot(d,in?ng:-ng)<=0)d=norm(d-(in?ng:-ng)*(2*dot(d,in?ng:-ng)));}else{float ct=sqrtf(std::max(0.f,1-eta*eta*(1-c*c)));d=norm(d*eta+nn*(eta*c-ct));med=in?t.mat:-1;}
      o=p+d*2e-5f;spec=true;continue;}
    if(dot(ng,d)>0){ng=-ng;n=-n;}
    bool sl=t.xf&1;V pl=sl?worldToSlice(p):p,nl=sl?cfg::SLICE_ROT.tmul(n):n;Look k=look(t.mat,pl,nl,t.xf>>2);n=sl?cfg::SLICE_ROT*nl:nl;V wo=-d;if(dot(n,wo)<.02f)n=norm(n+wo*(.03f-dot(n,wo)));
    if(first){R.alb=k.col;R.nor=n;first=false;}
    Bs B{n,wo,k.col,std::max(.002f,k.rough*k.rough),k.spec,0};float F=std::min(1.f,k.spec*schlick(dot(n,wo)));float lum=maxc(k.col);B.ps=clampf(F/(F+(1-F)*lum),.08f,.9f);if(k.spec<=0)B.ps=0;
    V q=p+ng*3e-5f;
    if(k.mfp>0&&g.f()>B.ps){ // light bleeds through crumb and cream
      V al=albedoInv(k.col);T=T*((1-F)/(1-B.ps));V x=p-ng*3e-5f,w=cosDir(-ng,g);bool ok=false;V nx;
      for(int s=0;s<96;s++){float l=-logf(1-g.f())*k.mfp;Hit e;if(trace(x,w,l,e)){const Tri&u=tris[e.id];x=x+w*e.t;nx=norm(cross(u.e1,u.e2));if(dot(nx,w)<0)nx=-nx;ok=true;break;}x=x+w*l;w=g.dir();T=T*al;float m=maxc(T);if(m<.05f){if(g.f()>m/.05f)break;T=T*(.05f/m);}}
      if(!ok)break;q=x+nx*3e-5f;V wi=envSample(g);float c=dot(wi,nx);Hit e;if(c>0&&!trace(q,wi,1e9f,e,true)){float pe=envPdf(wi),pb=c/PI;L=L+T*env(wi)*(c/PI/pe*(pe*pe/(pe*pe+pb*pb)));}
      d=cosDir(nx,g);lastPdf=std::max(1e-6f,dot(d,nx)/PI);o=q;spec=false;}
    else{float gate=1;Bs S=B;if(k.mfp>0){S.dif=V();S.ps=1;gate=1/B.ps;}
      V wi=envSample(g);float pb;V f=S.f(wi,pb);Hit e;if(maxc(f)>0&&dot(wi,ng)>0&&!trace(q,wi,1e9f,e,true)){float pe=envPdf(wi);L=L+T*f*env(wi)*(gate/pe*(pe*pe/(pe*pe+pb*pb)));}
      if(g.f()<S.ps){V tt,bb;basis(n,tt,bb);float u=g.f(),ph=2*PI*g.f(),a2=S.a*S.a,c=sqrtf((1-u)/(1+(a2-1)*u)),s=sqrtf(std::max(0.f,1-c*c));V m=norm(tt*(s*cosf(ph))+bb*(s*sinf(ph))+n*c);d=norm(m*(2*dot(wo,m))-wo);}else d=cosDir(n,g);
      if(dot(d,ng)<=0)break;f=S.f(d,pb);if(pb<=0)break;T=T*f*(gate/pb);lastPdf=pb;o=q;spec=false;}
    if(b>3){float m=std::min(.96f,maxc(T));if(g.f()>m)break;T=T/m;}}
  R.c=L;return R;}
V tone(V c){float x=std::min(c.x,std::min(c.y,c.z)),o=x<.08f?x-6.25f*x*x:.04f;c=c-V(o);float p=maxc(c);const float s=.76f,ds=.15f;if(p<s)return c;float d=1-s,np=1-d*d/(p+d-s);c=c*(np/p);float g=1-1/(ds*(p-np)+1);return mix(c,V(np),g);} // Khronos neutral
int main(int ac,char**av){const char*out=ac>1?av[1]:"o.pam";int W=ac>2?atoi(av[2]):480,N=ac>3?atoi(av[3]):32;float h=ac>4?atof(av[4]):.012f;std::string shot=ac>5?av[5]:"";onlySlice=shot=="slice";bool close=shot=="close";int H=W*10/11;if(!onlySlice&&!close)W=W*cfg::HW/1.70f;
  auto t0=std::chrono::steady_clock::now();auto say=[&](const char*s){fprintf(stderr,"[%5.1fs] %s\n",std::chrono::duration<float>(std::chrono::steady_clock::now()-t0).count(),s);};
  load();setup();envInit();say("recipe ready");
#ifdef SUN
  H=W;addMesh("pastry",pastry,V(-1.12f,-1.12f,-.2f),V(1.12f,1.12f,.2f),h,CRUMB);addMesh("curd",curd,V(-.95f,-.95f,-.13f),V(.95f,.95f,.07f),h,CARAMEL);addMesh("meringue",meringue,V(-1.12f,-1.12f,-.12f),V(1.12f,1.12f,.36f),h,CREAM);
#elif defined(RIDE)
  rideMeshes(h);
#else
  if(!onlySlice)addMesh("cake",[](V p){return cakeSolid(p,false);},V(-1.09f),V(1.09f),h,CAKE);
  addMesh("slice",[](V p){return cakeSolid(p,true);},V(-.35f,-.1f,-.3f),V(1.09f,1.09f,1.09f),h,CAKE,1,&cfg::SLICE_ROT,cfg::SLICE_AT);
  addMesh("caramel",caramelD,V(-.75f,-.85f,-.75f),V(1.75f,1.75f,1.45f),h*1.1f,CARAMEL);
  if(!onlySlice){addMesh("toffee",toffeeD,cfg::TOFFEE_AT-V(cfg::CORE+.03f),cfg::TOFFEE_AT+V(cfg::CORE+.03f),h*.7f,TOFFEE);if(puffs.size())addMesh("cream",creamD,V(-1.15f),V(1.15f),h,CREAM);
  Rng g(77);for(int i=0,n=0;n<230&&i<9000;i++){V d=norm(V(.55f,.62f,.42f)+g.dir()*.85f);V p=V(.30f,.25f,.25f)+d*(.35f+1.45f*powf(g.f(),.8f));float s=.007f+.034f*powf(g.f(),3.2f);if(p.y<-.35f)continue;if(cakeSolid(p,false)<s*1.5f||cakeSolid(worldToSlice(p),true)<s*1.5f||caramelD(p)<s*1.3f)continue;
    float u=g.f();if(u<.48f)addBit(p,V(s,s*g.r(.6f,1),s*g.r(.6f,1)),CRUMB,g);else if(u<.80f)addBit(p,V(s*1.5f,s*.32f,s*g.r(.7f,1.2f)),SHARD,g);else addBit(p,V(s*.7f,s*.5f,s*.6f),NUT,g);n++;}
  loose([&](V p,V s,int m,bool glass,const M3*lie){addBit(p,s,m,g,lie,glass?2:0,m==SUGAR?1:3);});}
#endif
  buildBVH();fprintf(stderr,"%zu triangles\n",tris.size());say("meshed");
  std::vector<float> C(W*H*3),A(W*H*3),NN(W*H*3),al(W*H),O(W*H*3);
  V at=onlySlice?V(1.54f,.68f,.2f):close?V(.42f,.24f,0):cfg::AT,cam=at+norm(cfg::HW<1.2f?V(0,0,1):V(-.06f,.36f,1))*9.f;V f=norm(at-cam),r=norm(cross(f,V(0,1,0))),u=cross(r,f);{float t=cfg::TILT*PI/180;V a=r*cosf(t)-u*sinf(t);u=r*sinf(t)+u*cosf(t);r=a;}float hw=onlySlice?.92f:close?.88f:cfg::HW;
  parallel(H,[&](int y){for(int x=0;x<W;x++){V c,a,n;float q=0;Rng g(uint64_t(y)*W+x+1);for(int s=0;s<N;s++){float X=((x+g.f())/W*2-1)*hw,Y=-((y+g.f())/H*2-1)*hw*H/W;V foc=at+r*X+u*Y-f*.75f*1.f;foc=cam+norm(at+r*X+u*Y-cam)*(8.35f);float lr=.045f*sqrtf(g.f()),lp=2*PI*g.f();V o=cam+r*(lr*cosf(lp))+u*(lr*sinf(lp));Out e=path(o,norm(foc-o),g);
      if(!(e.c.x+e.c.y+e.c.z<1e9f))continue;c=c+e.c;a=a+e.alb;n=n+e.nor;q+=e.a;}int i=y*W+x;c=c/N;a=a/N;n=n/N;al[i]=q/N;memcpy(&C[i*3],&c,12);memcpy(&A[i*3],&a,12);memcpy(&NN[i*3],&n,12);}});say("rendered");
  OD dv=oidnNewDevice(1);oidnCommitDevice(dv);OF_ fl=oidnNewFilter(dv,"RT");oidnSetSharedFilterImage(fl,"color",C.data(),3,W,H,0,0,0);oidnSetSharedFilterImage(fl,"albedo",A.data(),3,W,H,0,0,0);oidnSetSharedFilterImage(fl,"normal",NN.data(),3,W,H,0,0,0);oidnSetSharedFilterImage(fl,"output",O.data(),3,W,H,0,0,0);oidnSetFilterBool(fl,"hdr",true);oidnCommitFilter(fl);oidnExecuteFilter(fl);const char*er;if(oidnGetDeviceError(dv,&er)){fprintf(stderr,"denoise failed: %s\n",er);return 1;}
  FILE*fp=fopen(out,"wb");fprintf(fp,"P7\nWIDTH %d\nHEIGHT %d\nDEPTH 4\nMAXVAL 255\nTUPLTYPE RGB_ALPHA\nENDHDR\n",W,H);auto s8=[](float v){v=clampf(v,0,1);v=v<.0031308f?12.92f*v:1.055f*powf(v,1/2.4f)-.055f;return uint8_t(v*255+.5f);};
  for(int i=0;i<W*H;i++){float a=al[i];V c(O[i*3],O[i*3+1],O[i*3+2]);c=a>0?tone(c/std::max(a,.02f)*1.0f):V();uint8_t b[4]={s8(c.x),s8(c.y),s8(c.z),uint8_t(a*255+.5f)};fwrite(b,1,4,fp);}fclose(fp);say("done");}
