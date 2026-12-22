#pragma once
// Round dents with raised rims, scattered over a ball. Shared by the rocky cakes.
inline float craters(V n,float cell,float fill,float depth){V q=n/cell;int X=floorf(q.x),Y=floorf(q.y),Z=floorf(q.z);float o=0;
  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){uint32_t h=hash3(X+i+50,Y+j,Z+k);if(h01(h)>fill)continue;Rng r(h);V c=V(X+i+r.f(),Y+j+r.f(),Z+k+r.f())*cell;if(fabsf(len(c)-1)>cell*.4f)continue;
    float R=cell*r.r(.18f,.46f),d=len(n-norm(c))/R;if(d>1.7f)continue;float f=R/(cell*.46f);o+=depth*f*(-(d<1?1-d*d*d*d:0)+.55f*expf(-powf((d-1.05f)/.17f,2)));}
  return o;}
