#pragma once
// Everything the planets share: the cut, the slice, the filling, the drips. Colours and layers live in planets/*.h.
// Lengths are in planet radii.
#include "vec.h"
#include <cstdio>
#include <string>
enum Mat{CAKE,CARAMEL,TOFFEE,CREAM,CRUMB,SHARD,NUT,SUGAR,TRUFFLE};
namespace cfg{const float AZ0=-14,AZ1=80,SHELF=-.03f; // the slice that is cut out, in degrees from the camera
  const V SLICE_AT(.98f,.50f,.22f);const M3 SLICE_ROT=mul(rotZ(-13),mul(rotX(10),rotY(56)));}
struct Look{V col;float rough,spec,mfp;}; // mfp = how far light bleeds inside, 0 = none
inline void bump(V&n,V p,float f,float a,int o){V q=p*f;float e=.35f,b=fbm(q,o);V g(fbm(q+V(e,0,0),o)-b,fbm(q+V(0,e,0),o)-b,fbm(q+V(0,0,e),o)-b);g=g-n*dot(g,n);n=norm(n-g*(a/e));}
inline V azdir(float d){return {(float)sin(d*PI/180),0,(float)cos(d*PI/180)};}
// depth inside the cut-out wedge, + inside it
inline float wedge(V p){float wob=.007f*noise(p*4.3f)+.003f*noise(p*13);V a=azdir(cfg::AZ0+90),b=azdir(cfg::AZ1-90);
  return smin(smin(dot(p,a),dot(p,b),.03f),p.y-cfg::SHELF,.03f)+wob;}
inline std::vector<std::pair<V,float>> puffs;
inline V onGlobeAt(float lat,float az,float r){float a=lat*PI/180,b=az*PI/180;return V(cosf(a)*sinf(b),sinf(a),cosf(a)*cosf(b))*r;}
#define onGlobe(la,lo,r) onGlobeAt(la,(lo)-cfg::LON,r)
#include PLANET
inline float cakeSolid(V p,bool slice){float r=len(p),R=1;if(r>.9f)R+=height(p);
  float d=r-R,w=wedge(p);
  d=smax(d,slice?.02f-w:w,.014f);
  d=smax(d,cfg::OUTER-.004f-r+.006f*noise(p*9),.012f);
  if(d>-.06f&&d<.05f&&r<cfg::CHOC+.004f){float k=sstep(cfg::CHOC+.002f,cfg::CHOC-.012f,r);
    float por=std::min(std::min(bubbles(p,.100f*PORES,.12f,.34f,.8f),bubbles(p+V(3.1f),.041f*PORES,.14f,.40f,.8f)),bubbles(p+V(7.7f),.019f,.18f,.42f,.7f));
    d=smax(d,-por-(1-k)*.05f,.004f);d+=k*(.0035f*fbm(p*46,3));}
  return d;}
struct Cap{V a,b;float ra,rb;};
inline std::vector<Cap> caps; inline std::vector<std::pair<V,V>> drops; // centre+radius.x, stretch dir
inline float capD(V p,const Cap&c){V ab=c.b-c.a;float t=clampf(dot(p-c.a,ab)/std::max(1e-9f,dot(ab,ab)),0,1);return len(p-c.a-ab*t)-mixf(c.ra,c.rb,t);}
inline V sliceToWorld(V p){return cfg::SLICE_ROT*p+cfg::SLICE_AT;} inline V worldToSlice(V p){return cfg::SLICE_ROT.tmul(p-cfg::SLICE_AT);}
inline bool onlySlice=false; // bake just the cut slice, for the box
inline float caramelD(V p){using namespace cfg;float r=len(p),w=wedge(p);
  float rip=.010f*noise(p*7)+.005f*noise(p*15+V(5));
  float d=smax(r-OUTER-.004f,w-.016f+rip,.04f);                               // filling, bulging out of the cut
  float edge=.93f+.07f*noise(V(p.x*5,0,p.z*5));float pud=smax(smax(r-1.012f,len(V(p.x,0,p.z))-edge,.05f),fabsf(p.y-SHELF)-.028f+rip,.045f);
  pud=smax(pud,-(w+.10f),.03f);d=smin(d,pud,.07f);
  V q=worldToSlice(p);float rs=len(q);float ds=smax(smax(rs-OUTER-.004f,.40f-rs,.05f),.006f-wedge(q)+rip,.05f);if(onlySlice)return ds;
  float sp=1e9;for(auto&c:caps)sp=smin(sp,capD(p,c),.035f);
  sp+=.003f*noise(p*18);d=smin(d,sp,.075f);d=smin(d,ds,.05f);
  for(auto&k:drops){V v=p-k.first;float a=dot(v,norm(k.second)),R=len(k.second);if(dot(v,v)<R*R*9)d=smin(d,(len(v-norm(k.second)*(a*.35f))-R)*.8f,.012f);}
  return d;}
inline float creamD(V p){float d=1e9;for(auto&c:puffs)d=smin(d,len(p-c.first)-c.second,.014f);return d+.004f*noise(p*22);}
inline float toffeeD(V p){return len(p-cfg::TOFFEE_AT)-cfg::CORE+.004f*noise(p*9)+.0015f*noise(p*40);}
inline void curve(V a,V b,V c,V e,float r0,float r1,float bead,Rng&g){const int N=22;V pv=a;float pr=r0;float ph=g.r(0,6);
  for(int i=1;i<=N;i++){float t=float(i)/N,u=1-t;V p=a*(u*u*u)+b*(3*u*u*t)+c*(3*u*t*t)+e*(t*t*t);float r=mixf(r0,r1,t)*(1-.62f*powf(std::max(0.f,sinf(PI*t)),.8f))*(1+bead*sinf(ph+t*11));caps.push_back({pv,p,pr,r});pv=p;pr=r;}}
inline void setup(){Rng g(11);using namespace cfg;
  // ribbons pulled between the cake and the slice
  auto tip=[&](float az,float el,float rr){return sliceToWorld(V(sinf(az*PI/180)*cosf(el*PI/180),sinf(el*PI/180),cosf(az*PI/180)*cosf(el*PI/180))*rr);};
  curve(V(.33f,.30f,.09f),V(.50f,.52f,.30f),V(.74f,.66f,.38f),tip(10,34,.46f),.085f,.075f,.10f,g);
  curve(V(.40f,.07f,.20f),V(.62f,.10f,.42f),V(.86f,.28f,.46f),tip(30,8,.46f),.080f,.070f,.12f,g);
  curve(V(.16f,.45f,.06f),V(.34f,.86f,.22f),V(.72f,1.0f,.28f),tip(20,62,.47f),.070f,.060f,.12f,g);
  for(int i=0;i<34;i++){V p=V(.45f,.55f,.35f)+g.dir()*V(.75f,.6f,.4f)*powf(g.f(),.5f);if(len(p)<1.05f&&wedge(p)<.06f)continue;drops.push_back({p,norm(p+g.dir()*.4f)*(.006f+.02f*powf(g.f(),2.5f))});}
  // drips over the front of the glaze: direction, length, thickness
  for(auto&k:DRIPS){auto out=[&](float el){V q=azdir(k[0]+1.4f*sinf(el*5+k[0]))*cosf(el)+V(0,sinf(el),0);return q*(1.004f+std::max(-.02f,height(q)));};
    V in=azdir(k[0])*.93f+V(0,SHELF-.008f,0),lip=out(SHELF+.012f);caps.push_back({in,lip,k[2]*.8f,k[2]*1.15f});V pv=lip;float pr=k[2]*1.15f;
    for(int i=1;i<=14;i++){float t=i/14.f;V p=out(SHELF-t*k[1]);float r=k[2]*(mixf(1.15f,.55f,sstep(0,.65f,t))+.72f*sstep(.72f,1,t));caps.push_back({pv,p,pr,r});pv=p;pr=r;}}
  extras(g);
}
inline Look look(int m,V p,V&n,int tint=0){
#ifdef RIDE
  return rideLook(m,p,n,tint);
#endif
  (void)tint;
#ifdef SUN
  return sunLook(m,p,n);
#endif
  switch(m){
  case CAKE:{float r=len(p);
    if(r<cfg::CHOC+.002f*noise(p*20)){V c=sponge(r,p)*(1+.16f*fbm(p*30,3));bump(n,p,120,.45f,3);return {vmin(c,V(.95f)),.75f,.25f,.012f};}
    if(r<cfg::GLAZE&&dot(n,norm(p))<.75f){bump(n,p,60,.2f,3);return {CRUST*(1+.3f*fbm(p*40,2)),.32f,1,0};}
    return outside(p,n);}
  case TOFFEE:bump(n,p,16,.10f,3);return {BALL*(1+.35f*fbm(p*14,3)),.12f,1.2f,.02f};
  case CREAM:return {V(.95f,.93f,.88f),.42f,.5f,.03f};
  case CRUMB:bump(n,p,75,.8f,3);return {CRUMBS*(1+.3f*fbm(p*25,2)),.8f,.2f,.01f};
  case SHARD:bump(n,p,50,.12f,2);return {SHARDS,.27f,1,0};
  case NUT:bump(n,p,60,.4f,2);return {mix(NUT_A,NUT_B,.5f+.5f*noise(p*22)),.6f,.4f,.008f};
  case TRUFFLE:bump(n,p,45,.7f,4);return {mix(V(.13f,.05f,.022f),V(.36f,.17f,.075f),sstep(-.3f,.4f,fbm(p*16,4))),.8f,.2f,0};
  case SUGAR:{float r=len(V(p.x,0,p.z)),t=h01(hash3(floorf(p.x*30),7,floorf(p.z*30)));V c=r<1.53f?V(.50f,.21f,.050f):r<1.95f?V(.90f,.66f,.30f):V(.74f,.40f,.115f);return {c*(.75f+.4f*t)*(1+.18f*sinf(r*75)),.10f,1.3f,.012f};}}
  return {V(.5f),.5f,1,0};}
