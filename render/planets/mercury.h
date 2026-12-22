#pragma once
// Mercury: nearly all filling, because the real one is nearly all metal. Black sesame, molten white chocolate, a silver sugar ball.
namespace cfg{const float CORE=.41f,OUTER=2020.f/2440; // liquid core from MESSENGER; the solid middle is about half of that
  const float CHOC=.962f,GLAZE=.982f;
  const float LON=0;const V AT(.50f,.30f,0);const float HW=1.70f,TILT=0;const V TOFFEE_AT(.10f,.09f,.12f);
  const float DRIPS[][3]={{-9,.34f,.036f},{0,.60f,.047f},{12,.24f,.029f},{20,.42f,.039f},{33,.70f,.050f},{42,.20f,.026f},{56,.48f,.042f},{69,.30f,.033f}};}
inline void load(){}
#include "craters.h"
// fresh craters throw pale streaks a long way: direction, reach
inline float rays(V n){const float at[][3]={{24,-46,.95f},{-34,-30,.75f},{-12,-72,.6f},{58,20,.6f}};float o=0;
  for(auto&k:at){V c=onGlobeAt(k[0],k[1],1),e=norm(cross(V(0,1,0),c)),u=cross(c,e),d=n-c;float r=len(d)/k[2];if(r>1)continue;float a=atan2f(dot(d,u),dot(d,e));
    float s=sstep(.10f,.55f,noise(V(cosf(a)*4.5f,sinf(a)*4.5f,k[1]))+.25f*noise(n*14));o=std::max(o,std::max(s*powf(1-r,.8f),sstep(.16f,.09f,r)));}return o;}
inline float pits(V n){return craters(n,.46f,.75f,.032f)+craters(n,.24f,.8f,.023f)+craters(n,.11f,.7f,.011f);}
inline float height(V p){V n=norm(p);return std::max(-.030f,.004f+pits(n)+.004f*fbm(p*6,3)+.0016f*fbm(p*50,3));}
inline V sponge(float r,V p){V c=mix(V(.17f,.155f,.145f),V(.30f,.275f,.255f),.5f+.6f*fbm(p*7,3));c=mix(c,V(.030f,.026f,.024f),sstep(.30f,.42f,noise(p*62))*.9f); // sesame seeds
  return mix(c,V(.72f,.62f,.46f),sstep(cfg::OUTER+.035f,cfg::OUTER,r+.02f*noise(p*8))*.8f);}
const V CRUST(.050f,.044f,.042f),BALL(.27f,.28f,.31f),CRUMBS(.19f,.17f,.16f),SHARDS(.045f,.038f,.036f),NUT_A(.78f,.70f,.54f),NUT_B(.06f,.05f,.045f),LIQUID(.94f,.89f,.78f);
const float PORES=.8f,SS=60;
inline V soak(V){return V(.10f,.42f,1.9f);}
inline Look outside(V p,V&n){V q=norm(p);bump(n,p,70,.28f,3);float t=.5f+.9f*fbm(p*4.5f+V(fbm(p*6,3)*1.4f),4);
  V c=mix(V(.105f,.084f,.075f),V(.235f,.195f,.170f),clampf(t,0,1));c=c*clampf(1+9.f*pits(q),.55f,1.3f);c=mix(c,V(.74f,.71f,.67f),clampf(rays(q)*.62f,0,1));
  c=mix(c,V(.028f,.024f,.022f),sstep(.50f,.60f,noise(p*50))*.8f);return {vmin(vmax(c,V(.01f)),V(.95f)),.72f,.3f,.005f};}
inline void extras(Rng&){}
template<class F> void loose(F){}
