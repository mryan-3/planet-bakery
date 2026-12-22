#pragma once
// Uranus: peppermint icing, coconut sponge, icy mint in the middle. It rolls round the Sun on its side, so its ring stands up.
namespace cfg{const float CORE=.20f,OUTER=.70f; // icy layer and rocky heart, both best guesses from Voyager 2
  const float CHOC=.930f,GLAZE=.950f;
  const float LON=0;const V AT(.50f,.17f,0);const float HW=1.70f,TILT=0;const V TOFFEE_AT(.14f,.11f,.15f);
  const float DRIPS[][3]={{-8,.28f,.032f},{2,.50f,.044f},{13,.20f,.027f},{21,.38f,.036f},{35,.62f,.048f},{48,.24f,.029f},{60,.44f,.040f},{71,.20f,.027f}};}
const V POLE=norm(V(.84f,.22f,.52f)); // tipped over by 98 degrees
inline float cakeSolid(V p,bool slice);inline V worldToSlice(V p);
inline void load(){}
inline float height(V p){V n=norm(p);float lat=asinf(clampf(dot(n,POLE),-1,1));return .0035f*sinf(lat*46+.6f*noise(n*3))+.005f*fbm(n*5,3);}
inline V sponge(float r,V p){V c=mix(V(.84f,.79f,.68f),V(.94f,.91f,.84f),.5f+.6f*fbm(p*8,3));return mix(c,V(.36f,.74f,.68f),sstep(cfg::OUTER+.07f,cfg::OUTER,r+.03f*noise(p*8))*.8f);}
const V CRUST(.50f,.77f,.76f),BALL(.075f,.030f,.018f),CRUMBS(.90f,.86f,.76f),SHARDS(.085f,.034f,.020f),NUT_A(.42f,.80f,.74f),NUT_B(.90f,.94f,.92f),LIQUID(.25f,.70f,.72f);
const float PORES=1.1f,SS=70;
inline V soak(V){return V(34.f,5.0f,4.2f);}
inline Look outside(V p,V&n){V q=norm(p);float s=dot(q,POLE),lat=asinf(clampf(s,-1,1))+.05f*fbm(q*4,3);float b=.5f+.5f*noise(V(lat*6,2.1f,5.3f));
  V c=mix(V(.17f,.56f,.62f),V(.32f,.70f,.73f),b);c=mix(c,V(.66f,.88f,.87f),sstep(.35f,1.f,fabsf(lat))*.75f);bump(n,p,36,.07f,3);return {c,.30f,.9f,.018f};}
inline void extras(Rng&){}
template<class F> void loose(F add){Rng g(9);V x=norm(cross(POLE,V(0,1,0))),y=cross(x,POLE);
  auto ring=[&](float R,float wide,int count,float s0){for(int i=0;i<count;i++){float a=2*PI*g.f(),r=R+g.r(-wide,wide);V out=x*cosf(a)+y*sinf(a),along=y*cosf(a)-x*sinf(a);V p=out*r+POLE*g.r(-wide,wide)*.5f;
    if(cakeSolid(p,false)<.03f||cakeSolid(worldToSlice(p),true)<.03f)continue;V u=norm(along+g.dir()*.35f),v=norm(cross(u,g.dir()));M3 lie{u,v,cross(u,v)};float s=s0*g.r(.7f,1.25f);add(p,V(s*2.1f,s*.62f,s*.62f),SHARD,false,&lie);}};
  ring(1.27f,.015f,5200,.0105f);ring(1.185f,.003f,1300,.0062f);ring(1.145f,.003f,1200,.0058f); // the bright outer ring and two faint ones
  for(int i=0,k=0;i<400&&k<26;i++){V p=V(.42f,.50f,.35f)+g.dir()*V(.75f,.6f,.4f)*powf(g.f(),.5f);if(cakeSolid(p,false)<.05f||cakeSolid(worldToSlice(p),true)<.05f)continue;float s=g.r(.012f,.030f);add(p,V(s,s*1.2f,s),SUGAR,true,nullptr);k++;}} // it may rain diamonds
