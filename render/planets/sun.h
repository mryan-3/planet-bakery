#pragma once
// The Sun: a lemon meringue tart seen from above, torched at the tips. It's the oven, not one of the cakes.
#define SUN
namespace cfg{const float CORE=.1f,OUTER=.5f,CHOC=.95f,GLAZE=.98f,LON=0;const V AT(0,0,0);const float HW=1.16f,TILT=0;const V TOFFEE_AT(0,0,0);const float DRIPS[][3]={{0,.1f,.01f}};}
inline void load(){} inline float height(V){return 0;} inline V sponge(float,V){return V(.5f);}
const V CRUST(.5f),BALL(.5f),CRUMBS(.66f,.35f,.115f),SHARDS(.5f),NUT_A(.5f),NUT_B(.5f),LIQUID(.95f,.72f,.10f);
const float PORES=1,SS=90;
inline V soak(V){return V(.01f,4.6f,90.f);}
inline Look outside(V,V&){return {V(.5f),.5f,1,0};}
inline void extras(Rng&){}
template<class F> void loose(F){}
inline float pastry(V p){float r=sqrtf(p.x*p.x+p.y*p.y),a=atan2f(p.y,p.x),w=cosf(a*26+(r-.96f)*16);
  float rim=sqrtf(powf(r-.965f-.022f*w,2)+powf((p.z-.03f)*.9f,2))-(.078f+.017f*w);
  float base=smax(r-.95f,fabsf(p.z+.10f)-.06f,.04f);return smin(rim,base,.05f)+.006f*fbm(p*18,3);}
inline float curd(V p){float r=sqrtf(p.x*p.x+p.y*p.y);return smax(r-.915f,fabsf(p.z+.03f)-.06f+.007f*noise(p*4)+.003f*noise(p*11),.04f);}
struct Kiss{V at,axis;float h,R;};
inline Kiss kiss(int row,float a){const int N[]={24,17};const float D[]={.70f,.49f},H[]={.27f,.19f},W[]={.098f,.078f};float st=2*PI/N[row];int k=(int)roundf((a-row*.1f)/st);k=((k%N[row])+N[row])%N[row];Rng g(k+row*100+7);float t=k*st+row*.1f+g.r(-.03f,.03f);
  V o(cosf(t),sinf(t),0);return {o*D[row]+V(0,0,.02f),norm(o*g.r(.95f,1.15f)+V(0,0,.62f)+V(-o.y,o.x,0)*g.r(-.3f,.3f)),H[row]*g.r(.88f,1.12f),W[row]*g.r(.93f,1.06f)};}
inline float along(const Kiss&k,V p){return dot(p-k.at,k.axis)/k.h;}
inline float kissD(const Kiss&k,V p){V q=p-k.at;float t=dot(q,k.axis)/k.h;V u=norm(cross(k.axis,V(.1f,.2f,1))),v=cross(k.axis,u);float x=dot(q,u),y=dot(q,v);float bend=.018f*sinf(t*5);x-=bend;float r=sqrtf(x*x+y*y),ph=atan2f(y,x);
  float c=clampf(t,0,1),R=k.R*powf(std::max(0.f,1-c),.72f)*(1+.13f*cosf(ph*6+t*9));float body=t<0?sqrtf(r*r+t*t*k.h*k.h)-k.R*(1+.13f*cosf(ph*6)):t>1?sqrtf(r*r+(t-1)*(t-1)*k.h*k.h):r-R;return body*.62f-.004f;}
inline float meringue(V p){float a=atan2f(p.y,p.x);float d=1e9;for(int row=0;row<2;row++)for(int s=-1;s<2;s++)d=smin(d,kissD(kiss(row,a+s*(row?.37f:.262f)),p),.012f);return d+.0025f*fbm(p*30,2);}
inline Look sunLook(int m,V p,V&n){
  if(m==CREAM){float a=atan2f(p.y,p.x),best=1e9,t=0;for(int row=0;row<2;row++)for(int s=-1;s<2;s++){Kiss k=kiss(row,a+s*(row?.37f:.262f));float d=kissD(k,p);if(d<best){best=d;t=along(k,p);}}
    float burn=clampf(sstep(.30f,1.0f,t+.25f*noise(p*14))*1.0f+.35f*sstep(.05f,.5f,fbm(p*10,3)),0,1);V c=mix(V(.94f,.89f,.78f),V(.74f,.40f,.12f),sstep(0,.6f,burn));c=mix(c,V(.22f,.08f,.02f),sstep(.72f,1,burn)*.8f);return {c,.5f,.4f,.025f};}
  float r=sqrtf(p.x*p.x+p.y*p.y);float b=clampf(.5f+.8f*fbm(p*7,3)+(p.z-.05f)*2.5f,0,1);V c=mix(V(.80f,.52f,.20f),V(.50f,.20f,.045f),b);bump(n,p,40,.35f,3);return {c*(r<.9f?.7f:1.f),.5f,.55f,.010f};}
