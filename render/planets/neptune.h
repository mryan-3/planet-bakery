#pragma once
// Neptune: blueberry icing, lemon sponge, candyfloss clouds, and the fastest winds there are, so everything is smeared sideways.
namespace cfg{const float CORE=.24f,OUTER=.78f; // rocky heart and hot icy layer, both best guesses from Voyager 2
  const float CHOC=.930f,GLAZE=.950f;
  const float LON=0;const V AT(.50f,.30f,0);const float HW=1.70f,TILT=0;const V TOFFEE_AT(.14f,.11f,.15f);
  const float DRIPS[][3]={{-7,.52f,.044f},{3,.24f,.029f},{14,.36f,.036f},{26,.66f,.049f},{34,.20f,.027f},{46,.40f,.038f},{59,.58f,.045f},{70,.26f,.030f}};}
inline void load(){}
inline float spot(V n){V c=onGlobeAt(-16,-40,1),e=norm(cross(V(0,1,0),c)),u=cross(c,e),d=n-c;return sqrtf(powf(dot(d,e)/.25f,2)+powf(dot(d,u)/.125f,2));} // the Great Dark Spot, 1 at the rim
inline float height(V p){V n=norm(p);float s=spot(n),lat=asinf(clampf(n.y,-1,1));
  return (.0050f*sinf(lat*54+2.6f*fbm(V(n.x*3,n.y*5,n.z*3),3)))*sstep(1.f,1.4f,s)+.005f*fbm(n*6,3)+.013f*expf(-powf((s-1.08f)/.16f,2))-(s<1?.008f*(1-s*s):0);}
inline V sponge(float r,V p){V c=mix(V(.86f,.62f,.19f),V(.95f,.80f,.40f),sstep(.76f,.92f,r+.03f*noise(p*6)));return mix(c,V(.055f,.10f,.42f),sstep(cfg::OUTER+.05f,cfg::OUTER,r+.03f*noise(p*8))*.85f);}
const V CRUST(.035f,.085f,.36f),BALL(.86f,.80f,.66f),CRUMBS(.90f,.70f,.27f),SHARDS(.030f,.075f,.34f),NUT_A(.10f,.22f,.62f),NUT_B(.92f,.94f,.97f),LIQUID(.03f,.09f,.45f);
const float PORES=1.1f,SS=70;
inline V soak(V){return V(120.f,42.f,5.f);}
inline Look outside(V p,V&n){V q=norm(p);float s=spot(q),lat=asinf(clampf(q.y,-1,1));V w=V(q.x*3,q.y*17,q.z*3);float m=fbm(w+V(fbm(q*5,3)*1.5f),4),b=noise(V(lat*8,6.1f,1.4f));
  V c=mix(V(.030f,.105f,.47f),V(.085f,.27f,.74f),clampf(.5f+.9f*m+.45f*b,0,1));c=mix(c,V(.016f,.040f,.20f),sstep(1.06f,.86f,s+.06f*noise(q*12))*.9f);
  float wisp=fbm(V(q.x*2.4f,q.y*22,q.z*2.4f)+V(4.f)+V(fbm(q*4,3)*2.f),4);c=mix(c,V(.62f,.78f,.95f),sstep(.24f,.62f,wisp)*.75f*sstep(1.1f,1.5f,s)); // thin high cloud
  bump(n,p,36,.10f,3);return {c,.28f,.9f,.012f};}
inline void extras(Rng&g){ // candyfloss, stretched out by the wind: latitude, longitude, length
  const float at[][3]={{-29,-44,30},{20,-56,26},{31,-30,20},{-44,-22,24},{45,-64,18},{3,-72,14},{60,30,22},{-57,-58,16}};
  for(auto&k:at)for(int i=0;i<150;i++){float t=clampf(.27f*(g.r(-1,1)+g.r(-1,1)),-.5f,.5f),fat=1-powf(fabsf(2*t),1.4f);V p=onGlobeAt(k[0]+2.0f*g.r(-1,1)*fat+2.5f*sinf(t*5),k[1]+t*k[2],1.f);if(wedge(p)>-.05f)continue;
    puffs.push_back({p*(1.004f+.022f*fat*g.f()),mixf(.005f,.021f,fat*g.f())});}}
template<class F> void loose(F add){add(V(-.66f,1.04f,.35f),V(.070f,.068f,.066f),NUT,false,nullptr);} // Triton, going round the wrong way
