import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c});
const VE=E('#VALUE!'),NE=E('#NUM!'),NA=E('#N/A'),RE=E('#REF!'),DE=E('#DIV/0!'),ME=E('#NAME?'),CE=E('#CIRC!');
const Th=e=>{throw e;};
const Fi=x=>Number.isFinite(x)?x:Th(NE);
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const N=v=>typeof v=='number'?v:v==null?0:v.e?Th(v):typeof v=='boolean'?(v?1:0):(m=NT.exec(v))?+m[1]/(m[2]?100:1):Th(VE);
const S=v=>typeof v=='string'?v:v==null?'':v.e?Th(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:v==null?false:v.e?Th(v):typeof v=='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:Th(VE);
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const K=(a,b)=>{
a=a??(typeof b=='number'?0:typeof b=='string'?'':false);
b=b??(typeof a=='number'?0:typeof a=='string'?'':false);
const x=R(a)-R(b);
if(x)return x<0?-1:1;
if(R(a)===1)a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:a>b?1:0;
};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x.e||R(x)!==R(v))continue;const o=K(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const REFS=[];
function parse(src){
const ts=[];let i=0;
REFS.length=0;
TOK.lastIndex=0;
while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a;};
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
const un=()=>{let a=op('-')||op('+')?['n',ts[i++][5],un()]:prim();for(;op('%');i++)a=['p',a];return a;};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'<><=>=');
return cmp();
}
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?G(n[1][0],n[1][1]):Th(VE);
if(k==='m')throw ME;
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return x===0?0:-x;}
if(k==='p')return N(ev(n[1]))/100;
if(k==='f'){const f=F[n[1]];return f?f(n[2]):Th(ME);}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&')return S(a)+S(b);
if('=<>'.includes(o[0])){
const c=K(a,b);
return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;
}
const x=N(a),y=N(b);
if(o==='/')return y===0?Th(DE):Fi(x/y);
if(o==='^'){if(x===0&&y===0)throw NE;if(x===0&&y<0)throw DE;const p=Math.pow(x,y);return Number.isNaN(p)?Th(NE):Fi(p);}
return Fi(o==='+'?x+y:o==='-'?x-y:x*y);
}
const Q=n=>n[0]==='g'?n[1]:null;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(GS(c,r));return o;};
const M=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of A(q)){if(v?.e)throw v;if(typeof v=='number')o.push(v);}}else o.push(N(ev(n)));}return o;};
const W=n=>Math.trunc(N(ev(n)));
const U=a=>a.reduce((x,y)=>x+y,0);
const H=(a,f)=>f(M(a));
const Z=(l,h,f)=>a=>a.length>=l&&a.length<=h?f(a):Th(VE);
const D=(a,l)=>{const t=S(ev(a[0]));const n=a.length===2?W(a[1]):1;if(n<0)throw VE;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const P=(a,k)=>{let n=N(ev(a[0]));n=Math.floor(n);if(n<61||n>2958465)throw NE;const t=new Date((n-25569)*864e5);return k===0?t.getUTCFullYear():k===1?t.getUTCMonth()+1:t.getUTCDate();};
const F={
SUM:a=>H(a,x=>Fi(U(x))),
AVERAGE:a=>H(a,x=>x.length?Fi(U(x)/x.length):Th(DE)),
MIN:a=>H(a,x=>x.length?Math.min(...x):0),
MAX:a=>H(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const t of a){const q=Q(t);if(q){for(const v of A(q))if(typeof v=='number')n++;continue;}let v;try{v=ev(t);}catch(e){continue;}if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&NT.test(v)))n++;}return n;},
IF:Z(2,3,a=>{const c=B(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false;}),
VLOOKUP:Z(3,4,a=>{const v=ev(a[0]);if(v==null)throw NA;const q=Q(a[1]);if(!q)throw VE;const c=W(a[2]);const p=a.length===4?B(ev(a[3])):true;if(c<1)throw VE;if(c>q[2]-q[0]+1)throw RE;const k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)throw NA;return G(q[0]+c-1,q[1]+k);}),
INDEX:Z(2,3,a=>{const q=Q(a[0]);if(!q)throw VE;let r=W(a[1]);let c=1;if(a.length===3)c=W(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)throw VE;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw RE;return G(q[0]+c-1,q[1]+r-1);}),
MATCH:Z(2,3,a=>{const v=ev(a[0]);if(v==null)throw NA;const q=Q(a[1]);if(!q)throw VE;let t=1;if(a.length===3){t=W(a[2]);t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])throw NA;const k=L(v,A(q),t);if(k<0)throw NA;return k+1;}),
CONCAT:a=>{let s='';for(const t of a){const q=Q(t);for(const v of q?A(q):[ev(t)])s+=S(v);}return s;},
LEFT:Z(1,2,a=>D(a,1)),
RIGHT:Z(1,2,a=>D(a,0)),
LEN:Z(1,1,a=>S(ev(a[0])).length),
DATE:Z(3,3,a=>{const p=[];for(const t of a)p.push(W(t));const y=p[0],mo=p[1],d=p[2];if(y<1900||y>9999)throw NE;const s=(Date.UTC(y,mo-1,d)+2209161600000)/864e5;if(s<61||s>2958465)throw NE;return s;}),
YEAR:Z(1,1,a=>P(a,0)),
MONTH:Z(1,1,a=>P(a,1)),
DAY:Z(1,1,a=>P(a,2)),
};
const fmt=v=>v?.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+v;
let C,Y;
const G=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(Y.has(x))throw CE;if(x.v===undefined)x.v=ev(x.ast)??0;return x.v;};
const GS=(c,r)=>{try{return G(c,r);}catch(e){return e;}};
function wb(text){
C=new Map();
const Fs=[];
for(const line of text.split('\n')){
if(!line)continue;
const[ref,s]=line.split('\t');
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
return Fs.map(f=>f.ref+'\t'+fmt(GS(f.c,f.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
