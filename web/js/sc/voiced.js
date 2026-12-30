/* gives a flat story its recorded Hindi voice: each part becomes as long as its spoken line, and pictures, sounds and glowing dots move along with it */
function voiceUp(id){const d=SC[id],v=typeof VO!=='undefined'&&VO[id];if(!d||d.vo||!v||d.beats.some((_,i)=>!v[i]))return;
 const GAP=.45,A=d.beats.map(q=>q[0]).concat(d.len),B=[0];d.beats.forEach((_,i)=>B.push(B[i]+v[i][0]+GAP));
 const map=(X,Y,t)=>{if(t<=X[0])return Y[0];let i=0;while(i<X.length-2&&t>=X[i+1])i++;return Y[i]+(t-X[i])/(X[i+1]-X[i])*(Y[i+1]-Y[i])},re=t=>map(A,B,t),draw=d.draw;
 SCN(d.id,{...d,vo:d.id,re,len:re(d.len),beats:d.beats.map(q=>[re(q[0]),q[1]]),snd:(d.snd||[]).map(q=>[re(q[0]),q[1]]),taps:(d.taps||[]).map(q=>[re(q[0]),Math.min(re(q[1]),B[B.length-1]),...q.slice(2)]),draw(c,t,S){draw.call(d,c,map(B,A,t),S)}})}
Object.keys(SC).forEach(voiceUp);
/* until its film (or flat drawing) is fetched, a story is its words and its cover picture */
if(typeof SCW!=='undefined')for(const id in SCW)if(!SC[id]){const P=new Image();let a=0;SCN(id,{...SCW[id],vo:id,stub:1,draw(c){if(!a){a=1;P.src=this.pic||'img/'+id.replace('+','p')+'.jpg'}if(P.complete&&P.naturalWidth)c.drawImage(P,0,0,480,360);else{c.fillStyle='#150f33';c.fillRect(0,0,480,360)}}})}
if(typeof NEED!=='undefined')for(const id in NEED)if(SC[id]&&!SC[id].d3)SC[id].pic='img/'+id.replace('+','p')+'.jpg';
