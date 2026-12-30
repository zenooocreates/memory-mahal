/* d3film.js: what every 3D story shares: colours, crowds, horses, dust, labels, and film() which turns scenes into a story.
   A story file is one block:  { const{army,horse,...}=F3; ...scenes...; F3.film('h1',{...}) }  see _build/gk/3d/GUIDE.md */
const F3=(()=>{
const RED=c3('#c2203a'),CRM=c3('#fff1d6'),GRN=c3('#1f8a5e'),GR2=c3('#e9f2dc'),SAF=c3('#f08a24'),YEL=c3('#ffd24a'),BLU=c3('#2f5fc0'),TEA=c3('#1aa090'),PUR=c3('#6a3fb0'),WHT=[1,1,1],BRN=[c3('#6a4028'),c3('#8a5a36'),c3('#3a2620'),c3('#c9a27a'),c3('#e9dcc8')];
const DUST=c3('#e0b47c'),SMK=c3('#efe9e2'),DK=c3('#4a3a3a'),FIR=[1,.62,.2],GLD=[1,.8,.38];
const dust=(x,y,z,p,r,a=.5,col=DUST,seed=0)=>{if(p>0&&p<1)W3.puff(x,y+p*r*.5,z,r*(.4+.9*ez.o(p)),col,a*Math.pow(1-p,1.4)*Math.min(1,p*9),0,seed*3+p,seed*7)};
/* a drifting layer of dust so the air is never empty */
const haze=(n,box,now,col=DUST,a=.16,r=5)=>{for(let i=0;i<n;i++){const p=(now*.03*(1+rnd(i))+rnd(i+40))%1;W3.puff(box[0]+p*box[1],box[2]+rnd(i+9)*2.4,box[3]+rnd(i+20)*box[4],r*(.6+rnd(i+3)),col,a*Math.sin(p*Math.PI),0,now*.05+i,i)}};
/* ranks of soldiers. o: model,rows,cols,at,gap,face,cols, walk phase, and a hook that changes one man */
const army=(o)=>{const{m,n,x,z,dx=1.15,dz=1.3,yaw=0,col,col2=CRM,ph=0,w=0,fn}=o,r=Perf.k<.75&&o.r>4?Math.ceil(o.r*.6):o.r,s=Math.sin(yaw),c=Math.cos(yaw);for(let i=0;i<r;i++)for(let j=0;j<n;j++){const id=i*97+j,a=(j-(n-1)/2)*dx+(rnd(id)-.5)*.35,b=-i*dz+(rnd(id+7)-.5)*.35,q={at:[x+a*c+b*s,0,z-a*s+b*c],yaw:yaw+(rnd(id+3)-.5)*.16,s:.94+rnd(id+5)*.14,col:V3.mul(col,.84+rnd(id+1)*.3),col2,a:Act.walk(ph+rnd(id+2)*6.28,w)};if(!w){q.a[2]=-.25;q.a[4]=wob(ph*.12,id)*.4;q.at[1]=0}else q.at[1]=Math.abs(Math.sin(ph+rnd(id+2)*6.28))*.07*w;if(fn&&fn(q,id,i,j)===0)continue;W3.put(m,q)}};
const horse=(x,z,yaw,p,rm,o={})=>{const y=Math.max(0,Math.sin(p*1+.9))*.24*(o.k===undefined?1:o.k),k=o.k===undefined?1:o.k,H=o.h||BRN[0],a=Act.gallop(p).map(v=>v*k),pt=Math.sin(p+.4)*.09*k+(o.rear||0);W3.put('horse',{at:[x,y,z],yaw,pitch:-pt,s:o.s||1,col:H,col2:o.cl||o.col||RED,a});const q=o.s||1,up=1.18*q,off=-.08*q;W3.put(rm,{at:[x+Math.sin(yaw)*off,y+up+Math.sin(p+.7)*.05*k-(o.rear?0:0),z+Math.cos(yaw)*off],yaw,pitch:-pt*.6+(o.lean===undefined?.12*k:o.lean),s:q*(o.rs||1),col:o.col||RED,col2:o.col2||CRM,a:[0,0,o.arm===undefined?-1.1+Math.sin(p)*.12:o.arm,-.8,o.head||0,o.wp===undefined?.35:o.wp,.5*k+.2+Math.sin(p*1.4)*.16,0]});return y+up};
const ELE=(m,x,z,yaw,p,n,o={})=>{const k=o.k===undefined?1:o.k,b=Math.abs(Math.sin(p))*.07*k,s=o.s||1,a=Act.ele(p,n,k,o.tr===undefined?.1:o.tr);if(o.head)a[4]+=o.head;if(o.ear)a[6]+=o.ear;W3.put(m,{at:[x,b,z],yaw,s,pitch:o.pitch||0,roll:Math.sin(p)*.025*k,col:o.col||GRN,col2:CRM,a});return b};
/* people sitting up on an elephant */
const onEle=(m,x,y,z,yaw,s,o)=>W3.put(m,{at:[x+Math.sin(yaw)*(o.f||0),y,z+Math.cos(yaw)*(o.f||0)],yaw:yaw+(o.t||0),s:s*(o.k||1),col:o.col,col2:o.col2||CRM,a:o.a||[0,0,-.6,-.6,0,.2,.2,0]});
const flag=(x,z,n,col,s=1,y=0)=>W3.put('flag',{at:[x,y,z],s,yaw:-.5,col,a:[n*5+x,0,0,0,0,0,0,0]});
const DAY={sun:[.55,.5,.62],lc:'#ffdca4',li:2.15,ai:.66,top:'#3f86c9',hor:'#ffd9a2',sunc:'#ffcf80',amb:'#a9c8f0',gnd:'#c99a62',fog:'#ecc186',f0:30,f1:.011,fm:.9,ca:1,cl:'#fff4e0',low:'#e0b070'};
const cap=(c,s,x,y,size,k,o={})=>{if(k<=0)return;G.big(c,s,x,y,size*(1+.25*(1-Math.min(1,k))),o.col||'#fff',{a:Math.min(1,k*2.6),stroke:o.st||'#7a1f2b',w:o.w||7})};
/* a name that follows a 3D person */
const tag=(c,s,p,a,bg='rgba(20,12,45,.82)',dy=0,size=14)=>{if(a<=0)return;const q=W3.on(p);if(q[2]<=0||q[0]<-20||q[0]>500)return;const y=cl(q[1]-14+dy,20,340);c.font=`700 ${size}px ${FNT}`;const w=Math.min(238,c.measureText(s).width/2+size*.55+8);G.label(c,s,cl(q[0],w,480-w),y,{size,a:Math.min(1,a*2.6),bg,pop:.7+.3*Math.min(1,a)})};
const glow3=(c,p,r,col,a)=>{const q=W3.on(p);if(q[2]>0)G.glow(c,q[0],q[1],r*q[2],col,a)};
const rays3=(c,E,n,a=.1)=>{const L=V3.norm(E.sun),e=W3._e,q=W3.on([e[0]+L[0]*200,e[1]+L[1]*200,e[2]+L[2]*200]);if(q[2]>0){G.glow(c,q[0],q[1],170,'#ffe0a0',.42);G.rays(c,q[0],q[1],n,12,430,'#fff0c8',a)}};
const snap=(c,cam,E,n)=>{W3._e=cam.e;const z=W3.size(c);W3.render(cam,E,n,z[0],z[1]);W3.show(c)};
/* one person. o: w walk 0..1, p phase, s size, col, col2, arm/arm2 (raise: -1.5 forward, -2.8 up), head, sit */
const who=(m,x,y,z,yaw,n,o={})=>{const w=o.w||0,p=(o.p||0)+n*5.4*(o.sp||1),a=w?Act.walk(p,w):[0,0,-.15+Math.sin(n*1.7+(o.p||0))*.05,-.15-Math.sin(n*1.7+(o.p||0))*.05,wob(n*.6,o.p||0)*.35,0,.12+Math.sin(n*2)*.05,0];if(o.arm!==undefined)a[2]=o.arm;if(o.arm2!==undefined)a[3]=o.arm2;if(o.head!==undefined)a[4]=o.head;if(o.wp!==undefined)a[5]=o.wp;W3.put(m,{at:[x,y+(w?Math.abs(Math.sin(p))*.06*w:0),z],yaw,s:o.s||1,pitch:o.pitch||0,roll:o.roll||0,col:o.col||CRM,col2:o.col2||WHT,a})};
/* n small lights rising or falling in a box [x,z,width,depth,height] */
const motes=(q,box,n,col=GLD,o={})=>{for(let i=0;i<q;i++){const u=(n*(o.v||.07)*(1+rnd(i)*.6)+rnd(i+1))%1;W3.puff(box[0]+(rnd(i+3)-.5)*box[2]+Math.sin(n+i)*.3,(o.y||0)+(o.down?1-u:u)*box[4],box[1]+(rnd(i+6)-.5)*box[3],(o.r||.07)*(.7+rnd(i+8)*.7),col,Math.sin(u*Math.PI)*(o.a||.8),-1)}};
/* water drops thrown up from one point: p goes 0..1 */
const splash=(x,y,z,p,s=1,q=26)=>{if(p<=0||p>=1)return;for(let i=0;i<q;i++){const a=rnd(i)*TAU,v=s*(.5+rnd(i+4));W3.puff(x+Math.cos(a)*v*p*1.5,y+v*(p*4-p*p*4.4),z+Math.sin(a)*v*p*1.5,.1*s*(1-p*.6),[.85,.96,1],(1-p)*.9,0,i,i)}};
/* film(id,{sc,taps,snd,poster}): scene second = second of the recorded voice (see _build/gk/3d/words.py). A and ends as in W3.fit are only needed to bend time.
   sc = one function per part: (c,k,n,S,dot) k = scene second, n = clock that never stops.
   taps = [[part,from,to,'fact',radius],...] in scene seconds; call dot(i,[x,y,z]) while drawing so tap i sits on its 3D thing.
   snd = [[part,scene second,'name'],...]. cut = parts that begin without a fade. The words of each part come from the 2D story, which stays as the fallback. */
const film=(id,o)=>{const OLD=SC[id],V=typeof VO!=='undefined'&&VO[id]||[],F=W3.fit(id,o.A||OLD.beats.map(()=>[]),o.ends||OLD.beats.map((_,i)=>V[i]?V[i][0]+.55:9)),B=F.B,LEN=F.len,T=F.T,pic='img/'+id.replace('+','p')+'.jpg',P=new Image();let asked=0;
 const tp=(o.taps||[]).map(q=>[Math.max(.01,T(q[0],q[1])),Math.min(T(q[0],q[2]),(B[q[0]+1]||LEN)-.05),-300,-300,q[4]||60,q[3]]),dot=(i,p)=>{const q=W3.on(p),t=tp[i];if(t&&q[2]>0){t[2]=cl(q[0],40,440);t[3]=cl(q[1],40,315)}};
 SCN(id,{len:LEN,poster:o.poster?T(o.poster[0],o.poster[1]):LEN/2,d3:1,pic,at3:T,vo:id,beats:OLD.beats.map((b,i)=>[B[i],b[1]]),snd:(o.snd||[]).map(q=>[Math.max(.01,T(q[0],q[1])),q[2]]),taps:tp,wait(){return W3.hold(this)},
 draw(c,t,S){const ok=W3.init();if(ok===0||ok&&this.hold&&!W3.pr){if(!asked){asked=1;P.src=pic}if(P.complete&&P.naturalWidth)c.drawImage(P,0,0,480,360);else OLD.draw(c,OLD.poster||OLD.len/2,S);return}if(!ok){OLD.draw(c,Math.min(OLD.len,t/LEN*OLD.len),S);return}
  let i=0;while(i<B.length-1&&t>=B[i+1])i++;o.sc[i](c,F.k(i,t-B[i]),S.now,S,dot);G.vig(c,.32);const e=(B[i+1]||LEN)-t,s=t-B[i],cut=o.cut||[],f=Math.max(cut.includes(i)?0:1-s/.28,i===B.length-1||cut.includes(i+1)?0:1-e/.22);if(f>0)G.flash(c,cl(f),'#0d0824')}});Films.made[id]=SC[id]};
return{RED,CRM,GRN,GR2,SAF,YEL,BLU,TEA,PUR,WHT,BRN,DUST,SMK,DK,FIR,GLD,dust,haze,army,horse,ELE,onEle,flag,DAY,cap,tag,glow3,rays3,snap,who,motes,splash,film}})();
/* 3D films are fetched only when their story is near, so the app starts fast however many there are.
   A film that needs models of another film says so: F3.uses('h12','h11','h13') */
F3.dep={h2:['h3','h4','h4+'],h4:['h3'],h5:['h8'],h6:['h8'],h7:['h8'],h10:['h9'],h12:['h11','h13'],h13:['h11'],h15:['h9','h10'],'h10+':['h9','h10'],'h14+':['h14'],'h5+':['h5','h7'],'h4+':['h3','h4']};F3.uses=(id,...a)=>{F3.dep[id]=a};
const Films={made:{},KITS:['d3cast','d3zoo','d3world','d3sci','d3props'],got:{},rd:{},file:id=>'js/sc/d3_'+id.replace('+','p')+'.js',
 one(u,n=0){return this.got[u]=this.got[u]||new Promise((y,no)=>{const s=document.createElement('script');s.src=u;s.dataset.film=1;s.onload=y;s.onerror=()=>{s.remove();delete this.got[u];if(n<2)setTimeout(()=>this.one(u,n+1).then(y,no),300);else no(new Error('no '+u))};document.head.append(s)})},
 /* true = nothing left to fetch: the story can open at once */
 ok(id){return!SC[id]||!!this.rd[id]},
 /* the old flat drawing of a story: for a phone without 3D, or a story that has no film */
 flat(id){for(const f in typeof OLDF!=='undefined'?OLDF:{})if(OLDF[f].includes(id)){const keep={};for(const k in SC)keep[k]=SC[k];return this.one('js/sc/'+f+'.js').then(()=>{for(const k of OLDF[f]){if(k!==id&&this.made[k])SC[k]=this.made[k];else if(k!==id&&keep[k]&&!keep[k].stub)SC[k]=keep[k];else voiceUp(k)}})}return Promise.resolve()},
 load(id){return this.got['>'+id]=this.got['>'+id]||(typeof SCW!=='undefined'&&W3.init()===false?Promise.resolve():(id[0]==='h'?Promise.all((F3.dep[id]||[]).map(x=>this.load(x))):Promise.all(this.KITS.map(x=>this.one('js/'+x+'.js')))).then(()=>this.one(this.file(id))).then(()=>Promise.all((F3.dep[id]||[]).map(x=>this.load(x)))).catch(async e=>{console.warn(e.message);if(!await Alive.check())await new Promise(()=>{})/* the helper is off: the page starts again when it is back */})).then(()=>SC[id]&&SC[id].stub?this.flat(id).catch(()=>{}):0).then(()=>{this.rd[id]=1})}};
