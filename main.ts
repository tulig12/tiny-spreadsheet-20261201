import fs from'node:fs';const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const Z=c=>({e:c}),Y=v=>v instanceof Object;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
const t=[];let m;T.lastIndex=0;
while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m[1]?['l',+m[1]]:m[2]?['l',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['g',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);
let i=0;const o=v=>t[i]?.[0]=='o'&&t[i][1]==v;const x=v=>{if(!o(v))throw 0;i++};
const B=(n,q)=>()=>{let a=n();while(t[i]?.[0]=='o'&&q.includes(t[i][1]))a=['b',t[i++][1],a,n()];return a};
const r=()=>{const u=t[i++];if(!u)throw 0;if(u[0]=='l')return u;if(u[0]=='g'){const s=u[1].split(':'),a=A(s[0]),b=A(s[1]||s[0]);return s[1]?['G',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]]}if(u[0]=='w'){if(o('(')){i++;const a=[];if(!o(')')){a.push(c());while(o(',')){i++;a.push(c())}}x(')');return['f',u[1],a]}if(u[1]=='TRUE'||u[1]=='FALSE')return['l',u[1]=='TRUE'];return['m',u[1]]}const e=c();x(')');return e};
const U=()=>o('-')||o('+')?['n',t[i++][1],U()]:r();const q=()=>{let a=U();for(;o('%');i++)a=['p',a];return a};
let c=q;for(const p of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])c=B(c,p);const y=c();if(t[i])throw 0;return y;
}const H=Date.UTC(1899,11,30);
function W(s){
const M={},R=[];
for(const L of s.split('\n')){if(!L)continue;const[f,u]=L.split('\t'),[c,r]=A(f),x={c,r};if(u[0]=='='){x.a=P(u.slice(1));R.push([c,r,f])}else x.v=u[0]=="'"?u.slice(1):u=='TRUE'?true:u=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(u)?+u:u;M[r*32+c]=x}
const G=Object.values(M).filter(x=>x.a);
const N=(n,s,g)=>{const k=n[0];if(k=='r')s.push(n);else if(k=='G')g.push(n);else for(const a of({f:n[2],b:[n[2],n[3]],n:[n[2]],p:[n[1]]}[k]||[]))N(a,s,g)};
const Q=new Map();
for(const f of G){const s=[],g=[];N(f.a,s,g);const o=new Set();for(const[,c,r]of s){const x=M[r*32+c];if(x&&x.a)o.add(x)}for(const q of g)for(const x of G)if(x.c>=q[1]&&x.c<=q[3]&&x.r>=q[2]&&x.r<=q[4])o.add(x);Q.set(f,o)}
const K=new Set();
for(const f of G){const s=new Set(),q=[...Q.get(f)];while(q.length){const w=q.pop();if(w===f){K.add(f);break}if(!s.has(w)){s.add(w);q.push(...Q.get(w))}}}
const fi=x=>isFinite(x)?x:Z('#NUM!');
const gt=(c,r)=>{const x=M[r*32+c];if(x===undefined)return null;if(!x.a)return x.v;if(K.has(x))return Z('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(Y(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m?+m[1]/(m[2]?100:1):Z('#VALUE!')};
const nt=x=>String(Number(x.toPrecision(15)));
const tt=v=>typeof v=='string'?v:v===null?'':Y(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):nt(v);
const tb=v=>typeof v=='boolean'?v:Y(v)?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:Z('#VALUE!');
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);const c=rk(a),d=rk(b);if(c!==d)return c<d?-1:1;if(c===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const st=(a,b)=>a!==null&&b!==null&&!Y(a)&&!Y(b)&&rk(a)===rk(b);
const rc=x=>x[0]=='G'?x:x[0]=='r'?['G',x[1],x[2],x[1],x[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gt(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?co(q):[tn(ev(x))]){if(Y(v))return v;if(typeof v=='number')o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>Y(v)?v:Math.trunc(v);
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const ag=(a,f)=>{const x=nm(a);return x.e?x:f(x)};
const sd=(a,l)=>{if(!cn(a,1,2))return Z('#VALUE!');const t=tt(ev(a[0]));if(Y(t))return t;const n=a.length==2?wh(tn(ev(a[1]))):1;if(Y(n))return n;if(n<0)return Z('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(!cn(a,1,1))return Z('#VALUE!');let n=tn(ev(a[0]));if(Y(n))return n;n=Math.floor(n);if(n<61||n>2958465)return Z('#NUM!');const d=new Date(H+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FN={
SUM:a=>ag(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):Z('#DIV/0!')),
MIN:a=>ag(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
MAX:a=>ag(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v=='number')n++;continue}const v=ev(x);n+=typeof v=='number'?1:typeof v=='boolean'||typeof v=='string'&&!Y(tn(v))?1:0}return n},
IF:a=>{if(!cn(a,2,3))return Z('#VALUE!');const c=tb(ev(a[0]));if(Y(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))return Z('#VALUE!');const v=ev(a[0]);if(Y(v))return v;if(v===null)return Z('#N/A');const q=rc(a[1]);if(q===null)return Z('#VALUE!');const c=wh(tn(ev(a[2]))),p=a.length==4?tb(ev(a[3])):true;if(Y(c))return c;if(Y(p))return p;if(c<1)return Z('#VALUE!');if(c>q[3]-q[1]+1)return Z('#REF!');const k=lk(v,co(['G',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return Z('#N/A');return gt(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!cn(a,2,3))return Z('#VALUE!');const q=rc(a[0]);if(q===null)return Z('#VALUE!');let r=wh(tn(ev(a[1])));if(Y(r))return r;let c=1;if(a.length==3){c=wh(tn(ev(a[2])));if(Y(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return Z('#VALUE!');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return Z('#REF!');return gt(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!cn(a,2,3))return Z('#VALUE!');const v=ev(a[0]);if(Y(v))return v;if(v===null)return Z('#N/A');const q=rc(a[1]);if(q===null)return Z('#VALUE!');let t=1;if(a.length==3){t=wh(tn(ev(a[2])));if(Y(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return Z('#N/A');const k=lk(v,co(q),t);return k<0?Z('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!==null?co(q):[ev(x)]){const t=tt(v);if(Y(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{if(!cn(a,1,1))return Z('#VALUE!');const t=tt(ev(a[0]));return Y(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return Z('#VALUE!');const p=a.map(x=>wh(tn(ev(x))));for(const v of p)if(Y(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return Z('#NUM!');const s=(Date.UTC(y,m-1,d)-H)/864e5;if(!(s>=61&&s<=2958465))return Z('#NUM!');return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)
};
const bn=(o,a,b)=>{if(o=='&'){const s=tt(a);if(Y(s))return s;const t=tt(b);return Y(t)?t:s+t}if('=><><=>='.includes(o)){if(Y(a))return a;if(Y(b))return b;const d=od(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}const x=tn(a);if(Y(x))return x;const y=tn(b);if(Y(y))return y;if(o=='+')return fi(x+y);if(o=='-')return fi(x-y);if(o=='*')return fi(x*y);if(o=='/')return y===0?Z('#DIV/0!'):fi(x/y);if(x===0&&y===0)return Z('#NUM!');if(x===0&&y<0)return Z('#DIV/0!');const p=Math.pow(x,y);return p!=p?Z('#NUM!'):fi(p)};
function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='r')return gt(n[1],n[2]);if(k=='G')return Z('#VALUE!');if(k=='m')return Z('#NAME?');if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return Y(x)?x:x===0?0:-x}if(k=='p'){const x=tn(ev(n[1]));return Y(x)?x:x/100}if(k=='f'){const f=FN[n[1]];return f===undefined?Z('#NAME?'):f(n[2])}return bn(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>Y(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
return R.map(([c,r,f])=>f+'\t'+fm(gt(c,r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
