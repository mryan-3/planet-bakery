#pragma once
// Jupiter: Black Forest gateau. Marbled buttercream belts, chocolate sponge, cherry jam, and the Great Red Spot as a pool of it.
namespace cfg{const float CORE=.20f,OUTER=.50f,UPPER=.80f; // hydrogen turns to liquid metal near .8; the core is a fuzzy blur out to about half way
  const float CHOC=.930f,GLAZE=.950f;
  const float LON=0;const V AT(.50f,.30f,0);const float HW=1.70f,TILT=0;const V TOFFEE_AT(.14f,.11f,.15f);
  const float DRIPS[][3]={{-6,.42f,.040f},{3,.22f,.028f},{17,.60f,.047f},{25,.28f,.031f},{36,.17f,.025f},{49,.46f,.041f},{63,.32f,.033f},{71,.18f,.026f}};}
inline void load(){}
inline float spot(V n){V c=onGlobeAt(-22,-37,1);V e=norm(cross(V(0,1,0),c)),u=cross(c,e);V d=n-c;return sqrtf(powf(dot(d,e)/.27f,2)+powf(dot(d,u)/.16f,2));} // 1 at the rim
inline float belts(V n){float lat=asinf(clampf(n.y,-1,1))*57.3f;V q=V(n.x*3.2f,n.y*9,n.z*3.2f);float w=fbm(q+V(fbm(q*1.7f,3)*1.6f),4);lat+=7.5f*w+1.6f*noise(n*17);
  const float b[][3]={{7,18,1},{24,30,.7f},{37,43,.8f},{-20,-7,1},{-33,-27,.75f},{-45,-39,.7f},{56,90,.75f},{-90,-55,.75f}};float d=0;for(auto&k:b)d=std::max(d,k[2]*sstep(k[0]-1.4f,k[0]+1.4f,lat)*sstep(k[1]+1.4f,k[1]-1.4f,lat));return d;}
inline float height(V p){V n=norm(p);float s=spot(n),lat=asinf(clampf(n.y,-1,1));float comb=.0045f*sinf(lat*70+3.2f*fbm(n*4,3));
  return comb*sstep(1.05f,1.5f,s)+.006f*belts(n)+.004f*fbm(n*7,3)+.020f*expf(-powf((s-1.10f)/.17f,2))+(s<1?.004f+.010f*(1-s*s):0);}
inline V sponge(float r,V p){float t=sstep(cfg::UPPER-.006f,cfg::UPPER+.006f,r+.006f*noise(p*12));V c=mix(V(.115f,.042f,.018f),V(.40f,.185f,.070f),t);
  float line=expf(-powf((r-cfg::UPPER+.006f*noise(p*12))/.013f,2));c=mix(c,V(.92f,.84f,.70f),line*.97f);float s=sstep(cfg::OUTER+.07f,cfg::OUTER,r+.03f*noise(p*8));return mix(c,V(.20f,.010f,.012f),s*.8f);}
const V CRUST(.075f,.026f,.012f),BALL(.80f,.62f,.40f),CRUMBS(.20f,.080f,.032f),SHARDS(.075f,.026f,.012f),NUT_A(.42f,.015f,.018f),NUT_B(.62f,.040f,.035f),LIQUID(.42f,.02f,.03f);
const float PORES=1.1f,SS=62;
inline V soak(V){return V(5.f,190.f,150.f);}
inline Look outside(V p,V&n){V q=norm(p);float s=spot(q);
  if(s<1.0f+.05f*noise(p*14)){float sw=.5f+.5f*sinf(s*13+atan2f(q.y+.375f,q.x+.558f)*2+2*fbm(p*9,3));return {mix(V(.30f,.010f,.010f),V(.52f,.040f,.020f),sw),.06f,1.4f,.012f};}
  float b=belts(q),m=fbm(V(q.x*5,q.y*24,q.z*5)+V(fbm(q*8,3)*2.f),4);V cream=mix(V(.93f,.84f,.67f),V(.86f,.64f,.40f),clampf(.35f+1.1f*m,0,1)),dark=mix(V(.52f,.205f,.065f),V(.22f,.075f,.028f),clampf(.5f+1.3f*m,0,1));
  V c=mix(cream,dark,clampf(b,0,1));c=mix(c,V(.94f,.88f,.76f),sstep(1.5f,1.15f,s)*.9f);bump(n,p,34,.12f,3);return {c,.40f,.6f,.020f};}
inline void extras(Rng&){}
template<class F> void loose(F add){add(V(-.40f,1.16f,.35f),V(.050f,.049f,.048f),NUT,false,nullptr);add(V(-.72f,1.02f,.35f),V(.045f,.044f,.044f),CREAM,false,nullptr);add(V(-.98f,.80f,.35f),V(.072f,.070f,.068f),TRUFFLE,false,nullptr);add(V(-1.02f,.52f,.35f),V(.066f,.064f,.064f),SHARD,false,nullptr);} // Io, Europa, Ganymede, Callisto
