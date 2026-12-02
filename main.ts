import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const VE={e:'#VALUE!'},NE={e:'#NUM!'},NA={e:'#N/A'},RE={e:'#REF!'},DE={e:'#DIV/0!'},ME={e:'#NAME?'},CE={e:'#CIRC!'};
const Th=e=>{throw e;};
const Fi=x=>Number.isFinite(x)?x:Th(NE);
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const N=v=>typeof v=='number'?v:v==null?0:v.e?Th(v):typeof v=='boolean'?(v?1:0):(m=NT.exec(v))?+m[1]/(m[2]?100:1):Th(VE);
const S=v=>typeof v=='string'?v:v==null?'':v.e?Th(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:v==null?false:v.e?Th(v):typeof v=='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:Th(VE);
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const J=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const K=(a,b)=>{a=a??J(b);b=b??J(a);const x=R(a)-R(b);if(x)return x<0?-1:1;if(R(a)===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x.e||R(x)!==R(v))continue;const o=K(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const REFS=[];
const parse=src=>{
const ts=[];let i=0;
REFS.length=0;
TOK.lastIndex=0;
while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=[6,ts[i++][5],a,nx()];return a;};
const prim=()=>{
const t=ts[i++];
if(t[1])return[0,+t[1]];
if(t[2])return[0,t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){
const s=t[3].replaceAll('$','').split(':'),p=at(s[0]),q=at(s[1]||s[0]);
const r=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];
REFS.push(r);
return[1,r,!s[1]];
}
if(t[4]){
const w=t[4].toUpperCase();
if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return[5,w,a];}
if(w==='TRUE')return[0,true];
if(w==='FALSE')return[0,false];
return[2,w];
}
const e=cmp();i++;return e;
};
const un=()=>{let a=op('-')||op('+')?[3,ts[i++][5],un()]:prim();for(;op('%');i++)a=[4,a];return a;};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'<><=>=');
return cmp();
}
const ev=n=>{
const k=n[0];
if(k===0)return n[1];
if(k===1)return n[2]?G(n[1][0],n[1][1]):Th(VE);
if(k===2)throw ME;
if(k===3){const v=ev(n[2]);return n[1]==='+'?v:-N(v)||0;}
if(k===4)return N(ev(n[1]))/100;
if(k===5){const f=F[n[1]];return f?f(n[2]):Th(ME);}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&')return S(a)+S(b);
if('=<>'.includes(o[0])){
const c=K(a,b);
return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;
}
const x=N(a),y=N(b);
if(o==='/')return y===0?Th(DE):Fi(x/y);
if(o==='^'){if(x===0&&y===0)throw NE;if(x===0&&y<0)throw DE;const p=Math.pow(x,y);return p!==p?Th(NE):Fi(p);}
return Fi(o==='+'?x+y:o==='-'?x-y:x*y);
}
const Q=n=>n[0]===1?n[1]:null;
const RI=(q,f)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)f(c,r);};
const A=q=>{const o=[];RI(q,(c,r)=>o.push(GS(c,r)));return o;};
const AO=q=>{const o=[];RI(q,(c,r)=>{const g=C.get(r*32+c);if(g&&g.ast)o.push(g);});return o;};
const M=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of A(q)){if(v?.e)throw v;if(typeof v=='number')o.push(v);}}else o.push(N(ev(n)));}return o;};
const W=n=>Math.trunc(N(ev(n)));
const U=a=>a.reduce((x,y)=>x+y,0);
const H=(a,f)=>f(M(a));
const Z=(l,h,f)=>a=>a.length>=l&&a.length<=h?f(a):Th(VE);
const D=(a,l)=>{const t=S(ev(a[0]));const n=a.length===2?W(a[1]):1;if(n<0)throw VE;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const P=(a,k)=>{let n=N(ev(a[0]));n=Math.floor(n);if(n<61||n>2958465)throw NE;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];};
const F={
SUM:a=>Fi(U(M(a))),
AVERAGE:a=>H(a,x=>x.length?Fi(U(x)/x.length):Th(DE)),
MIN:a=>H(a,x=>x.length?Math.min(...x):0),
MAX:a=>H(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const t of a){const q=Q(t);if(q){for(const v of A(q))if(typeof v=='number')n++;continue;}let v;try{v=ev(t);}catch(e){continue;}if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&NT.test(v)))n++;}return n;},
IF:Z(2,3,a=>{const c=B(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false;}),
VLOOKUP:Z(3,4,a=>{const v=ev(a[0]);if(v==null)throw NA;const q=Q(a[1]);if(!q)throw VE;const c=W(a[2]);const p=a.length===4?B(ev(a[3])):true;if(c<1)throw VE;if(c>q[2]-q[0]+1)throw RE;const k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)throw NA;return G(q[0]+c-1,q[1]+k);}),
INDEX:Z(2,3,a=>{const q=Q(a[0]);if(!q)throw VE;let r=W(a[1]);let c=1;if(a.length===3)c=W(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)throw VE;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw RE;return G(q[0]+c-1,q[1]+r-1);}),
MATCH:Z(2,3,a=>{const v=ev(a[0]);if(v==null)throw NA;const q=Q(a[1]);if(!q)throw VE;let t=1;if(a.length===3)t=Math.sign(W(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])throw NA;const k=L(v,A(q),t);if(k<0)throw NA;return k+1;}),
CONCAT:a=>{let s='';for(const t of a){const q=Q(t);for(const v of q?A(q):[ev(t)])s+=S(v);}return s;},
LEFT:Z(1,2,a=>D(a,1)),
RIGHT:Z(1,2,a=>D(a,0)),
LEN:Z(1,1,a=>S(ev(a[0])).length),
DATE:Z(3,3,a=>{const y=W(a[0]),mo=W(a[1]),d=W(a[2]);if(y<1900||y>9999)throw NE;const s=(Date.UTC(y,mo-1,d)+2209161600000)/864e5;if(s<61||s>2958465)throw NE;return s;}),
YEAR:Z(1,1,a=>P(a,0)),
MONTH:Z(1,1,a=>P(a,1)),
DAY:Z(1,1,a=>P(a,2)),
};
const fmt=v=>v?.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+v;
let C,Y;
const G=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(Y.has(x))throw CE;if(x.v==null)x.v=ev(x.ast)??0;return x.v;};
const GS=(c,r)=>{try{return G(c,r);}catch(e){return e;}};
const wb=text=>{
C=new Map();
const Fs=[];
for(const line of text.split('\n')){
if(!line)continue;
const[ref,s]=line.split('\t');
const c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};
if(s[0]==='='){x.ast=parse(s.slice(1));x.refs=[...REFS];Fs.push(x);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x);
}
for(const f of Fs)f.d=f.refs.flatMap(AO);
Y=new Set();
for(const f of Fs){const seen=new Set(),st=[...f.d];while(st.length){const g=st.pop();if(g===f){Y.add(f);break;}if(seen.has(g))continue;seen.add(g);st.push(...g.d);}}
return Fs.map(f=>f.ref+'\t'+fmt(GS(f.c,f.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
