#pragma once
// The parachute: a striped cupcake case, turned upside down and hung on liquorice laces.
#include "ride.h"
namespace cfg{const V AT(0,.0f,0);const float HW=1.45f,TILT=0;}
const float TOP=.10f,RIM=1.28f;const int PLEATS=40,LACES=8;
inline float rimAt(float a,float y){float t=clampf((y-TOP)/1.05f,0,1);return cosf(a*PLEATS)*mixf(.040f,.006f,t);}
inline float paper(V p){V q(p.x,(p.y-TOP)*1.22f,p.z);float r=len(q),a=atan2f(p.z,p.x);float d=fabsf(r-RIM-rimAt(a,p.y))-.013f;float hem=TOP-.02f+.035f*cosf(a*LACES);return smax(d*.72f,hem-p.y,.008f);}
inline float laces(V p){float d=1e9;for(int i=0;i<LACES;i++){float a=(i+.5f)*2*PI/LACES;d=std::min(d,rod(p,V(cosf(a)*RIM,TOP-.03f,sinf(a)*RIM),V(cosf(a)*.10f,-1.44f,sinf(a)*.10f),.020f,.020f));d=std::min(d,len(p-V(cosf(a)*RIM,TOP,sinf(a)*RIM))-.052f);}return d;}
inline float button(V p){return len((p-V(0,TOP+1.08f,0))*V(1,1.1f,1))-.125f;}
inline void rideMeshes(float h){addMesh("paper",paper,V(-1.4f,-.05f,-1.4f),V(1.4f,1.25f,1.4f),h,CREAM);addMesh("laces",laces,V(-1.4f,-1.5f,-1.4f),V(1.4f,.25f,1.4f),h,SHARD);addMesh("cherry",button,V(-.2f,.95f,-.2f),V(.2f,1.40f,.2f),h*.7f,TOFFEE);}
inline Look rideLook(int m,V p,V&n,int){switch(m){case CREAM:{float a=atan2f(p.z,p.x)/(2*PI)*LACES;int k=(int)floorf(a+LACES+.5f);V c=k&1?V(.93f,.91f,.86f):V(.64f,.035f,.045f);bump(n,p,40,.05f,2);return {c,.6f,.35f,.012f};}
  case TOFFEE:return {V(.62f,.012f,.018f),.08f,1.5f,.02f};default:return {V(.35f,.012f,.018f),.25f,1.1f,.01f};}}
