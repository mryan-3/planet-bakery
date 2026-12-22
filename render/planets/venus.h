#pragma once
// Venus: the hottest planet, so a creme brulee. Cracked burnt sugar, ginger sponge, sour lime for the acid clouds.
namespace cfg{const float CORE=.19f,OUTER=3200.f/6052; // the core's size is an estimate; nobody knows if any of it is solid
  const float CHOC=.957f,GLAZE=.980f;
  const float LON=0;const V AT(.50f,.30f,0);const float HW=1.70f,TILT=0;const V TOFFEE_AT(.13f,.11f,.14f);
  const float DRIPS[][3]={{-10,.30f,.032f},{-1,.16f,.025f},{8,.56f,.046f},{22,.34f,.034f},{29,.20f,.026f},{44,.64f,.048f},{58,.26f,.030f},{68,.42f,.038f}};}
inline void load(){}
inline float cracks(V p,float cell){V q=p/cell+V(.35f*noise(p*9),.35f*noise(p*9+V(5)),.35f*noise(p*9+V(11)));int X=floorf(q.x),Y=floorf(q.y),Z=floorf(q.z);float a=9,b=9;
  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){Rng r(hash3(X+i,Y+j,Z+k));float d=len(q-V(X+i+r.f(),Y+j+r.f(),Z+k+r.f()));if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;} // 0 on a crack
inline float height(V p){V n=norm(p);float c=cracks(n,.30f),plate=.010f*noise(n*3.3f+V(2));return .004f+plate-.020f*sstep(.085f,.0f,c)+.004f*fbm(n*13,3)+.007f*sstep(.25f,.6f,fbm(n*7+V(8),3));}
inline V sponge(float r,V p){V c=mix(V(.68f,.33f,.085f),V(.84f,.53f,.18f),sstep(.6f,.92f,r+.03f*noise(p*5)));float s=sstep(cfg::OUTER+.07f,cfg::OUTER,r+.03f*noise(p*8));return mix(c,V(.42f,.40f,.05f),s*.8f);}
const V CRUST(.26f,.085f,.018f),BALL(.16f,.040f,.008f),CRUMBS(.70f,.36f,.10f),SHARDS(.46f,.16f,.022f),NUT_A(.62f,.60f,.14f),NUT_B(.62f,.70f,.16f),LIQUID(.75f,.78f,.22f);
const float PORES=1,SS=85;
inline V soak(V){return V(3.6f,2.0f,52.f);}
inline Look outside(V p,V&n){V q=norm(p);V w=q+V(fbm(q*2.2f,3),.45f*fbm(q*2.2f+V(7),3),fbm(q*2.2f+V(13),3))*.55f;
  float s=fbm(V(w.x*2.2f,w.y*7.5f,w.z*2.2f),4),burn=clampf(.60f+1.35f*s+.35f*fbm(q*9,3),0,1);float c=cracks(q,.30f);
  V a=mix(V(.80f,.40f,.075f),V(.50f,.145f,.014f),sstep(.10f,.55f,burn));a=mix(a,V(.085f,.020f,.006f),sstep(.58f,.95f,burn));a=mix(a,V(.90f,.62f,.24f),sstep(.05f,.0f,c)*.7f); // custard shows in the cracks
  n=norm(n+V(noise(p*9),noise(p*9+V(9)),noise(p*9+V(4)))*.03f);return {a*(1+.15f*fbm(p*50,2)),.10f,1.35f,.010f};}
inline void extras(Rng&){}
template<class F> void loose(F){}
