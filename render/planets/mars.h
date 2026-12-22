#pragma once
// Mars: red velvet, molten dark chocolate, chilli cocoa dust, two truffle moons.
namespace cfg{const float CORE=613.f/3390,OUTER=1650.f/3390,UPPER=.78f; // solid centre and liquid core, from NASA InSight's marsquakes
  const float CHOC=.957f,GLAZE=.985f; // crust, thicker than life
  const float LON=-42;const V AT(.50f,.30f,0);const float HW=1.70f,TILT=0;const V TOFFEE_AT(.13f,.10f,.14f);
  const float DRIPS[][3]={{-8,.46f,.040f},{1,.20f,.027f},{9,.30f,.030f},{24,.66f,.048f},{31,.17f,.024f},{47,.38f,.037f},{54,.24f,.028f},{70,.52f,.040f}};}
inline void load(){}
inline float craters(V n,float cell,float fill,float depth){V q=n/cell;int X=floorf(q.x),Y=floorf(q.y),Z=floorf(q.z);float o=0;
  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){uint32_t h=hash3(X+i+50,Y+j,Z+k);if(h01(h)>fill)continue;Rng r(h);V c=V(X+i+r.f(),Y+j+r.f(),Z+k+r.f())*cell;if(fabsf(len(c)-1)>cell*.4f)continue;
    float R=cell*r.r(.18f,.46f),d=len(n-norm(c))/R;if(d>1.7f)continue;float f=R/(cell*.46f);o+=depth*f*(-(d<1?1-d*d*d*d:0)+.55f*expf(-powf((d-1.05f)/.17f,2)));}
  return o;}
struct Mars{float lat,lon,canyon,ice,volc;};
inline Mars where(V n){Mars m;m.lat=asinf(clampf(n.y,-1,1))*57.3f;m.lon=remainderf(atan2f(n.x,n.z)*57.3f+cfg::LON,360);
  float mid=-6.5f-(m.lon+95)*.14f+1.6f*noise(n*9),wide=3.1f*sstep(-101,-84,m.lon)*sstep(-42,-62,m.lon)*(1+.45f*noise(n*22));m.canyon=wide>.05f?sstep(1.15f,.55f,fabsf(m.lat-mid)/wide):0; // Valles Marineris
  float w=3*noise(n*7);m.ice=std::max(sstep(75,78,m.lat+w),sstep(-79,-82,m.lat-w));
  m.volc=0;const float v[][4]={{18.6f,-134,.17f,.060f},{11.8f,-104.5f,.085f,.034f},{1,-112.8f,.080f,.030f},{-8.4f,-120,.088f,.034f},{40,-109,.11f,.018f}}; // Olympus Mons and friends
  for(auto&k:v){float d=len(n-norm(onGlobe(k[0],k[1],1)))/k[2];if(d<1)m.volc+=k[3]*(powf(1-d,1.15f)-.32f*sstep(.20f,.10f,d));}return m;}
inline float height(V p){V n=norm(p);Mars m=where(n);float rough=m.lat>25?.35f:1.f;
  float c=craters(n,.40f,.75f*rough,.040f)+craters(n+V(0),.19f,.8f*rough,.026f)+craters(n,.085f,.7f*rough,.012f);
  return std::max(-.032f,.004f+c*(1-m.canyon)*(m.volc>.003f?.15f:1)*(1-m.ice)-.036f*m.canyon+m.volc+.006f*fbm(p*9,4)+.0028f*fbm(p*55,3)+m.ice*.015f);} // never dig through the crust
inline V sponge(float r,V p){float t=sstep(.60f,.92f,r+.03f*noise(p*5));V c=mix(V(.27f,.022f,.014f),V(.46f,.050f,.028f),t);
  float line=expf(-powf((r-cfg::UPPER+.006f*noise(p*12))/.010f,2));c=mix(c,V(.90f,.78f,.62f),line*.95f);
  float soak=sstep(cfg::OUTER+.07f,cfg::OUTER,r+.03f*noise(p*8));return mix(c,V(.075f,.018f,.010f),soak*.85f);}
const V CRUST(.10f,.036f,.016f),BALL(.42f,.012f,.008f),CRUMBS(.38f,.032f,.018f),SHARDS(.075f,.026f,.012f),NUT_A(.55f,.05f,.012f),NUT_B(.75f,.13f,.02f),LIQUID(.10f,.04f,.02f);
const float PORES=1,SS=70;
inline V soak(V){return V(42.f,140.f,290.f);}
inline Look outside(V p,V&n){V q=norm(p);Mars m=where(q);bump(n,p,85,.55f,4);if(m.ice>.45f)return {V(.93f,.93f,.94f),.55f,.5f,.02f};
  float t=.5f+.9f*fbm(p*5+V(fbm(p*7,3)*1.5f),4);V c=mix(V(.40f,.062f,.016f),V(.68f,.165f,.042f),clampf(t,0,1));
  float dark=sstep(.05f,.32f,fbm(q*2.3f+V(4.4f,1.3f,8.1f),4)+(m.lat<0?.05f:-.12f));c=mix(c,V(.13f,.040f,.020f),dark*.75f);c=mix(c,V(.11f,.036f,.017f),m.canyon*.85f);
  float cr=craters(q,.40f,.75f,1)+craters(q,.19f,.8f,.8f);if(m.lat<25)c=c*clampf(1+.55f*cr,.42f,1.35f);
  c=c*(1+.4f*fbm(p*70,2));return {vmin(vmax(c,V(.01f)),V(.95f)),.82f,.2f,.006f};}
inline void extras(Rng&){}
template<class F> void loose(F add){add(V(-.62f,1.06f,.35f),V(.105f,.082f,.078f),TRUFFLE,false,nullptr);add(V(-.98f,.82f,.30f),V(.058f,.048f,.045f),TRUFFLE,false,nullptr);} // Phobos and Deimos
