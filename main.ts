import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c});
const VE=E('#VALUE!'),NE=E('#NUM!'),NA=E('#N/A'),RE=E('#REF!'),DE=E('#DIV/0!'),ME=E('#NAME?'),CE=E('#CIRC!');
const Fi=x=>Number.isFinite(x)?x:NE;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const N=v=>typeof v=='number'?v:v==null?0:v.e?v:typeof v=='boolean'?(v?1:0):(m=NT.exec(v))?+m[1]/(m[2]?100:1):VE;
const S=v=>typeof v=='string'?v:v==null?'':v.e?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:v==null?false:v.e?v:typeof v=='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:VE;
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const K=(a,b)=>{
if(a==null&&b==null)return 0;
if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;
if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;
const x=R(a),y=R(b);
if(x!==y)return x<y?-1:1;
if(x===1)a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:a>b?1:0;
};
const T=(a,b)=>a!=null&&b!=null&&!a.e&&!b.e&&R(a)===R(b);
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!T(x,v))continue;const o=K(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const fl=Math.floor;
const days=(y,mo,d)=>{y-=mo<=2?1:0;const e=fl(y/400),yo=y-e*400;return e*146097+yo*365+fl(yo/4)-fl(yo/100)+fl((153*(mo+(mo>2?-3:9))+2)/5)+d-1-719468;};
const civil=z=>{z+=719468;const e=fl(z/146097),de=z-e*146097,yo=fl((de-fl(de/1460)+fl(de/36524)-fl(de/146096))/365);const dy=de-(365*yo+fl(yo/4)-fl(yo/100)),mp=fl((5*dy+2)/153),mm=mp+(mp<10?3:-9);return[yo+e*400+(mm<=2?1:0),mm,dy-fl((153*mp+2)/5)+1];};
const EP=days(1899,12,30);
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const REFS=[];
function parse(src){
const ts=[];let i=0;
REFS.length=0;
TOK.lastIndex=0;
while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a;};
const prim=()=>{
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){
const s=t[3].replaceAll('$','').split(':'),p=at(s[0]),q=s[1]?at(s[1]):p;
const r=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];
REFS.push(r);
return['g',r,!s[1]];
}
if(t[4]){
const w=t[4].toUpperCase();
if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a];}
if(w==='TRUE')return['l',true];
if(w==='FALSE')return['l',false];
return['m',w];
}
const e=cmp();i++;return e;
};
const un=()=>(op('-')||op('+')?['n',ts[i++][5],un()]:prim());
const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a;};
const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp();
}
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='g'){const q=n[1];return n[2]?G(q[0],q[1]):VE;}
if(k==='m')return ME;
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return x?.e?x:x===0?0:-x;}
if(k==='p'){const x=N(ev(n[1]));return x?.e?x:x/100;}
if(k==='f'){const f=F[n[1]];return f?f(n[2]):ME;}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&'){const s=S(a);if(s?.e)return s;const t=S(b);return t?.e?t:s+t;}
if('=<>'.includes(o[0])){
if(a?.e)return a;if(b?.e)return b;
const c=K(a,b);
return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;
}
const x=N(a);if(x?.e)return x;const y=N(b);if(y?.e)return y;
if(o==='/')return y===0?DE:Fi(x/y);
if(o==='^'){if(x===0&&y===0)return NE;if(x===0&&y<0)return DE;const p=Math.pow(x,y);return Number.isNaN(p)?NE:Fi(p);}
return Fi(o==='+'?x+y:o==='-'?x-y:x*y);
}
const Q=n=>n[0]==='g'?n[1]:null;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o;};
const M=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of A(q)){if(v?.e)return v;if(typeof v=='number')o.push(v);}}else{const v=N(ev(n));if(v?.e)return v;o.push(v);}}return o;};
const W=n=>{const x=N(ev(n));return x?.e?x:Math.trunc(x);};
const U=a=>a.reduce((x,y)=>x+y,0);
const H=(a,f)=>{const x=M(a);return x?.e?x:f(x);};
const Z=(l,h,f)=>a=>a.length>=l&&a.length<=h?f(a):VE;
const D=(a,l)=>{const t=S(ev(a[0]));if(t?.e)return t;const n=a.length===2?W(a[1]):1;if(n?.e)return n;if(n<0)return VE;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const P=(a,k)=>{let n=N(ev(a[0]));if(n?.e)return n;n=fl(n);if(n<61||n>2958465)return NE;return civil(n+EP)[k];};
const F={
SUM:a=>H(a,x=>Fi(U(x))),
AVERAGE:a=>H(a,x=>x.length?Fi(U(x)/x.length):DE),
MIN:a=>H(a,x=>x.length?Math.min(...x):0),
MAX:a=>H(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const t of a){const q=Q(t);if(q){for(const v of A(q))if(typeof v=='number')n++;continue;}const v=ev(t);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!N(v)?.e))n++;}return n;},
IF:Z(2,3,a=>{const c=B(ev(a[0]));if(c?.e)return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;}),
VLOOKUP:Z(3,4,a=>{const v=ev(a[0]);if(v?.e)return v;if(v==null)return NA;const q=Q(a[1]);if(!q)return VE;const c=W(a[2]);if(c?.e)return c;const p=a.length===4?B(ev(a[3])):true;if(p?.e)return p;if(c<1)return VE;if(c>q[2]-q[0]+1)return RE;const k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:G(q[0]+c-1,q[1]+k);}),
INDEX:Z(2,3,a=>{const q=Q(a[0]);if(!q)return VE;let r=W(a[1]);if(r?.e)return r;let c=1;if(a.length===3){c=W(a[2]);if(c?.e)return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return VE;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RE;return G(q[0]+c-1,q[1]+r-1);}),
MATCH:Z(2,3,a=>{const v=ev(a[0]);if(v?.e)return v;if(v==null)return NA;const q=Q(a[1]);if(!q)return VE;let t=1;if(a.length===3){t=W(a[2]);if(t?.e)return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=L(v,A(q),t);return k<0?NA:k+1;}),
CONCAT:a=>{let s='';for(const t of a){const q=Q(t);for(const v of q?A(q):[ev(t)]){const x=S(v);if(x?.e)return x;s+=x;}}return s;},
LEFT:Z(1,2,a=>D(a,1)),
RIGHT:Z(1,2,a=>D(a,0)),
LEN:Z(1,1,a=>{const t=S(ev(a[0]));return t?.e?t:t.length;}),
DATE:Z(3,3,a=>{const p=[];for(const t of a){const x=W(t);if(x?.e)return x;p.push(x);}const y=p[0],mo=p[1],d=p[2];if(y<1900||y>9999)return NE;const n=y*12+mo-1,yy=fl(n/12),s=days(yy,n-yy*12+1,1)+d-1-EP;return s<61||s>2958465?NE:s;}),
YEAR:Z(1,1,a=>P(a,0)),
MONTH:Z(1,1,a=>P(a,1)),
DAY:Z(1,1,a=>P(a,2)),
};
const fmt=v=>v?.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):String(v);
let C,Y;
const G=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(Y.has(x))return CE;if(x.v===undefined)x.v=ev(x.ast)??0;return x.v;};
function wb(text){
C=new Map();
const Fs=[];
for(const line of text.split('\n')){
if(!line)continue;
const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1);
const c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};
if(s[0]==='='){x.ast=parse(s.slice(1));x.refs=REFS.slice();Fs.push(x);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x);
}
for(const f of Fs){const s=new Set();for(const q of f.refs)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const g=C.get(r*32+c);if(g&&g.ast)s.add(g);}f.d=[...s];}
Y=new Set();
for(const f of Fs){
const seen=new Set(),st=[...f.d];
while(st.length){const g=st.pop();if(g===f){Y.add(f);break;}if(seen.has(g))continue;seen.add(g);for(const h of g.d)st.push(h);}
}
return Fs.map(f=>f.ref+'\t'+fmt(G(f.c,f.r))+'\n').join('');
}
for(const id of readdirSync(I)){
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
