import*as fs from'node:fs';
const{MAKEFUN_OUTPUT_DIR:O='/output',MAKEFUN_INPUT_DIR:I='/input'}=process.env;
const P=v=>v?.e,R1={e:'#VALUE!'},R2={e:'#NUM!'},R3={e:'#N/A'},R4={e:'#DIV/0!'},R5={e:'#NAME?'},R6={e:'#REF!'};
const E=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const lo=Math.min,hi=Math.max,B2=v=>v===!0||v===!1;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const k=s=>{s=s.trim();const t=[];let a=0,m;R.lastIndex=0;while(a<s.length){R.lastIndex=a;if(!(m=R.exec(s)))throw a;a=R.lastIndex;
t.push(m[4]?['w',m[4].toUpperCase()]:m[3]?['r',m[3].replaceAll('$','')]:m[2]?['n',m[2].slice(1,-1).replaceAll('""','"')]:m[1]?['n',+m[1]]:m[5])}return t}
const p=s=>{const t=k(s);let i=0;const o=v=>t[i]===v;
const B=(n,x)=>()=>{let a=n();while(x.includes(t[i])){const g=t[i++];a=['b',g,a,n()]}return a};
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const S=[];
const R=()=>{const q=t[i++];if(!q)throw 0;if(q[0]=='n')return['v',q[1]];
if(q[0]=='r'){const[a,z]=q[1].split(':'),[d0,d1]=C(a);if(!z){const n2=['c',d0,d1];S.push(n2);return n2}const[e0,e1]=C(z),n2=['a',lo(d0,e0),lo(d1,e1),hi(d0,e0),hi(d1,e1)];S.push(n2);return n2}
if(q[0]=='w'){if(o('(')){i++;const a=[];if(!o(')'))while(a.push(G()),o(','))i++;if(!o(')'))throw 1;i++;return['f',q[1],a]}if(q[1]=='TRUE'||q[1]=='FALSE')return['v',q[1][0]=='T'];return['w',q[1]]}
if(q=='('){const a=G();if(!o(')'))throw 2;i++;return a}throw 3};
const U=()=>o('-')||o('+')?['u',t[i++],U()]:R();
const Y=()=>{let a=U();while(o('%')){i++;a=['p',a]}return a};
const w=B(Y,'^'),m=B(w,'*/'),a=B(m,'+-'),n=B(a,'&'),G=B(n,'=<><=>=');
const q=G();if(i<t.length)throw 4;q.S=S;return q}
function W(s){
const V=new Map(),O=[];
for(const L of s.split('\n'))if(L){const[q,x]=L.split('\t'),c=q.charCodeAt()-64,r=+q.slice(1),d={c,r,f:q};
if(x[0]=='='){d.a=p(x.slice(1));O.push(d)}else d.v=x[0]=="'"?x.slice(1):({TRUE:true,FALSE:false})[x]??(/^-?\d+(\.\d+)?$/.test(x)?+x:x);V.set(r<<5|c,d)}
const R=[...V.values()].filter(x=>x.a);
const D=[];
R.forEach((f,j)=>{f.i=j;const o=new Set();
for(const x of f.a.S){if(x[0]=='c'){const g=V.get(x[2]<<5|x[1]);g&&g.a&&o.add(g)}else for(const g of R)if(g.c>=x[1]&&g.c<=x[3]&&g.r>=x[2]&&g.r<=x[4])o.add(g)}
D[j]=o});
let C=new Set();
for(const f of R){const V=new Set([f]),s=[...D[f.i]];while(s.length){const x=s.pop();if(V.has(x)){if(x===f){C.add(f);break}continue}V.add(x);for(const w of D[x.i])s.push(w)}}
const F=x=>isFinite(x)?x:R2;
const K=Math.trunc;
const U=(c,r)=>{const x=V.get(r<<5|c);if(!x||!x.a)return x&&x.v;if(C.has(x))return{e:'#CIRC!'};if(x.v==null){try{const v=Y(x.a);x.v=v??0}catch(e){x.v=e}}return x.v};
const u=v=>{if(v===+v)return v;if(v==null)return 0;if(P(v))throw v;if(B2(v))return +v;const m=E.exec(v);if(!m)throw R1;return +m[1]/(m[4]?100:1)};
const t=v=>{if(v===v+'')return v;if(v==null)return '';if(P(v))throw v;if(B2(v))return v?'TRUE':'FALSE';return ''+ +v.toPrecision(15)};
const h=v=>{if(B2(v))return v;if(P(v))throw v;if(v==null)return false;if(v===+v)return v!==0;const w=v.toUpperCase();if(w=='TRUE'||w=='FALSE')return w=='TRUE';throw R1};
const k=v=>v===v+''?1:v===+v?0:2;
const z=v=>v===v+''?'':v===+v?0:false;
const o=(a,b)=>{a??=b==null?'':z(b);b??=z(a);const x=k(a),y=k(b);if(x-y)return x-y;const q=x==1?a.toLowerCase():+a,w=x==1?b.toLowerCase():+b;return(q>w)-(q<w)};
const Q=x=>x[0]=='c'?['a',x[1],x[2],x[1],x[2]]:x[0]=='a'?x:0;
const A=q=>{const s=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)s.push(U(c,r));return s};
const S=a=>{const s=[];for(const x of a){const q=Q(x);if(q){for(const v of A(q))if(P(v))throw v;else if(v===+v)s.push(v)}else s.push(u(Y(x)))}return s};
const L=(v,l,t2)=>{let d2=-1,i=-1;for(const x of l){i++;if(x==null||P(x)||k(x)-k(v))continue;const q=o(x,v);if(!t2){if(!q)return i}else if(t2>0?q<=0:q>=0)d2=i;else break}return d2};
const s2=a=>{const x=S(a);return[x.reduce((p,c)=>p+c,0),x.length]};
const F9={
SUM:[99,a=>F(s2(a)[0])],
AVERAGE:[99,a=>{const[s,n]=s2(a);return n?F(s/n):R4}],
MIN:[99,a=>{const x=S(a);return x.length?lo(...x):0}],
MAX:[99,a=>{const x=S(a);return x.length?hi(...x):0}],
COUNT:[99,a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of A(q))v===+v&&n++;continue}try{const v=Y(x);(v===+v||B2(v))&&n++;v===v+''&&E.test(v)&&n++}catch{}}return n}],
IF:[203,a=>{const c=h(Y(a[0]));return c?Y(a[1]):a[2]?Y(a[2]):false}],
VLOOKUP:[304,a=>{const v=Y(a[0]);if(P(v))return v;if(v==null)return R3;const q=Q(a[1]);if(!q)return R1;const c=K(u(Y(a[2])));const g=a[3]?h(Y(a[3])):true;if(c<1)return R1;if(c>q[3]-q[1]+1)return R6;const j=L(v,A(['a',q[1],q[2],q[1],q[4]]),+g);return j<0?R3:U(q[1]+c-1,q[2]+j)}],
INDEX:[203,a=>{const q=Q(a[0]);if(!q)return R1;let r=K(u(Y(a[1])));let c=1;if(a[2])c=K(u(Y(a[2])));else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return R1;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R6;return U(q[1]+c-1,q[2]+r-1)}],
MATCH:[203,a=>{const v=Y(a[0]);if(P(v))return v;if(v==null)return R3;const q=Q(a[1]);if(!q)return R1;let t2=1;if(a[2])t2=Math.sign(K(u(Y(a[2]))));if(q[2]!=q[4]&&q[1]!=q[3])return R3;const j=L(v,A(q),t2);return j<0?R3:j+1}],
CONCAT:[99,a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?A(q):[Y(x)])s+=t(v)}return s}],
RIGHT:[102,a=>B(a,0)],LEFT:[102,a=>B(a,1)],
LEN:[101,a=>t(Y(a[0])).length],
DATE:[303,a=>{const[y,m,d]=a.map(Y).map(u).map(K);if(y<1900||y>9999)return R2;const s=Date.UTC(y,m-1,1)/864e5+d+25568;return s>=61&&s<=2958465?s:R2}],
DAY:[101,a=>J(a,2)],MONTH:[101,a=>J(a,1)],YEAR:[101,a=>J(a,0)]};
const B=(a,l)=>{const s=t(Y(a[0]));const n2=K(u(a[1]?Y(a[1]):1));if(n2<0)return R1;return l?s.slice(0,n2):n2==0?'':s.slice(-n2)};
const J=(a,q)=>{const n2=K(u(Y(a[0])));if(n2<61||n2>2958465)return R2;const v=new Date((n2-25569)*864e5);return v['getUTC'+['FullYear','Month','Date'][q]]()+(q==1)};
const Z=(q,a,b)=>{if('&'==q)return t(a)+t(b);
if('=<><=>='.includes(q)){if(P(a))throw a;if(P(b))throw b;const s=o(a,b);return q=='='?!s:q=='<>'?!!s:q=='<'?s<0:q=='>'?s>0:q=='<='?s<=0:s>=0}
const x=u(a),y=u(b);
if('+-*'.includes(q))return F(q=='+'?x+y:q=='-'?x-y:x*y);
if(q=='/')return y==0?R4:F(x/y);
if(!x)return!y?R2:y<0?R4:0;
const s=x**y;return s!=s?R2:F(s)};
const Y3=d=>{try{return Y(d)}catch(e){return e}};
function Y(d){switch(d[0]){
case 'v':return d[1];
case 'c':return U(d[1],d[2]);
case 'a':return R1;
case 'w':return R5;
case 'u':{const v=Y(d[2]);return d[1]=='+'?v:-u(v)||0}
case 'p':return u(Y(d[1]))/100;
case 'f':{const g=F9[d[1]];if(!g||!g[1])throw R5;const a=d[2];if(a.length<~~(g[0]/100)||a.length>g[0]%100)throw R1;return g[1](a)}
default:return Z(d[1],Y3(d[2]),Y3(d[3]))}}
const y=v=>P(v)?v.e:B2(v)?v?'TRUE':'FALSE':v===v+''?JSON.stringify(v):''+(v||0);
return O.map(x=>x.f+'\t'+y(U(x.c,x.r))+'\n').join('')}
fs.readdirSync(I).map(i=>{fs.mkdirSync(O+'/'+i,{recursive:true});fs.writeFileSync(O+'/'+i+'/values.txt',W(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')))})
