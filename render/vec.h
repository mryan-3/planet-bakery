#pragma once
#include <cmath>
#include <algorithm>
#include <cstdint>
#include <vector>
struct V { float x=0,y=0,z=0; V(){} V(float a):x(a),y(a),z(a){} V(float a,float b,float c):x(a),y(b),z(c){}
  float operator[](int i)const{return i==0?x:i==1?y:z;} };
inline V operator+(V a,V b){return {a.x+b.x,a.y+b.y,a.z+b.z};} inline V operator-(V a,V b){return {a.x-b.x,a.y-b.y,a.z-b.z};}
inline V operator*(V a,V b){return {a.x*b.x,a.y*b.y,a.z*b.z};} inline V operator*(V a,float s){return {a.x*s,a.y*s,a.z*s};}
inline V operator*(float s,V a){return a*s;} inline V operator/(V a,float s){return a*(1/s);} inline V operator-(V a){return {-a.x,-a.y,-a.z};}
inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} inline V cross(V a,V b){return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
inline float len(V a){return std::sqrt(dot(a,a));} inline V norm(V a){float l=len(a);return l>1e-20f?a/l:V(0,1,0);}
inline float maxc(V a){return std::max(a.x,std::max(a.y,a.z));}
inline V vmin(V a,V b){return {std::min(a.x,b.x),std::min(a.y,b.y),std::min(a.z,b.z)};} inline V vmax(V a,V b){return {std::max(a.x,b.x),std::max(a.y,b.y),std::max(a.z,b.z)};}
inline float clampf(float x,float a,float b){return std::min(b,std::max(a,x));} inline float mixf(float a,float b,float t){return a+(b-a)*t;}
inline V mix(V a,V b,float t){return a+(b-a)*t;} inline float sstep(float a,float b,float x){float t=clampf((x-a)/(b-a),0,1);return t*t*(3-2*t);}
inline float smin(float a,float b,float k){float h=std::max(k-std::fabs(a-b),0.f)/k;return std::min(a,b)-h*h*k*.25f;}
inline float smax(float a,float b,float k){return -smin(-a,-b,k);}
const float PI=3.14159265f;
struct Rng{uint64_t s; Rng(uint64_t a=1){s=a*0x9E3779B97F4A7C15ull+0x1234567;next();next();}
  uint32_t next(){s^=s>>12;s^=s<<25;s^=s>>27;return (s*0x2545F4914F6CDD1Dull)>>32;} float f(){return (next()>>8)*(1.f/16777216.f);} float r(float a,float b){return a+(b-a)*f();}
  V dir(){float z=r(-1,1),p=2*PI*f(),q=std::sqrt(std::max(0.f,1-z*z));return {q*std::cos(p),z,q*std::sin(p)};} };
inline uint32_t hash3(int x,int y,int z){uint32_t h=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;h=(h^(h>>13))*1274126177u;h^=h>>16;h*=2246822519u;return h^(h>>13);}
inline float h01(uint32_t h){return (h&0xffffff)/16777216.f;}
inline float noise(V p){int X=std::floor(p.x),Y=std::floor(p.y),Z=std::floor(p.z);float a=p.x-X,b=p.y-Y,c=p.z-Z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
  auto g=[&](int i,int j,int k){return h01(hash3(X+i,Y+j,Z+k));};
  return mixf(mixf(mixf(g(0,0,0),g(1,0,0),a),mixf(g(0,1,0),g(1,1,0),a),b),mixf(mixf(g(0,0,1),g(1,0,1),a),mixf(g(0,1,1),g(1,1,1),a),b),c)*2-1;}
inline float fbm(V p,int o){float s=0,a=.5;for(int i=0;i<o;i++){s+=a*noise(p);p=p*2.03f+V(17.1f,3.7f,9.2f);a*=.5f;}return s;}
// distance to the nearest random bubble (negative inside it); fill = share of cells holding one
inline float bubbles(V p,float cell,float rmin,float rmax,float fill){V q=p/cell;int X=std::floor(q.x),Y=std::floor(q.y),Z=std::floor(q.z);float best=1e9;
  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){uint32_t h=hash3(X+i,Y+j,Z+k);if(h01(h)>fill)continue;Rng r(h);
    V c(X+i+r.f(),Y+j+r.f(),Z+k+r.f());float R=mixf(rmin,rmax,std::pow(r.f(),2.f));V d=(q-c);d.y*=r.r(.8f,1.5f);best=std::min(best,len(d)-R);}
  return best*cell;}
struct M3{V a,b,c; V operator*(V v)const{return {dot(a,v),dot(b,v),dot(c,v)};} V tmul(V v)const{return a*v.x+b*v.y+c*v.z;}};
inline M3 mul(M3 A,M3 B){M3 T{{B.a.x,B.b.x,B.c.x},{B.a.y,B.b.y,B.c.y},{B.a.z,B.b.z,B.c.z}};return {{dot(A.a,T.a),dot(A.a,T.b),dot(A.a,T.c)},{dot(A.b,T.a),dot(A.b,T.b),dot(A.b,T.c)},{dot(A.c,T.a),dot(A.c,T.b),dot(A.c,T.c)}};}
inline M3 rotY(float d){float t=d*PI/180,c=cos(t),s=sin(t);return {{c,0,s},{0,1,0},{-s,0,c}};} inline M3 rotX(float d){float t=d*PI/180,c=cos(t),s=sin(t);return {{1,0,0},{0,c,-s},{0,s,c}};}
inline M3 rotZ(float d){float t=d*PI/180,c=cos(t),s=sin(t);return {{c,-s,0},{s,c,0},{0,0,1}};}
