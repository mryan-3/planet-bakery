"""Rings of the table and paper doilies, drawn as SVG."""
import math,os
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'assets/art/');os.makedirs(A,exist_ok=True)
RING=dict(mercury="#FF8F2B",venus="#FFAE33",earth="#FFC93C",mars="#FFBDA6",jupiter="#F9CFC4",saturn="#A3D0F7",uranus="#7DB6F2",neptune="#6EA6EE")
def scallop(cx,cy,r,size):
    n=max(12,round(2*math.pi*r/size));p=[]
    for i in range(n+1):
        a=2*math.pi*i/n;x,y=cx+r*math.cos(a),cy+r*math.sin(a)
        if i==0:p.append(f"M{x:.1f} {y:.1f}")
        else:
            c=math.pi*r/n*1.08;p.append(f"A{c:.1f} {c:.1f} 0 0 1 {x:.1f} {y:.1f}")
    return " ".join(p)+"Z"
def table(name,W,H,cx,cy,radii,size,outer):
    o=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><rect width="{W}" height="{H}" fill="{RING[outer]}"/>'
    for k,r in sorted(radii.items(),key=lambda t:-t[1]):o+=f'<path d="{scallop(cx,cy,r,size)}" fill="{RING[k]}"/>'
    open(A+name+".svg","w").write(o+"</svg>")
table("table",1440,900,720,960,dict(mercury=276,venus=338,earth=452,mars=556,jupiter=640,saturn=770,uranus=850),34,"neptune")
P=dict(W=1440,H=796,cy=398,size=56)
def close(name,cx,stops,outer):table(name,1440,796,cx,398,{k:x-cx for k,x in stops.items()},56,outer)
close("ring-earth",-620,dict(mercury=52,venus=122,earth=1296),"mars")
close("ring-mars",-900,dict(venus=26,earth=128,mars=1306),"jupiter")
close("ring-saturn",-1300,dict(mars=20,jupiter=118,saturn=1330),"uranus")
table("table-phone",390,844,195,-640,dict(mercury=1,venus=1),30,"earth")
def doily():
    c=200;o=f'<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><path fill="#fff" fill-rule="evenodd" d="{scallop(c,c,182,48)}'
    def hole(r,a,rx,ry):
        x,y=c+r*math.cos(a),c+r*math.sin(a);d=math.degrees(a)+90
        ux,uy=rx*math.cos(math.radians(d)),rx*math.sin(math.radians(d))
        return f' M{x-ux:.1f} {y-uy:.1f}A{rx} {ry} {d:.1f} 1 0 {x+ux:.1f} {y+uy:.1f}A{rx} {ry} {d:.1f} 1 0 {x-ux:.1f} {y-uy:.1f}Z'
    for i in range(24):
        a=2*math.pi*i/24;o+=hole(184,a+math.pi/24,6,6)+hole(162,a,4,9)+hole(142,a+math.pi/24,4,4)
    open(A+"doily.svg","w").write(o+'"/><circle cx="200" cy="200" r="122" fill="none" stroke="#12296B" stroke-opacity=".12" stroke-width="2"/></svg>')
doily()
SUN=dict(earth=170,mars=122,saturn=62)
def close(name,stops,edge,outer):
    d=dict(stops);k=name.split('-')[1];d[k]=edge+60;table(name,1440,796,-60,398,d,38,outer)
close("ring-earth",dict(mercury=202,venus=246),1290,"mars")
close("ring-mars",dict(mercury=142,venus=164,earth=232),1290,"jupiter")
close("ring-saturn",dict(mercury=76,venus=90,earth=122,mars=156,jupiter=226),1330,"uranus")
table("table-phone",390,844,195,890,dict(mercury=172,venus=202,earth=322,mars=436,jupiter=486,saturn=650,uranus=712),26,"neptune")
table("ring-phone",390,760,195,-40,dict(mercury=1,venus=62,earth=1200),30,"earth")
close("ring-venus",dict(mercury=272),1290,"earth")
close("ring-jupiter",dict(mercury=106,venus=122,earth=172,mars=228),1310,"saturn")
table("ring-phone",390,844,195,1400,dict(venus=692,earth=1330),26,"mars")
