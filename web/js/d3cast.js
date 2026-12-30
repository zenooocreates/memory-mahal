/* d3cast.js: MODERN PEOPLE for polity, science, sports, dance, news and economy stories. Read only this comment.
 All people stand on y=0, look along +z, are about 1.65 units tall. R = the person's own right (x minus), L = left (x plus).
 W3.put('c_man',{at,yaw,s,col,col2,a:[8 angles]})  or  F3.who(...)  (walks them, a little stiffer than Pose.walk).

 JOINTS of every full figure, in radians, added to its own pose:
  0 R hip  1 L hip  2 R arm  3 L arm : minus = forward and up (arm -1.5 straight ahead, -2.8 overhead), plus = back
  4 head turn (plus = to his left)   5 both elbows (plus = bend)   6 R knee  7 L knee (plus = bend)
  Arms whose pose is out to the side (c_gym, dancers) swing up and down instead: minus = up.
  [two] : 2 = both arms with the thing they hold, down/up around the chest (minus = up)  3 = the same swung sideways (plus = to world left)
  [elbow] : 5 R elbow  7 L elbow  6 both knees
 W3.kit.Pose (p = phase in radians, one step = 3.14; n = clock; i = which person) gives the 8 angles:
  run(p,k) walk(p,k) [add Pose.dy(p,run?1:0)*s to y, then the feet stay on the ground]  cheer(n,i) clap(n,i) talk(n,i) wave(n,i) idle(n,i)
  sit (a list, no function: put the figure .3*s lower; seat top is at .29*s)  throwBall(p 0..1, lets go at .56)  kick(p 0..1, right foot, hits at .52)
  punch(p 0..1,left) for c_box  swim(p) for c_swim, p grows with time  type(n,i) for c_type

 MODELS (T: col / col2 = what the two tints colour; without a tint they are white. fixed = own colours)
 Everyday: c_man T shirt/trousers  c_man2 (beard, curls) T t-shirt/trousers  c_lady T sari/blouse  c_lady2 T kameez/salwar+dupatta
  c_boy c_girl (school, bag, 1.15 tall) T shorts or skirt+tie  c_kid (1.0 tall) T t-shirt/trousers  c_suit c_boss (briefcase) T suit/tie+case  c_suitW T suit/blouse
  c_neta (Nehru jacket, white cap) T jacket/kurta  c_judge (gavel) c_lawyer c_lawyerW (file) fixed black robe, white bands  c_police c_soldier c_pilot c_worker fixed
  c_doctor c_doctorW c_nurse c_sci (flask) c_sciW fixed  c_teacher (book, pen) T sari/blouse+book  c_farmer (sickle) T turban/-  c_engineer (white helmet, plan) T shirt/-
  c_vendor (fruit basket on head) T kurta/-  c_old (stick) T kurta/pyjama  c_oldW T sari/blouse  c_astro fixed  c_chef T shirt/-  c_reporter (mic) T suit/blouse
  c_grad c_gradW fixed  c_voter (ballot paper) T sari/blouse  c_namaste T kurta/pyjama  c_namasteW T sari/blouse
 Sports: c_run c_runW T vest+shorts (use Pose.run)  c_crick (cap; plain cricketer, fielder, run-up) T kit/stripes
  c_bats [two] T kit+helmet/stripes: stands side-on, faces the bowler at +z. a[2] .9 = bat back, -1.1 = drive, -2.2 = follow through; a[3] 1.2 = sweep
  c_bowl (delivery stride, red ball) T kit/stripes: a[2] 0 = arm down, -3.1 = overhead, turn it round for the action
  c_foot c_footW T shirt+socks/shorts (Pose.kick)  c_hock [two] T same: a[2] .5 back, -.6 hit  c_box [elbow] T kit (Pose.punch)  c_wres T kit
  c_shut (racket in R) T shirt+socks/shorts: smash = a[2] 0 to -2.6 with a[5] -1  c_shoot (rifle to +z) [two] T kit/stripes  c_jav T kit: a[2] 0 = arm back, ready; 1.9 = arm through to the front. When it flies: c_jav2 (same man, empty hand) and the thing c_t_javelin
  c_lift (bar and discs) [two] T kit: a[2] 0 = overhead, 1.6 = at the chest, 3 = hanging; squat with 0,1 = -1.2 and 6,7 = 1.4
  c_swim (lies on y=0, swims to +z) T cap+trunks  c_gym (balance on one leg) T leotard  c_kab (crouch) T shirt/shorts  c_ref (card up) T shirt+socks/shorts
 Sitting (feet on y=0, seat top y .29, chair behind them): c_sit T shirt/trousers  c_sitW T sari/blouse  c_type c_typeW (hands at y .63, z .34) T shirt/trousers
  c_drive (hands hold a wheel 0.16 in radius, centre [0,.72,.37], seat top y .35) T shirt/trousers  c_chess (thinks, hand on chin) [elbow] T shirt/trousers
  On the floor: c_sitF T kurta/pyjama  c_sitFW T kameez/salwar
 Dance examples: c_danceB (Bharatanatyam half sit) T dress  c_danceK (twirl skirt) T skirt/blouse
 Crowds, under 380 points, up to 800: c_mini c_mini2 (darker) T shirt/trousers  c_miniW T sari/blouse  c_cheer (small flag in R hand) T shirt/trousers+flag. Only joints 0-3; Pose.cheer, walk, idle, clap work.

 Things alone (grip at 0,0,0, y up; T col): c_t_ + any name in the rh / lh list below, e.g. c_t_ball c_t_red c_t_javelin c_t_gavel c_t_paper c_t_racket

 YOUR OWN PERSON: const{Fig}=W3.kit; D('a1_x',M=>Fig(M,{options}))
  wear: shirt tee suit kurta nehru sari salwar tunic robe gown coat police jersey singlet bare track school dhoti ghagra(flare:1..1.6) fan(Bharatanatyam) leo astro
  lady:1  kid:1 (or a size .5-.8)  skin 0 light..4 dark or '#hex'  hair: short side curly bald bun plait two(plaits) long bob pony none; hairc '#hex' grey:1 ribbon '#hex' gajra:1
  hat: police hard cap batter visor turban nehru beret army chef grad nurse swim crown(dance jewels) tower(tall painted crown) astro; hatc '#hex', else a tint (turban, tower col2; cap, batter, swim col; turban hatm:1 = col)
  beard:1 or '#hex' (beardL .07 short .2 long) mous:1|2 glasses:1|'#hex' bindi:1 mouth: smile open flat; closed:1 (eyes) brow:-2..3 sad:1 band2 '#hex' (head band)
  c1 c2 '#hex' = fixed cloth colours instead of the tints  sleeves: long short mid none  shoe '#hex' or 0 = barefoot; sock 0 or '#hex' boots:1 pads:1 gloves '#hex' gl:'box'
  tie '#hex' vest '#hex' (work vest) apron sash '#hex' shawl '#hex' or 0  steth pack('#hex') gold(jewels) garland medal:0 no:1 (number plate) bells watch fat:1.1 strong:1 border trim '#hex'
  rh / lh = thing in R / L hand: book open pen mic paper clip case bag phone bat racket gavel flag(col2) tri(Indian flag) tray broom laptop rifle javelin stick ball red cert card flask spoon sickle spade wrench roll cane steth cup torch veg. ['flag','#hex'] gives it a colour
  rt / lt = [x,y,z] degrees, turns the thing. It stands upright when the elbow is bent 90 and points ahead when the arm hangs (broom, spade: use rt [-90,0,0] then); with a hand target (or up:1) it stands upright in body space   bar:1 (weights) bar:'rod'  head2:'basket'  jo:'elbow'  two:1  q:.7 = fewer points
  pose, all in degrees: R L = arms [forward 0 down 90 ahead 180 up, out to the side, elbow bend, forearm turn + out - in]   r l = legs [forward, out, knee bend, knee turned out, toes down]
   arms out sideways: [0,90,..] elbow bends to the front, [90,90,..] forearm up, [-90,90,..] forearm down
   or targets: RH LH = where the hand is [x,y,z] (chest y .95, chin 1.13, top of head 1.65, front of body z .2), rf lf = where the sole is; RP LP rp lp = where elbow or knee points
   lean (+ forward) twist (+ to his left) bend (+ to his left)  head [down, turn, tilt]  body [pitch,yaw,roll] of all  arm 1.2 = longer arms  up .4 = jump  toe. Feet find the ground by themselves
   half sit of a dancer: r:[34,58,92,46],l:[34,58,92,46]   namaste: RH:[-.036,1,.25],LH:[.036,1,.25],RP:[-1,-.75,-.1],LP:[1,-.75,-.1] */
{
const{D,GO,STL,WD,DK}=W3.kit;
const dg=Math.PI/180,sm=x=>{x=cl(x);return x*x*(3-2*x)};
/* 3 x 3 turns (rows) */
const RX=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,c,-s,0,s,c]},RY=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,s,0,1,0,-s,0,c]},RZ=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,-s,0,s,c,0,0,0,1]};
const mv=(A,p)=>[A[0]*p[0]+A[1]*p[1]+A[2]*p[2],A[3]*p[0]+A[4]*p[1]+A[5]*p[2],A[6]*p[0]+A[7]*p[1]+A[8]*p[2]],mm=(...Q)=>Q.reduce((A,B)=>{const o=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o.push(A[i*3]*B[j]+A[i*3+1]*B[j+3]+A[i*3+2]*B[j+6]);return o}),tr=A=>[A[0],A[3],A[6],A[1],A[4],A[7],A[2],A[5],A[8]];
const itp=(x,K)=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const a=K[i],b=K[i+1];return mix(a[1],b[1],cl((x-a[0])/(b[0]-a[0])))};
/* ---- skins over a body: every triangle turns itself to the outside ---- */
const T3=(M,a,b,c,na,nb,nc,col,m)=>{const x=V3.cross(V3.sub(b,a),V3.sub(c,a)),l=V3.len(x);if(l<1e-9)return;if(V3.dot(x,V3.add(na,V3.add(nb,nc)))<0){[b,c]=[c,b];[nb,nc]=[nc,nb]}M.vert(a,na,col,m);M.vert(b,nb,col,m);M.vert(c,nc,col,m)};
const Q4=(M,A,B,C,E,col,m)=>{T3(M,A[0],B[0],C[0],A[1],B[1],C[1],col,m);T3(M,A[0],C[0],E[0],A[1],C[1],E[1],col,m)};
const grid=(M,P,col,m,both)=>{for(let i=0;i<P.length-1;i++)for(let j=0;j<P[i].length-1;j++){const q=[P[i][j],P[i+1][j],P[i+1][j+1],P[i][j+1]];Q4(M,...q,col,m);if(both)Q4(M,...q.map(a=>[a[0],V3.mul(a[1],-1)]),col,m)}};
/* rings [y,rx,rz,cx,cz] joined into a soft solid */
const loft=(M,G,col,m=0,o={})=>{const s=o.s||10,c=c3(col),P=G.map(g=>[...Array(s+1)].map((_,j)=>{const a=j/s*TAU;return[(g[3]||0)+Math.sin(a)*g[1],g[0],(g[4]||0)+Math.cos(a)*g[2]]})),N=P.map((r,i)=>r.map((p,j)=>{const u=V3.sub(P[Math.min(P.length-1,i+1)][j],P[Math.max(0,i-1)][j]),a=j/s*TAU,g=G[i],t=[Math.cos(a)*Math.max(g[1],.01),0,-Math.sin(a)*Math.max(g[2],.01)];let n=V3.cross(u,t);const h=[Math.sin(a),0,Math.cos(a)];if(V3.dot(n,h)<0&&Math.abs(V3.dot(n,h))>1e-7)n=V3.mul(n,-1);return V3.norm(n)}));
 grid(M,P.map((r,i)=>r.map((p,j)=>[p,N[i][j]])),c,m);const cap=(i,d)=>{const g=G[i],q=[g[3]||0,g[0],g[4]||0],n=[0,d,0];for(let j=0;j<s;j++)T3(M,q,P[i][j],P[i][j+1],n,n,n,c,m)};if(o.c0)cap(0,-1);if(o.c1)cap(G.length-1,1)};
/* a body shape [[radius,y],...] flattened by sz; pt = a point on it at angle az (0 = front, + = his left) */
const rad=(B,y)=>{const P=B.p;if(y<=P[0][1])return P[0][0];for(let i=0;i<P.length-1;i++)if(y<=P[i+1][1])return mix(P[i][0],P[i+1][0],(y-P[i][1])/((P[i+1][1]-P[i][1])||1));return P[P.length-1][0]};
const pt=(B,az,y,off=0)=>{const r=rad(B,y),a=az*dg,s=Math.sin(a),c=Math.cos(a),k=(rad(B,y+.02)-rad(B,y-.02))/.04;return[[s*(r+off),y,c*(r*B.z+off)],V3.norm([s*B.z,-k*.8,c])]};
/* a piece of cloth lying on the body. rows [y,az from,az to] */
const patch=(M,B,rows,c,off=.008,n=0)=>{const R=[];rows.forEach((r,i)=>{if(i){const q=rows[i-1],k=Math.max(1,Math.ceil(Math.abs(r[0]-q[0])/.055));for(let j=1;j<k;j++)R.push(r.map((v,t)=>mix(q[t],v,j/k)))}R.push(r)});const w=Math.max(...R.map(r=>Math.abs(r[2]-r[1])));n=n||Math.max(1,Math.ceil(w/26));grid(M,R.map(r=>[...Array(n+1)].map((_,j)=>pt(B,mix(r[1],r[2],j/n),r[0],off))),c3(c[0]),c[1])};
/* a ribbon between two edges, seen from both sides */
const strip=(M,A,B,c,w=2)=>{const P=A.map((a,i)=>{const n=V3.norm(V3.cross(V3.sub(A[Math.min(A.length-1,i+1)],A[Math.max(0,i-1)]),V3.sub(B[i],a)));return w<2?[[a,n],[B[i],n]]:[[a,n],[V3.mix(a,B[i],.5),n],[B[i],n]]});grid(M,P,c3(c[0]),c[1],1)};
/* ---- the head: centre and half sizes; hp = a point on it (az 0 = nose, el up) ---- */
const HC=[0,1.385,0],HR=[.222,.238,.222],hd=(az,el)=>[Math.sin(az*dg)*Math.cos(el*dg),Math.sin(el*dg),Math.cos(az*dg)*Math.cos(el*dg)],hp=(az,el,k=1)=>{const d=hd(az,el);return[HC[0]+d[0]*HR[0]*k,HC[1]+d[1]*HR[1]*k,HC[2]+d[2]*HR[2]*k]};
const hood=(M,c,o)=>{const{a0=-180,a1=180,s=16,n=5}=o,P=[],E=[];for(let j=0;j<=s;j++){const az=a0+(a1-a0)*j/s,hi=o.hi?o.hi(az):90,lo=o.lo(az),row=[];for(let i=0;i<=n;i++){const t=i/n,el=mix(hi,lo,t);row.push([hp(az,el,1+o.th(az,el,t)),V3.norm(hd(az,el))])}P.push(row);const d=hd(az,lo),e=V3.norm([d[0]*.4,-1,d[2]*.4]);E.push([[row[n][0],e],[hp(az,lo,.95),e]])}grid(M,P,c3(c[0]),c[1]);if(!o.open)grid(M,E,c3(c[0]),c[1])};
const arcT=(M,a0,a1,el,k,r,c,o={})=>{const n=o.n||8;M.tube([...Array(n+1)].map((_,i)=>[...hp(mix(a0,a1,i/n),typeof el==='function'?el(mix(a0,a1,i/n)):el,k),r]),c[0],{s:o.s||4,m:c[1]})};
/* a cap peak: half moon in front */
const peak=(M,y,r0,len,sp,drop,c,z=0)=>{const n=8,I=[],O=[];for(let i=0;i<=n;i++){const a=mix(-sp,sp,i/n)*dg,k=Math.pow(Math.max(0,Math.cos(a*90/sp)),.55)*len;I.push([Math.sin(a)*r0,y,Math.cos(a)*r0+z]);O.push([Math.sin(a)*(r0+k*.8),y-drop*k/len,Math.cos(a)*(r0+k)+z])}for(const[h,d]of[[.012,1],[0,-1]])grid(M,I.map((p,i)=>[[[p[0],p[1]+h,p[2]],[0,d,.12]],[[O[i][0],O[i][1]+h,O[i][2]],[0,d,.12]]]),c3(c[0]),c[1]);grid(M,O.map(p=>[[[p[0],p[1]+.012,p[2]],[p[0],0,1]],[p,[p[0],0,1]]]),c3(c[0]),c[1])};
const SKN=['#e3ae80','#cf9468','#ba7c54','#9e6446','#7f4e36'],HAIR='#241a20';
const HAIRS={short:[36,2,-44],side:[36,2,-44],curly:[34,-4,-44],bun:[50,-10,-48],plait:[50,-10,-48],two:[50,-10,-48],long:[48,-14,-48],pony:[50,-6,-46],bob:[34,-16,-48],bald:[200,14,-40]};
/* ---- held things. Grip at 0,0,0, y up and z forward when the elbow is bent. h:1 = hangs from the hand ---- */
const THINGS={
 book(M,c){M.box(.2,.25,.05,c[0],{at:[0,-.04,0],m:c[1]});M.box(.19,.23,.036,'#fff8ea',{at:[.012,-.03,0]});M.box(.1,.02,.054,GO,{at:[0,.13,0],m:4})},
 open(M,c){for(const d of[-1,1]){M.box(.2,.26,.022,c[0],{at:[.1*d,-.13,.01],rot:[0,-.28*d,0],m:c[1]});M.box(.185,.24,.03,'#fff8ea',{at:[.097*d,-.12,-.012],rot:[0,-.28*d,0]})}},
 pen(M,c){M.cyl(.011,.011,.16,c[0],{at:[0,-.03,.01],rot:[.4,0,0],s:5,m:c[1]});M.lathe([[0,-.035],[.011,0]],GO,{at:[0,-.03,.01],rot:[.4,0,0],s:5,m:4})},
 mic(M){M.cyl(.02,.026,.17,'#24242c',{at:[0,-.07,0],s:7});M.ball(.044,.05,.044,'#8a90a0',{at:[0,.13,0],s:9,n:6,m:4});M.cyl(.034,.034,.022,'#e0342a',{at:[0,.07,0],s:8})},
 paper(M){M.box(.2,.28,.008,'#fffdf4',{at:[0,-.05,0]});for(let i=0;i<4;i++)M.box(.12,.012,.012,'#7a86a0',{at:[-.02,.17-i*.055,0]});M.box(.03,.03,.013,'#e0342a',{at:[.07,.0,0]})},
 clip(M){M.box(.22,.3,.016,'#8a5a34',{at:[0,-.06,0]});M.box(.19,.26,.012,'#fffdf4',{at:[0,-.05,-.006]});M.box(.08,.03,.03,STL,{at:[0,.21,0],m:4});for(let i=0;i<4;i++)M.box(.13,.01,.01,'#8090a8',{at:[0,.15-i*.045,-.01]})},
 case(M,c){M.box(.09,.25,.36,c?c[0]:'#6a3a22',{at:[0,-.33,0],m:c?c[1]:0});M.tube([[0,-.09,-.06,.012],[0,-.03,-.05,.012],[0,-.03,.05,.012],[0,-.09,.06,.012]],'#3a2016',{s:4});M.box(.096,.03,.05,GO,{at:[0,-.17,0],m:4})},
 bag(M,c){M.box(.14,.3,.3,c[0],{at:[0,-.42,0],m:c[1],top:.86});M.tube([[0,-.13,-.08,.01],[0,-.01,-.03,.01],[0,-.01,.03,.01],[0,-.13,.08,.01]],'#5a3a20',{s:4});M.ball(.05,.05,.05,'#e8503a',{at:[0,-.1,.06],s:7,n:4});M.ball(.05,.07,.05,'#5aa04a',{at:[0,-.1,-.05],s:6,n:4})},
 phone(M){M.box(.085,.16,.016,'#1a1c26',{at:[0,-.02,0]});M.box(.074,.14,.018,'#7fd0ff',{at:[0,-.01,-.001],m:2})},
 bat(M){M.cyl(.021,.021,.26,'#c0392b',{at:[0,-.1,0],s:6});M.box(.105,.5,.045,'#e6c486',{at:[0,-.62,0],top:.92});M.box(.03,.42,.03,'#d2a862',{at:[0,-.58,-.02]});M.box(.107,.12,.047,'#c0392b',{at:[0,-.26,0],top:.6})},
 racket(M,c){M.cyl(.017,.013,.3,'#2a2a34',{at:[0,-.08,0],s:6});M.tube([...Array(15)].map((_,i)=>[Math.sin(i/14*TAU)*.105,.36-Math.cos(i/14*TAU)*.135,0,.012]),c[0],{s:5,m:c[1]});for(let i=-2;i<3;i++){M.box(.004,.24-Math.abs(i)*.03,.004,'#ffffff',{at:[i*.036,.24+Math.abs(i)*.015,0]});M.box(.19-Math.abs(i)*.025,.004,.004,'#ffffff',{at:[0,.36+i*.045,0]})}},
 gavel(M){M.cyl(.016,.02,.3,'#8a5230',{at:[0,-.08,0],s:6});M.cyl(.058,.058,.18,'#6a3a20',{at:[0,.25,0],rot:[Math.PI/2,0,0],s:10,mid:1});for(const d of[-1,1])M.cyl(.062,.062,.025,GO,{at:[0,.25,.06*d],rot:[Math.PI/2,0,0],s:10,mid:1,m:4})},
 flag(M,c){M.cyl(.014,.014,1,WD,{at:[0,-.12,0],s:5});M.ball(.025,.03,.025,GO,{at:[0,.89,0],s:6,n:4,m:4});wave(M,[c])},
 tri(M){M.cyl(.014,.014,1,WD,{at:[0,-.12,0],s:5});M.ball(.025,.03,.025,GO,{at:[0,.89,0],s:6,n:4,m:4});wave(M,[['#ff7d1f',0],['#ffffff',0],['#12803a',0]]);for(const d of[-1,1])M.tube([...Array(15)].map((_,i)=>[.235+Math.sin(i/14*TAU)*.044,.717+Math.cos(i/14*TAU)*.044,.012*d+.012,.005]),'#1a2a80',{s:3});for(let i=0;i<12;i++)M.box(.084,.0022,.026,'#1a2a80',{at:[.235,.717,.012],rot:[0,0,i*Math.PI/12],mid:1})},
 tray(M){M.lathe([[0,-.01],[.19,-.01],[.21,.02],[.19,.005],[0,.005]],'#c9d0dc',{at:[0,.06,.08],s:14,m:4});for(let i=0;i<3;i++){const x=Math.sin(i*2.1)*.09,z=.08+Math.cos(i*2.1)*.09;M.cyl(.03,.042,.08,'#fff4e0',{at:[x,.065,z],s:7});M.cyl(.036,.036,.004,'#a5622a',{at:[x,.142,z],s:7})}},
 broom(M){M.cyl(.016,.016,1,'#c9a05a',{at:[0,-.55,0],s:5});M.lathe([[.1,-.86],[.09,-.7],[.03,-.52],[0,-.5]],'#d8b45a',{s:7})},
 laptop(M){M.box(.36,.02,.25,'#aab2c0',{at:[0,0,.1],m:4});M.box(.36,.25,.016,'#aab2c0',{at:[0,.015,.23],rot:[.25,0,0],m:4});M.box(.32,.21,.004,'#8fd8ff',{at:[0,.035,.222],rot:[.25,0,0],m:2})},
 rifle(M){M.tube([[0,-.1,-.42,.05],[0,-.03,-.2,.035],[0,.02,.0,.03],[0,.04,.3,.028]],'#6a3f22',{s:6});M.tube([[0,.06,-.12,.02],[0,.07,.72,.016]],'#3c3e48',{s:6,m:4});M.box(.03,.035,.22,'#24242c',{at:[0,.105,-.05]});M.box(.028,.12,.05,'#24242c',{at:[0,-.12,.12]})},
 javelin(M){M.tube([[0,0,-1,.008],[0,0,-.4,.014],[0,0,.7,.014],[0,0,1.05,.004]],'#e8e4da',{s:6,m:4});M.tube([[0,0,-.1,.02],[0,0,.1,.02]],'#c0392b',{s:6})},
 stick(M){M.tube([[0,.16,0,.017],[0,-.1,0,.017],[0,-.62,0,.018],[0,-.72,.03,.022],[0,-.74,.1,.022],[0,-.69,.14,.016]],'#e8b04a',{s:6});M.tube([[0,.17,0,.022],[0,-.12,0,.021]],'#2a3a7a',{s:6})},
 ball(M,c){M.ball(.062,.062,.062,c[0],{at:[0,.05,.02],s:10,n:7,m:c[1]})},
 red(M){M.ball(.045,.045,.045,'#b0202a',{at:[0,.04,.02],s:9,n:6})},
 cert(M){M.cyl(.034,.034,.3,'#fff4dc',{at:[0,0,0],rot:[0,0,Math.PI/2],mid:1,s:8});M.cyl(.037,.037,.05,'#d0303a',{at:[0,0,0],rot:[0,0,Math.PI/2],mid:1,s:8})},
 card(M,c){M.box(.09,.13,.008,'#ffd22a',{at:[0,.02,0]})},
 flask(M){M.lathe([[0,-.12],[.1,-.12],[.105,-.1],[.03,.03],[.028,.11],[.037,.12]],'#cfeeff',{at:[0,.05,0],s:10,m:0});M.lathe([[.108,-.105],[.075,-.02],[0,-.02]],'#3ad0a0',{at:[0,.05,0],s:10,m:2})},
 spoon(M){M.cyl(.012,.012,.3,'#8a5a34',{at:[0,-.1,0],s:5});M.ball(.045,.06,.025,'#8a5a34',{at:[0,.25,0],s:7,n:5})},
 sickle(M){M.cyl(.018,.02,.16,'#8a5a34',{at:[0,-.08,0],s:5});M.tube([[0,.08,0,.012],[0,.16,.08,.016],[0,.28,.1,.016],[0,.38,.03,.012],[0,.41,-.05,.003]],STL,{s:4,m:4})},
 spade(M){M.cyl(.016,.016,.9,'#a9713f',{at:[0,-.5,0],s:5});M.box(.17,.22,.018,'#8d95a6',{at:[0,-.72,0],m:4,top:.9})},
 wrench(M){M.box(.034,.24,.02,STL,{at:[0,-.06,0],m:4});M.tube([[-.05,.27,0,.016],[-.045,.2,0,.018],[0,.175,0,.02],[.045,.2,0,.018],[.05,.27,0,.016]],STL,{s:4,m:4})},
 roll(M){M.cyl(.035,.035,.42,'#5a8ad0',{at:[0,-.16,0],s:8});M.cyl(.028,.028,.425,'#dfeaff',{at:[0,-.1615,0],s:8})},
 cane(M){M.tube([[0,.0,-.09,.014],[0,.035,-.05,.016],[0,.03,0,.016],[0,-.02,.012,.015],[0,-.62,.012,.013]],'#6a3f22',{s:6})},
 steth(M){M.tube([[0,.1,0,.009],[.03,-.02,.02,.009],[0,-.12,.02,.009]],'#2a3a4a',{s:5});M.ball(.035,.035,.014,'#d8dee8',{at:[0,-.13,.03],s:9,n:4,m:4})},
 cup(M,c){M.lathe([[0,-.03],[.035,-.03],[.045,.05],[.04,.05],[.033,-.02]],'#fff6ea',{at:[0,.03,0],s:8});M.cyl(.038,.038,.004,'#8a4a22',{at:[0,.068,0],s:8})},
 torch(M){M.lathe([[0,-.16],[.02,-.15],[.045,.1],[.05,.12],[0,.12]],GO,{s:8,m:4});M.lathe([[.035,.12],[.06,.2],[.03,.31],[0,.38]],'#ffb03a',{s:7,m:2})},
 veg(M){M.lathe([[0,0],[.13,0],[.19,.1],[.2,.12],[.17,.11],[0,.05]],'#c99a5a',{at:[0,.05,.08],s:10});[['#e0342a',0],['#5aa04a',2],['#f0a030',4],['#7a3a8a',1],['#e0342a',3]].forEach((q,i)=>M.ball(.065,.06,.065,q[0],{at:[Math.sin(i*1.26)*.09,.17,.08+Math.cos(i*1.26)*.09],s:6,n:4}))}
};
const HANG={case:1,bag:1};
const wave=(M,C)=>C.forEach((c,r)=>{const h=.33/C.length,y1=.89-r*h,n=6,P=[];for(let i=0;i<=n;i++){const u=i/n,z=Math.sin(u*5)*.03*u,x=.012+u*.46;P.push([[x,y1-u*.02,z],[x,y1-h-u*.02,z]])}strip(M,P.map(p=>p[0]),P.map(p=>p[1]),c)});

/* ================= Fig: one person ================= */
const Fig=(M,o={})=>{
 const PQ={};for(const q of['R','L','RH','LH','head','lean','bend','twist','arm'])if(o[q]!==undefined)PQ[q]=o[q];const P={...PQ,...(o.pose||{})},ks=o.kid?(o.kid===1?.64:o.kid):1,hs=o.hs||(o.kid?1.3:1),W=o.wear||'shirt',L=o.lady,skn=typeof o.skin==='string'?o.skin:SKN[o.skin===undefined?1:o.skin],SKC=[skn,0],fat=o.fat||1;
 const shd=(c,k)=>{const q=V3.mul(c3(c[0]),k);return['#'+q.map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join(''),c[1]]};
 const C1=o.c1?[o.c1,0]:['#ffffff',1],C2=o.c2?[o.c2,0]:['#ffffff',3],WH=['#fbf8f2',0],G4=[GO,4],BL=['#1f1c26',0];
 const skirt={sari:1,ghagra:1,robe:1,gown:1}[W]||o.skirt,deg=v=>(v||0)*dg;
 /* ---- where everything stands: the pose ---- */
 const sx=L?.182:.203,HY=.68,KY=.385,AY=.09,al=P.arm||1,Rt=w=>mm(RY(deg(P.twist)*w),RZ(-deg(P.bend)*w),RX(deg(P.lean)*w)),still=!P.twist&&!P.bend&&!P.lean,PV=[0,.72,0],R1=Rt(1),bd=P.body||[0,0,0],Rb=mm(RY(deg(bd[1])),RX(deg(bd[0])),RZ(-deg(bd[2])));
 const chest=(p,w)=>{if(still)return p;const R=w===1?R1:Rt(w);return V3.add(PV,mv(R,V3.sub(p,PV)))},wOf=y=>sm((y-.72)/.24);
 const solve=(S,T,l1,l2,pole,sg)=>{const v=V3.sub(T,S),n=V3.norm(v),d=cl(V3.len(v),Math.abs(l1-l2)+.03,l1+l2-.004),cA=(l1*l1+d*d-l2*l2)/(2*l1*d),A=Math.acos(cl(cA,-1,1)),q=V3.norm(V3.sub(pole,V3.mul(n,V3.dot(pole,n)))),u=V3.add(V3.mul(n,Math.cos(A)),V3.mul(q,Math.sin(A))),E=V3.add(S,V3.mul(u,l1)),f=V3.norm(V3.sub(V3.add(S,V3.mul(n,d)),E)),k=cl(V3.dot(u,f),-1,1),th=Math.acos(k);let Z=V3.sub(f,V3.mul(u,k));Z=V3.len(Z)<.01?V3.mul(q,-1):V3.norm(Z);if(sg>0)Z=V3.mul(Z,-1);const Y=V3.mul(u,-1),X=V3.cross(Y,Z);return{R:[X[0],Y[0],Z[0],X[1],Y[1],Z[1],X[2],Y[2],Z[2]],th}};
 const LB={};for(const d of[-1,1]){
  /* arms */
  const S0=[sx*d,1.05,0],E0=[sx*d,.815,0],a=P[d<0?'R':'L']||[2,o.robeArm||(L?7:9),10,0],T=P[d<0?'RH':'LH'],S=[S0[0],1.026,0];let q;
  if(T){if(T[1]>1.05)S[1]+=.05*cl((T[1]-1.05)/.4);let t=T;if(P.world){t=V3.add(PV,mv(tr(R1),V3.sub(T,PV)))}q=solve(S,t,.235*al,.235*al,P[d<0?'RP':'LP']||[.6*d,-1,-.4],-1)}
  else{q={R:mm(RX(-deg(a[0])),RZ(deg(a[1])*d),RY(deg(a[3])*d)),th:deg(a[2])};const u=mv(q.R,[0,-1,0]);if(u[1]>0){S[1]+=.055*u[1];S[0]-=.02*d*u[1]}}
  const up=p=>V3.add(S,mv(q.R,[p[0]-S0[0],(p[1]-S0[1])*al,p[2]-S0[2]])),B=RX(-q.th),lo=p=>{const r=mv(B,[p[0]-E0[0],(p[1]-E0[1])*1,p[2]-E0[2]]);return up([E0[0]+r[0],E0[1]+r[1]/al,E0[2]+r[2]])};
  LB['a'+d]={S0,E0,up,lo,Ru:mm(R1,q.R),Rl:mm(R1,q.R,B),S,q,out:Math.abs(mv(q.R,[0,-1,0])[0])>.8,fw:(p)=>chest(p,1)};
  /* legs */
  const h0=[.1*d,HY,0],k0=[.1*d,KY,0],b=P[d<0?'r':'l']||[0,o.stand===undefined?2:o.stand,0,8],F=P[d<0?'rf':'lf'];let g;
  if(F)g=solve(h0,[F[0],F[1]+AY,F[2]],.295,.295,P[d<0?'rp':'lp']||[.35*d,.25,1],1);else g={R:mm(RX(-deg(b[0])),RZ(deg(b[1])*d),RY(deg(b[3])*d)),th:deg(b[2])};
  const lu=p=>V3.add(h0,mv(g.R,V3.sub(p,h0))),K=RX(g.th),ll=p=>lu(V3.add(k0,mv(K,V3.sub(p,k0)))),dir=mv(g.R,[0,-1,0]);
  LB['l'+d]={S0:h0,E0:k0,up:lu,lo:ll,Ru:g.R,Rl:mm(g.R,K),q:g,fwd:Math.atan2(dir[2],-dir[1]),side:Math.asin(cl(dir[0]*d,-1,1)),toe:P.toe===undefined?b[4]:P.toe}}
 const ang=(LB['l-1'].fwd+LB.l1.fwd)/2,lap=ang>.95,bt=p=>V3.add([0,HY,0],mv(Rb,V3.sub(p,[0,HY,0])));
 let low=1e9;for(const d of[-1,1]){const l=LB['l'+d];low=Math.min(low,bt(l.lo([.1*d,AY,0]))[1]-AY,bt(l.up([.1*d,KY,0]))[1]-.08)}low=Math.min(low,bt([0,.56,0])[1]);if(P.world||P.hands)for(const d of[-1,1])low=Math.min(low,bt(chest(LB['a'+d].lo([sx*d,.58,0]),1))[1]-.05);
 const lift=(P.y===undefined?-low:P.y)+(P.up||0),fin=p=>V3.mul(V3.add(bt(p),[0,lift,0]),ks),fn=n=>mv(Rb,n);
 const base=Model.prototype.vert,qk=(o.q||1)*.84,less=(f,s0)=>function(p,c,z={}){return f.call(this,p,c,{...z,s:Math.max(3,Math.round((z.s||s0)*qk))})};
 M.lathe=less(Model.prototype.lathe,10);M.tube=less(Model.prototype.tube,8);M.ball=function(x,y,z,c,t={}){const n=Math.max(2,Math.round((t.n||7)*(qk+.06))),P=[];for(let i=0;i<=n;i++){const a=-Math.PI/2+Math.PI*i/n;P.push([Math.cos(a),Math.sin(a)*y])}return M.lathe(P,c,{s:10,...t,sq:[x,z]})};
let TF=(p,n)=>[p,n],LF=null;M.vert=function(p,n,c,m){if(LF)LF(p);const q=TF(p,V3.norm(n));base.call(this,q[0],q[1],c,m)};
 const inn=(f,g)=>{const old=TF;TF=(p,n)=>{const q=f(p,n);return old(q[0],q[1])};g();TF=old};
 const use=(f,L1,U1)=>{TF=f;LF=null;M.limb(L1,U1)};
 const axis=(R,v)=>{const w=mv(mm(Rb,R),v),i=[0,1,2].reduce((a,b)=>Math.abs(w[b])>Math.abs(w[a])?b:a,0);return{ax:i,k:w[i]<0?-1:1}};
 /* joints */
 const eS=o.jo==='elbow',kS=!eS,sj=d=>{const l=LB['a'+d],p=fin(chest(l.S,1));if(o.two)return{i:3,p:fin(chest([0,1,0],1)),ax:1};return l.out&&!o.pitch?{i:d<0?2:3,p,ax:2,k:-d}:{i:d<0?2:3,p,ax:0}},ej=d=>{const l=LB['a'+d];if(o.two)return{i:2,p:fin(chest([0,1,0],1)),ax:0};const x=axis(l.Ru,[-1,0,0]);return{i:eS&&d>0?7:5,p:fin(chest(l.up(l.E0),1)),...x}},hj=d=>({i:d<0?0:1,p:fin(LB['l'+d].S0),ax:0,k:skirt?.6:1}),kj=d=>{const l=LB['l'+d],x=axis(l.Ru,[1,0,0]);x.k*=skirt?.4:1;return{i:kS&&d>0?7:6,p:fin(l.up(l.E0)),...x}};
 const ARM=(d,low1)=>{const l=LB['a'+d],R=low1?l.Rl:l.Ru,g=low1?l.lo:l.up;use((p,n)=>[fin(chest(g(p),1)),fn(mv(R,n))],low1||o.two?ej(d):sj(d),low1||o.two?sj(d):null)};
 const LEG=(d,low1)=>{const l=LB['l'+d],R=low1?l.Rl:l.Ru,g=low1?l.lo:l.up;use((p,n)=>[fin(g(p)),fn(mv(R,n))],low1?kj(d):hj(d),low1?hj(d):null)};
 const TOP=()=>use((p,n)=>{const w=wOf(p[1]);return[fin(chest(p,w)),fn(still?n:mv(Rt(w),n))]});
 const HIP=()=>use((p,n)=>[fin(p),fn(n)]);
 /* cloth below the hips follows both legs, softly */
 const dn=o.pose?(HY+lift)/HY:1,DOWN=(hem,k=.6)=>{use((p,n)=>{const w=wOf(p[1]);if(p[1]>=HY)return[fin(chest(p,w)),fn(still?n:mv(Rt(w),n))];const t=cl((HY-p[1])/(HY-hem)),s=sm(Math.abs(p[0])/.12),d=p[0]<0?-1:1,a=LB['l'+d],b=LB['l'+-d],f=mix((a.fwd+b.fwd)/2,a.fwd,.5+.5*s),e=mix(0,a.side,s),R=mm(RX(-f*t*k),RZ(e*d*t*k));let q=[p[0],HY-(HY-p[1])*(hem<.3&&dn<1?dn:1),p[2]];q=V3.add([0,HY,0],mv(R,V3.sub(q,[0,HY,0])));const r=fin(q);if(r[1]<.015)r[1]=.015;return[r,fn(mv(R,n))]});LF=p=>{const t=cl((HY-p[1])/(HY-hem)),q=t*sm(Math.abs(p[0])/.1)*k;if(q<.02)M.limb();else M.limb({...hj(p[0]<0?-1:1),k:q})}};
 const seg=(x,ya,yb,ra,rb,c,s=7,z=1)=>M.lathe([[0,yb-rb*.9],[rb*.75,yb-rb*.62],[rb,yb],[ra,ya],[ra*.72,ya+ra*.68],[0,ya+ra*.95]],c[0],{at:[x,0,0],s,m:c[1],sq:[1,z]});
 /* ---- clothes: what goes where ---- */
 const K={shirt:{t:C1,s:'long',l:'long',c:C2,belt:1,col:1,btn:1},tee:{t:C1,s:'short',l:'long',c:C2,loose:1},suit:{t:C1,s:'long',l:'long',c:C1,jac:1},kurta:{t:C1,s:'long',l:'slim',c:C2,hem:.4},nehru:{t:C2,s:'long',l:'slim',c:C2,hem:.4,vest:C1},sari:{t:C2,s:'short',l:'under',c:C1},salwar:{t:C1,s:'mid',l:'salwar',c:C2,hem:.4,dup:C2},robe:{t:BL,s:'wide',l:'under',c:BL},gown:{t:C1,s:'wide',l:'under',c:C1},coat:{t:C1,s:'coat',l:'long',c:C2,coat:WH},police:{t:C1,s:'long',l:'long',c:C2,belt:1,col:1,uni:1},jersey:{t:C1,s:'short',l:'shorts',c:C2,loose:1},singlet:{t:C1,s:'none',l:'shorts',c:o.c2?C2:C1,straps:1},bare:{t:SKC,s:'none',l:'shorts',c:C1},track:{t:C1,s:'long',l:'long',c:C1,loose:1,trk:C2},school:{t:WH,s:'short',l:L?'skirtS':'shorts',c:C1,tie:C1,col:1,belt:!L},dhoti:{t:C1,s:'mid',l:'dhoti',c:C2,loose:1},ghagra:{t:C2,s:'short',l:'under',c:C1},fan:{t:C1,s:'short',l:'fan',c:C1},leo:{t:C1,s:o.sleeves||'none',l:'bare',c:C1,straps:1},tunic:{t:C1,s:'short',l:'long',c:C2,hem:.5},astro:{t:WH,s:'astro',l:'astro',c:WH}}[W];
 const sl=o.sleeves||K.s,lg=lap&&K.l==='under'?'lapC':K.l,TC=W==='robe'?[BL[0],0]:K.t,LC=o.lc?[o.lc,0]:K.c,shoe=o.shoe||(W==='astro'?'#e8e8ee':W==='jersey'||W==='track'||W==='singlet'?'#f4f4f8':L?'#a8404a':'#33262a'),bareF=o.shoe===0;
 const B={z:.8,p:(L?[[.176,.66],[.168,.72],[.146,.82],[.172,.93],[.178,.99],[.162,1.055],[.1,1.1],[.06,1.13]]:[[.182,.66],[.176,.74],[.178,.82],[.198,.93],[.204,1.0],[.182,1.062],[.112,1.105],[.066,1.13]]).map(q=>[q[1]<1.08&&fat!==1?q[0]*(1+(fat-1)*(q[1]<.95?1:.45)):q[0],q[1]])},BO=k=>({z:.82,p:B.p.map(q=>[q[0]+k,q[1]])});
 const PAD=x=>{if(!o.pads)return;loft(M,[[.1,.07,.05,x,.045],[.12,.08,.062,x,.05],[.3,.086,.066,x,.05],[.42,.088,.07,x,.05],[.48,.07,.05,x,.055],[.5,.03,.03,x,.055]],'#f8f6f0',0,{s:9,c1:1});for(const y of[.18,.27,.36])M.box(.15,.012,.02,'#cfc8bc',{at:[x,y,.106]})};
 /* ---- legs ---- */
 for(const d of[-1,1]){const x=.1*d,skinShoe=()=>{const l=LB['l'+d],sh=(p,n)=>[p,n];let F=null;const an=l.lo([x,AY,0]),hY=fin(an)[1]/ks,Wm=mm(Rb,l.Rl);if(l.toe===undefined?hY<.2:l.toe===0){let z=mv(Wm,[0,0,1]);if(Math.hypot(z[0],z[2])<.45){const y=mv(Wm,[0,1,0]);z=mv(mm(Rb,l.Ru),[0,0,1]);if(Math.hypot(z[0],z[2])<.3)z=[-y[0],0,-y[2]]}F=mm(tr(Wm),RY(Math.atan2(z[0],z[2])))}else F=RX((l.toe===undefined?22:l.toe)*dg);if(!P.r&&!P.l&&!P.rf&&!P.lf)F=null;const A=[x,AY,0],f=F?(p,n)=>[V3.add(A,mv(F,V3.sub(p,A))),mv(F,n)]:sh;
   inn(f,()=>{const c=bareF?skn:shoe,G=o.boots?[[0,.062,.118,x,.045],[.035,.062,.118,x,.045],[.08,.058,.085,x,.022],...(lg==='long'?[[.13,.062,.062,x,0],[.2,.064,.064,x,0]]:[[.13,.066,.066,x,0],[.245,.08,.08,x,-.002]])]:bareF?[[0,.046,.1,x,.035],[.03,.05,.1,x,.035],[.065,.044,.07,x,.015],[.1,.04,.042,x,0]]:[[0,.056,.112,x,.045],[.03,.058,.114,x,.045],[.068,.05,.082,x,.026],[.105,.044,.046,x,.002]];loft(M,G,c,0,{s:9,c0:1,c1:o.boots?1:0});if(!bareF&&(W==='jersey'||W==='track'||W==='singlet'))loft(M,[[.012,.0595,.1155,x,.045],[.026,.0595,.1155,x,.045]],o.shoeS||'#e0403a',0,{s:10})})};
  if(lg==='under'){LEG(d,1);seg(x,KY-.1,AY+.02,.055,.045,SKC,7);skinShoe();if(o.bells)M.lathe([[.052,.1],[.062,.115],[.062,.15],[.052,.165]],GO,{at:[x,0,0],s:9,m:4});continue}
  LEG(d);const c=LC;
  if(lg==='long')seg(x,HY,KY,.106*Math.sqrt(fat),.076,c);else if(lg==='slim')seg(x,HY,KY,.095,.07,c);else if(lg==='salwar'||lg==='dhoti'||lg==='fan')seg(x,HY,KY,.108,.092,c);else if(lg==='lapC')seg(x,HY,KY,.125,.108,c);else if(lg==='astro'){seg(x,HY,KY,.122,.1,c);M.lathe([[.1,.42],[.116,.43],[.116,.46],[.1,.47]],'#c8ccd8',{at:[x,0,0],s:9})}
  else{seg(x,HY,KY,.092,.066,SKC);if(lg==='shorts')M.lathe([[.088,.462],[.112,.455],[.112,.5],[.098,.66],[.07,.73],[0,.75]],c[0],{at:[x,0,0],s:9,m:c[1]});else if(lg==='skirtS')0}
  if(W==='track')M.box(.012,.3,.03,'#ffffff',{at:[x+.086*d,.37,0],m:3});
  LEG(d,1);
  if(lg==='long'){M.lathe([[.06,.075],[.074,.07],[.073,.12],[.077,KY-.03],[.076,KY]],c[0],{at:[x,0,0],s:8,m:c[1]});if(W==='track'&&!o.pads)M.box(.012,.27,.03,'#ffffff',{at:[x+.07*d,.1,0],m:3});PAD(x)}
  else if(lg==='slim')M.lathe([[.045,.08],[.054,.078],[.058,.16],[.07,KY]],c[0],{at:[x,0,0],s:8,m:c[1]});
  else if(lg==='salwar')M.lathe([[.045,.09],[.05,.095],[.052,.115],[.088,.17],[.098,.26],[.092,KY]],c[0],{at:[x,0,0],s:9,m:c[1]});
  else if(lg==='fan'){M.lathe([[.05,.11],[.066,.11],[.078,.2],[.09,KY]],c[0],{at:[x,0,0],s:9,m:c[1]});M.lathe([[.068,.108],[.074,.112],[.078,.15],[.07,.155]],GO,{at:[x,0,0],s:9,m:4});M.lathe([[.045,.075],[.056,.08],[.054,.1],[.045,.105]],GO,{at:[x,0,0],s:8,m:4})}
  else if(lg==='dhoti'){M.lathe([[.06,.2],[.1,.19],[.1,.27],[.092,KY]],c[0],{at:[x,0,0],s:9,m:c[1]});seg(x,.24,.1,.05,.042,SKC,7)}
  else if(lg==='lapC')M.lathe([[.1,.06],[.125,.05],[.118,.2],[.108,KY]],c[0],{at:[x,0,0],s:10,m:c[1]});
  else if(lg==='astro'){M.lathe([[.07,.09],[.098,.1],[.104,.2],[.1,KY]],c[0],{at:[x,0,0],s:9,m:0});M.lathe([[.1,.24],[.112,.25],[.112,.28],[.1,.29]],'#c8ccd8',{at:[x,0,0],s:9})}
  else{const sk=o.sock===0?SKC:o.sock?[o.sock,0]:W==='jersey'?C1:WH,hi=W==='jersey'?.27:.17;M.lathe([[.045,.1],[.064,.27],[.067,KY]],skn,{at:[x,0,0],s:8});if(o.sock!==0&&!o.boots)M.lathe([[.05,.075],[hi>.2?.062:.054,hi*.75],[hi>.2?.07:.058,hi-.015],[.05,hi]],sk[0],{at:[x,0,0],s:8,m:sk[1]});PAD(x)}
  skinShoe()}
 if(lg==='lapC'){HIP();const a=LB['l-1'],b=LB.l1;/* the cloth between two knees of a sitting lady */const p=(l,q,g)=>l[g](q),A=[p(a,[-.1,HY,.1],'up'),p(a,[-.1,KY,.095],'up'),p(a,[-.1,KY-.03,.085],'lo'),p(a,[-.1,.06,.095],'lo')],E=[p(b,[.1,HY,.1],'up'),p(b,[.1,KY,.095],'up'),p(b,[.1,KY-.03,.085],'lo'),p(b,[.1,.06,.095],'lo')];strip(M,A,E,LC)}
 /* hips */
 const hc=lg==='under'||lg==='lapC'?LC:lg==='skirtS'?LC:LC,hk=(lg==='astro'?.025:0);
 if(lg!=='under'){HIP();M.lathe([[0,.588],[.085,.592],[(K.hem||W==='coat'?.14:.15)*fat+hk,.628],[(K.hem?.17:.184)*fat+hk,.69],[(K.hem?.165:.176)*fat+hk,.76]],hc[0],{s:12,m:hc[1],sq:[1,.84]})}
 if(lg==='skirtS'){DOWN(.4,.8);const n=16,P2=[[.185,.72],[.21,.6],[.262,.42]].map(q=>[...Array(n+1)].map((_,j)=>{const a=j/n*TAU,r=q[0]*(j%2?1.03:.95);return[[Math.sin(a)*r,q[1],Math.cos(a)*r*.88],V3.norm([Math.sin(a+(j%2?.3:-.3)),.2,Math.cos(a+(j%2?.3:-.3))])]}));grid(M,P2,c3(LC[0]),LC[1],1)}
 /* the pleated fan of a dancer, open between the knees */
 if(W==='fan'){HIP();const a=LB['l-1'],b=LB.l1,ka=a.up([-.1,KY+.03,.09]),kb=b.up([.1,KY+.03,.09]),n=10,mid=V3.mix(ka,kb,.5),dr=Math.min(.16,Math.max(.05,V3.len(V3.sub(ka,kb))*.3)),A=[],E=[],G=[];for(let i=0;i<=n;i++){const u=i/n,z=(i%2?.022:-.012),q=V3.mix(ka,kb,u),bow=Math.sin(u*Math.PI);A.push([(u-.5)*.17,.71,.165+z*.3]);const y=q[1]-bow*dr;E.push([q[0],y,q[2]+z+bow*.05]);G.push(V3.mix(A[i],E[i],.86))}strip(M,A,G,C1);strip(M,G.map(p=>[p[0],p[1],p[2]+.002]),E.map(p=>[p[0],p[1],p[2]+.002]),G4)}
 /* ---- body ---- */
 TOP();const skinTop=W==='sari'||W==='ghagra'||W==='fan',cut=skinTop?1.045:W==='singlet'||W==='leo'?.99:9,tp=B.p.filter(q=>q[1]<=cut&&!((K.belt||lg==='bare'&&0)&&q[1]<.7)&&!(K.loose&&q[1]<.9)&&!((K.jac||K.coat&&0||W==='robe'||W==='gown'||W==='astro')&&q[1]<1.05));if(cut<9)tp.push([rad(B,cut),cut]);M.lathe(tp,TC[0],{s:14,m:TC[1],sq:[1,.8]});
 if(cut<9)M.lathe([[rad(B,cut)-.004,cut-.004],...B.p.filter(q=>q[1]>cut).map(q=>[q[0]-.002,q[1]])],skn,{s:14,sq:[1,.8]});
 if((W==='sari'||W==='ghagra'||W==='fan'))patch(M,B,[[.845,-180,180],[.79,-180,180]],SKC,.004,14);
 M.cyl(.07,.072,.13,skn,{at:[0,1.07,0],s:9});
 if(W==='bare'&&!L)for(const d of[-1,1])M.ball(.07,.04,.02,skn,{at:[.075*d,.97,.142],s:8,n:4});
 if(K.straps)for(const d of[-1,1])patch(M,B,[[1.115,26*d,54*d],[1.05,22*d,46*d],[.97,16*d,48*d]],TC,.007),patch(M,B,[[1.115,130*d,154*d],[1.05,134*d,158*d],[.97,132*d,164*d]],TC,.007);
 const loose=K.loose?{...BO(.014),z:.88}:0;if(loose)M.lathe([[.17,.61],[.214*fat,.605],[.208*fat,.66],...loose.p.filter(q=>q[1]>.67&&q[1]<1.05)],TC[0],{s:14,m:TC[1],sq:[1,.88]});
 const SB=loose||BO(.004);
 /* long shirts, coats, robes, skirts */
 const long=(p,c,z=.86,k=.8,both)=>{DOWN(p[0][1],k);M.lathe(p,c[0],{s:16,m:c[1],sq:[1,z]});if(both)M.lathe([...p].reverse(),c[0],{s:16,m:c[1],sq:[1,z]});return{p,z}};
 if(K.hem&&!lap){const H={z:.86,p:[[.215,K.hem],[.205,.55],[.192*fat,.68],[.176*fat*(L?.93:1),.8]]};long(H.p,TC,.86,.85,1);if(!K.vest||1)patch(M,H,[[K.hem+.035,-180,180],[K.hem+.004,-180,180]],L?C2:shd(TC,.9),.004,16)}
 else if(K.hem){HIP();const c=TC;for(const d of[-1,1]){LEG(d);seg(.1*d,HY,.45,.112,.115,c)}}
 if(K.vest){TOP();M.lathe([[.2*fat,.64],[.216*fat,.645],[.21*fat,.7],...B.p.filter(q=>q[1]>.72&&q[1]<1.09).map(q=>[q[0]+.016,q[1]])],K.vest[0],{s:14,m:K.vest[1],sq:[1,.9]});const V={...BO(.017),z:.89};patch(M,V,[[1.075,-1.5,1.5],[.66,-1.5,1.5]],shd(K.vest,.8),.004,1);for(let i=0;i<4;i++){const q=pt(V,0,.98-i*.085,.008);M.ball(.012,.012,.008,GO,{at:q[0],s:5,n:3,m:4})}const q=pt(V,38,.95,.006);patch(M,V,[[.955,28,48],[.925,28,48]],WH,.006);M.lathe([[.088,1.08],[.082,1.13]],K.vest[0],{s:12,m:K.vest[1],sq:[1,.95]})}
 if(W==='kurta'||W==='nehru'){TOP();if(W==='kurta'){M.lathe([[.09,1.085],[.08,1.128]],TC[0],{s:12,m:TC[1],sq:[1,.95]});patch(M,SB,[[1.09,-7,7],[.86,-5,5]],shd(TC,.88),.005);for(let i=0;i<3;i++)M.ball(.01,.01,.008,GO,{at:pt(SB,0,1.04-i*.065,.01)[0],s:5,n:3,m:4})}}
 if(W==='robe'||W==='gown'){if(!lap){const H={z:.9,p:[[.255,.09],[.245,.3],[.22,.62],[.2,.8],[.205,.95]]};long(H.p,TC,.9,.6);for(const a of[-34,-17,17,34])patch(M,H,[[.95,a*.7-1.2,a*.7+1.2],[.1,a-1.6,a+1.6]],shd(TC,W==='robe'?1.6:TC[1]?.8:1.45),.004,1)}else{HIP()}
  TOP();M.lathe([[.21,.64],...B.p.filter(q=>q[1]>.7&&q[1]<1.09).map(q=>[q[0]+.016,q[1]])],TC[0],{s:14,m:TC[1],sq:[1,.86]});const V=BO(.017);patch(M,V,[[1.1,-24,24],[1.05,-15,15],[1.0,-4,4]],WH,.004);
  if(W==='robe'){for(const d of[-1,1])strip(M,[pt(V,0,1.08,.014)[0],pt(V,2.5*d,.99,.02)[0],pt(V,4*d,.89,.024)[0]],[pt(V,9*d,1.08,.014)[0],pt(V,12*d,.99,.02)[0],pt(V,14*d,.89,.024)[0]],WH)}
  if(o.trim)for(const d of[-1,1])patch(M,V,[[1.09,27*d,38*d],[1.02,16*d,29*d],[.93,5*d,20*d],[.68,5*d,18*d]],[o.trim,0],.006);
  if(o.hoodC)patch(M,V,[[1.08,-150,-30],[1.0,-140,-22],[.92,-60,-6]],[o.hoodC,0],.007),patch(M,V,[[1.08,150,30],[1.0,140,22],[.92,60,6]],[o.hoodC,0],.007)}
 const collar=(c,V)=>{for(const d of[-1,1])strip(M,[pt(V,4*d,1.1,.014)[0],pt(V,45*d,1.128,.012)[0],pt(V,110*d,1.138,.012)[0],pt(V,180*d,1.14,.012)[0]],[pt(V,20*d,1.045,.02)[0],pt(V,55*d,1.08,.02)[0],pt(V,110*d,1.1,.02)[0],pt(V,180*d,1.1,.02)[0]],c)};
 const tie=(c,V,y0=.74)=>{patch(M,V,[[1.095,-9,9],[1.05,-6.5,6.5]],c,.014,1);patch(M,V,[[1.05,-4.5,4.5],[y0+.06,-9,9],[y0,-.5,.5]],c,.013,2)};
 TOP();
 if(K.col&&!K.jac)collar(TC,SB);
 if(K.btn)for(let i=0;i<4;i++)M.ball(.01,.01,.008,'#e6dccb',{at:pt(SB,0,1.02-i*.075,.004)[0],s:4,n:2});
 if(K.tie||o.tie){tie(o.tie?[o.tie,0]:K.tie,SB);}
 if(K.belt&&!o.vest&&!o.apron){M.lathe([[.186*fat,.715],[.194*fat,.72],[.192*fat,.76],[.18*fat,.765]],o.beltC||'#4a2c1e',{s:14,sq:[1,.84]});M.box(.055,.05,.02,GO,{at:[0,.715,.161*fat],m:4})}
 if(K.jac){const J={z:.84,p:[[.2*fat,.585],[.198*fat,.66],...B.p.filter(q=>q[1]>.7&&q[1]<1.09).map(q=>[q[0]+.014,q[1]])]};DOWN(.55,.5);M.lathe([[.17,.59],...J.p.filter(q=>q[1]<.75)],C1[0],{s:14,m:C1[1],sq:[1,.84]});TOP();M.lathe(J.p.filter(q=>q[1]>.65),C1[0],{s:14,m:C1[1],sq:[1,.84]});const V=o.shirtC?[o.shirtC,0]:L?C2:WH,by=L?.88:.83;patch(M,J,[[1.1,-32,32],[1.0,-21,21],[by,-1,1]],V,.004);if(!L&&o.tie!==0){patch(M,J,[[1.095,-9,9],[1.05,-6,6]],C2,.012,1);patch(M,J,[[1.05,-4,4],[.9,-8,8],[.85,-2,2]],C2,.01,2)}
  for(const d of[-1,1])strip(M,[pt(J,31*d,1.1,.01)[0],pt(J,20*d,1.0,.013)[0],pt(J,1*d,by,.013)[0]],[pt(J,52*d,1.085,.014)[0],pt(J,41*d,1.0,.02)[0],pt(J,4*d,by-.01,.014)[0]],shd(C1,.85));patch(M,J,[[by-.02,-1,1],[.6,-1,1]],shd(C1,.7),.004,1);for(let i=0;i<2;i++)M.ball(.013,.013,.009,'#2a2226',{at:pt(J,5,by-.04-i*.08,.008)[0],s:6,n:3});if(!L)collar(V,BO(.006));if(o.pocket)patch(M,J,[[.965,30,46],[.94,30,46]],[o.pocket,0],.008)}
 if(K.coat){const J={z:.86,p:[[.226,.4],[.215,.55],[.206*fat,.68],...B.p.filter(q=>q[1]>.7&&q[1]<1.09).map(q=>[q[0]+.018,q[1]])]},F=y=>itp(y,[[.4,15],[.66,11],[.84,11],[1.0,24],[1.1,34]]),ys=J.p.map(q=>q[1]);const sheet=(lo,hi)=>{const Y=ys.filter(y=>y>=lo&&y<=hi);patch(M,J,Y.map(y=>[y,F(y),360-F(y)]),K.coat,0,12)};collar(C1,SB);if(!L)tie(C2,SB,.8);if(!lap){DOWN(.4,.8);sheet(.3,.7)}TOP();sheet(lap?.6:.67,1.2);for(const d of[-1,1]){strip(M,[pt(J,34*d,1.1,.008)[0],pt(J,24*d,1.0,.01)[0],pt(J,12*d,.85,.008)[0]],[pt(J,56*d,1.085,.012)[0],pt(J,46*d,1.0,.018)[0],pt(J,16*d,.84,.01)[0]],['#ece8e2',0]);if(!lap){DOWN(.4,.8);patch(M,J,[[.62,30*d,58*d],[.52,30*d,58*d]],['#e6e2dc',0],.006);TOP()}}patch(M,J,[[.955,30,52],[.9,30,52]],['#e6e2dc',0],.006);for(let i=0;i<2;i++)M.tube([[...pt(J,38+i*6,.935,.012)[0],.007],[...pt(J,38+i*6,.985,.012)[0],.007]],['#3a6ad0','#d0403a'][i],{s:4})}
 if(K.uni){for(const d of[-1,1]){patch(M,SB,[[.985,18*d,46*d],[.915,18*d,46*d]],shd(TC,.86),.008);patch(M,SB,[[.99,17*d,47*d],[.968,17*d,47*d]],shd(TC,.76),.011);const q=pt(SB,32*d,.965,.012);M.ball(.01,.01,.008,GO,{at:q[0],s:5,n:3,m:4});M.box(.13,.02,.075,o.ep||'#5a4326',{at:[.155*d,1.088,-.005],rot:[0,0,-.38*d]});M.ball(.015,.012,.015,GO,{at:[.175*d,1.103,0],s:5,n:3,m:4})}if(o.medal!==0)[['#d0303a',26],['#f0b93a',32],['#3a6ad0',38]].forEach(q=>patch(M,SB,[[1.012,q[1]-3,q[1]+3],[.992,q[1]-3,q[1]+3]],[q[0],0],.012))}
 if(o.camo){for(let i=0;i<10;i++){const a=i*137%360-180,y=.74+rnd(i)*.28;patch(M,SB,[[y,a,a+14],[y+.03,a-12,a+22],[y+.065,a-2,a+10]],[['#4a5a34','#8a8a5a','#33422a'][i%3],0],.006)}}
 if(W==='jersey'){for(const d of[-1,1])patch(M,SB,[[1.02,78*d,102*d],[.62,82*d,98*d]],C2,.005);collar(C2,SB)}
 if(W==='track'){patch(M,SB,[[1.09,-1.2,1.2],[.62,-1.2,1.2]],C2,.006,1);M.lathe([[.094,1.08],[.084,1.13]],C1[0],{s:12,m:C1[1]});for(const d of[-1,1])patch(M,SB,[[1.04,60*d,72*d],[.62,74*d,84*d]],C2,.005)}
 if(o.no){/* a number plate for runners */patch(M,SB,[[.965,-30,30],[.835,-30,30]],WH,.011);patch(M,SB,[[.945,-17,-9],[.855,-17,-9]],['#d0303a',0],.015);patch(M,SB,[[.945,2,20],[.927,2,20]],['#d0303a',0],.015);patch(M,SB,[[.93,11,18],[.855,5,12]],['#d0303a',0],.015)}
 if(W==='dhoti'&&o.shawl!==0){const A=[],E=[];for(let i=0;i<=10;i++){const u=i/10,a=mix(28,-150,u),y=mix(1.09,.86,Math.sin(u*Math.PI)*.2+u*.8);A.push(pt(SB,a*.0+mix(40,-175,u),mix(1.1,.98,u),.02)[0]);E.push(pt(SB,mix(8,-190,u),mix(1.03,.8,u),.024)[0])}for(const d of[-1,1]){strip(M,[pt(SB,20*d,1.115,.012)[0],pt(SB,26*d,1.05,.018)[0],pt(SB,24*d,.9,.022)[0],pt(SB,22*d,.7,.03)[0]],[pt(SB,58*d,1.085,.014)[0],pt(SB,52*d,1.03,.02)[0],pt(SB,46*d,.9,.024)[0],pt(SB,42*d,.7,.032)[0]],o.shawl?[o.shawl,0]:C1);strip(M,[pt(SB,21*d,.74,.032)[0],pt(SB,21*d,.7,.034)[0]],[pt(SB,43*d,.74,.034)[0],pt(SB,43*d,.7,.036)[0]],G4)}strip(M,[...Array(9)].map((_,i)=>pt(SB,mix(58,302,i/8),1.112,.014)[0]),[...Array(9)].map((_,i)=>pt(SB,mix(58,302,i/8),1.03,.02)[0]),o.shawl?[o.shawl,0]:C1)}
 const BD=o.border?[o.border,0]:G4;
 if(W==='sari'){if(!lap){const H={z:.9,p:[[.222,.045],[.215,.1],[.198,.35],[.196,.58],[.18,.7],[.158,.79]]};long(H.p,C1,.9,.6);patch(M,H,[[.105,-180,180],[.047,-180,180]],BD,.009,16);for(let i=0;i<4;i++)patch(M,H,[[.74,-12+i*6,-10+i*6],[.11,-18+i*9,-14+i*9]],shd(C1,.82),.007,1)}else{HIP();M.lathe([[.17,.6],[.185,.66],[.18,.7],[.16,.79]],C1[0],{s:14,m:C1[1],sq:[1,.86]})}
  TOP();const A=[],E=[],N=9;for(let i=0;i<=N;i++){const u=i/N;A.push(pt(B,mix(-100,18,u),mix(.86,1.118,Math.pow(u,1.2)),.014)[0]);E.push(pt(B,mix(-60,62,u),mix(.74,1.078,Math.pow(u,1.35)),.018)[0])}
  for(const[y,a,b,e]of[[1.09,16,70,.02],[1.06,150,118,.022],[.95,158,112,.03],[.8,160,108,.045],[.62,162,106,.06]]){A.push(pt(B,a,y,e)[0]);E.push(pt(B,b,y-.004,e)[0])}strip(M,A,E,C1);strip(M,A.map((a,i)=>V3.add(a,[0,.0,.0])),A.map((a,i)=>{const q=V3.mix(a,E[i],.14);return V3.add(q,V3.mul(V3.norm([q[0],0,q[2]]),.004))}),BD,1);const z=A.length-1;strip(M,[A[z],V3.mix(A[z],A[z-1],.3)].map(p=>[p[0],p[1],p[2]-.004]),[E[z],V3.mix(E[z],E[z-1],.3)].map(p=>[p[0],p[1],p[2]-.004]),BD)}
 if(W==='ghagra'){const f=o.flare||1,H={z:.96,p:[[.36*f,.05],[.345*f,.1],[.27*f,.33],[.2+.02*f,.6],[.18,.7],[.16,.78]]};if(!lap){long(H.p,C1,.96,.6);patch(M,H,[[.12,-180,180],[.052,-180,180]],BD,.011,20);patch(M,H,[[.24,-180,180],[.21,-180,180]],BD,.011,20);for(let i=0;i<12;i++)patch(M,H,[[.7,i*30-1.5,i*30+1.5],[.13,i*30-2.2,i*30+2.2]],i%2?C2:shd(C1,.82),.009,1)}TOP();M.lathe([[.17,.745],[.172,.75],[.166,.785],[.155,.79]],GO,{s:14,m:4,sq:[1,.84]})}
 if(W==='fan'){TOP();M.lathe([[.172,.735],[.18,.74],[.17,.785],[.155,.79]],GO,{s:14,m:4,sq:[1,.86]})}
 if(K.dup){TOP();for(const d of[-1,1]){const A=[],E=[];for(const[y,a,b,e]of[[1.07,8,50,.018],[1.115,34,78,.016],[1.1,120,95,.018],[1.0,150,108,.026],[.8,156,112,.05],[.56,158,116,.07]]){A.push(pt(B,a*d,y,e)[0]);E.push(pt(B,b*d,y-.01,e+.004)[0])}strip(M,A,E,K.dup)}strip(M,[...Array(7)].map((_,i)=>pt(B,mix(-32,32,i/6),1.105-Math.sin(i/6*Math.PI)*.05,.02)[0]),[...Array(7)].map((_,i)=>pt(B,mix(-50,50,i/6),1.07-Math.sin(i/6*Math.PI)*.12,.026)[0]),K.dup)}
 if(o.vest){TOP();const V=BO(.016),c=[o.vest,0],Y=[.66,.74,.82,.93,1.0,1.075];patch(M,V,Y.map(y=>[y,4,356]),c,0,14);for(const y of[.72,.86])patch(M,V,[[y+.035,4,356],[y,4,356]],['#f4f4e0',2],.004,14);for(const d of[-1,1])patch(M,V,[[1.09,26*d,38*d],[.88,24*d,36*d]],['#f4f4e0',2],.005)}
 if(o.apron){TOP();patch(M,BO(.012),[[1.0,-30,30],[.9,-52,52],[.72,-80,80]],[o.apron,0],.006);DOWN(.4,.7);patch(M,{z:.95,p:[[.21,.4],[.2,.72]]},[[.72,-80,80],[.42,-75,75]],[o.apron,0],.006)}
 if(o.sash){TOP();const A=[],E=[];for(let i=0;i<=12;i++){const u=i/12*360;A.push(pt(B,u+40,.93+.17*Math.cos(u*dg),.022)[0]);E.push(pt(B,u+40,.83+.17*Math.cos(u*dg)+.0,.026)[0])}strip(M,A,E,[o.sash,0])}
 if(o.gold){TOP();for(const d of[-1,1])M.tube([...Array(6)].map((_,i)=>[...pt(B,mix(70,0,i/5)*d,1.1-Math.sin(i/5*1.57)*.12,.02)[0],.012]),GO,{s:4,m:4});M.ball(.028,.034,.016,'#d0303a',{at:pt(B,0,.965,.028)[0],s:7,n:4,m:4})}
 if(o.garland){TOP();for(let i=0;i<22;i++){const u=i/21,a=mix(-60,60,u),y=1.09-Math.sin(u*Math.PI)*.3;M.ball(.03,.03,.024,['#f08a24','#ffd24a'][i%2],{at:pt(BO(.02),a*(.6+.4*Math.abs(u-.5)*2),y,.02)[0],s:5,n:3})}}
 if(o.steth){TOP();const V=BO(.03);M.tube([[-68,1.09],[-40,1.09],[-24,1.03],[-13,.95],[0,.905]].map(q=>[...pt(V,q[0],q[1],.012)[0],.009]),'#2a3a4a',{s:5});M.tube([[68,1.09],[40,1.09],[24,1.03],[13,.95],[0,.905]].map(q=>[...pt(V,q[0],q[1],.012)[0],.009]),'#2a3a4a',{s:5});M.tube([[0,.905],[3,.86],[10,.82]].map(q=>[...pt(V,q[0],q[1],.014)[0],.01]),'#2a3a4a',{s:5});M.ball(.03,.03,.014,'#d8dee8',{at:pt(V,12,.8,.014)[0],s:9,n:4,m:4})}
 if(o.pack){TOP();const c=o.pack===1?C2:[o.pack,0];M.box(.27,.34,.14,c[0],{at:[0,.72,-.235],m:c[1],top:.9});M.box(.2,.15,.05,'#f4e0b0',{at:[0,.75,-.32]});for(const d of[-1,1])strip(M,[pt(BO(.012),22*d,1.115,.01)[0],pt(BO(.012),30*d,1.02,.012)[0],pt(BO(.012),52*d,.86,.012)[0],pt(BO(.012),88*d,.76,.012)[0]],[pt(BO(.012),36*d,1.1,.01)[0],pt(BO(.012),42*d,1.02,.012)[0],pt(BO(.012),62*d,.86,.012)[0],pt(BO(.012),92*d,.74,.012)[0]],c)}
 if(W==='astro'){TOP();M.lathe([[.19,.63],[.215,.66],[.21,.8],[.23,.95],[.215,1.05],[.13,1.12]],WH[0],{s:14,sq:[1,.88]});const V={z:.88,p:[[.215,.66],[.21,.8],[.23,.95],[.215,1.05],[.13,1.12]]};M.box(.2,.13,.07,'#dfe3ec',{at:[0,.86,.17]});[['#e0403a',-.055],['#3a7ad0',0],['#5ac05a',.055]].forEach(q=>M.ball(.017,.017,.012,q[0],{at:[q[1],.95,.207],s:7,n:4,m:2}));M.box(.13,.02,.075,'#8a94a8',{at:[0,.885,.17]});patch(M,V,[[1.02,28,50],[.985,28,50]],['#ff9a33',0],.008);patch(M,V,[[.985,28,50],[.965,28,50]],['#ffffff',0],.009);patch(M,V,[[.965,28,50],[.93,28,50]],['#1f8a3a',0],.008);M.box(.36,.44,.17,'#eceef4',{at:[0,.7,-.28],top:.92});M.box(.2,.06,.18,'#8a94a8',{at:[0,.82,-.285]});M.lathe([[.15,1.1],[.185,1.11],[.185,1.15],[.15,1.16]],'#c8ccd8',{s:14,m:4});for(const d of[-1,1])M.tube([[.1*d,.92,.2,.014],[.24*d,.84,.14,.014],[.22*d,.85,-.2,.014]],'#8a94a8',{s:5})}
 /* ---- arms ---- */
 for(const d of[-1,1]){const x=sx*d;ARM(d);const c=sl==='coat'?K.coat:TC,rr=L?.9:1;
  if(sl==='long'||sl==='coat')seg(x,1.045,.815,.08*rr+(sl==='coat'?.008:0),.064*rr+(sl==='coat'?.006:0),c);
  else if(sl==='wide')seg(x,1.045,.815,.098,.1,c);
  else if(sl==='astro'){seg(x,1.045,.815,.108,.09,c);M.lathe([[.09,.84],[.103,.85],[.103,.88],[.09,.89]],'#c8ccd8',{at:[x,0,0],s:9})}
  else if(sl==='none')seg(x,1.045,.815,.074*rr*(o.strong?1.15:1),.058*rr*(o.strong?1.1:1),SKC);
  else{const y=sl==='mid'?.8:.905;seg(x,1.0,.815,.062*rr,.056*rr,SKC);M.lathe([[.06,y],[.079*rr,y-.002],[.082*rr,y+.05],[.082*rr,1.05],[.055,1.105],[0,1.12]],c[0],{at:[x,0,0],s:9,m:c[1]});if(W==='jersey'||W==='sari'||W==='ghagra'||W==='fan')M.lathe([[.08*rr,y-.004],[.0835*rr,y+.004],[.083*rr,y+.022]],W==='jersey'?C2[0]:GO,{at:[x,0,0],s:9,m:W==='jersey'?C2[1]:4})}
  if(W==='track')M.box(.012,.2,.026,'#ffffff',{at:[x+.07*d,.84,0],m:3});
  ARM(d,1);
  const hand=()=>{if(o.gloves){const g=o.gloves;if(o.gl==='box'){loft(M,[[.685,.05,.05,x,0],[.66,.058,.056,x,0],[.63,.05,.05,x,0],[.6,.085,.085,x,.01],[.54,.095,.1,x,.02],[.49,.075,.085,x,.02],[.465,.03,.04,x,.02]],g,0,{s:11,c0:1,c1:1});M.ball(.035,.05,.035,g,{at:[x-.07*d,.57,.05],s:6,n:4})}else{M.ball(.062,.07,.056,g,{at:[x,.585,.004],s:9,n:6});M.ball(.024,.036,.024,g,{at:[x-.03*d,.6,.052],s:6,n:4});M.cyl(.056,.056,.05,g,{at:[x,.63,0],s:8})}}
   else{M.ball(.05,.062,.043,skn,{at:[x,.585,.003],s:7,n:5});M.ball(.02,.034,.02,skn,{at:[x-.022*d,.6,.045],rot:[-.35,0,0],s:5,n:3})}};
  if(sl==='long'||sl==='coat'){const e=sl==='coat'?.006:0;M.lathe([[.045,.648],[.057*rr+e,.645],[.058*rr+e,.68],[.064*rr+e,.815]],c[0],{at:[x,0,0],s:8,m:c[1]});M.lathe([[.052,.634],[.053,.65]],K.jac||sl==='coat'?'#fbf8f2':c[0],{at:[x,0,0],s:8,m:K.jac||sl==='coat'?0:c[1]})}
  else if(sl==='wide'){M.lathe([[.115,.665],[.12,.66],[.112,.75],[.1,.815]],c[0],{at:[x,0,0],s:10,m:c[1]});M.lathe([[.11,.76],[.112,.665]],'#0e0c12',{at:[x,0,0],s:10});seg(x,.75,.64,.05,.046,SKC,7)}
  else if(sl==='astro'){M.lathe([[.07,.65],[.08,.655],[.086,.7],[.09,.815]],c[0],{at:[x,0,0],s:9});M.lathe([[.07,.64],[.084,.645],[.084,.67],[.07,.675]],'#3a7ad0',{at:[x,0,0],s:9})}
  else{M.lathe([[.042*rr,.63],[.054*rr,.75],[.058*rr,.815]],skn,{at:[x,0,0],s:8});if(L&&!o.kid&&!o.plain)for(const y of[.645,.66])M.lathe([[.046,y-.006],[.052,y],[.046,y+.006]],o.bangle||(y<.65?'#d0303a':GO),{at:[x,0,0],s:8,m:4});if(o.gold)M.lathe([[.052,.66],[.058,.665],[.058,.72],[.052,.725]],GO,{at:[x,0,0],s:8,m:4})}
  if(o.watch&&d>0)M.lathe([[.056,.655],[.062,.658],[.062,.68],[.056,.683]],'#2a2a34',{at:[x,0,0],s:8,m:4});
  hand();const th=o[d<0?'rh':'lh'];if(th){const nm=Array.isArray(th)?th[0]:th,c=Array.isArray(th)?[th[1],0]:C2,rt=o[d<0?'rt':'lt']||[0,0,0],lb=LB['a'+d],Rr=P[d<0?'RH':'LH']||o.up?mm(tr(mm(lb.q.R,RX(-lb.q.th))),RY(deg(rt[1])),RX(deg(rt[0])),RZ(deg(rt[2]))):mm(HANG[nm]?RX(0):RX(Math.PI/2),RY(deg(rt[1])),RX(deg(rt[0])),RZ(deg(rt[2])));inn((p,n)=>[V3.add([x,.575,.012],mv(Rr,p)),mv(Rr,n)],()=>THINGS[nm](M,c))}}
 /* a bar across both hands */
 if(o.bar){TOP();const a=LB['a-1'].lo([-sx,.575,.01]),b=LB.a1.lo([sx,.575,.01]),v=V3.norm(V3.sub(b,a)),J=o.two?[ej(1),sj(1)]:[sj(1),null];use((p,n)=>[fin(chest(p,1)),fn(mv(R1,n))],...J);const q=(p,t,r)=>[...V3.add(p,V3.mul(v,t)),r];M.tube([q(a,-.42,.016),q(b,.42,.016)],STL,{s:7,m:4});if(o.bar!=='rod')for(const[p,s]of[[a,-1],[b,1]])[[.2,.2,'#c0303a'],[.27,.17,'#2f5fc0'],[.33,.12,'#f0b93a']].forEach(w=>M.tube([q(p,s*w[0],w[1]),q(p,s*(w[0]+.05),w[1])],w[2],{s:16}))}
 /* ---- head ---- */
 const hdA=P.head||[0,0,0],Rh=mm(RY(deg(hdA[1])),RX(deg(hdA[0])),RZ(-deg(hdA[2]))),NK=[0,1.13,0];use((p,n)=>{const q=V3.add(NK,V3.mul(mv(Rh,V3.sub(p,NK)),hs));return[fin(chest(q,1)),fn(mv(R1,mv(Rh,n)))]},{i:4,p:fin(chest(NK,1)),ax:axis(R1,[0,1,0]).ax});
 M.ball(HR[0],HR[1],HR[2],skn,{at:HC,s:14,n:9});M.lathe([[.066,1.09],[.064,1.2]],skn,{s:9});
 const eye=o.eye||0;for(const d of[-1,1]){if(o.closed){M.tube([[-14,0],[0,-3.4],[14,0]].map(q=>[...hp(23*d+q[0]*.62,5+q[1],1.005),.007]),'#1c1014',{s:4})}else{M.ball(.0285,.043,.017,'#1c1014',{at:hp(23*d,4.5,.985),rot:[0,23*d*dg,0],s:8,n:5});M.ball(.0095,.0115,.008,'#ffffff',{at:hp(23*d+3,10,1.065),s:4,n:2,m:2})}
  if(L&&!o.closed)M.tube([[-9,13],[0,17],[9,13.5]].map(q=>[...hp(23*d+q[0],q[1],1.02),.006]),'#1c1014',{s:3});
  const by=o.sad?-3:o.brow||0;M.tube([[-8,23+by],[1,26.5],[10,23-by]].map((q,i)=>[...hp((23+q[0])*d,q[1],1.015),i===1?.0105:.007]),o.grey?'#cfcac8':'#2a1c1e',{s:4});
  if(!o.old)M.ball(.034,.023,.006,V3.mix(c3(skn),c3('#e8604a'),.34),{at:hp(37*d,-14,.988),rot:[.2,37*d*dg,0],s:8,n:3});
  M.ball(.03,.05,.036,skn,{at:hp(90*d,-2,1.03),s:6,n:4});if(L&&!o.plain)M.ball(.015,.02,.015,GO,{at:[.242*d,1.32,.008],s:6,n:4,m:4})}
 M.ball(.027,.032,.03,V3.mul(c3(skn),.93),{at:hp(0,-9,1.03),s:6,n:4});
 if(o.mouth==='open'){M.ball(.044,.034,.014,'#6a1a22',{at:hp(0,-29,.985),rot:[.45,0,0],s:9,n:5});M.box(.05,.012,.012,'#ffffff',{at:V3.add(hp(0,-24.5,1.0),[0,0,0]),rot:[.4,0,0],mid:1})}else M.tube((o.mouth==='flat'?[[-11,-27],[0,-27.5],[11,-27]]:[[-15,-24],[-8,-28],[0,-29.5],[8,-28],[15,-24]]).map(q=>[...hp(q[0],q[1],1.005),.0085]),L?'#b0303c':'#7a3430',{s:4});
 if(o.bindi)M.ball(.013,.013,.007,'#d0202c',{at:hp(0,25,1.005),s:7,n:4});
 const hr=o.hairc||(o.grey?'#c4bfbe':HAIR),HB=o.beard===1?hr:o.beard;
 if(HB)hood(M,[HB,0],{a0:-92,a1:92,s:14,n:4,open:1,hi:a=>itp(Math.abs(a),[[0,-36],[18,-34],[34,-20],[60,-8],[92,8]]),lo:a=>itp(Math.abs(a),[[0,-84],[50,-66],[92,-16]]),th:(a,e,t)=>.012+(o.beardL||.13)*Math.pow(Math.sin(Math.PI*cl(t*.85+.08)),.8)*(1-Math.abs(a)/130)});
 if(o.mous||HB)for(const d of[-1,1])M.tube([[0,-18.5,.02],[9,-19.5,.024],[19,-22,.017],[27,-19,.006]].map(q=>[...hp(q[0]*d,q[1],1.02),q[2]*(o.mous===2?1.25:.85)]),HB||hr,{s:5});
 if(o.glasses){const g=o.glasses===1?'#2a2430':o.glasses;for(const d of[-1,1]){M.tube([...Array(10)].map((_,i)=>{const a=i/9*TAU,q=hp(23*d+Math.cos(a)*16.5,4+Math.sin(a)*14.5,1.1);return[...q,.0085]}),g,{s:4});M.tube([[...hp(39*d,5,1.1),.008],[...hp(66*d,6,1.1),.008],[...hp(90*d,4,1.06),.008]],g,{s:4})}M.tube([[...hp(-7,5,1.12),.008],[...hp(7,5,1.12),.008]],g,{s:4})}
 /* hair */
 const hat=o.hat||'none',cover={police:1,cap:1,cricket:1,hard:1,turban:1,nehru:1,beret:1,army:1,visor:1,batter:1,chef:1,grad:1,astro:1,crown:0,swim:1,tower:0}[hat];let h=o.hair||(L?'bun':'short');
 if(h!=='none'&&!['turban','visor','batter','astro','swim'].includes(hat)){const q=HAIRS[h],fem=q[0]>40&&h!=='bald',hc=[hr,0],lo=a=>{const b=Math.abs(a);if(h==='bald')return b<62?88:itp(b,[[62,30],[85,2],[108,0],[130,-38],[180,-40]]);if(fem)return itp(b,[[0,50],[20,37],[48,17],[72,q[1]],[108,q[1]-6],[130,q[2]],[180,q[2]]]);if(h==='side')return itp(a,[[-180,q[2]],[-125,q[2]],[-104,q[1]],[-78,q[1]],[-56,24],[-34,33],[8,38],[26,46],[40,34],[60,22],[78,q[1]],[104,q[1]],[125,q[2]],[180,q[2]]]);return itp(b,[[0,q[0]+1],[34,q[0]-2],[56,24],[78,q[1]],[104,q[1]],[126,q[2]],[180,q[2]]])};
  const th=h==='curly'?(a,e)=>.12+.045*Math.sin(a*.21+e*.16)*Math.cos(e*.2-a*.09):h==='side'?(a,e,t)=>cover?.05:.075+.05*Math.exp(-Math.pow((a+18)/48,2))*Math.sin(cl(t)*2.6):h==='bald'?()=>.045:(a,e,t)=>cover?.05:.07+.022*Math.sin(t*3);
  if(h==='bald')for(const d of[-1,1])hood(M,hc,{a0:d>0?66:-180,a1:d>0?180:-66,s:8,n:3,hi:a=>itp(Math.abs(a),[[66,26],[90,32],[180,26]]),lo,th});else hood(M,hc,{lo,th,s:15,n:4});
  if(h==='curly'&&!cover)for(let i=0;i<14;i++){const e=86-i*5.6,a=((i*137.5)%360)-180;if(Math.abs(a)<78&&e<36)continue;M.ball(.074,.066,.074,hr,{at:hp(a,e,1.09),s:7,n:3})}
  if(h==='bun'&&!(cover&&hat!=='none')){M.ball(.092,.086,.08,hr,{at:hp(180,12,1.28),s:9,n:5});if(o.gajra)for(let i=0;i<8;i++){const a=i/8*TAU;M.ball(.026,.026,.02,i%3?'#fffaf0':'#ffb03a',{at:V3.add(hp(180,12,1.16),[Math.cos(a)*.085,Math.sin(a)*.08,-.012]),s:4,n:2})}}else if(h==='bun')M.ball(.08,.07,.06,hr,{at:hp(180,-22,1.18),s:9,n:6});
  const plait=(x,z,y0,y1,q)=>{for(let i=0;i<q;i++){const u=i/(q-1);M.ball(.043-.014*u,.4*(y0-y1)/q+.03,.041-.014*u,hr,{at:[x+(i%2?.01:-.01),mix(y0,y1,u),z-.02*Math.sin(u*3)],s:7,n:3})}M.ball(.03,.02,.03,o.ribbon||'#d0303a',{at:[x,y1-.03,z],s:7,n:4});for(const d of[-1,1])M.ball(.035,.022,.014,o.ribbon||'#d0303a',{at:[x+.034*d,y1-.03,z+.01],s:6,n:4});M.lathe([[0,y1-.11],[.022,y1-.07],[.014,y1-.035]],hr,{at:[x,0,z],s:6})};
  if(h==='plait')plait(0,-.235,1.24,.76,7);if(h==='two')for(const d of[-1,1])plait(.225*d,-.02,1.2,.97,5);
  if(h==='pony'){M.tube([[0,1.47,-.2,.03],[0,1.5,-.29,.05],[0,1.42,-.36,.062],[0,1.27,-.37,.056],[0,1.12,-.33,.038],[0,1.04,-.31,.008]],hr,{s:8});M.lathe([[.034,-.015],[.046,0],[.034,.015]],o.ribbon||'#e0403a',{at:[0,1.485,-.235],rot:[-1.2,0,0],s:8})}
  if(h==='long'||h==='bob'){const y1=h==='bob'?1.2:o.hairL||1.0,A=[];for(let j=0;j<=12;j++){const az=mix(72,288,j/12),row=[],s=Math.sin(az*dg),c=Math.cos(az*dg);for(let i=0;i<=4;i++){const u=i/4,y=mix(1.41,y1,u),k=mix(1.075,h==='bob'?1.14:1.02,u);row.push([[s*HR[0]*k,y,c*HR[2]*k-(u>.5?.0:0)],V3.norm([s,-.1,c])])}A.push(row)}grid(M,A,c3(hr),0,1);grid(M,A.map(r=>{const p=r[4][0];return[[p,[0,-1,0]],[[p[0]*.86,p[1]+.01,p[2]*.86],[0,-1,0]]]}),c3(hr),0,1)}}
 /* hats */
 const HT=o.hatc?[o.hatc,0]:['#ffffff',o.hatm||3],badge=(y,z)=>M.ball(.026,.032,.012,GO,{at:[0,y,z],s:8,n:4,m:4});
 if(hat==='police'){const c=o.hatc?HT:['#b99a68',0];inn((p,n)=>{const R=RX(-.1);return[V3.add([0,1.5,0],mv(R,V3.sub(p,[0,1.5,0]))),mv(R,n)]},()=>{M.lathe([[.222,1.475],[.226,1.48],[.226,1.545],[.222,1.55]],o.band||'#2a2230',{s:16});M.lathe([[.222,1.545],[.29,1.6],[.302,1.625],[.285,1.655],[.18,1.68],[0,1.69]],c[0],{s:16,m:c[1]});M.lathe([[.294,1.6],[.306,1.622],[.294,1.636]],o.band||'#2a2230',{s:16});peak(M,1.503,.222,.1,66,.03,['#1c1820',0]);badge(1.56,.265);M.tube([...Array(7)].map((_,i)=>{const a=mix(-58,58,i/6)*dg;return[Math.sin(a)*.232,1.495,Math.cos(a)*.232,.008]}),GO,{s:4,m:4})})}
 if(hat==='hard'){const c=o.hatc?HT:['#ffc62a',0];M.lathe([[.262,1.462],[.272,1.47],[.252,1.485],[.246,1.55],[.205,1.65],[.11,1.71],[0,1.725]],c[0],{s:16,m:c[1]});M.tube([...Array(8)].map((_,i)=>{const a=mix(12,168,i/7)*dg;return[0,1.49+Math.sin(a)*.235,Math.cos(a)*.243,.024]}),c[0],{s:5,m:c[1]});for(const d of[-1,1])M.tube([...Array(7)].map((_,i)=>{const a=mix(20,160,i/6)*dg;return[.095*d,1.49+Math.sin(a)*.205,Math.cos(a)*.222,.014]}),c[0],{s:4,m:c[1]});peak(M,1.468,.25,.09,60,.02,c)}
 if(hat==='turban'){const c=HT,d8=['#d4c8cc',c[1]];M.lathe([[.215,1.43],[.268,1.455],[.3,1.53],[.288,1.6],[.225,1.665],[.12,1.7],[0,1.71]],c[0],{s:16,m:c[1]});for(let i=0;i<3;i++)for(const d of[-1,1])M.tube([...Array(6)].map((_,j)=>{const u=j/5,a=mix(0,105,u)*d*dg,y=mix(1.475+i*.055,1.585+i*.03,Math.sin(u*1.57)),r=itp(y,[[1.45,.27],[1.53,.302],[1.6,.29],[1.66,.23],[1.7,.13]]);return[Math.sin(a)*r,y,Math.cos(a)*r,.017]}),d8[0],{s:4,m:c[1]});M.ball(.05,.04,.03,c[0],{at:[0,1.655,.2],s:7,n:4,m:c[1]});if(o.tail)strip(M,[[.03,1.47,-.27],[.04,1.3,-.29],[.05,1.05,-.26],[.05,.82,-.24]],[[.13,1.47,-.25],[.14,1.3,-.27],[.15,1.05,-.25],[.16,.82,-.23]],c)}
 if(hat==='nehru'){const c=o.hatc?HT:WH;loft(M,[[1.485,.222,.236,0,-.005],[1.5,.226,.242,0,-.005],[1.58,.2,.25,0,-.005],[1.655,.1,.245,0,-.005],[1.678,.05,.235,0,-.005]],c[0],c[1],{s:16,c1:1});loft(M,[[1.485,.23,.246,0,-.005],[1.545,.232,.256,0,-.005],[1.552,.212,.24,0,-.005]],'#f0ebe2',c[1],{s:16})}
 if(hat==='beret'){const c=o.hatc?HT:['#3f5a34',0];M.lathe([[.222,1.47],[.226,1.475],[.226,1.51],[.22,1.515]],'#1c1820',{s:16});inn((p,n)=>[[p[0]-(p[1]-1.5)*.55,p[1]+p[0]*-.22,p[2]],n],()=>M.lathe([[.222,1.505],[.275,1.545],[.285,1.58],[.24,1.625],[.12,1.645],[0,1.65]],c[0],{s:16,m:c[1]}));M.ball(.028,.034,.014,GO,{at:[.085,1.545,.225],s:8,n:4,m:4})}
 if(hat==='army'){const c=o.hatc?HT:['#566640',0];hood(M,c,{s:18,n:5,lo:a=>itp(Math.abs(a),[[0,30],[45,26],[80,2],[120,-14],[180,-16]]),th:(a,e,t)=>.16+.03*t*t});arcT(M,-95,95,a=>itp(Math.abs(a),[[0,29],[45,25],[95,0]]),1.19,.011,['#3c4a2c',0],{n:12});for(const d of[-1,1])M.tube([[...hp(82*d,0,1.12),.009],[...hp(60*d,-44,1.05),.009],[...hp(0,-72,1.06),.009]],'#3a3226',{s:4})}
 if(hat==='visor'||hat==='batter'){const c=o.hatc?HT:hat==='batter'?C1:['#e8eaf2',0];hood(M,c,{s:18,n:6,lo:a=>itp(Math.abs(a),[[0,30],[42,27],[62,-8],[84,-34],[130,-44],[180,-44]]),th:(a,e,t)=>.12+.02*Math.sin(t*3)});arcT(M,-62,62,a=>itp(Math.abs(a),[[0,29],[42,26],[62,-8]]),1.13,.012,['#2a2a34',0],{n:12});
  if(hat==='batter'){peak(M,1.525,.235,.12,56,.02,c);for(const e of[-13,-27,-40])arcT(M,-66,66,a=>e+Math.abs(a)*.06,1.3-Math.abs(e+20)*.002,.0085,['#c9d0dc',4],{n:9});M.tube([[...hp(0,-12,1.31),.0085],[...hp(0,-41,1.27),.0085]],'#c9d0dc',{s:4,m:4});M.ball(.026,.03,.012,GO,{at:hp(0,46,1.14),s:7,n:4,m:4})}else hood(M,['#5a86b8',4],{a0:-64,a1:64,s:10,n:3,hi:()=>58,lo:a=>34-Math.abs(a)*.12,th:()=>.17})}
 if(hat==='cap'||hat==='cricket'){const c=o.hatc?HT:o.hatm===3?C2:C1;hood(M,c,{s:16,n:5,lo:a=>itp(Math.abs(a),[[0,29],[60,25],[110,12],[180,8]]),th:(a,e,t)=>.115});peak(M,1.5,.225,.14,60,.035,c);M.ball(.018,.012,.018,c[0],{at:hp(0,90,1.12),s:6,n:4,m:c[1]});M.ball(.03,.034,.012,GO,{at:hp(0,45,1.115),rot:[-.7,0,0],s:8,n:4,m:4})}
 if(hat==='nurse'){const n=9,A=[],E=[];for(let i=0;i<=n;i++){const a=mix(-62,62,i/n),k=Math.cos(a*dg*1.35);A.push(hp(a*1.1,44-Math.abs(a)*.1,1.11));const q=hp(a*1.1,44-Math.abs(a)*.1,1.13);E.push([q[0]*1.03,q[1]+.02+.075*Math.max(0,k),q[2]-.01])}strip(M,A,E,WH);strip(M,A.map((p,i)=>{const q=V3.mix(p,E[i],.3);return[q[0]*1.012,q[1],q[2]+.004]}),A.map((p,i)=>{const q=V3.mix(p,E[i],.52);return[q[0]*1.012,q[1],q[2]+.004]}),['#3a7ad0',0])}
 if(hat==='swim')hood(M,o.hatc?HT:C1,{s:16,n:5,lo:a=>itp(Math.abs(a),[[0,30],[50,26],[85,-14],[120,-34],[180,-38]]),th:()=>.045});
 if(hat==='chef'){M.lathe([[.216,1.48],[.222,1.485],[.226,1.6],[.2,1.61]],'#ffffff',{s:16});M.lathe([[.215,1.59],[.29,1.65],[.305,1.72],[.26,1.79],[.14,1.82],[0,1.825]],'#ffffff',{s:14});for(let i=0;i<8;i++){const a=i/8*TAU;M.ball(.08,.075,.08,'#fbfaf6',{at:[Math.sin(a)*.215,1.715,Math.cos(a)*.215],s:7,n:5})}}
 if(hat==='grad'){M.lathe([[.224,1.48],[.23,1.485],[.232,1.59],[.18,1.64],[0,1.65]],'#23202c',{s:16});M.box(.6,.022,.6,'#23202c',{at:[0,1.645,-.01],rot:[-.08,Math.PI/4,0]});M.ball(.02,.012,.02,GO,{at:[0,1.672,-.01],s:6,n:4,m:4});M.tube([[0,1.675,-.01,.007],[.2,1.672,.13,.007],[.27,1.655,.17,.007],[.275,1.5,.18,.009]],GO,{s:4,m:4});M.lathe([[.026,1.4],[.018,1.5],[0,1.51]],GO,{at:[.275,0,.18],s:6,m:4})}
 if(hat==='crown'){/* golden temple jewellery for dancers */M.tube([...Array(11)].map((_,i)=>[...hp(mix(-88,88,i/10),itp(Math.abs(mix(-88,88,i/10)),[[0,42],[45,24],[88,6]]),1.1),.014]),GO,{s:5,m:4});M.tube([[...hp(0,42,1.1),.01],[...hp(0,66,1.1),.012],[...hp(0,88,1.12),.012]],GO,{s:4,m:4});M.ball(.022,.028,.014,'#d0303a',{at:hp(0,35,1.08),s:7,n:4,m:4});for(let i=0;i<9;i++){const a=mix(-68,68,i/8);M.ball(.027,.027,.018,'#fffaf0',{at:hp(180+a,30+18*Math.cos(a*dg*1.3),1.16),s:4,n:2})}M.lathe([[.06,0],[.05,.02],[0,.028]],GO,{at:hp(28,52,1.1),rot:[-.7,.4,0],s:9,m:4})}
 if(hat==='tower'){/* a tall painted crown */const c=C2;M.lathe([[.215,1.475],[.262,1.49],[.268,1.54],[.235,1.55]],GO,{s:16,m:4});M.lathe([[.235,1.55],[.225,1.62],[.17,1.7],[.19,1.72],[.13,1.8],[.14,1.82],[.07,1.9],[.03,1.95],[0,2]],c[0],{s:14,m:c[1]});for(const[y,r]of[[1.7,.182],[1.81,.138]])M.lathe([[r-.02,y-.01],[r+.012,y],[r+.012,y+.018],[r-.02,y+.026]],GO,{s:14,m:4});M.ball(.03,.04,.03,GO,{at:[0,2,0],s:7,n:5,m:4});for(let i=0;i<7;i++){const a=mix(-75,75,i/6)*dg;M.ball(.02,.026,.012,i%2?'#d0303a':'#2f9a6a',{at:[Math.sin(a)*.268,1.518,Math.cos(a)*.268],s:6,n:4,m:4})}for(const d of[-1,1])M.lathe([[0,-.01],[.085,0],[.07,.02],[0,.03]],GO,{at:[.27*d,1.42,-.01],rot:[0,0,-Math.PI/2*d],s:12,m:4})}
 if(hat==='astro'){hood(M,WH,{s:20,n:7,lo:a=>itp(Math.abs(a),[[0,44],[40,40],[62,14],[74,-40],[90,-62],[180,-62]]),th:()=>.42});const F=[[0,44],[24,43],[42,38],[58,20],[68,-10],[66,-38],[45,-54],[0,-58]];M.tube([...F,...F.slice(1,-1).reverse().map(q=>[-q[0],q[1]]),F[0]].map(q=>[...hp(q[0],q[1],1.4),.024]),'#c8ccd8',{s:5,m:4});for(const d of[-1,1])M.ball(.05,.05,.03,'#e0403a',{at:hp(90*d,4,1.42),s:9,n:5});hood(M,['#e8a828',4],{a0:-52,a1:52,s:10,n:3,hi:()=>76,lo:a=>48-Math.abs(a)*.1,th:()=>.46})}
 if(o.band2)arcT(M,-180,180,24,1.075,.022,[o.band2,0],{n:18,s:5});
 if(o.head2)THINGS_HEAD[o.head2](M);
 delete M.vert;delete M.lathe;delete M.tube;delete M.ball;M.limb();return M};
const THINGS_HEAD={/* a basket carried on the head */basket(M){M.lathe([[.1,1.665],[.13,1.68],[.12,1.71]],'#d0403a',{s:10});M.lathe([[0,1.71],[.2,1.71],[.29,1.82],[.3,1.84],[.27,1.83],[0,1.78]],'#c99a5a',{s:14});['#e0342a','#5aa04a','#f0a030','#7a3a8a','#e0342a','#8ac04a','#f0d040'].forEach((c,i)=>M.ball(.085,.08,.085,c,{at:[i?Math.sin(i*1.05)*.15:0,i?1.87:1.93,i?Math.cos(i*1.05)*.15:0],s:7,n:5}))}};
W3.kit.Fig=Fig;
const F=(k,o,d)=>D(k,M=>Fig(M,o),d);
/* ---- everyday people ---- */
F('c_man',{hair:'side'});F('c_man2',{wear:'tee',hair:'curly',skin:2,beard:1,beardL:.07});
F('c_lady',{lady:1,wear:'sari',hair:'bun',gajra:1,bindi:1});F('c_lady2',{lady:1,wear:'salwar',hair:'long',skin:0,bindi:1});
F('c_boy',{kid:1,wear:'school',hair:'side',pack:'#3a6ad0'});F('c_girl',{kid:1,lady:1,plain:1,wear:'school',hair:'two',pack:'#e0508a',skin:2});F('c_kid',{kid:.52,hs:1.4,wear:'tee',hair:'curly',skin:0});
F('c_suit',{wear:'suit',hair:'side',skin:0,pocket:'#ffffff'});F('c_suitW',{lady:1,wear:'suit',hair:'bob',skin:1});F('c_neta',{wear:'nehru',hat:'nehru',mous:1,glasses:1,grey:1,skin:2});
F('c_judge',{wear:'robe',hair:'side',grey:1,glasses:1,rh:'gavel',pose:{R:[38,10,72,0]}});F('c_lawyer',{wear:'robe',hair:'short',skin:2,mous:1,lh:'clip',pose:{L:[30,4,75,-25]}});F('c_lawyerW',{lady:1,wear:'robe',hair:'pony',skin:0,lh:'clip',pose:{L:[30,4,75,-25]}});
F('c_police',{wear:'police',hat:'police',mous:2,skin:2,c1:'#c0a270',c2:'#b29462',boots:1,shoe:'#5a3320'});F('c_soldier',{wear:'police',hat:'army',c1:'#6b7a48',c2:'#5f6d40',ep:'#3f4a2a',camo:1,medal:0,mous:1,skin:2,boots:1,shoe:'#2a2422',beltC:'#3a3226'});
F('c_doctor',{wear:'coat',steth:1,hair:'side',skin:0,c1:'#8ec3e6',c2:'#40506a'});F('c_doctorW',{lady:1,wear:'coat',steth:1,hair:'bun',skin:1,bindi:1,c1:'#e88aa0',c2:'#4a4660'});F('c_nurse',{lady:1,wear:'tunic',hat:'nurse',hair:'bun',skin:2,c1:'#f6f8fc',c2:'#f0f2f8',rh:'clip',pose:{R:[30,4,75,-20]}});
F('c_sci',{wear:'coat',hair:'curly',grey:1,glasses:1,c1:'#f0d9a8',c2:'#5a5048',rh:'flask',pose:{R:[52,8,66,0]}});F('c_sciW',{lady:1,wear:'coat',hair:'pony',glasses:'#c0303a',skin:2,c1:'#6ac0b0',c2:'#3a4660',lh:'clip',pose:{L:[30,4,75,-20]}});
F('c_teacher',{lady:1,wear:'sari',hair:'bun',glasses:1,bindi:1,skin:2,lh:'book',rh:'pen',pose:{R:[60,18,60,0],L:[24,4,80,-30]}});
F('c_farmer',{wear:'dhoti',hat:'turban',mous:2,skin:3,c1:'#fbf3e2',c2:'#f6ecd8',shawl:'#d8583a',shoe:0,rh:'sickle',hatm:1});
F('c_worker',{hat:'hard',vest:'#ff7a22',skin:3,mous:1,c1:'#4a78b0',c2:'#3e4a66',boots:1,shoe:'#7a4a28',rh:'wrench',pose:{R:[20,9,50,0]}});F('c_engineer',{hat:'hard',hatc:'#f8f8fa',glasses:1,skin:1,c2:'#5a5a6c',lh:'roll',pose:{L:[34,8,64,0]}});
F('c_vendor',{wear:'dhoti',head2:'basket',skin:3,mous:1,hair:'short',shawl:0,c2:'#f4ead8',shoe:0,pose:{arm:1.24,RH:[-.2,1.64,.04],RP:[-1,.1,.2]}});
F('c_old',{wear:'kurta',hair:'bald',grey:1,mous:1,glasses:1,old:1,skin:2,rh:'cane',pose:{lean:14,head:[-10,0,0],RH:[-.24,.72,.26]}});F('c_oldW',{lady:1,wear:'sari',hair:'bun',grey:1,glasses:1,old:1,skin:1,pose:{lean:12,head:[-8,0,0],R:[24,6,70,-40],L:[24,6,70,-40]}});
F('c_astro',{wear:'astro',hat:'astro',skin:1,gloves:'#d8dce6'});F('c_pilot',{wear:'police',tie:'#1e2438',hat:'police',hatc:'#262e48',band:'#11152a',ep:'#1e2438',medal:0,skin:0,c1:'#fbfaf6',c2:'#262e48',beltC:'#1a1c26'});
F('c_chef',{wear:'shirt',apron:'#ffffff',hat:'chef',mous:2,skin:1,c2:'#4a4a58',rh:'spoon',pose:{R:[40,9,75,0]}});F('c_reporter',{lady:1,wear:'suit',hair:'long',hairL:1.06,skin:0,rh:'mic',pose:{R:[52,2,92,-22]}});F('c_grad',{wear:'gown',hat:'grad',hair:'side',skin:2,rh:'cert',trim:'#f0b93a',c1:'#262232',pose:{R:[30,14,70,0]}});F('c_gradW',{lady:1,wear:'gown',hat:'grad',hair:'long',skin:1,rh:'cert',trim:'#f0b93a',c1:'#262232',pose:{R:[30,14,70,0]}});
F('c_namaste',{wear:'kurta',skin:2,hair:'side',pose:{RH:[-.036,1.0,.25],LH:[.036,1.0,.25],RP:[-1,-.75,-.1],LP:[1,-.75,-.1],head:[10,0,0]}});F('c_namasteW',{lady:1,wear:'sari',hair:'plait',bindi:1,skin:1,pose:{RH:[-.034,1.0,.25],LH:[.034,1.0,.25],RP:[-1,-.75,-.1],LP:[1,-.75,-.1],head:[10,0,0]}});
F('c_voter',{lady:1,wear:'sari',hair:'plait',bindi:1,skin:3,rh:'paper',pose:{R:[48,8,72,0]}});F('c_boss',{wear:'suit',hair:'side',grey:1,skin:1,rh:'case',fat:1.14});
/* ---- sports ---- */
F('c_run',{wear:'singlet',no:1,band2:'#e0403a',skin:3,hair:'short',pose:{lean:10}});F('c_runW',{lady:1,plain:1,wear:'singlet',no:1,hair:'pony',skin:2,pose:{lean:10}});
F('c_crick',{wear:'track',hat:'cap',skin:2});
F('c_bats',{wear:'track',hat:'batter',pads:1,gloves:'#f6f4ee',two:1,rh:'bat',rt:[8,0,0],skin:2,pose:{body:[0,-82,0],head:[4,74,0],lean:16,r:[22,16,34,6],l:[22,16,34,6],RH:[-.02,.62,.27],LH:[.03,.73,.25],RP:[-.8,-.5,-.2],LP:[.8,-.5,-.2]}});
F('c_bowl',{wear:'track',skin:3,rh:'red',mouth:'open',pose:{lean:8,twist:18,R:[0,8,0],L:[62,22,70],r:[-34,4,34,0],l:[34,4,8,0]}});
F('c_foot',{wear:'jersey',hair:'curly',skin:1,pose:{lean:6,R:[-14,34,34],L:[14,34,34]}});F('c_footW',{lady:1,plain:1,wear:'jersey',hair:'pony',skin:2,pose:{lean:6,R:[-14,34,34],L:[14,34,34]}});
F('c_hock',{wear:'jersey',skin:2,band2:'#ffffff',two:1,rh:'stick',rt:[-76,0,-24],hair:'short',pose:{lean:30,head:[-26,0,0],r:[34,18,52,10],l:[52,16,56,10],RH:[-.13,.74,.36],LH:[-.06,.9,.27]}});
F('c_box',{wear:'singlet',gloves:'#d8303a',gl:'box',strong:1,jo:'elbow',skin:2,hair:'short',boots:1,shoe:'#2a3a7a',pose:{twist:-16,lean:8,R:[52,10,112,-8],L:[62,10,98,-8],r:[-14,12,20,18],l:[22,8,24,4]}});
F('c_wres',{wear:'singlet',strong:1,fat:1.12,skin:1,hair:'short',boots:1,shoe:'#2a3a7a',mous:1,pose:{lean:38,head:[-30,0,0],R:[74,26,46],L:[74,26,46],r:[52,26,74,16],l:[52,26,74,16]}});
F('c_shut',{lady:1,plain:1,wear:'jersey',hair:'pony',skin:1,rh:'racket',rt:[44,0,0],pose:{lean:8,R:[44,24,66],L:[34,30,40],r:[18,14,34,10],l:[24,14,34,10]}});
F('c_shoot',{wear:'track',two:1,skin:1,hair:'short',rh:'rifle',rt:[-3,58,0],brow:-2,pose:{body:[0,-58,0],head:[8,52,-8],RH:[.06,1.06,.2],LH:[.33,1.06,.31],RP:[-1,-.6,.2],LP:[.5,-1,0],r:[-4,10,0,8],l:[4,10,0,8]}});
F('c_jav',{wear:'singlet',no:1,skin:2,hair:'side',rh:'javelin',up:1,rt:[-16,0,0],pose:{twist:-26,bend:-6,lean:-10,R:[196,38,34],L:[84,14,12],r:[-10,10,38,20],l:[40,4,6,0]}});
F('c_jav2',{wear:'singlet',no:1,skin:2,hair:'side',pose:{twist:-26,bend:-6,lean:-10,R:[196,38,34],L:[84,14,12],r:[-10,10,38,20],l:[40,4,6,0]}});
F('c_lift',{lady:1,plain:1,wear:'singlet',strong:1,two:1,bar:1,skin:2,hair:'bun',shoe:'#e0403a',pose:{arm:1.36,R:[180,20,0],L:[180,20,0],r:[0,14,0,20],l:[0,14,0,20]}});
F('c_swim',{wear:'bare',hat:'swim',glasses:'#2a4a8a',skin:1,shoe:0,sock:0,pose:{body:[84,0,0],y:-.72,head:[-46,0,0],R:[178,6,4],L:[4,8,6],r:[4,3,6,0,60],l:[-6,3,6,0,60]}});
F('c_gym',{lady:1,plain:1,wear:'leo',hair:'bun',skin:1,shoe:0,sock:0,pose:{lean:34,head:[-34,0,0],R:[6,92,4],L:[6,92,4],r:[-92,6,0,0,62],l:[0,2,0,6]}});
F('c_kab',{wear:'jersey',skin:3,hair:'short',mous:1,shoe:0,sock:0,pose:{lean:36,head:[-28,0,0],R:[62,48,38],L:[62,48,38],r:[56,34,88,26],l:[56,34,88,26]}});
F('c_chess',{wear:'shirt',hair:'side',glasses:1,skin:1,jo:'elbow',pose:{lean:14,head:[8,0,-6],r:[88,8,88,0],l:[88,8,88,0],RH:[-.07,1.13,.2],LH:[.12,.86,.32],RP:[-.7,-1,.5]}});
F('c_ref',{wear:'jersey',hair:'short',skin:2,rh:'card',rt:[80,0,0],pose:{R:[168,12,6]}});
/* ---- sitting ---- */
const SIT={r:[88,7,88,2],l:[88,7,88,2],RH:[-.12,.775,.3],LH:[.12,.775,.3]};
F('c_sit',{hair:'short',skin:2,pose:SIT});F('c_sitW',{lady:1,wear:'sari',hair:'plait',bindi:1,pose:{...SIT,r:[88,3,88,0],l:[88,3,88,0],RH:[-.08,.8,.27],LH:[.08,.8,.27]}});
F('c_sitF',{wear:'kurta',skin:2,hair:'side',shoe:0,pose:{toe:30,rf:[.12,.5,.2],lf:[-.1,.47,.27],rp:[-1,-.12,.35],lp:[1,-.12,.35],RH:[-.27,.72,.2],LH:[.27,.72,.2]}});F('c_sitFW',{lady:1,wear:'salwar',skin:1,hair:'plait',bindi:1,shoe:0,pose:{toe:30,rf:[.12,.5,.2],lf:[-.1,.47,.27],rp:[-1,-.12,.35],lp:[1,-.12,.35],RH:[-.25,.72,.2],LH:[.25,.72,.2]}});
F('c_type',{hair:'side',glasses:1,skin:1,pose:{...SIT,lean:6,RH:[-.09,.93,.34],LH:[.09,.93,.34]}});F('c_typeW',{lady:1,plain:1,hair:'pony',skin:2,pose:{...SIT,lean:6,RH:[-.09,.93,.34],LH:[.09,.93,.34]}});
F('c_drive',{hair:'side',skin:1,pose:{r:[76,8,62,0,10],l:[76,8,62,0,10],RH:[-.16,.96,.37],LH:[.16,.96,.37]}});
/* ---- dancers, as examples of poses ---- */
F('c_danceB',{lady:1,wear:'fan',hat:'crown',hair:'plait',bindi:1,gold:1,shoe:0,bells:1,skin:1,pose:{R:[20,88,96,-60],L:[96,84,12],r:[34,58,92,46],l:[34,58,92,46]}});
F('c_danceK',{lady:1,wear:'ghagra',hair:'long',bindi:1,gold:1,flare:1.5,skin:0,pose:{R:[170,18,22],L:[90,86,10],twist:14}});

/* ---- crowds: under 350 points each. joints 0,1 legs  2,3 arms ---- */
const Mini=(M,o={})=>{const sk=o.skin||SKN[1];for(const d of[-1,1]){M.limb({i:d<0?0:1,p:[.09*d,.66,0],ax:0});if(!o.lady)M.lathe([[.055,.04],[.086,.68]],'#ffffff',{at:[.09*d,0,0],s:3,a0:.5,a1:TAU+.5,m:3});M.lathe([[.085,0],[0,.17]],'#3a2a30',{at:[.09*d,0,.03],s:o.lady?3:4});M.limb({i:d<0?2:3,p:[.2*d,1.03,0],ax:0});M.lathe([[.054,.64],[.08,1.0],[0,1.1]],'#ffffff',{at:[.212*d,0,0],s:3,a0:d>0?0:Math.PI,a1:(d>0?0:Math.PI)+TAU,m:1});M.lathe([[0,.53],[.068,.645]],sk,{at:[.212*d,0,0],s:3,a0:d>0?0:Math.PI,a1:(d>0?0:Math.PI)+TAU})}M.limb();
 if(o.lady)M.lathe([[.23,.05],[.15,.76]],'#ffffff',{s:5,m:1});M.lathe(o.lady?[[.15,.74],[.17,.98],[.06,1.12]]:[[.17,.6],[.2,.96],[.07,1.12]],'#ffffff',{s:o.lady?5:5,m:o.lady?3:1,sq:[1,.8]});M.lathe([[0,1.12],[.16,1.18],[.217,1.33],[.195,1.5]],sk,{s:6,a0:.52,a1:TAU+.52});
 M.lathe([[.232,.0],[.185,.17],[0,.262]],o.hair||'#2a1e24',{at:[0,1.385,-.025],rot:[-.45,0,0],s:5,a0:.314,a1:TAU+.314});if(o.lady)M.ball(.1,.1,.09,'#2a1e24',{at:[0,1.36,-.24],s:3,n:2});for(const d of[-1,1])M.quad([.08*d-.026,1.385,.205],[.08*d,1.34,.207],[.08*d+.026,1.385,.205],[.08*d,1.43,.2],c3('#1c1014'));
 if(o.fan){M.tri([-.06,1.29,.205],[.06,1.29,.205],[0,1.255,.2],c3('#7a1a22'));M.limb({i:2,p:[-.2,1.03,0],ax:0});M.lathe([[.012,-.25],[.012,.55]],'#f4e6c8',{at:[-.225,.57,.02],rot:[Math.PI*.94,0,0],s:3});const f=[[-.225,.06,.05],[-.225,.27,.02],[-.5,.19,.04]];M.tri(...f,[1,1,1],3);M.tri(f[0],f[2],f[1],[1,1,1],3);M.limb()}};
D('c_mini',M=>Mini(M),{small:1});D('c_mini2',M=>Mini(M,{skin:SKN[3]}),{small:1});D('c_miniW',M=>Mini(M,{lady:1,skin:SKN[1]}),{small:1});
D('c_cheer',M=>Mini(M,{fan:1,skin:SKN[2]}),{small:1});
/* ================= acting: the 8 joint angles. p = phase in radians (one step = 3.14), n = the clock, i = which person ================= */
const S=Math.sin,C=Math.cos,up0=Math.max,Pose=W3.kit.Pose={
 run(p,k=1){const h=q=>-(.3+.74*S(q))*k,g=q=>(.22+1.35*up0(0,C(q+.25)))*k;return[h(p),h(p+Math.PI),.8*S(p)*k,-.8*S(p)*k,0,1.45*k,g(p),g(p+Math.PI)]},
 walk(p,k=1){const h=q=>-(.05+.42*S(q))*k,g=q=>(.07+.7*up0(0,C(q+.4)))*k;return[h(p),h(p+Math.PI),.42*S(p)*k,-.42*S(p)*k,0,.28*k,g(p),g(p+Math.PI)]},
 /* add this to y so the feet stay on the ground */
 dy(p,run=0){const q=S(p)*S(p);return run?.02+.07*q:-.042*q},
 cheer(n,i=0){const q=n*6.5+i*2.1;return[0,0,-2.75+.3*S(q),-2.75+.3*S(q+.8),.25*S(n*2+i),.3+.25*S(q*1.3),.05,.05]},
 clap(n,i=0){const q=.5+.5*S(n*13+i*1.7);return[0,0,-.8-.12*q,-.8-.12*q,.15*S(n+i),.75+.22*q,.03,.03]},
 talk(n,i=0){return[0,0,-.5-.32*S(n*2.1+i),-.3-.25*S(n*1.7+2+i),.25*S(n*.9+i),.95+.32*S(n*2.6+i),.04,.04]},
 sit:[-1.5,-1.5,-.5,-.5,0,.8,1.5,1.5],
 wave(n,i=0){return[0,0,-.08,-2.7+.12*S(n*4+i),.12*S(n+i),.4+.38*S(n*9+i),.04,.04]},
 throwBall(p){const a=sm(p/.4),b=sm((p-.45)/.2),c=sm((p-.75)/.25),st=sm((p-.2)/.25)*(1-c);return[.45*st,-.62*st,mix(mix(2.35*a,TAU-.6,b),TAU,c),-1.3*a*(1-b)+.4*b*(1-c),0,.95*a*(1-b)+.12,.35*st,.35*st*b]},
 kick(p){const a=sm(p/.38),b=sm((p-.42)/.16),c=sm((p-.72)/.28);return[(.85*a*(1-b)-1.25*b)*(1-c),-.12*a*(1-c),(-.7*a*(1-b)+.7*b)*(1-c),(.7*a*(1-b)-.8*b)*(1-c),0,.35,(1.5*a*(1-b)+.08*b)*(1-c)+.03,.25*a*(1-c)]},
 punch(p,left=0){const e=S(cl(p)*Math.PI),a=[0,0,0,0,0,0,0,0];a[left?3:2]=-.42*e;a[left?7:5]=-1.75*e;return a},
 swim(p){return[.28*S(p*3),-.28*S(p*3),p%TAU,p%TAU,.35*S(p),0,.15,.15]},
 type(n,i=0){return[0,0,.05*S(n*15+i),.05*S(n*13+2+i),.12*S(n*.7+i),0,0,0]},
 idle(n,i=0){return[0,0,-.06+.05*S(n*1.7+i),-.06-.05*S(n*1.7+i),.3*S(n*.6+i*1.9),.18+.05*S(n*1.3+i),.03,.03]}
};
W3.kit.SKN=SKN;
/* the held things alone: grip at 0,0,0 */
for(const k in THINGS)D('c_t_'+k,M=>THINGS[k](M,['#ffffff',1]));
}
