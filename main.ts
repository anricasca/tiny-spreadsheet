import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=v=>v?.e,Q1={e:'#VALUE!'},Q2={e:'#NUM!'},Q3={e:'#N/A'},Q4={e:'#DIV/0!'},Q5={e:'#NAME?'},Q6={e:'#REF!'};
const N=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const mn=Math.min,mx=Math.max,bl=v=>v===!0||v===!1;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const k=s=>{s=s.trim();const t=[];let a=0,m;T.lastIndex=0;while(a<s.length){T.lastIndex=a;if(!(m=T.exec(s)))throw a;a=T.lastIndex;
t.push(m[1]?['n',+m[1]]:m[2]?['n',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:m[5])}return t}
const p=s=>{const t=k(s);let i=0;const o=v=>t[i]==v;
const b=(n,x)=>()=>{let a=n();while(x.includes(t[i])){const g=t[i++];a=['b',g,a,n()]}return a};
const c=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const D=[];
const r=()=>{const q=t[i++];if(!q)throw 0;if(q[0]=='n')return['v',q[1]];
if(q[0]=='r'){const[a,z]=q[1].split(':'),[d0,d1]=c(a);if(!z){const n2=['c',d0,d1];D.push(n2);return n2}const[e0,e1]=c(z),n2=['a',mn(d0,e0),mn(d1,e1),mx(d0,e0),mx(d1,e1)];D.push(n2);return n2}
if(q[0]=='w'){if(o('(')){i++;const a=[];if(!o(')'))while(a.push(g()),o(','))i++;if(!o(')'))throw 1;i++;return['f',q[1],a]}if(q[1]=='TRUE'||q[1]=='FALSE')return['v',q[1][0]=='T'];return['w',q[1]]}
if(q=='('){const a=g();if(!o(')'))throw 2;i++;return a}throw 3};
const u=()=>o('-')||o('+')?['u',t[i++],u()]:r();
const y=()=>{let a=u();while(o('%')){i++;a=['p',a]}return a};
const w=b(y,'^'),m=b(w,'*/'),a=b(m,'+-'),n=b(a,'&'),g=b(n,'=<><=>=');
const q=g();if(i<t.length)throw 4;q.D=D;return q}
const W=s=>{
const M=new Map(),O=[];
for(const L of s.split('\n'))if(L){const[q,x]=L.split('\t'),c=q.charCodeAt(0)-64,r=+q.slice(1),d={c,r,f:q};
if(x[0]=='='){d.a=p(x.slice(1));O.push(d)}else d.v=x[0]=="'"?x.slice(1):({TRUE:true,FALSE:false})[x]??(/^-?\d+(\.\d+)?$/.test(x)?+x:x);M.set(r<<5|c,d)}
const H=[...M.values()].filter(x=>x.a);
const d=[];
H.forEach((f,j)=>{f.i=j;const o=new Set();
for(const x of f.a.D){if(x[0]=='c'){const g=M.get(x[2]<<5|x[1]);g&&g.a&&o.add(g)}else for(const g of H)if(g.c>=x[1]&&g.c<=x[3]&&g.r>=x[2]&&g.r<=x[4])o.add(g)}
d[j]=o});
const C=new Set();
for(const f of H){const V=new Set([f]),s=[...d[f.i]];while(s.length){const x=s.pop();if(V.has(x)){if(x===f){C.add(f);break}continue}V.add(x);for(const w of d[x.i])s.push(w)}}
const f=x=>isFinite(x)?x:Q2;
const w=Math.trunc;
const G=(c,r)=>{const x=M.get(r<<5|c);if(!x||!x.a)return x&&x.v;if(C.has(x))return{e:'#CIRC!'};if(x.v==null){try{const v=X(x.a);x.v=v??0}catch(e){x.v=e}}return x.v};
const u=v=>{if(v===+v)return v;if(v==null)return 0;if(E(v))throw v;if(bl(v))return +v;const m=N.exec(v);if(!m)throw Q1;return +m[1]/(m[4]?100:1)};
const t=v=>{if(v===v+'')return v;if(v==null)return '';if(E(v))throw v;if(bl(v))return v?'TRUE':'FALSE';return ''+ +v.toPrecision(15)};
const h=v=>{if(bl(v))return v;if(E(v))throw v;if(v==null)return false;if(v===+v)return v!==0;const w=v.toUpperCase();if(w=='TRUE'||w=='FALSE')return w=='TRUE';throw Q1};
const k=v=>v===+v?0:v===v+''?1:2;
const z=v=>v===+v?0:v===v+''?'':false;
const o=(a,b)=>{a??=b==null?'':z(b);b??=z(a);const x=k(a),y=k(b);if(x!==y)return x-y;const q=x==1?a.toLowerCase():+a,w=x==1?b.toLowerCase():+b;return(q>w)-(q<w)};
const Q=x=>x[0]=='a'?x:x[0]=='c'?['a',x[1],x[2],x[1],x[2]]:0;
const A=q=>{const s=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)s.push(G(c,r));return s};
const S=a=>{const s=[];for(const x of a){const q=Q(x);if(q){for(const v of A(q))if(E(v))throw v;else if(v===+v)s.push(v)}else s.push(u(X(x)))}return s};
const L=(v,l,t2)=>{let d2=-1,i=-1;for(const x of l){i++;if(x==null||E(x)||k(x)-k(v))continue;const q=o(x,v);if(!t2){if(!q)return i}else if(t2>0?q<=0:q>=0)d2=i;else break}return d2};
const sm=a=>{const x=S(a);return[x.reduce((p,c)=>p+c,0),x.length]};
const F2={
SUM:[99,a=>f(sm(a)[0])],
AVERAGE:[99,a=>{const[s,n]=sm(a);return n?f(s/n):Q4}],
MIN:[99,a=>{const x=S(a);return x.length?mn(...x):0}],
MAX:[99,a=>{const x=S(a);return x.length?mx(...x):0}],
COUNT:[99,a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of A(q))v===+v&&n++;continue}try{const v=X(x);(v===+v||bl(v))&&n++;v===v+''&&N.test(v)&&n++}catch{}}return n}],
IF:[203,a=>{const c=h(X(a[0]));return c?X(a[1]):a[2]?X(a[2]):false}],
VLOOKUP:[304,a=>{const v=X(a[0]);if(E(v))return v;if(v==null)return Q3;const q=Q(a[1]);if(!q)return Q1;const c=w(u(X(a[2])));const g=a[3]?h(X(a[3])):true;if(c<1)return Q1;if(c>q[3]-q[1]+1)return Q6;const j=L(v,A(['a',q[1],q[2],q[1],q[4]]),+g);return j<0?Q3:G(q[1]+c-1,q[2]+j)}],
INDEX:[203,a=>{const q=Q(a[0]);if(!q)return Q1;let r=w(u(X(a[1])));let c=1;if(a[2])c=w(u(X(a[2])));else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return Q1;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return Q6;return G(q[1]+c-1,q[2]+r-1)}],
MATCH:[203,a=>{const v=X(a[0]);if(E(v))return v;if(v==null)return Q3;const q=Q(a[1]);if(!q)return Q1;let t2=1;if(a[2])t2=Math.sign(w(u(X(a[2]))));if(q[2]!=q[4]&&q[1]!=q[3])return Q3;const j=L(v,A(q),t2);return j<0?Q3:j+1}],
CONCAT:[99,a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?A(q):[X(x)])s+=t(v)}return s}],
LEFT:[102,a=>B(a,1)],RIGHT:[102,a=>B(a,0)],
LEN:[101,a=>t(X(a[0])).length],
DATE:[303,a=>{const[y,m,d]=a.map(X).map(u).map(w);if(y<1900||y>9999)return Q2;const s=Date.UTC(y,m-1,1)/864e5+d+25568;return s>=61&&s<=2958465?s:Q2}],
YEAR:[101,a=>J(a,0)],MONTH:[101,a=>J(a,1)],DAY:[101,a=>J(a,2)]};
const B=(a,l)=>{const s=t(X(a[0]));const n2=w(u(a[1]?X(a[1]):1));if(n2<0)return Q1;return l?s.slice(0,n2):n2==0?'':s.slice(-n2)};
const J=(a,q)=>{const n2=w(u(X(a[0])));if(n2<61||n2>2958465)return Q2;const v=new Date((n2-25569)*864e5);return v['getUTC'+['FullYear','Month','Date'][q]]()+(q==1)};
const Z=(q,a,b)=>{if(q=='&')return t(a)+t(b);
if('=<><=>='.includes(q)){if(E(a))throw a;if(E(b))throw b;const s=o(a,b);return q=='='?!s:q=='<>'?!!s:q=='<'?s<0:q=='>'?s>0:q=='<='?s<=0:s>=0}
const x=u(a),y=u(b);
if('+-*'.includes(q))return f(q=='+'?x+y:q=='-'?x-y:x*y);
if(q=='/')return y==0?Q4:f(x/y);
if(!x)return!y?Q2:y<0?Q4:0;
const s=x**y;return s!=s?Q2:f(s)};
const Y2=d=>{try{return X(d)}catch(e){return e}};
function X(d){switch(d[0]){
case 'v':return d[1];
case 'c':return G(d[1],d[2]);
case 'a':return Q1;
case 'w':return Q5;
case 'u':{const v=X(d[2]);return d[1]=='+'?v:-u(v)||0}
case 'p':return u(X(d[1]))/100;
case 'f':{const g=F2[d[1]];if(!g||!g[1])throw Q5;const a=d[2];if(a.length<~~(g[0]/100)||a.length>g[0]%100)throw Q1;return g[1](a)}
default:return Z(d[1],Y2(d[2]),Y2(d[3]))}}
const y=v=>E(v)?v.e:bl(v)?v?'TRUE':'FALSE':v===v+''?JSON.stringify(v):''+(v||0);
return O.map(x=>x.f+'\t'+y(G(x.c,x.r))+'\n').join('')}
f.readdirSync(I).map(i=>{f.mkdirSync(O+'/'+i,{recursive:true});f.writeFileSync(O+'/'+i+'/values.txt',W(f.readFileSync(I+'/'+i+'/workbook.txt','utf8')))})
