#pragma once
// The rover: shortbread and cream, a wafer for a solar panel, doughnut wheels, and a marshmallow that keeps lookout.
#include "ride.h"
namespace cfg{const V AT(.04f,.18f,0);const float HW=1.32f,TILT=0;}
const M3 TURN=rotY(26),HEAD=rotY(28),PANEL=rotZ(5);
const V WHEELS[]={V(-.60f,-.40f,.56f),V(.10f,-.40f,.56f),V(.78f,-.40f,.56f),V(-.60f,-.40f,-.56f),V(.10f,-.40f,-.56f),V(.78f,-.40f,-.56f)};
const V HEAD_AT(-.46f,.96f,.08f);
inline V own(V p){return TURN.tmul(p);}
inline float dough(V q){float r=sqrtf(q.x*q.x+q.y*q.y);return sqrtf((r-.215f)*(r-.215f)+q.z*q.z)-.118f;}
inline float biscuit(V w){V p=own(w);float d=std::min(brick(p-V(.10f,-.105f,0),V(.72f,.075f,.46f),.045f),brick(p-V(.10f,.125f,0),V(.72f,.075f,.46f),.045f));
  d=smin(d,1e9f,.01f)+.006f*fbm(p*16,3);
  for(int i=0;i<6;i++)for(int j=0;j<3;j++){V h(-.45f+i*.22f,.21f,-.26f+j*.26f);d=smax(d,.022f-len(V(p.x-h.x,(p.y-h.y)*.5f,p.z-h.z)),.012f);}
  V q=PANEL.tmul(p-V(.36f,.36f,0));float grid=std::min(fabsf(fmodf(q.x+9.f,.16f)-.08f),fabsf(fmodf(q.z+9.f,.16f)-.08f));d=std::min(d,brick(q,V(.56f,.040f,.56f),.015f)+.026f*sstep(.045f,.015f,grid));
  for(V c:WHEELS)d=std::min(d,dough(p-c)+.003f*fbm(p*14,2));return d;}
inline float cream(V w){V p=own(w);float d=brick(p-V(.10f,.01f,0),V(.70f,.055f,.45f),.05f)-.022f*noise(p*7);
  for(int i=0;i<3;i++)for(int j=0;j<2;j++)d=smin(d,len(p-V(.02f+i*.32f,.26f,j?.24f:-.24f))-.095f,.03f);
  V q=HEAD.tmul(p-HEAD_AT);return std::min(d,brick(q,V(.17f,.135f,.21f),.085f)+.003f*noise(p*16));}
inline float chocolate(V w){V p=own(w);float d=1e9;
  for(V c:WHEELS){V q=p-c;float side=c.z>0?1:-1,a=atan2f(q.y,q.x);float edge=.012f+.030f*sinf(a*5+c.x*7)+.016f*sinf(a*9);d=std::min(d,smax(dough(q)-.022f,edge-q.z*side,.02f));
    d=std::min(d,rod(p,V(c.x*.72f+.02f,-.12f,c.z*.62f),V(c.x,c.y,c.z*.80f),.040f,.040f));}
  d=std::min(d,rod(p,V(-.40f,.16f,.08f),HEAD_AT,.042f,.036f));d=std::min(d,rod(p,V(.72f,.16f,-.28f),V(.86f,.86f,-.30f),.024f,.020f));
  V q=HEAD.tmul(p-HEAD_AT);for(int s=-1;s<2;s+=2)d=std::min(d,len((q-V(-.165f,.015f,s*.092f))*V(1.5f,1,1))-.062f);return d;}
inline float cherry(V w){V p=own(w)-V(.87f,.93f,-.30f);return len(p*V(1,1.06f,1))-.105f;}
inline void rideMeshes(float h){addMesh("biscuit",biscuit,V(-1.25f,-.80f,-1.15f),V(1.40f,.60f,1.15f),h,CRUMB);addMesh("cream",cream,V(-1.1f,-.2f,-.95f),V(1.2f,1.3f,.95f),h,CREAM);
  addMesh("choc",chocolate,V(-1.25f,-.80f,-1.15f),V(1.40f,1.25f,1.15f),h*.8f,SHARD);addMesh("cherry",cherry,V(.4f,.7f,-1.0f),V(1.3f,1.2f,.5f),h*.8f,TOFFEE);
  Rng g(5);for(V c:WHEELS)if(c.z>0)for(int i=0;i<46;i++){float a=g.r(0,2*PI),b=g.r(-1.1f,1.1f);V o(cosf(a),sinf(a),0);V n=norm(o*sinf(b)+V(0,0,cosf(b)));V p=c+o*.215f+n*.146f;V t=norm(cross(n,g.dir()));M3 lie;lie.a=TURN*t;lie.b=TURN*n;lie.c=cross(lie.a,lie.b);addBit(TURN*p,V(.030f,.010f,.010f),CAKE,g,&lie,i%5<<2,1);}}
inline Look rideLook(int m,V w,V&n,int tint){V p=own(w);
  switch(m){case CAKE:return {ICING[tint%5],.25f,1,0};
  case CRUMB:{bool ring=p.y<-.2f;V q=PANEL.tmul(p-V(.36f,.36f,0));bool wafer=!ring&&fabsf(q.y)<.05f&&p.y>.24f;V c=ring?V(.72f,.40f,.13f):wafer?V(.80f,.47f,.17f):V(.84f,.58f,.27f);c=c*(1+.22f*fbm(p*11,3));if(!ring&&!wafer){float e=std::max(fabsf(p.x-.10f)/.72f,fabsf(p.z)/.46f);c=mix(c,V(.60f,.30f,.09f),sstep(.88f,1.02f,e)*.7f);}bump(n,p,55,.35f,3);return {c,.6f,.4f,.010f};}
  case CREAM:return {V(.95f,.92f,.86f),.45f,.5f,.03f};
  case TOFFEE:return {V(.62f,.012f,.018f),.08f,1.5f,.02f};
  default:bump(n,p,20,.06f,2);return {V(.070f,.026f,.011f),.20f,1.3f,0};}}
