/* d3.js: a small 3D world for the stories. No library, works offline.
   Models are built once from simple shapes. A scene places many copies of them, moves a camera, and the picture is
   copied into the normal 480 x 360 stage, so labels, glows and taps keep working on top of it.
   Everything is a pure function of story time, so a story can be paused, scrubbed and replayed. */
const V3={
 add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],
 dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 len:a=>Math.hypot(a[0],a[1],a[2]),norm(a){const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,p)=>[a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p,a[2]+(b[2]-a[2])*p]};
const M4={
 mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o},
 persp(f,as,n,z){const t=1/Math.tan(f/2),o=new Float32Array(16);o[0]=t/as;o[5]=t;o[10]=(z+n)/(n-z);o[11]=-1;o[14]=2*z*n/(n-z);return o},
 ortho(r,n,z){const o=new Float32Array(16);o[0]=1/r;o[5]=1/r;o[10]=-2/(z-n);o[14]=-(z+n)/(z-n);o[15]=1;return o},
 look(e,c,u=[0,1,0]){const z=V3.norm(V3.sub(e,c)),x=V3.norm(V3.cross(u,z)),y=V3.cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V3.dot(x,e),-V3.dot(y,e),-V3.dot(z,e),1])}};
const c3=h=>{const c=hex(h);return[c[0]/255,c[1]/255,c[2]/255]};

/* ---------- a model: shapes joined into one mesh. Each shape may hang on a limb (a joint that turns) ---------- */
/* limb: {i: angle slot 0..7, p: joint point, ax: 0 x | 1 y | 2 z | 3 cloth wave, k: strength}. up: the limb it hangs on */
class Model{
 constructor(){this.v=[];this.n=0;this.L=null;this.U=null;this.b=[1e9,1e9,1e9,-1e9,-1e9,-1e9]}
 limb(l,u){this.L=l||null;this.U=u||null;return this}
 vert(p,n,c,m){const L=this.L,U=this.U;this.v.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0],c[1],c[2],m,L?L.p[0]:0,L?L.p[1]:0,L?L.p[2]:0,L?L.i+L.ax*10:-1,L&&L.k!==undefined?L.k:1,U?U.p[0]:0,U?U.p[1]:0,U?U.p[2]:0,U?U.i+U.ax*10:-1,U&&U.k!==undefined?U.k:1);this.n++;for(let i=0;i<3;i++){this.b[i]=Math.min(this.b[i],p[i]);this.b[i+3]=Math.max(this.b[i+3],p[i])}}
 tri(a,b,c,col,m=0,na,nb,nc){const n=na?null:V3.norm(V3.cross(V3.sub(b,a),V3.sub(c,a)));this.vert(a,na||n,col,m);this.vert(b,nb||n,col,m);this.vert(c,nc||n,col,m)}
 quad(a,b,c,d,col,m=0){this.tri(a,b,c,col,m);this.tri(a,c,d,col,m)}
 /* o: at [x,y,z], rot [x,y,z], m: 0 plain, 1 takes the tint, 2 glows, 3 takes the second tint, 4 metal */
 _x(o){const r=o.rot,t=o.at||[0,0,0];let f=(p,w)=>w?[p[0],p[1],p[2]]:[p[0]+t[0],p[1]+t[1],p[2]+t[2]];if(r){const[sx,cx,sy,cy,sz,cz]=[Math.sin(r[0]),Math.cos(r[0]),Math.sin(r[1]),Math.cos(r[1]),Math.sin(r[2]||0),Math.cos(r[2]||0)];f=(p,w)=>{let[x,y,z]=p;[x,y]=[x*cz-y*sz,x*sz+y*cz];[y,z]=[y*cx-z*sx,y*sx+z*cx];[x,z]=[x*cy+z*sy,-x*sy+z*cy];return w?[x,y,z]:[x+t[0],y+t[1],z+t[2]]}}return f}
 box(w,h,d,col,o={}){const f=this._x(o),c=typeof col==='string'?c3(col):col,m=o.m||0,x=w/2,z=d/2,tp=o.top===undefined?1:o.top,y0=o.mid?-h/2:0,y1=y0+h,P=[[-x,y0,-z],[x,y0,-z],[x,y0,z],[-x,y0,z],[-x*tp,y1,-z*tp],[x*tp,y1,-z*tp],[x*tp,y1,z*tp],[-x*tp,y1,z*tp]].map(p=>f(p));[[3,2,6,7],[1,0,4,5],[2,1,5,6],[0,3,7,4],[7,6,5,4],[0,1,2,3]].forEach(q=>this.quad(P[q[0]],P[q[1]],P[q[2]],P[q[3]],c,m));return this}
 /* turn a profile [[radius,height],...] around: columns, domes, turbans, heads */
 lathe(pr,col,o={}){const f=this._x(o),c=typeof col==='string'?c3(col):col,m=o.m||0,s=o.s||10,sq=o.sq||[1,1],a0=o.a0||0,a1=o.a1===undefined?TAU:o.a1,R=[];
  pr.forEach((q,i)=>{const a=pr[Math.max(0,i-1)],b=pr[Math.min(pr.length-1,i+1)];let ny=a[0]-b[0],nr=b[1]-a[1];const l=Math.hypot(ny,nr)||1;ny/=l;nr/=l;const row=[];for(let k=0;k<=s;k++){const t=a0+(a1-a0)*k/s,x=Math.cos(t),z=Math.sin(t);row.push([f([x*q[0]*sq[0],q[1],z*q[0]*sq[1]]),V3.norm(f([x*nr/sq[0],ny,z*nr/sq[1]],1)),q[2]?c3(q[2]):c])}R.push(row)});
  for(let i=0;i<R.length-1;i++)for(let k=0;k<s;k++){const A=R[i][k],B=R[i+1][k],C=R[i+1][k+1],D=R[i][k+1];const put=(p,q,r)=>{if(o.flat){this.tri(p[0],q[0],r[0],q[2],m)}else{this.vert(p[0],p[1],p[2],m);this.vert(q[0],q[1],q[2],m);this.vert(r[0],r[1],r[2],m)}};if(pr[i+1][0]>1e-4)put(A,B,C);if(pr[i][0]>1e-4)put(A,C,D)}return this}
 cyl(r0,r1,h,col,o={}){const y=o.mid?-h/2:0;return this.lathe([[0,y],[r0,y],[r0,y],[r1,y+h],[r1,y+h],[0,y+h]].map(a=>a),col,o)}
 ball(rx,ry,rz,col,o={}){const n=o.n||7,P=[];for(let i=0;i<=n;i++){const a=-Math.PI/2+Math.PI*i/n;P.push([Math.cos(a),Math.sin(a)*ry])}return this.lathe(P,col,{s:o.s||10,...o,sq:[rx,rz]})}
 /* a flat shape with thickness; points go round in x,y */
 slab(pts,d,col,o={}){const f=this._x(o),c=typeof col==='string'?c3(col):col,sc=o.side?c3(o.side):c,m=o.m||0;let a=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];a+=p[0]*q[1]-q[0]*p[1]});const P=a<0?[...pts].reverse():pts;earcut3(P).forEach(t=>{const[A,B,C]=t.map(i=>P[i]);this.tri(f([A[0],A[1],d/2]),f([B[0],B[1],d/2]),f([C[0],C[1],d/2]),c,m);if(!o.open)this.tri(f([A[0],A[1],-d/2]),f([C[0],C[1],-d/2]),f([B[0],B[1],-d/2]),c,m)});P.forEach((p,i)=>{const q=P[(i+1)%P.length];this.quad(f([p[0],p[1],-d/2]),f([q[0],q[1],-d/2]),f([q[0],q[1],d/2]),f([p[0],p[1],d/2]),sc,m)});return this}
 /* cloth: a grid that waves; x=0 is fixed */
 cloth(w,h,cols,o={}){const f=this._x(o),nx=o.nx||8,m=o.m||0;for(let r=0;r<cols.length;r++){const y0=h*(1-(r+1)/cols.length),y1=h*(1-r/cols.length),c=c3(cols[r]);for(let i=0;i<nx;i++){const x0=w*i/nx,x1=w*(i+1)/nx;this.quad(f([x0,y0,0]),f([x1,y0,0]),f([x1,y1,0]),f([x0,y1,0]),c,m);this.quad(f([x0,y1,0]),f([x1,y1,0]),f([x1,y0,0]),f([x0,y0,0]),c,m)}}return this}
}
/* cut a simple polygon into triangles (ear clipping) */
function earcut3(P){const I=P.map((_,i)=>i),T=[],ar=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);let g=0;while(I.length>3&&g++<4000){let ok=0;for(let i=0;i<I.length;i++){const a=I[(i+I.length-1)%I.length],b=I[i],c=I[(i+1)%I.length],A=P[a],B=P[b],C=P[c];if(ar(A,B,C)<=1e-9)continue;let inn=0;for(const k of I){if(k===a||k===b||k===c)continue;const p=P[k];if(ar(A,B,p)>=0&&ar(B,C,p)>=0&&ar(C,A,p)>=0){inn=1;break}}if(inn)continue;T.push([a,b,c]);I.splice(i,1);ok=1;break}if(!ok)break}if(I.length>=3)for(let i=1;i<I.length-1;i++)T.push([I[0],I[i],I[i+1]]);return T}

const W3={
 ok:null,gl:null,models:{},prog:{},
 VS:`#version 300 es
precision highp float;precision highp int;
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aC;layout(location=3)in vec4 aL;layout(location=4)in float aLk;layout(location=5)in vec4 aU;layout(location=6)in float aUk;
layout(location=7)in vec4 iP;layout(location=8)in vec4 iS;layout(location=9)in vec4 iT;layout(location=10)in vec4 iR;layout(location=11)in vec4 iA;layout(location=12)in vec4 iB;
uniform mat4 uVP;uniform mat4 uSM;uniform vec4 uMir;
out vec3 vN;out vec3 vW;out vec3 vC;out float vM;out vec4 vS;out float vA;
float ang(int i){return i<4?iA[i]:iB[i-4];}
void limb(vec4 L,float k,inout vec3 p,inout vec3 n){if(L.w<-.5)return;int c=int(L.w+.5);int ax=c/10;int i=c-ax*10;float a=ang(i);
 if(ax==3){float x=length(p-L.xyz);p.z+=sin(a-x*k*2.2)*x*.17;p.y+=sin(a*.7-x*k*1.7)*x*.05;n=normalize(n+vec3(cos(a-x*k*2.2)*.5,0.,0.));return;}
 a*=k;float s=sin(a),q=cos(a);vec3 d=p-L.xyz;
 if(ax==0){d.yz=vec2(d.y*q-d.z*s,d.y*s+d.z*q);n.yz=vec2(n.y*q-n.z*s,n.y*s+n.z*q);}
 else if(ax==1){d.xz=vec2(d.x*q+d.z*s,-d.x*s+d.z*q);n.xz=vec2(n.x*q+n.z*s,-n.x*s+n.z*q);}
 else{d.xy=vec2(d.x*q-d.y*s,d.x*s+d.y*q);n.xy=vec2(n.x*q-n.y*s,n.x*s+n.y*q);}p=d+L.xyz;}
void main(){vec3 p=aP,n=aN;limb(aL,aLk,p,n);limb(aU,aUk,p,n);p*=iS.xyz;n/=iS.xyz;
 float s=sin(iS.w),c=cos(iS.w);p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);
 s=sin(iR.w);c=cos(iR.w);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);
 s=sin(iP.w);c=cos(iP.w);p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);n.xz=vec2(n.x*c+n.z*s,-n.x*s+n.z*c);
 p+=iP.xyz;vA=1.;if(uMir.x>.5){vA=p.y-uMir.y;p.y=2.*uMir.y-p.y;n.y=-n.y;}
 vW=p;vN=n;int m=int(aC.w+.5);vC=m==1?iT.rgb*aC.rgb:m==3?iR.rgb*aC.rgb:aC.rgb;vC=mix(vC,vec3(1.),0.);vM=m==2?1.:m==4?2.:0.;if(iT.w>1.5)vM=1.;vS=uSM*vec4(p,1.);gl_Position=uVP*vec4(p,1.);}`,
 FS:`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vN;in vec3 vW;in vec3 vC;in float vM;in vec4 vS;in float vA;out vec4 o;
uniform vec3 uE,uL,uLc,uSk,uGr,uFg;uniform vec4 uF;uniform vec4 uMir;uniform sampler2DShadow uSh;uniform float uSo;uniform vec4 uPl[4];uniform vec3 uPc[4];uniform vec2 uAl;
float sh(vec3 n){if(uSo<=0.)return 1.;vec3 q=vS.xyz/vS.w*.5+.5;if(q.x<.01||q.x>.99||q.y<.01||q.y>.99||q.z>1.)return 1.;q.z-=.0016;vec2 t=vec2(1./2048.);float s=0.;s+=texture(uSh,q+vec3(-t.x,-t.y,0.));s+=texture(uSh,q+vec3(t.x,-t.y,0.));s+=texture(uSh,q+vec3(-t.x,t.y,0.));s+=texture(uSh,q+vec3(t.x,t.y,0.));vec2 e=abs(q.xy-.5)*2.;float f=smoothstep(.8,1.,max(e.x,e.y));return mix(mix(1.,s*.25,uSo),1.,f);}
void main(){if(vA<0.)discard;vec3 n=normalize(vN);vec3 v=normalize(uE-vW);vec3 a=pow(vC,vec3(2.2));vec3 col;float gs=0.;
 if(vM>.5&&vM<1.5){col=a*2.1;}else{
 float d=max(dot(n,uL),0.);float s=d>0.?sh(n):0.;vec3 am=mix(uGr,uSk,n.y*.5+.5);float rim=pow(1.-max(dot(n,v),0.),3.)*.35;
 vec3 li=am+uLc*d*s;for(int i=0;i<4;i++){if(uPl[i].w<=0.)continue;vec3 r=uPl[i].xyz-vW;float l=length(r);li+=uPc[i]*max(dot(n,r/l)*.7+.3,0.)*pow(max(1.-l/uPl[i].w,0.),2.);}
 col=a*li+uLc*rim*(.25+.75*s)*.35;vec3 h=normalize(uL+v);float sp=pow(max(dot(n,h),0.),vM>1.5?40.:18.)*(vM>1.5?1.6:.08)*s;if(uAl.x>0.)sp=pow(max(dot(n,h),0.),60.)*1.2;gs=sp;col+=uLc*sp;}
 float ds=length(uE-vW);float f=1.-exp(-pow(max(ds-uF.x,0.)*uF.y,1.3));f*=mix(1.,exp(-max(vW.y,0.)*uF.z),step(.0001,uF.z));col=mix(col,uFg,clamp(f,0.,uF.w));
 col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);col=mix(vec3(dot(col,vec3(.3,.59,.11))),col,1.22);o=vec4(pow(clamp(col,0.,1.),vec3(1./2.2)),1.);if(uMir.x>.5)o.a=1.;if(uAl.x>0.){float A=clamp(uAl.x+uAl.y*pow(1.-abs(dot(n,v)),2.)+gs,0.,1.);o=vec4(o.rgb*A,A);}}`,
 DF:`#version 300 es
precision highp float;in vec3 vN;in vec3 vW;in vec3 vC;in float vM;in vec4 vS;in float vA;void main(){}`,
 SV:`#version 300 es
precision highp float;out vec2 q;void main(){q=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(q,.99999,1.);}`,
 SF:`#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform vec3 uX,uY,uZ,uA,uB,uC,uL,uSun;uniform vec4 uCl;uniform float uT;uniform float uSt;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){vec3 d=normalize(uX*q.x+uY*q.y+uZ);float y=d.y;vec3 c=y>0.?mix(uB,uA,pow(clamp(y*1.7,0.,1.),.62)):mix(uB,uC,clamp(-y*5.,0.,1.));
 float s=max(dot(d,uL),0.);c+=uSun*(pow(s,900.)*3.+pow(s,60.)*.42+pow(s,7.)*.24);
 if(uSt>0.&&(y>0.||uSt>1.)){float ys=abs(y);vec2 p=d.xz/(ys+.35)*46.+(y<0.?173.:0.);float r=h(floor(p));vec2 g=fract(p)-.5;c+=vec3(1.,.95,.85)*uSt*step(.955,r)*smoothstep(.16,.0,length(g-(vec2(h(floor(p)+3.),h(floor(p)+9.))-.5)*.5))*(.55+.45*sin(uT*2.+r*400.))*(uSt>1.?.8:smoothstep(0.,.3,y));}
 if(uCl.w>0.&&y>.015){vec2 p=d.xz/(y+.12)*.9+vec2(uT*.012,0.);float f=fb(p*1.5);float k=smoothstep(.5-.1*uCl.w,.86,f)*smoothstep(.015,.2,y)*min(uCl.w,1.);c=mix(c,uCl.rgb+uSun*pow(s,5.)*.5,k*.85);}
 o=vec4(pow(clamp(c,0.,1.),vec3(1.)),1.);}`,
 PV:`#version 300 es
precision highp float;layout(location=0)in vec2 aQ;layout(location=1)in vec4 iP;layout(location=2)in vec4 iC;layout(location=3)in vec2 iX;uniform mat4 uVP;uniform vec3 uX,uY;out vec2 q;out vec4 c;out float s;void main(){float a=iX.x,k=cos(a),m=sin(a);vec2 r=vec2(aQ.x*k-aQ.y*m,aQ.x*m+aQ.y*k);q=aQ;c=iC;s=iX.y;gl_Position=uVP*vec4(iP.xyz+(uX*r.x+uY*r.y)*iP.w,1.);}`,
 PF:`#version 300 es
precision highp float;in vec2 q;in vec4 c;in float s;out vec4 o;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float r=length(q);if(r>1.)discard;float a;vec3 k=c.rgb;if(s>=0.){float f=n(q*2.1+s)*.6+n(q*4.7+s*3.)*.4;a=smoothstep(1.,.15,r+(f-.5)*.9);k*=.72+.42*smoothstep(-.9,.9,q.y*.7+f*.7);}else a=pow(1.-r,s<-1.5?1.2:2.2);a*=c.a;o=vec4(k*a,s<0.?0.:a);}`,
 WF:`#version 300 es
precision highp float;in vec2 w;out vec4 o;uniform vec3 uE,uL,uA,uB,uSun;uniform float uT;uniform sampler2D uRf;uniform vec2 uRz;uniform vec4 uFg;uniform float uAm;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=w*.9;float e=.08,t=uT*.8;vec2 g=vec2(n(p+vec2(e+t,t*.4))-n(p+vec2(t-e,t*.4)),n(p*1.7+vec2(-t*.6,e+t))-n(p*1.7+vec2(-t*.6,t-e)))/e*.06*uAm;vec3 N=normalize(vec3(-g.x,1.,-g.y));vec3 P=vec3(w.x,0.,w.y);vec3 v=normalize(uE-P);float f=.12+.88*pow(1.-max(dot(N,v),0.),3.);
 vec2 uv=gl_FragCoord.xy/uRz+N.xz*.11;vec3 r=texture(uRf,uv).rgb;vec3 c=mix(uA,r,clamp(f+.25,0.,.92));vec3 H=normalize(uL+v);c+=uSun*pow(max(dot(N,H),0.),220.)*1.1;float d=length(uE-P);c=mix(c,uFg.rgb,clamp(1.-exp(-max(d-uFg.w,0.)*.02),0.,.9));o=vec4(c,1.);}`,
 WV:`#version 300 es
precision highp float;layout(location=0)in vec2 aQ;uniform mat4 uVP;uniform vec4 uR;uniform float uYy;out vec2 w;void main(){w=uR.xy+aQ*uR.zw;gl_Position=uVP*vec4(w.x,uYy,w.y,1.);}`,

 /* true = ready, 0 = the graphics card is still preparing (nothing freezes meanwhile), false = no 3D here */
 init(){if(this.ok!==null)return this.ok;if(this.wait)return this.ready();try{const cv=this.cv=document.createElement('canvas');cv.width=640;cv.height=480;const gl=this.gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});if(!gl)return this.ok=false;
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.ok=false;this.lost=1});cv.addEventListener('webglcontextrestored',()=>{this.ok=null;this.lost=0;this.wait=null;for(const k in this.models)this.models[k].vao=null;for(const x in SC)SC[x].rdy=0});
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);return{p,u:{}}};
  this.prog={main:pr(this.VS,this.FS),dep:pr(this.VS,this.DF),sky:pr(this.SV,this.SF),part:pr(this.PV,this.PF),wat:pr(this.WV,this.WF)};this.wait={x:gl.getExtension('KHR_parallel_shader_compile')};return this.ready()}catch(e){console.error('3d '+e.message);return this.ok=false}},
 ready(){const gl=this.gl,x=this.wait.x;try{if(x)for(const k in this.prog)if(!gl.getProgramParameter(this.prog[k].p,x.COMPLETION_STATUS_KHR))return 0;
  for(const k in this.prog){const{p,u}=this.prog[k];if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(k+' '+gl.getProgramInfoLog(p)+gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)||'').join(' '));const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i),q=a.name.replace('[0]','');u[q]=gl.getUniformLocation(p,a.name)}}
  const S=this.S=2048,tx=this.shT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,S,S);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]].forEach(q=>gl.texParameteri(gl.TEXTURE_2D,q[0],q[1]));const fb=this.shF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tx,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
  /* what the water mirrors */
  const rt=this.rfT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,rt);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,512,384);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(q=>gl.texParameteri(gl.TEXTURE_2D,q[0],q[1]));const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,512,384);const rf=this.rfF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,rf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,rt,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  this.ib=gl.createBuffer();this.pb=gl.createBuffer();this.qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  this.pv=gl.createVertexArray();gl.bindVertexArray(this.pv);gl.bindBuffer(gl.ARRAY_BUFFER,this.qb);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,this.pb);[[1,4,0],[2,4,16],[3,2,32]].forEach(q=>{gl.enableVertexAttribArray(q[0]);gl.vertexAttribPointer(q[0],q[1],gl.FLOAT,false,40,q[2]);gl.vertexAttribDivisor(q[0],1)});
  this.wv=gl.createVertexArray();gl.bindVertexArray(this.wv);gl.bindBuffer(gl.ARRAY_BUFFER,this.qb);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);this.ev=gl.createVertexArray();gl.bindVertexArray(null);
  this.dat=new Float32Array(24*6000);this.pd=new Float32Array(10*3000);return this.ok=true}catch(e){console.error('3d '+e.message);return this.ok=false}},
 /* register a model: it is built the first time it is needed */
 def(k,f,o={}){this.models[k]={f,vao:null,...o}},
 geo(k){if(!this.models[k]&&k.slice(0,2)==='T:')this.def(k,M=>Glyph.word(M,k.slice(2)));const m=this.models[k];if(!m)throw new Error('no model '+k);if(!m.arr){const o=new Model();m.f(o);m.arr=new Float32Array(o.v);m.n=o.n}return m},
 get(k){if(!this.models[k]&&k.slice(0,2)==='T:')this.geo(k);const m=this.models[k];if(!m)throw new Error('no model '+k);if(!m.vao){const gl=this.gl;this.geo(k);m.vao=gl.createVertexArray();gl.bindVertexArray(m.vao);const b=m.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,m.arr,gl.STATIC_DRAW);[[0,3,0],[1,3,12],[2,4,24],[3,4,40],[4,1,56],[5,4,60],[6,1,76]].forEach(q=>{gl.enableVertexAttribArray(q[0]);gl.vertexAttribPointer(q[0],q[1],gl.FLOAT,false,80,q[2])});m.ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,m.ib);for(let i=0;i<6;i++){gl.enableVertexAttribArray(7+i);gl.vertexAttribPointer(7+i,4,gl.FLOAT,false,96,i*16);gl.vertexAttribDivisor(7+i,1)}gl.bindVertexArray(null);m.arr=null}return m},
 /* get a film ready in steps of ms: build every model it needs (js/d3need.js), then paint each part once. true = ready.
    The models of the last two films stay; older ones are given back, so a phone never runs out of memory */
 prep(d,ms){if(d.rdy||this.ok!==true)return true;const t0=performance.now();if(!d._p){const N=typeof NEED!=='undefined'&&NEED[d.id];d._p={N:N?N.split(' ').reverse():[],g:0};this.keep(d.id)}const P=d._p,B=d.beats;this.pr=1;try{do{if(P.N.length){const k=P.N.pop();if(this.models[k]||k.slice(0,2)==='T:')this.get(k)}else if(P.g<B.length){const c=Quiet.ctx();c.save();try{d.draw(c,B[P.g][0]+.5,{mx:0,my:0,now:1,W:480,H:360})}finally{c.restore()}P.g++}else{d.rdy=1;d.hold=0;d._p=null;return true}}while(performance.now()-t0<ms)}finally{this.pr=0}return false},
 kept:[],keep(id){if(this.kept[0]===id)return;this.kept=[id,...this.kept.filter(x=>x!==id)].slice(0,2);if(typeof NEED==='undefined')return;const S=new Set(this.kept.flatMap(x=>(NEED[x]||'').split(' '))),gl=this.gl;for(const k in this.models){const m=this.models[k];if(!m.vao||S.has(k))continue;gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.vb);gl.deleteBuffer(m.ib);m.vao=null}for(const x in SC)if(SC[x].rdy&&!this.kept.includes(x))SC[x].rdy=0},
 /* asked by the player before each picture: true = keep showing the cover. Never longer than 3.5 seconds, and only once per opening: after that the film plays and the rest is built in 2 ms steps */
 hold(d){if(this.init()===0)return true;if(this.ok&&!d.rdy){const t=performance.now();d.hs=(d.hs||0)+Math.min(200,t-(d.hl||t));d.hl=t;const go=ms=>{try{return this.prep(d,ms)}catch(e){console.error('3d prep '+e.message);d.rdy=1;return true}};if(!d.over&&d.hs<3500){Perf.e=.016;Perf.n=0;if(!go(24)){d.hold=1;return true}}else{d.over=1;go(2)}}if(d.rdy)d.hs=d.over=0;d.hl=0;d.hold=0;return false},
 begin(){this.list=new Map();this.P=[];this.gls=[];this.count=0},
 /* put one copy: o = {at,yaw,s,sx,sy,sz,pitch,roll,col,col2,glow,a:[8 joint angles]} */
 put(k,o){let L=this.list.get(k);if(!L)this.list.set(k,L=[]);L.push(o);this.count++},
 /* the same, but see-through: al = how solid it is from the front (0..1), rim = how much more solid at its edge. At most ~80 a picture */
 glass(k,o){if(this.gls.length<160)this.gls.push([k,o])},
 /* soft balls: smoke and dust (kind 0) or light and fire (kind -1) */
 puff(x,y,z,r,col,a,kind=0,rot=0,seed=0){if(a<=.004||r<=0||this.P.length>=3000)return;this.P.push([x,y,z,r,col[0],col[1],col[2],a,rot,kind<0?kind:seed+.01])},
 /* one copy written into the numbers for the graphics card */
 inst(d,i,o){const p=o.at,q=o.s===undefined?1:o.s,c=o.col||W3.W1,e=o.col2||W3.W1,a=o.a;d[i++]=p[0];d[i++]=p[1];d[i++]=p[2];d[i++]=o.yaw||0;d[i++]=q*(o.sx||1);d[i++]=q*(o.sy||1);d[i++]=q*(o.sz||1);d[i++]=o.pitch||0;d[i++]=c[0];d[i++]=c[1];d[i++]=c[2];d[i++]=o.glow?2:1;d[i++]=e[0];d[i++]=e[1];d[i++]=e[2];d[i++]=o.roll||0;for(let j=0;j<8;j++)d[i++]=a?a[j]||0:0;},
 fill(){const d=this.dat;let n=0;const R=[];for(const[k,L]of this.list){const m=this.get(k),s=n;for(const o of L){if(n>=6000)break;this.inst(d,n*24,o);n++}R.push([m,s,n-s])}const gl=this.gl;for(const[m,s,c]of R){gl.bindBuffer(gl.ARRAY_BUFFER,m.ib);gl.bufferData(gl.ARRAY_BUFFER,d.subarray(s*24,(s+c)*24),gl.DYNAMIC_DRAW)}return R},W1:[1,1,1],
 /* cam {e:[eye],l:[look],f:field of view degrees,roll}; env: see ENV below */
 render(cam,E,now,w=640,h=480){const gl=this.gl,cv=this.cv;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const R=this.fill(),up=cam.roll?[Math.sin(cam.roll),Math.cos(cam.roll),0]:[0,1,0],V=M4.look(cam.e,cam.l,up),fv=(cam.f||42)*Math.PI/180,PR=M4.persp(fv,w/h,.3,E.far||420),VP=this.VP=M4.mul(PR,V),L=V3.norm(E.sun);
  const sr=E.sr||34,sc=E.sc||cam.l,LV=M4.look(V3.add(sc,V3.mul(L,sr*2.4)),sc,Math.abs(L[1])>.98?[0,0,1]:[0,1,0]),SM=M4.mul(M4.ortho(sr,.5,sr*5),LV);
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.disable(gl.BLEND);gl.depthMask(true);
  const set=(p,vp,mir)=>{gl.useProgram(p.p);const u=p.u;gl.uniformMatrix4fv(u.uVP,false,vp);if(u.uSM)gl.uniformMatrix4fv(u.uSM,false,SM);gl.uniform4f(u.uMir,mir?1:0,E.water?E.water.y:0,0,0);if(!u.uE)return;gl.uniform3fv(u.uE,mir?[cam.e[0],cam.e[1],cam.e[2]]:cam.e);gl.uniform3fv(u.uL,mir?[L[0],-L[1],L[2]]:L);gl.uniform3fv(u.uLc,V3.mul(c3(E.lc||'#fff0d0'),E.li===undefined?2.3:E.li));gl.uniform3fv(u.uSk,V3.mul(c3(E.amb||'#9fc4ff'),E.ai===undefined?.75:E.ai));gl.uniform3fv(u.uGr,V3.mul(c3(E.gnd||'#b08a5a'),(E.ai===undefined?.75:E.ai)*.62));gl.uniform3fv(u.uFg,c3(E.fog||E.hor).map(x=>Math.pow(x,1.9)));gl.uniform4f(u.uF,E.f0===undefined?30:E.f0,E.f1===undefined?.012:E.f1,E.f2||0,E.fm||.96);gl.uniform1f(u.uSo,mir||E.li===0?0:E.so===undefined?.86:E.so);gl.uniform1i(u.uSh,0);gl.uniform2f(u.uAl,0,0);const pl=E.pl||[],a=new Float32Array(16),b=new Float32Array(12);pl.slice(0,4).forEach((q,i)=>{a.set([q[0],q[1],q[2],q[3]],i*4);b.set(q[4],i*3)});gl.uniform4fv(u.uPl,a);gl.uniform3fv(u.uPc,b)};
  const lite=Perf.k<.75,all=sh=>{for(const[m,,c]of R){if(!c||sh&&(m.nosh||lite&&m.small))continue;gl.bindVertexArray(m.vao);gl.drawArraysInstanced(gl.TRIANGLES,0,m.n,c)}};
  gl.activeTexture(gl.TEXTURE0);
  if(E.li!==0){gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,this.shF);gl.viewport(0,0,this.S,this.S);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.6,2);set(this.prog.dep,SM);all(1);gl.disable(gl.POLYGON_OFFSET_FILL)}
  const f=V3.norm(V3.sub(cam.l,cam.e)),X=V3.norm(V3.cross(f,up)),Y=V3.cross(X,f),th=Math.tan(fv/2);
  const sky=mir=>{const p=this.prog.sky,u=p.u,k=mir?-1:1;gl.useProgram(p.p);gl.disable(gl.CULL_FACE);gl.depthMask(false);gl.uniform3fv(u.uX,[X[0]*th*w/h,X[1]*th*w/h*k,X[2]*th*w/h]);gl.uniform3fv(u.uY,[Y[0]*th,Y[1]*th*k,Y[2]*th]);gl.uniform3fv(u.uZ,[f[0],f[1]*k,f[2]]);gl.uniform3fv(u.uA,c3(E.top));gl.uniform3fv(u.uB,c3(E.hor));gl.uniform3fv(u.uC,c3(E.low||E.hor));gl.uniform3fv(u.uL,L);gl.uniform3fv(u.uSun,V3.mul(c3(E.sunc||'#ffd9a0'),E.si===undefined?1:E.si));const cl=c3(E.cl||'#ffffff');gl.uniform4f(u.uCl,cl[0],cl[1],cl[2],E.ca===undefined?.9:E.ca);gl.uniform1f(u.uT,now);gl.uniform1f(u.uSt,E.st||0);gl.bindVertexArray(this.ev);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.CULL_FACE);gl.depthMask(true)};
  gl.bindTexture(gl.TEXTURE_2D,this.shT);
  const parts=mir=>{const P=this.P,e=cam.e;if(!P.length)return;if(!mir){P.forEach(p=>p.d=(p[0]-e[0])*f[0]+(p[1]-e[1])*f[1]+(p[2]-e[2])*f[2]);P.sort((a,b)=>b.d-a.d)}const d=this.pd,wy=mir?E.water.y:0;let n=0;for(const p of P){if(!mir&&p.d<.4||mir&&p[9]>=0)continue;const fa=mir?.7:cl((p.d-.4)/2.5);for(let i=0;i<10;i++)d[n*10+i]=p[i];if(mir)d[n*10+1]=2*wy-p[1];d[n*10+7]*=fa;n++}if(!n)return;const pr=this.prog.part,u=pr.u;gl.useProgram(pr.p);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform3fv(u.uX,X);gl.uniform3fv(u.uY,Y);gl.bindBuffer(gl.ARRAY_BUFFER,this.pb);gl.bufferData(gl.ARRAY_BUFFER,d.subarray(0,n*10),gl.DYNAMIC_DRAW);gl.bindVertexArray(this.pv);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);gl.depthMask(true);gl.disable(gl.BLEND);gl.enable(gl.CULL_FACE)};
  if(E.water){gl.bindFramebuffer(gl.FRAMEBUFFER,this.rfF);gl.viewport(0,0,512,384);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);sky(1);gl.cullFace(gl.FRONT);set(this.prog.main,VP,1);all();gl.cullFace(gl.BACK);parts(1)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);sky(0);set(this.prog.main,VP,0);all();
  if(E.water){const p=this.prog.wat,u=p.u,q=E.water;gl.useProgram(p.p);gl.bindTexture(gl.TEXTURE_2D,this.rfT);gl.uniform1i(u.uRf,0);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform4f(u.uR,q.x,q.z,q.w,q.d);gl.uniform1f(u.uYy,q.y);gl.uniform3fv(u.uE,cam.e);gl.uniform3fv(u.uL,L);gl.uniform3fv(u.uA,c3(q.col||'#1f6a86'));gl.uniform3fv(u.uSun,V3.mul(c3(E.sunc||'#ffd9a0'),E.li===0?0:1));gl.uniform1f(u.uT,now);gl.uniform2f(u.uRz,w,h);gl.uniform1f(u.uAm,q.am===undefined?1:q.am);const g=c3(E.fog||E.hor);gl.uniform4f(u.uFg,g[0],g[1],g[2],E.f0===undefined?30:E.f0);gl.disable(gl.CULL_FACE);gl.bindVertexArray(this.wv);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  if(this.gls&&this.gls.length){const e=cam.e,Q=this.gls;Q.forEach(q=>{const p=q[1].at;q[2]=(p[0]-e[0])*f[0]+(p[1]-e[1])*f[1]+(p[2]-e[2])*f[2]});Q.sort((a,b)=>b[2]-a[2]);set(this.prog.main,VP,0);const u=this.prog.main.u;gl.bindTexture(gl.TEXTURE_2D,this.shT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);const d=this.gd=this.gd||new Float32Array(24);for(const[k,o]of Q){const m=this.get(k);this.inst(d,0,o);gl.bindBuffer(gl.ARRAY_BUFFER,m.ib);gl.bufferData(gl.ARRAY_BUFFER,d,gl.DYNAMIC_DRAW);gl.uniform2f(u.uAl,Math.max(.004,o.al===undefined?.22:o.al),o.rim===undefined?.6:o.rim);gl.bindVertexArray(m.vao);gl.drawArraysInstanced(gl.TRIANGLES,0,m.n,1)}gl.depthMask(true);gl.disable(gl.BLEND)}
  parts(0);
  gl.bindVertexArray(null)},
 /* where a 3D point lands on the 480 x 360 stage. [x, y, size of 1 unit there, distance]; size 0 = behind the camera */
 on(p){const m=this.VP,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];if(w<=.1)return[0,0,0,w];return[(1+(m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w)*240,(1-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w)*180,360/w,w]},
 /* smooth camera path through keys [time, ex,ey,ez, lx,ly,lz, fov] */
 path(K,t){let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1]||a,p=K[i-1]||a,q=K[i+2]||b,d=b[0]-a[0]||1,u=cl((t-a[0])/d),u2=u*u,u3=u2*u,o=[];for(let j=1;j<8;j++){const A=a[j]===undefined?42:a[j],B=b[j]===undefined?42:b[j],P=p[j]===undefined?42:p[j],Q=q[j]===undefined?42:q[j],m0=i?(B-P)/((b[0]-p[0])||1)*d:0,m1=K[i+2]?(Q-A)/((q[0]-a[0])||1)*d:0;o.push((2*u3-3*u2+1)*A+(u3-2*u2+u)*m0+(-2*u3+3*u2)*B+(u3-u2)*m1)}return{e:o.slice(0,3),l:o.slice(3,6),f:o[6]}},
 /* film cuts: [[start, keys],...] */
 cuts(L,k){let i=0;while(i<L.length-1&&k>=L[i+1][0])i++;return this.path(L[i][1],k)},
 /* a living hand on the camera, plus hits [time, strength] */
 shake(cam,now,amp=.05,hits=[],t=0){let h=0;for(const q of hits){const d=t-q[0];if(d>=0&&d<1.1)h+=q[1]*Math.pow(1-d/1.1,2.2)}const n=(k,s)=>Math.sin(now*s+k)*.6+Math.sin(now*s*2.3+k*2.1)*.4;cam.e=[cam.e[0]+n(1,.7)*amp+n(5,41)*h,cam.e[1]+n(2,.9)*amp*.7+n(6,47)*h,cam.e[2]+n(3,.6)*amp];cam.l=[cam.l[0]+n(4,.5)*amp*.6+n(7,37)*h*.6,cam.l[1]+n(8,.8)*amp*.5+n(9,43)*h*.6,cam.l[2]];cam.roll=(cam.roll||0)+n(10,29)*h*.03;return cam},
 /* draw the finished picture into the stage */
 show(c,x=0,y=0,w=480,h=360){c.drawImage(this.cv,x,y,w,h)},
 /* fit a story to its voice. A[i] = [[scene second, word number, extra seconds],...] says which spoken word a moment belongs to; ends[i] = scene length.
    B = when each part starts, k(i,s) = scene second at s real seconds, T(i,k) = the real story time of a scene second */
 fit(id,A,ends,gap=.55){const vo=typeof VO!=='undefined'&&VO[id]||[],B=[],C=[];let b=0;ends.forEach((e,i)=>{B.push(b);const v=vo[i],P=[[0,0]];if(v){A[i].forEach(q=>{const s=(v[1][q[1]]||0)+(q[2]||0),l=P[P.length-1];if(s>l[0]+.05&&q[0]>l[1]+.02&&s<v[0]+gap-.05)P.push([s,q[0]])});P.push([v[0]+gap,e])}else P.push([e,e]);
   const n=P.length,d=[],m=[];for(let j=0;j<n-1;j++)d.push((P[j+1][1]-P[j][1])/(P[j+1][0]-P[j][0]));for(let j=0;j<n;j++)m.push(j===0?d[0]:j===n-1?d[n-2]:d[j-1]*d[j]<=0?0:2/(1/d[j-1]+1/d[j]));C.push([P,m]);b+=P[n-1][0]});
  const k=(i,s)=>{const[P,m]=C[i],n=P.length;s=cl(s,0,P[n-1][0]);let j=0;while(j<n-2&&s>=P[j+1][0])j++;const h=P[j+1][0]-P[j][0],u=(s-P[j][0])/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*P[j][1]+(u3-2*u2+u)*h*m[j]+(-2*u3+3*u2)*P[j+1][1]+(u3-u2)*h*m[j+1]};
  const T=(i,q)=>{let a=0,z=C[i][0][C[i][0].length-1][0];for(let j=0;j<22;j++){const x=(a+z)/2;k(i,x)<q?a=x:z=x}return+(B[i]+a).toFixed(2)};return{B,len:+b.toFixed(2),k,T}},
 /* picture size that suits the canvas we draw into */
 size(c){const t=c.getTransform(),k=Math.max(.5,Math.abs(t.a)),w=Math.round(Math.min(1280,Math.max(240,480*k))/8)*8;return[w,Math.round(w*.75)]}
};
/* letters and numbers made of round tubes, 1 unit high, standing on y = 0 and centred on x: W3.put('T:GDP',{at,col,s}) */
const Glyph=(()=>{const A=(x,y,rx,ry,a,b)=>{const n=Math.max(3,Math.ceil(Math.abs(b-a)/24)),o=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;o.push([x+Math.cos(t)*rx,y+Math.sin(t)*ry])}return o},L=(...p)=>{const o=[];for(let i=0;i<p.length;i+=2)o.push([p[i],p[i+1]]);return o};
const T={'0':[.56,A(.28,.5,.28,.5,90,450)],'1':[.36,L(.04,.78,.26,1,.26,0)],'2':[.54,[...A(.27,.72,.26,.28,165,-35),[.02,0],[.56,0]]],'3':[.54,[...A(.25,.75,.25,.25,150,-90)],[...A(.25,.26,.29,.26,90,-150)]],'4':[.6,L(.44,0,.44,1,0,.3,.6,.3)],'5':[.54,[[.5,1],[.08,1],[.04,.56],...A(.25,.33,.29,.33,115,-145)]],'6':[.56,[[.42,.98],[.12,.6],...A(.28,.3,.28,.3,150,510)]],'7':[.54,L(0,1,.54,1,.18,0)],'8':[.54,A(.27,.76,.23,.24,-90,270),A(.27,.26,.28,.26,90,450)],'9':[.56,[[.14,.02],[.44,.4],...A(.28,.7,.28,.3,-30,330)]],
A:[.68,L(0,0,.34,1,.68,0),L(.13,.34,.55,.34)],B:[.56,[[0,0],[0,1],...A(.28,.76,.24,.24,90,-90),[0,.52]],[[.28,.52],...A(.3,.26,.27,.26,90,-90),[0,0]]],C:[.62,A(.36,.5,.36,.5,48,312)],D:[.62,[[0,0],[0,1],...A(.2,.5,.42,.5,90,-90),[0,0]]],E:[.5,L(.5,1,0,1,0,0,.5,0),L(0,.52,.42,.52)],F:[.48,L(.48,1,0,1,0,0),L(0,.52,.4,.52)],G:[.66,[...A(.36,.5,.36,.5,48,330),[.68,.46],[.42,.46]]],H:[.6,L(0,0,0,1),L(.6,0,.6,1),L(0,.52,.6,.52)],I:[.06,L(.03,0,.03,1)],J:[.44,[[.42,1],[.42,.3],...A(.21,.24,.21,.24,0,-170)]],K:[.58,L(0,0,0,1),L(.54,1,.02,.44,.58,0)],L:[.48,L(0,1,0,0,.48,0)],M:[.76,L(0,0,.06,1,.38,.3,.7,1,.76,0)],N:[.62,L(0,0,0,1,.62,0,.62,1)],O:[.72,A(.36,.5,.36,.5,90,450)],P:[.54,[[0,0],[0,1],...A(.27,.73,.28,.27,90,-90),[0,.46]]],Q:[.72,A(.36,.5,.36,.5,90,450),L(.44,.22,.72,-.06)],R:[.58,[[0,0],[0,1],...A(.27,.73,.27,.27,90,-90),[0,.46]],L(.28,.46,.58,0)],S:[.54,[...A(.27,.75,.25,.25,35,270),...A(.27,.25,.27,.25,90,-145)]],T:[.62,L(0,1,.62,1),L(.31,1,.31,0)],U:[.6,[[0,1],...A(.3,.3,.3,.3,180,360),[.6,1]]],V:[.64,L(0,1,.32,0,.64,1)],W:[.9,L(0,1,.2,0,.45,.75,.7,0,.9,1)],X:[.6,L(0,1,.6,0),L(.6,1,0,0)],Y:[.62,L(0,1,.31,.48,.62,1),L(.31,.48,.31,0)],Z:[.58,L(0,1,.58,1,0,0,.58,0)],
'%':[.7,A(.15,.8,.14,.18,90,450),A(.55,.2,.14,.18,90,450),L(.1,0,.6,1)],'+':[.5,L(0,.45,.5,.45),L(.25,.2,.25,.7)],'-':[.34,L(0,.45,.34,.45)],'=':[.46,L(0,.32,.46,.32),L(0,.62,.46,.62)],'/':[.4,L(0,0,.4,1)],'.':[.04,L(.02,0,.021,.01)],',':[.06,L(.05,.04,0,-.14)],':':[.04,L(.02,.18,.021,.19),L(.02,.62,.021,.63)],'!':[.05,L(.025,1,.025,.34),L(.025,0,.026,.01)],'?':[.5,[...A(.24,.74,.24,.26,160,-60),[.24,.32]],L(.24,0,.241,.01)],"'":[.05,L(.025,1,.025,.8)],'(':[.2,A(.3,.5,.3,.62,130,230)],')':[.2,A(-.1,.5,.3,.62,50,-50)],'\u20b9':[.56,L(0,1,.56,1),L(0,.74,.56,.74),[[0,1],...A(.12,.74,.3,.26,90,-90),[0,.48],[.44,0]]],'&':[.6,[[.6,0],[.12,.66],...A(.27,.8,.17,.2,200,-20),[.1,.34],...A(.27,.22,.24,.22,170,360)]],'_':[.3]};
return{T,word(M,s,r=.1){const G=.24;let w=-G;for(const ch of s)w+=(T[ch]||T._)[0]+G;let x=-w/2;for(const ch of s){const g=T[ch]||T._;for(const P of g.slice(1)){const q=P.map(p=>[p[0]+x,p[1]*(1-2*r)+r,0,r]);M.tube(q,'#ffffff',{s:7,m:1});for(const e of[q[0],q[q.length-1],...(P.length<8?q.slice(1,-1):[])])M.ball(r,r,r,'#ffffff',{at:[e[0],e[1],0],s:7,n:4,m:1})}x+=g[0]+G}return M}}})();
