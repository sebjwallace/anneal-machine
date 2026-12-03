const fs=require('fs');const r=JSON.parse(fs.readFileSync('C368-one-continuous-development/out/control-s1.json'));const c=r.cells,N=c.length,w=(d)=>d-Math.round(d);
const D=(i,j)=>Math.hypot(w(c[i][0]-c[j][0]),w(c[i][1]-c[j][1]));let sp=0;for(let i=0;i<N;i++){let m=9;for(let j=0;j<N;j++)if(j!==i)m=Math.min(m,D(i,j));sp+=m}sp/=N;
for(const Lk of [4,6]) for(const g of [0.3,1,3]){const L=Lk*sp;const nb=[];for(let i=0;i<N;i++){nb.push([]);for(let j=0;j<N;j++)if(j!==i){const d=D(i,j);if(d<L)nb[i].push([j,1-d/L])}}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const u=Array.from({length:N},()=>0.1+(rnd()-0.5)*0.02);
for(let t=0;t<1500;t++){const nu=u.slice();for(let i=0;i<N;i++){let I=0;for(const [j,wt] of nb[i])I+=wt*u[j];nu[i]+=0.05*(1/(1+Math.pow(g*I,4))-u[i])}for(let i=0;i<N;i++)u[i]=nu[i]}
const hi=[...Array(N).keys()].filter(i=>u[i]>0.5),mid=u.filter(v=>v>0.2&&v<=0.5).length;const nn=hi.map(i=>Math.min(...hi.filter(j=>j!==i).map(j=>D(i,j))));const m=nn.reduce((a,b)=>a+b,0)/nn.length,cv=Math.sqrt(nn.reduce((a,b)=>a+(b-m)**2,0)/nn.length)/m;
console.log('L',Lk,'sp g',g,'centres',hi.length,'undecided',mid,'mean nn/sp',(m/sp).toFixed(2),'cv',cv.toFixed(2),'sp',sp.toFixed(4))}
