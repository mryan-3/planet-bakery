#pragma once
// Saturn: airy vanilla sponge, blackcurrant filling, combed buttercream, rings of sugar.
namespace cfg{const float CORE=.21f,OUTER=.52f; // rocky heart and liquid metal layer; nobody knows these edges exactly, they are fuzzy
  const float CHOC=.925f,GLAZE=.948f;
  const float LON=0;const V AT(.13f,.21f,0);const float HW=2.42f,TILT=14; // degrees, right side up
  const V TOFFEE_AT(.15f,.12f,.16f);
  const float DRIPS[][3]={{-10,.24f,.030f},{4,.40f,.042f},{11,.18f,.026f},{27,.30f,.034f},{38,.50f,.046f},{57,.22f,.028f},{66,.36f,.038f}};}
inline void load(){}
inline float hexagon(V n){float lat=asinf(clampf(n.y,-1,1)),a=atan2f(n.x,n.z);float k=PI/3,b=fabsf(remainderf(a,k));return (PI/2-lat)*cosf(b)/.235f;} // the six-sided storm at the north pole, 1 at its edge
inline float height(V p){V n=norm(p);float lat=asinf(clampf(n.y,-1,1)),h=hexagon(n);float comb=.0065f*sinf(lat*62+.5f*noise(n*3));
  return comb*sstep(1.0f,1.25f,h)+.016f*expf(-powf((h-1)/.13f,2))+.004f*fbm(n*6,3);}
inline V sponge(float r,V p){V c=mix(V(.84f,.60f,.24f),V(.93f,.80f,.50f),sstep(.58f,.88f,r+.03f*noise(p*6)));float s=sstep(cfg::OUTER+.07f,cfg::OUTER,r+.03f*noise(p*8));return mix(c,V(.34f,.055f,.17f),s*.85f);}
const V CRUST(.40f,.15f,.032f),BALL(.17f,.062f,.022f),CRUMBS(.86f,.66f,.33f),SHARDS(.45f,.17f,.035f),NUT_A(.90f,.80f,.58f),NUT_B(.80f,.55f,.22f),LIQUID(.30f,.04f,.16f);
const float PORES=1.35f,SS=75;
inline V soak(V){return V(20.f,150.f,44.f);}
inline Look outside(V p,V&n){V q=norm(p);float lat=asinf(clampf(q.y,-1,1))+.010f*noise(V(q.x*4,q.y*14,q.z*4))+.004f*noise(q*16);
  float b=noise(V(lat*7,1.7f,4.2f))*.8f+noise(V(lat*17,8.1f,2.2f))*.5f;V c=mix(V(.70f,.40f,.135f),V(.93f,.79f,.50f),sstep(-.55f,.45f,b));c=mix(c,V(.88f,.62f,.34f),sstep(.2f,.7f,noise(V(lat*11,3.3f,9.9f)))*.6f);
  float h=hexagon(q);c=mix(c,V(.62f,.36f,.13f),sstep(1.1f,.9f,h)*.8f);bump(n,p,40,.10f,3);return {c,.40f,.6f,.022f};}
inline void extras(Rng&){}
template<class F> void loose(F add){Rng g(5);for(int i=0;i<36000;i++){float r=sqrtf(mixf(1.24f*1.24f,2.27f*2.27f,g.f()));if(r>1.95f&&r<2.03f)continue; // the Cassini gap
    float keep=r<1.53f?.22f+.18f*sinf(r*60):r<1.95f?1.f:.72f;if(fabsf(r-2.21f)<.012f)keep=0;if(g.f()>keep*.85f)continue; // C, B and A rings
    float a=2*PI*g.f(),s=.0095f+.021f*powf(g.f(),4.f);V p(r*sinf(a),g.r(-.018f,.018f),r*cosf(a));V up=norm(V(0,1,0)+g.dir()*.9f),x=norm(cross(up,g.dir()));M3 lie{x,up,cross(x,up)};
    add(p,V(s*g.r(.8f,1.3f),s*g.r(.5f,.8f),s*g.r(.7f,1.1f)),SUGAR,g.f()<.4f,&lie);}}
