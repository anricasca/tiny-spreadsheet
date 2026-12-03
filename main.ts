import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const e=c=>({e:c}),E=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',Q1='#VALUE!',Q2='#NUM!',Q3='#N/A',Q4='#DIV/0!';
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function k(s){s=s.trim();const t=[];let a=0,m;T.lastIndex=0;while(a<s.length){T.lastIndex=a;if(!(m=T.exec(s)))throw a;a=T.lastIndex;
t.push(m[1]?['n',+m[1]]:m[2]?['n',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]])}return t}
function p(s){const t=k(s);let i=0;const o=v=>t[i]?.[0]=='o'&&t[i][1]==v;
const b=(n,x)=>()=>{let a=n();while(t[i]?.[0]=='o'&&x.includes(t[i][1])){const g=t[i++][1];a=['b',g,a,n()]}return a};
const c=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const S=[],A=[];
const r=()=>{const q=t[i++];if(!q)throw 0;if(q[0]=='n')return['v',q[1]];
if(q[0]=='r'){const[a,z]=q[1].split(':'),d=c(a);if(!z){const n2=['c',d[0],d[1]];S.push(n2);return n2}const w=c(z),n2=['a',Math.min(d[0],w[0]),Math.min(d[1],w[1]),Math.max(d[0],w[0]),Math.max(d[1],w[1])];A.push(n2);return n2}
if(q[0]=='w'){if(o('(')){i++;const a=[];if(!o(')'))for(;;){a.push(g());if(!o(','))break;i++}if(!o(')'))throw 1;i++;return['f',q[1],a]}if(q[1]=='TRUE'||q[1]=='FALSE')return['v',q[1]=='TRUE'];return['w',q[1]]}
if(q[1]=='('){const a=g();if(!o(')'))throw 2;i++;return a}throw 3};
const u=()=>o('-')||o('+')?['u',t[i++][1],u()]:r();
const y=()=>{let a=u();while(o('%')){i++;a=['p',a]}return a};
const w=b(y,['^']),m=b(w,['*','/']),a=b(m,['+','-']),n=b(a,['&']),g=b(n,['=','<>','<','>','<=','>=']);
const q=g();if(i<t.length)throw 4;q.S=S;q.A=A;return q}
function W(s){
const M=new Map(),O=[];
for(const L of s.split('\n')){if(!L)continue;const[q,x]=L.split('\t'),c=q.charCodeAt(0)-64,r=+q.slice(1),d={c,r,f:q};
if(x[0]=='='){d.a=p(x.slice(1));O.push(d)}else d.v=x[0]=="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x;M.set(r*32+c,d)}
const H=[...M.values()].filter(x=>x.a);
H.forEach((x,i)=>x.i=i);
const d=[];
for(const f of H){const S=f.a.S,Q=f.a.A,o=new Set();
for(const x of S){const g=M.get(x[2]*32+x[1]);g&&g.a&&o.add(g)}
for(const q of Q)for(const g of H)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.add(g);
d[f.i]=o}
const C=new Set();
{let n=0;const A=[],B=[],K=[],J=new Set();
const v=x=>{const i=x.i;A[i]=B[i]=n++;K.push(x);J.add(x);
for(const w of d[i]){const j=w.i;if(A[j]===undefined){v(w);B[i]=Math.min(B[i],B[j])}else if(J.has(w))B[i]=Math.min(B[i],A[j])}
if(B[i]==A[i]){const z=[];let w;do{w=K.pop();J.delete(w);z.push(w)}while(w!==x);if(z.length>1||d[i].has(x))for(const y of z)C.add(y)}};
for(const f of H)if(A[f.i]===undefined)v(f)}
const f=x=>Number.isFinite(x)?x:e(Q2);
const w=Math.trunc;
const G=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(C.has(x))return e('#CIRC!');if(x.v===undefined){try{const v=X(x.a);x.v=v===null?0:v}catch(err){x.v=err}}return x.v};
const u=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(E(v))throw v;if(typeof v=='boolean')return +v;const m=N.exec(v);if(!m)throw e(Q1);return m[2]?+m[1]/100:+m[1]};
const t=v=>{if(typeof v=='string')return v;if(v===null)return '';if(E(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+(+v.toPrecision(15))};
const h=v=>{if(typeof v=='boolean')return v;if(E(v))throw v;if(v===null)return false;if(typeof v=='number')return v!==0;const w=v.toUpperCase();if(w=='TRUE')return true;if(w=='FALSE')return false;throw e(Q1)};
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const o=(a,b)=>{if(a===null)a=b===null?'':z(b);if(b===null)b=z(a);const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;const q=x==1?a.toLowerCase():+a,w=x==1?b.toLowerCase():+b;return q<w?-1:q>w?1:0};
const Q=x=>x[0]=='a'?x:x[0]=='c'?['a',x[1],x[2],x[1],x[2]]:null;
const A=q=>{const s=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)s.push(G(c,r));return s};
const S=a=>{const s=[];for(const x of a){const q=Q(x);if(q){for(const v of A(q)){if(E(v))throw v;if(typeof v=='number')s.push(v)}}else s.push(u(X(x)))}return s};
const L=(v,l,t2)=>{let d2=-1;for(let i=0;i<l.length;i++){const x=l[i];if(x===null||E(x)||k(x)!=k(v))continue;const q=o(x,v);if(!t2){if(!q)return i}else if(t2>0?q<=0:q>=0)d2=i;else break}return d2};
const sm=a=>{const x=S(a);let s=0;for(const y of x)s+=y;return[s,x.length]};
const F2={__proto__:null,
SUM:[0,99,a=>{const r=sm(a);return f(r[0])}],
AVERAGE:[0,99,a=>{const r=sm(a);return r[1]?f(r[0]/r[1]):e(Q4)}],
MIN:[0,99,a=>{const x=S(a);return x.length?Math.min(...x):0}],
MAX:[0,99,a=>{const x=S(a);return x.length?Math.max(...x):0}],
COUNT:[0,99,a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of A(q))if(typeof v=='number')n++;continue}try{const v=X(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&N.test(v))n++}catch{}}return n}],
IF:[2,3,a=>{const c=h(X(a[0]));return c?X(a[1]):a.length==3?X(a[2]):false}],
VLOOKUP:[3,4,a=>{const v=X(a[0]);if(E(v))return v;if(v===null)return e(Q3);const q=Q(a[1]);if(!q)return e(Q1);const c=w(u(X(a[2])));const g=a.length==4?h(X(a[3])):true;if(c<1)return e(Q1);if(c>q[3]-q[1]+1)return e('#REF!');const j=L(v,A(['a',q[1],q[2],q[1],q[4]]),g?1:0);return j<0?e(Q3):G(q[1]+c-1,q[2]+j)}],
INDEX:[2,3,a=>{const q=Q(a[0]);if(!q)return e(Q1);let r=w(u(X(a[1])));let c=1;if(a.length==3)c=w(u(X(a[2])));else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return e(Q1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return e('#REF!');return G(q[1]+c-1,q[2]+r-1)}],
MATCH:[2,3,a=>{const v=X(a[0]);if(E(v))return v;if(v===null)return e(Q3);const q=Q(a[1]);if(!q)return e(Q1);let t2=1;if(a.length==3)t2=Math.sign(w(u(X(a[2]))));if(q[2]!=q[4]&&q[1]!=q[3])return e(Q3);const j=L(v,A(q),t2);return j<0?e(Q3):j+1}],
CONCAT:[0,99,a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?A(q):[X(x)])s+=t(v)}return s}],
LEFT:[1,2,a=>B(a,1)],RIGHT:[1,2,a=>B(a,0)],
LEN:[1,1,a=>t(X(a[0])).length],
DATE:[3,3,a=>{const[y,m,d]=a.map(x=>w(u(X(x))));if(y<1900||y>9999)return e(Q2);const o2=y*12+m-1,g=Math.floor(o2/12),s=Date.UTC(g,o2-g*12,1)/864e5+(d-1)+25569;return s>=61&&s<=2958465?s:e(Q2)}],
YEAR:[1,1,a=>J(a,0)],MONTH:[1,1,a=>J(a,1)],DAY:[1,1,a=>J(a,2)]};
const B=(a,l)=>{const s=t(X(a[0]));const n2=w(u(a[1]?X(a[1]):1));if(n2<0)return e(Q1);return l?s.slice(0,n2):n2==0?'':s.slice(-n2)};
const J=(a,q)=>{const n2=w(u(X(a[0])));if(n2<61||n2>2958465)return e(Q2);const v=new Date((n2-25569)*864e5);return[v.getUTCFullYear(),v.getUTCMonth()+1,v.getUTCDate()][q]};
const Z=(q,a,b)=>{if(q=='&')return t(a)+t(b);
if('=<><><=>='.includes(q)){if(E(a))throw a;if(E(b))throw b;const s=o(a,b);return q=='='?s==0:q=='<>'?s!=0:q=='<'?s<0:q=='>'?s>0:q=='<='?s<=0:s>=0}
const x=u(a),y=u(b);
if(q=='+')return f(x+y);if(q=='-')return f(x-y);if(q=='*')return f(x*y);
if(q=='/')return y==0?e(Q4):f(x/y);
if(x==0&&y==0)return e(Q2);if(x==0&&y<0)return e(Q4);
const s=Math.pow(x,y);return Number.isNaN(s)?e(Q2):f(s)};
const Y2=d=>{try{return X(d)}catch(err){return err}};
function X(d){switch(d[0]){
case 'v':return d[1];
case 'c':return G(d[1],d[2]);
case 'a':return e(Q1);
case 'w':return e('#NAME?');
case 'u':{const v=X(d[2]);if(d[1]=='+')return v;const y=u(v);return -y||0}
case 'p':return u(X(d[1]))/100;
case 'f':{const g=F2[d[1]];if(!g)throw e('#NAME?');const a=d[2];if(a.length<g[0]||a.length>g[1])throw e(Q1);return g[2](a)}
default:return Z(d[1],Y2(d[2]),Y2(d[3]))}}
const y=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v||0);
return O.map(x=>x.f+'\t'+y(G(x.c,x.r))+'\n').join('')}
for(const i of readdirSync(I)){mkdirSync(O+'/'+i,{recursive:true});writeFileSync(O+'/'+i+'/values.txt',W(readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
