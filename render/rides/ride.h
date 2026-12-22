#pragma once
// Shared by the three delivery rides. Nothing here is a planet, so the cake parts are left empty.
#include "../mesh.h"
#define RIDE
namespace cfg{const float CORE=.1f,OUTER=.5f,CHOC=.95f,GLAZE=.98f,LON=0;const V TOFFEE_AT(0,0,0);const float DRIPS[][3]={{0,.1f,.01f}};}
inline void load(){} inline float height(V){return 0;} inline V sponge(float,V){return V(.5f);}
const V CRUST(.5f),BALL(.5f),CRUMBS(.66f,.35f,.115f),SHARDS(.045f,.016f,.007f),NUT_A(.5f),NUT_B(.5f),LIQUID(.8f,.5f,.2f);
const float PORES=1,SS=90;
inline V soak(V){return V(.01f,4.6f,90.f);}
inline Look outside(V,V&){return {V(.5f),.5f,1,0};}
inline void extras(Rng&){}
template<class F> void loose(F){}
inline float brick(V p,V half,float round){V q(fabsf(p.x)-half.x+round,fabsf(p.y)-half.y+round,fabsf(p.z)-half.z+round);V o(std::max(q.x,0.f),std::max(q.y,0.f),std::max(q.z,0.f));return len(o)+std::min(std::max(q.x,std::max(q.y,q.z)),0.f)-round;}
inline float rod(V p,V a,V b,float ra,float rb){V ab=b-a;float t=clampf(dot(p-a,ab)/dot(ab,ab),0,1);return len(p-a-ab*t)-mixf(ra,rb,t);}
const V ICING[]={V(.90f,.22f,.32f),V(.98f,.80f,.18f),V(.16f,.42f,.86f),V(.95f,.93f,.88f),V(.36f,.66f,.22f)};
