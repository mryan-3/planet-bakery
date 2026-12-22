#pragma once
// Earth: caramel sponge, chocolate crust, blue glaze. Real coastlines, real layer depths.
namespace cfg{const float CORE=1221.f/6371,OUTER=3480.f/6371,UPPER=(6371-660.f)/6371; // inner core, outer core, upper/lower mantle
  const float CHOC=.957f,GLAZE=.988f; // crust, drawn thicker than life so you can see it
  const float LON=62;const V AT(.50f,.30f,0);const float HW=1.70f,TILT=0;const V TOFFEE_AT(.13f,.11f,.14f);
  const float DRIPS[][3]={{-9,.20f,.025f},{-2,.60f,.045f},{12,.33f,.033f},{18,.15f,.024f},{33,.72f,.050f},{41,.26f,.029f},{60,.44f,.039f},{69,.18f,.025f}};}
struct Geo{int W,H;std::vector<float>d; // signed distance to the coast in radians, + on land
  void load(const char*f){FILE*fp=fopen(f,"rb");if(!fp){perror(f);exit(1);}int m;if(fscanf(fp,"P5 %d %d %d",&W,&H,&m)!=3)exit(1);fgetc(fp);std::vector<uint8_t>b(W*H);if(fread(b.data(),1,W*H,fp)!=size_t(W*H))exit(1);fclose(fp);
    auto run=[&](bool land){std::vector<float>o(W*H);for(int i=0;i<W*H;i++)o[i]=((b[i]>127)==land)?1e3f:0;
      for(int pass=0;pass<4;pass++){bool r=pass&1;for(int yy=0;yy<H;yy++){int y=r?H-1-yy:yy;float ph=PI/H,cx=std::max(.02f,sinf((y+.5f)*PI/H))*ph;int py=r?y+1:y-1;
        for(int xx=0;xx<W;xx++){int x=r?W-1-xx:xx,px=(x+(r?1:W-1))%W;float&v=o[y*W+x];v=std::min(v,o[y*W+px]+cx);
          if(py>=0&&py<H){v=std::min(v,o[py*W+x]+ph);float dg=sqrtf(cx*cx+ph*ph);v=std::min(v,o[py*W+px]+dg);v=std::min(v,o[py*W+(x+(r?W-1:1))%W]+dg);}}}}
      return o;};
    auto in=run(true),out=run(false);d.resize(W*H);for(int i=0;i<W*H;i++)d[i]=in[i]-out[i];}
  float at(float lat,float lon)const{float u=(lon/(2*PI)+.5f);u-=floorf(u);u=u*W-.5f;float v=clampf((.5f-lat/PI)*H-.5f,0,H-1.001f);int x=floorf(u),y=v;float a=u-x,b=v-y;x=(x+W)%W;int x1=(x+1)%W,y1=std::min(y+1,H-1);
    return mixf(mixf(d[y*W+x],d[y*W+x1],a),mixf(d[y1*W+x],d[y1*W+x1],a),b);}
};
inline Geo geo;
struct Surf{float coast,lat,lon,ice;};
inline Surf surf(V p){V n=norm(p);Surf s;s.lat=asinf(clampf(n.y,-1,1));s.lon=atan2f(n.x,n.z)+cfg::LON*PI/180;s.lon=remainderf(s.lon,2*PI);s.coast=geo.at(s.lat,s.lon)+.004f*noise(n*38);
  float L=s.lat*57.3f,G=s.lon*57.3f;float w=5*noise(n*6);s.ice=std::max(std::max(sstep(76,80,L+w),sstep(-64,-68,L-w)),sstep(1,3,std::min(L-59-.2f*fabsf(G+42),24-fabsf(G+42))));return s;}
inline void load(){geo.load("data/land.pgm");}
inline float height(V p){Surf s=surf(p);float land=sstep(-.004f,.016f,s.coast);float grain=bubbles(p,.034f,.28f,.62f,.85f);
  return land*(.013f+.011f*fbm(p*24,3)+clampf(-grain,0,.016f)*1.1f)+s.ice*(.012f+.008f*fbm(p*15,3));}
inline V sponge(float r,V p){float t=sstep(cfg::UPPER-.006f,cfg::UPPER+.006f,r+.006f*noise(p*12));V c=mix(V(.70f,.35f,.095f),V(.86f,.58f,.22f),t);
  float line=expf(-powf((r-cfg::UPPER+.006f*noise(p*12))/.007f,2));c=mix(c,V(.20f,.07f,.025f),line*.9f);
  float soak=sstep(cfg::OUTER+.09f,cfg::OUTER,r+.035f*noise(p*8));return mix(c,V(.60f,.25f,.05f),soak*.85f);}
const V CRUST(.085f,.030f,.014f),BALL(.21f,.035f,.006f),CRUMBS(.62f,.31f,.085f),SHARDS(.085f,.030f,.014f),NUT_A(.26f,.42f,.07f),NUT_B(.42f,.52f,.14f),LIQUID(.85f,.5f,.12f);
const float PORES=1,SS=95;
inline V soak(V p){return p.y<cfg::SHELF-.02f?V(.05f,12.5f,95.f):V(.10f,9.f,105.f);} // the thin drips need a redder caramel, or the blue behind turns them khaki
inline Look outside(V p,V&n){
    Surf s=surf(p);
    if(s.ice>.4f){bump(n,p,70,.5f,3);return {V(.93f,.94f,.95f),.6f,.5f,.02f};}
    if(s.coast>.001f){float L=s.lat*57.3f,G=s.lon*57.3f,w=6*noise(p*7);
      float dry=std::max(sstep(12,17,L+w)*sstep(38,32,L+w)*sstep(75,62,G),std::max(sstep(-17,-21,L+w)*sstep(-33,-28,L+w)*sstep(27,20,G+w)*sstep(8,12,G),sstep(-18,-22,L)*sstep(-34,-30,L+w)*sstep(115,120,G)));
      dry=std::max(dry,sstep(4,9,L+w)*sstep(38,43,G)*sstep(56,52,G));
      V j=p*62+V(noise(p*70),noise(p*70+V(5)),noise(p*70+V(11)))*.9f;float sp=h01(hash3(floorf(j.x),floorf(j.y),floorf(j.z)));
      V g=mix(V(.085f,.165f,.022f),V(.21f,.31f,.055f),sp);if(sp>.93f)g=V(.62f,.62f,.24f);V dd=mix(V(.68f,.36f,.10f),V(.88f,.60f,.23f),sp);
      V c=mix(g,dd,dry);c=c*(1+.35f*fbm(p*45,2));bump(n,p,95,.6f,3);return {vmin(vmax(c,V(.01f)),V(.95f)),.6f,.35f,.008f};}
    float sh=expf(s.coast/.045f)*(.8f+.4f*fbm(p*9,3));float mar=sstep(-.15f,.35f,fbm(p*3+V(fbm(p*5,3)*2.2f),4));
    V c=mix(mix(V(.006f,.045f,.27f),V(.012f,.12f,.46f),mar),V(.05f,.50f,.62f),clampf(sh,0,1)*.9f);
    n=norm(n+V(noise(p*5),noise(p*5+V(9)),noise(p*5+V(4)))*.012f);return {c,.05f,1.25f,.0f};}
inline void extras(Rng&g){using namespace cfg; // whipped-cream clouds: lat, lon, size
  float cl[][3]={{-30,66,1.1f},{-42,40,.8f},{-20,76,.7f},{14,-24,.8f},{47,-12,.8f},{-14,-2,.9f},{-47,14,.7f},{58,40,.8f}};
  for(auto&c:cl)for(int i=0;i<34;i++){float t=g.r(-1,1),x=t*11*c[2],y=g.r(-1,1)*3.6f*c[2]*(1-t*t);float R=c[2]*(.018f+.040f*(1-t*t))*g.r(.55f,1.1f);
      float la=c[0]+y+1.5f*sinf(t*3+c[1]),lo=c[1]+x/cosf(la*PI/180);if(wedge(onGlobe(la,lo,1))>-R*1.6f)continue;puffs.push_back({onGlobe(la,lo,1.008f+R*g.r(.3f,.9f)),R});}
}
template<class F> void loose(F){}
