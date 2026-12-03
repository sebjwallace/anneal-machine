// pilot for C374: mean-normalised lateral inhibition with a steep rule (Hill power p, gain g), on C373's control-s1 final tissue; writes centres for a picture
const fs=require('fs');const r=JSON.parse(fs.readFileSync('out/control-s1.json'));const c=r.cells,N=c.length,w=(d)=>d-Math.round(d);
const D=(i,j)=>Math.hypot(w(c[i][0]-c[j][0]),w(c[i][1]-c[j][1]));let sp=0;for(let i=0;i<N;i++){let m=9;for(let j=0;j<N;j++)if(j!==i)m=Math.min(m,D(i,j));sp+=m}sp/=N;const out={};
for(const [p,g,Lk] of [[4,10,6],[12,4,6],[12,4,4]]){const L=Lk*sp;const nb=[];for(let i=0;i<N;i++){nb.push([]);for(let j=0;j<N;j++)if(j!==i){const d=D(i,j);if(d<L)nb[i].push([j,1-d/L])}}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const u=Array.from({length:N},()=>0.26+(rnd()-0.5)*0.02);
for(let t=0;t<3000;t++){const nu=u.slice();for(let i=0;i<N;i++){let I=0,W=0;for(const [j,wt] of nb[i]){I+=wt*u[j];W+=wt}I/=W;nu[i]+=0.05*(1/(1+Math.pow(g*I,p))-u[i])}for(let i=0;i<N;i++)u[i]=nu[i]}
const hi=[...Array(N).keys()].filter(i=>u[i]>0.5);const T=2*Math.PI,cx=Math.atan2(c.reduce((a,q)=>a+Math.sin(T*q[0]),0),c.reduce((a,q)=>a+Math.cos(T*q[0]),0))/T,cy=Math.atan2(c.reduce((a,q)=>a+Math.sin(T*q[1]),0),c.reduce((a,q)=>a+Math.cos(T*q[1]),0))/T;
const rad=hi.map(i=>Math.hypot(w(c[i][0]-cx),w(c[i][1]-cy))),allr=c.map(q=>Math.hypot(w(q[0]-cx),w(q[1]-cy))),R=Math.max(...allr);
console.log('p',p,'g',g,'L',Lk,'sp: high',hi.length,'undecided',u.filter(v=>v>0.2&&v<0.5).length,'high in inner half of radius',rad.filter(v=>v<0.5*R).length,'of',hi.length,'(cells in inner half',allr.filter(v=>v<0.5*R).length,'of',N,')');out[`p${p}-L${Lk}`]=u.map(v=>+v.toFixed(3))}
fs.writeFileSync('/tmp/pilot2.json',JSON.stringify(out));
