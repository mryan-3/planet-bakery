#pragma once
// Turns the recipe's shapes into triangles, and finds what a ray hits.
#include "vec.h"
#include <thread>
#include <atomic>
#include <functional>
#include <cfloat>
#include <cstdio>
template<class F> void parallel(int n,F f){std::atomic<int> k{0};std::vector<std::thread> t;for(unsigned i=0;i<std::thread::hardware_concurrency();i++)t.emplace_back([&]{for(int j;(j=k++)<n;)f(j);});for(auto&x:t)x.join();}
struct Tri{V v0,e1,e2;V n0,n1,n2;uint8_t mat,xf;};
inline std::vector<Tri> tris;
using Sdf=std::function<float(V)>;
inline void addMesh(const char*name,Sdf f,V lo,V hi,float h,int mat,int xf=0,const M3*R=nullptr,V T=V()){
  const int B=8;int bx=ceilf((hi.x-lo.x)/h/B),by=ceilf((hi.y-lo.y)/h/B),bz=ceilf((hi.z-lo.z)/h/B);int X=bx*B,Y=by*B,Z=bz*B;
  std::vector<float> g(size_t(X)*Y*Z);auto id=[&](int x,int y,int z){return (size_t(z)*Y+y)*X+x;};auto P=[&](float x,float y,float z){return lo+V(x,y,z)*h;};
  parallel(by*bz,[&](int q){int j=q%by,k=q/by;for(int i=0;i<bx;i++){float c=f(P(i*B+3.5f,j*B+3.5f,k*B+3.5f));bool skip=fabsf(c)>h*B*.9f+.06f;
    for(int z=0;z<B;z++)for(int y=0;y<B;y++)for(int x=0;x<B;x++)g[id(i*B+x,j*B+y,k*B+z)]=skip?c:f(P(i*B+x,j*B+y,k*B+z));}});
  std::vector<int> vi(g.size(),-1);std::vector<V> vs;
  for(int z=0;z<Z-1;z++)for(int y=0;y<Y-1;y++)for(int x=0;x<X-1;x++){float c[8];int m=0;for(int i=0;i<8;i++){c[i]=g[id(x+(i&1),y+(i>>1&1),z+(i>>2))];m|=(c[i]<0)<<i;}if(m==0||m==255)continue;
    V s;int n=0;for(int a=0;a<8;a++)for(int b=1;b<8;b<<=1)if(!(a&b)){int e=a|b;if((c[a]<0)!=(c[e]<0)){float t=c[a]/(c[a]-c[e]);V pa(a&1,a>>1&1,a>>2),pb(e&1,e>>1&1,e>>2);s=s+mix(pa,pb,t);n++;}}
    vi[id(x,y,z)]=vs.size();vs.push_back(P(x+s.x/n,y+s.y/n,z+s.z/n));}
  std::vector<V> ns(vs.size());int N=vs.size(),C=4096;
  parallel(N/C+1,[&](int q){for(int i=q*C;i<std::min(N,(q+1)*C);i++){V p=vs[i];float e=h*.6f;ns[i]=norm(V(f(p+V(e,0,0))-f(p-V(e,0,0)),f(p+V(0,e,0))-f(p-V(0,e,0)),f(p+V(0,0,e))-f(p-V(0,0,e))));if(R){vs[i]=*R*p+T;ns[i]=*R*ns[i];}}});
  size_t t0=tris.size();auto tri=[&](int a,int b,int c){V e1=vs[b]-vs[a],e2=vs[c]-vs[a];V G=cross(e1,e2);if(dot(G,ns[a]+ns[b]+ns[c])<0){std::swap(b,c);std::swap(e1,e2);}tris.push_back({vs[a],e1,e2,ns[a],ns[b],ns[c],(uint8_t)mat,(uint8_t)xf});};
  auto quad=[&](int a,int b,int c,int d){if(a<0||b<0||c<0||d<0)return;tri(a,b,c);tri(a,c,d);};
  for(int z=1;z<Z-1;z++)for(int y=1;y<Y-1;y++)for(int x=1;x<X-1;x++){bool s=g[id(x,y,z)]<0;
    if(s!=(g[id(x+1,y,z)]<0))quad(vi[id(x,y,z)],vi[id(x,y-1,z)],vi[id(x,y-1,z-1)],vi[id(x,y,z-1)]);
    if(s!=(g[id(x,y+1,z)]<0))quad(vi[id(x,y,z)],vi[id(x-1,y,z)],vi[id(x-1,y,z-1)],vi[id(x,y,z-1)]);
    if(s!=(g[id(x,y,z+1)]<0))quad(vi[id(x,y,z)],vi[id(x-1,y,z)],vi[id(x-1,y-1,z)],vi[id(x,y-1,z)]);}
  fprintf(stderr,"%-8s %zu triangles\n",name,tris.size()-t0);}
// a small loose piece: chunky facets for chocolate, rough and round for crumbs
inline void addBit(V c,V size,int mat,Rng&g,const M3*lie=nullptr,int xf=0,int detail=3){static std::vector<V> svs[4];static std::vector<int> sis[4];auto&sv=svs[detail];auto&si=sis[detail];
  if(sv.empty()){auto add=[&](V a,V b,V c){si.push_back(sv.size());sv.push_back(a);sv.push_back(b);sv.push_back(c);};std::function<void(V,V,V,int)> sub=[&](V a,V b,V c,int d){if(!d){add(a,b,c);return;}V x=norm(a+b),y=norm(b+c),z=norm(c+a);sub(a,x,z,d-1);sub(x,b,y,d-1);sub(z,y,c,d-1);sub(x,y,z,d-1);};
    for(int i=0;i<8;i++){V a(i&1?1:-1,0,0),b(0,i&2?1:-1,0),d(0,0,i&4?1:-1);sub(a,b,d,detail);}}
  V pl[12];for(auto&p:pl)p=g.dir();V off=g.dir()*50;V ax=g.dir(),ay=norm(cross(ax,g.dir())),az=cross(ax,ay);if(lie){ax=lie->a;ay=lie->b;az=lie->c;}bool flat=mat==5||mat==7;
  auto shape=[&](V d){float r;if(flat){r=1.6f;for(auto&p:pl){float k=dot(p,d);if(k>.05f)r=std::min(r,.75f/k);}}else r=.85f+.45f*fbm(d*2.4f+off,3);V q=d*r*size;return c+ax*q.x+ay*q.y+az*q.z;};
  for(size_t i=0;i<si.size();i++){V a=sv[si[i]],b=sv[si[i]+1],d=sv[si[i]+2];V p[3]={shape(a),shape(b),shape(d)};V e1=p[1]-p[0],e2=p[2]-p[0],n=norm(cross(e1,e2));if(dot(n,p[0]-c)<0){n=-n;std::swap(e1,e2);}tris.push_back({p[0],e1,e2,n,n,n,(uint8_t)mat,(uint8_t)xf});}}
struct Node{V lo;int l;V hi;int n;};inline std::vector<Node> nodes;
struct Hit{float t=FLT_MAX;int id=-1;float u,v;};
inline void buildBVH(){int N=tris.size();std::vector<int> ix(N);std::vector<V> c(N);for(int i=0;i<N;i++){ix[i]=i;c[i]=tris[i].v0+(tris[i].e1+tris[i].e2)/3;}
  nodes.resize(2*size_t(N));std::atomic<int> used{1};
  std::function<void(int,int,int,int)> rec=[&](int nd,int a,int b,int depth){V lo(FLT_MAX),hi(-FLT_MAX),cl=lo,ch=hi;for(int i=a;i<b;i++){auto&t=tris[ix[i]];V p=t.v0,q=p+t.e1,r=p+t.e2;lo=vmin(lo,vmin(p,vmin(q,r)));hi=vmax(hi,vmax(p,vmax(q,r)));cl=vmin(cl,c[ix[i]]);ch=vmax(ch,c[ix[i]]);}
    nodes[nd].lo=lo;nodes[nd].hi=hi;int n=b-a;if(n<=3){nodes[nd].l=a;nodes[nd].n=n;return;}
    const int K=16;float best=FLT_MAX;int bax=-1,bs=0;for(int ax=0;ax<3;ax++){float w=ch[ax]-cl[ax];if(w<1e-9f)continue;V bl[K],bh[K];int bn[K]={};for(int i=0;i<K;i++){bl[i]=V(FLT_MAX);bh[i]=V(-FLT_MAX);}
      for(int i=a;i<b;i++){auto&t=tris[ix[i]];int k=std::min(K-1,int((c[ix[i]][ax]-cl[ax])/w*K));V p=t.v0,q=p+t.e1,r=p+t.e2;bn[k]++;bl[k]=vmin(bl[k],vmin(p,vmin(q,r)));bh[k]=vmax(bh[k],vmax(p,vmax(q,r)));}
      auto ar=[](V l,V h){V d=h-l;return d.x*d.y+d.y*d.z+d.z*d.x;};float ra[K];int rn[K];V l(FLT_MAX),h(-FLT_MAX);int m=0;for(int i=K-1;i>0;i--){l=vmin(l,bl[i]);h=vmax(h,bh[i]);m+=bn[i];ra[i]=m?ar(l,h):0;rn[i]=m;}
      l=V(FLT_MAX);h=V(-FLT_MAX);m=0;for(int i=0;i<K-1;i++){l=vmin(l,bl[i]);h=vmax(h,bh[i]);m+=bn[i];if(!m||!rn[i+1])continue;float s=ar(l,h)*m+ra[i+1]*rn[i+1];if(s<best){best=s;bax=ax;bs=i;}}}
    int mid;if(bax<0)mid=(a+b)/2;else{float w=ch[bax]-cl[bax];mid=std::partition(ix.begin()+a,ix.begin()+b,[&](int i){return std::min(K-1,int((c[i][bax]-cl[bax])/w*K))<=bs;})-ix.begin();}
    int l=used.fetch_add(2);nodes[nd].l=l;nodes[nd].n=0;if(depth<5&&n>20000){std::thread t([&]{rec(l,a,mid,depth+1);});rec(l+1,mid,b,depth+1);t.join();}else{rec(l,a,mid,depth+1);rec(l+1,mid,b,depth+1);}};
  rec(0,0,N,0);nodes.resize(used);nodes.shrink_to_fit();std::vector<Tri> o(N);for(int i=0;i<N;i++)o[i]=tris[ix[i]];tris.swap(o);}
inline bool trace(V o,V d,float tmax,Hit&h,bool any=false){h.t=tmax;h.id=-1;V inv(1/(fabsf(d.x)<1e-9f?1e-9f:d.x),1/(fabsf(d.y)<1e-9f?1e-9f:d.y),1/(fabsf(d.z)<1e-9f?1e-9f:d.z));
  auto box=[&](const Node&n){V a=(n.lo-o)*inv,b=(n.hi-o)*inv;V l=vmin(a,b),g=vmax(a,b);float t0=std::max(std::max(l.x,l.y),std::max(l.z,0.f)),t1=std::min(std::min(g.x,g.y),std::min(g.z,h.t));return t0<=t1?t0:FLT_MAX;};
  int st[96],sp=0,k=0;if(box(nodes[0])==FLT_MAX)return false;
  for(;;){const Node&n=nodes[k];if(n.n){for(int i=n.l;i<n.l+n.n;i++){const Tri&t=tris[i];V p=cross(d,t.e2);float det=dot(t.e1,p);if(fabsf(det)<1e-14f)continue;float iv=1/det;V s=o-t.v0;float u=dot(s,p)*iv;if(u<0||u>1)continue;V q=cross(s,t.e1);float v=dot(d,q)*iv;if(v<0||u+v>1)continue;float T=dot(t.e2,q)*iv;if(T>1e-5f&&T<h.t){h.t=T;h.id=i;h.u=u;h.v=v;if(any)return true;}}}
    else{float a=box(nodes[n.l]),b=box(nodes[n.l+1]);int c=n.l,e=n.l+1;if(b<a){std::swap(a,b);std::swap(c,e);}if(a!=FLT_MAX){if(b!=FLT_MAX)st[sp++]=e;k=c;continue;}}
    if(!sp)break;k=st[--sp];}
  return h.id>=0;}
