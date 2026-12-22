#pragma once
// The comet: a sugar-dusted sponge ball with icing streaming off the back.
#include "ride.h"
namespace cfg{const V AT(.12f,.10f,0);const float HW=1.62f,TILT=0;}
const V BALL_AT(-.68f,-.56f,.10f),WAY=norm(V(1,.80f,-.10f));const float BIG=.50f;
struct Stream{V a,b,c;float r;int tint;};
inline const std::vector<Stream>&streams(){static std::vector<Stream> s;if(s.empty()){Rng g(8);V u=norm(cross(WAY,V(0,0,1))),v=cross(WAY,u);for(int i=0;i<11;i++){float a=i*2.4f,k=sqrtf((i+.5f)/11);V o=(u*cosf(a)+v*sinf(a))*k;float L=g.r(1.35f,2.35f)*(1.24f-.35f*k);s.push_back({BALL_AT+o*.40f+WAY*.05f,BALL_AT+o*.52f+WAY*L*.5f+V(0,.06f,0)*sinf(i*2.f),BALL_AT+o*.40f+WAY*L+V(0,.10f,0)*cosf(i*3.f),g.r(.13f,.18f),i%3});}}return s;}
inline float streamD(const Stream&s,V p,float*at=nullptr){float d=1e9;V pv=s.a;for(int i=1;i<=9;i++){float t=i/9.f,u=1-t;V q=s.a*(u*u)+s.b*(2*u*t)+s.c*(t*t);float e=rod(p,pv,q,s.r*powf(1-(t-1/9.f),.8f)+.008f,s.r*powf(u,.8f)+.008f);if(e<d)d=e;pv=q;}return d;}
inline float icing(V p){float d=1e9;for(auto&s:streams())d=smin(d,streamD(s,p),.022f);V q=p-BALL_AT;float back=dot(q,WAY),a=atan2f(q.z,q.y*.8f-q.x*.6f);float cap=smax(len(q)-BIG-.050f,.05f+.09f*sinf(a*4)+.05f*sinf(a*7+1)-back,.05f);return smin(d,cap,.06f)+.004f*noise(p*9);}
inline float ball(V p){V q=p-BALL_AT;float d=len(q)-BIG-.020f*fbm(q*4,3);d=smax(d,-bubbles(p,.30f,.15f,.36f,.55f),.03f);d=smax(d,-bubbles(p+V(3.1f),.11f,.14f,.36f,.6f),.012f);return d+.005f*fbm(q*30,3);}
inline void rideMeshes(float h){addMesh("ball",ball,V(-1.3f,-1.2f,-.6f),V(0,.1f,.8f),h,CRUMB);addMesh("icing",icing,V(-1.4f,-1.3f,-.9f),V(1.75f,1.55f,.95f),h*1.15f,CREAM);
  Rng g(3);V u=norm(cross(WAY,V(0,0,1))),v=cross(WAY,u);for(int i=0,n=0;n<150&&i<4000;i++){float t=powf(g.f(),.7f)*2.3f;float a=g.r(0,2*PI),k=g.r(.1f,.75f);V p=BALL_AT+WAY*t+(u*cosf(a)+v*sinf(a))*k;if(icing(p)<.03f||ball(p)<.05f)continue;float s=g.r(.010f,.030f);if(n%3)addBit(p,V(s*1.5f,s*.55f,s*.55f),CAKE,g,nullptr,n%5<<2,1);else addBit(p,V(s),NUT,g);n++;}}
inline Look rideLook(int m,V p,V&n,int tint){switch(m){case CAKE:return {ICING[tint%5],.25f,1,0};
  case CREAM:{float best=1e9;int k=0;for(auto&s:streams()){float d=streamD(s,p);if(d<best){best=d;k=s.tint;}}const V C[]={V(.93f,.93f,.92f),V(.45f,.72f,.93f),V(.20f,.46f,.88f)};float near=sstep(BIG+.02f,BIG+.16f,len(p-BALL_AT));return {mix(C[0],C[k],near),.22f,1.0f,.02f};}
  case NUT:return {V(.92f,.88f,.80f),.6f,.4f,.01f};
  default:{V c=mix(V(.74f,.46f,.20f),V(.50f,.25f,.08f),clampf(.5f+fbm(p*6,3),0,1));c=mix(c,V(.93f,.91f,.88f),sstep(.12f,.40f,fbm(p*12,3)+n.y*.25f)*.75f);bump(n,p,60,.4f,3);return {c,.75f,.25f,.012f};}}}
