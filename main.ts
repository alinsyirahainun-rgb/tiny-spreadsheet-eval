import{mkdirSync as t,readdirSync as r,readFileSync as n,writeFileSync as e}from"node:fs"
import{join as o}from"node:path"
const c=process.env.MAKEFUN_INPUT_DIR??"/input",s=process.env.MAKEFUN_OUTPUT_DIR??"/output",u=Math.floor,f=Math.trunc,i="#VALUE!",l="#DIV/0!",a="#REF!",p="#NAME?",h="#N/A",d="#NUM!",g=t=>"string"==typeof t&&"#"==t[0],A=t=>isFinite(t)?t:d,y=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,E=t=>({c:t.charCodeAt()-64,r:+t.slice(1)})
function m(t){const r=(t=>{const r=[]
let n,e=0
for(;e<t.length;){if(y.lastIndex=e,n=y.exec(t),!n){if(/^\s*$/.test(t.slice(e)))break
throw 0}e=y.lastIndex,r.push(null!=n[1]?[0,+n[1]]:null!=n[2]?[1,n[2].slice(1,-1).replaceAll('""','"')]:null!=n[3]?[2,n[3].replaceAll("$","")]:null!=n[4]?[3,n[4].toUpperCase()]:[4,n[5]])}return r})(t)
let n=0
const e=t=>r[n]&&4==r[n][0]&&r[n][1]==t,o=t=>{if(!e(t))throw 0
n++},c=(t,e)=>()=>{let o=t()
for(;r[n]&&4==r[n][0]&&e.includes(r[n][1]);)o={k:5,o:r[n++][1],a:o,b:t()}
return o},s=()=>e("-")||e("+")?{k:6,o:r[n++][1],a:s()}:(()=>{const t=r[n++]
if(!t)throw 0
if(2>t[0])return{k:0,v:t[1]}
if(2==t[0]){const r=t[1].split(":"),n=E(r[0])
if(2>r.length)return{k:1,c:n.c,r:n.r}
const e=E(r[1])
return{k:2,c1:Math.min(n.c,e.c),r1:Math.min(n.r,e.r),c2:Math.max(n.c,e.c),r2:Math.max(n.r,e.r)}}if(3==t[0]){if(e("(")){n++
const r=[]
if(!e(")"))for(r.push(u());e(",");)n++,r.push(u())
return o(")"),{k:3,n:t[1],g:r}}return"TRUE"==t[1]||"FALSE"==t[1]?{k:0,v:"TRUE"==t[1]}:{k:4}}if("("==t[1]){const t=u()
return o(")"),t}throw 0})(),u=c(c(c(c(c(()=>{let t=s()
for(;e("%");)n++,t={k:7,a:t}
return t},["^"]),["*","/"]),["+","-"]),["&"]),["=","<>","<",">","<=",">="]),f=u()
if(n<r.length)throw 0
return f}function U(t,r,n){const e=u((t-=r>2?0:1)/400),o=t-400*e
return 146097*e+365*o+u(o/4)-u(o/100)+u((153*(r+(r>2?-3:9))+2)/5)+n-1-719468}const b=U(1899,12,30),w=2958465,M=t=>"'"==t[0]?t.slice(1):"TRUE"==t||"FALSE"!=t&&(/^-?\d+(\.\d+)?$/.test(t)?+t:t)
function k(t){const r=[]
for(const n of t.split("\n")){if(!n)continue
const t=n.indexOf("\t"),e=/^([A-Z])([1-9]\d{0,2})$/.exec(n.slice(0,t))
if(0>t||!e)throw 0
r.push({f:e[0],c:e[1].charCodeAt()-64,r:+e[2],s:n.slice(t+1)})}return r}function v(t){const r=new Map,n=(t,r)=>32*r+t,e=new Set
for(const e of t){const t="="==e.s[0]
r.set(n(e.c,e.r),{...e,f:t,g:t?m(e.s.slice(1)):0,v:t?void 0:M(e.s)})}const o=(t,o)=>{const s=r.get(n(t,o))
return s?s.f?e.has(s)?"#CIRC!":(void 0===s.v&&(e.add(s),s.v=c(V(s.g)),e.delete(s)),s.v):s.v:null},c=t=>null===t?0:void 0===t?i:t,s=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,y=t=>{return"number"==typeof t?t:null===t?0:g(t)?t:!0===t?1:!1===t?0:(r=s.exec(t))?r[2]?+r[1]/100:+r[1]:i
var r},k=t=>"string"==typeof t?(g(t),t):null===t?"":"number"==typeof t?(t=>0===t?"0":+t.toPrecision(15)+"")(t):t?"TRUE":"FALSE",v=t=>"boolean"==typeof t||g(t)?t:null!==t&&("number"==typeof t?0!=t:"TRUE"==t.toUpperCase()||"FALSE"!=t.toUpperCase()&&i),T=t=>"number"==typeof t?0:"string"==typeof t?1:2,N=(t,r)=>{null===t&&null!==r?t="number"==typeof r?0:"string"==typeof r&&"":null===r&&null!==t&&(r="number"==typeof t?0:"string"==typeof t&&"")
const n=T(t),e=T(r)
return n!=e?e>n?-1:1:(1==n&&(t=t.toLowerCase(),r=r.toLowerCase()),r>t?-1:t>r?1:0)},C=(t,r)=>null!==t&&null!==r&&!g(t)&&!g(r)&&T(t)==T(r),F=t=>2==t.k?t:1==t.k?{c1:t.c,r1:t.r,c2:t.c,r2:t.r}:0,R=t=>{const r=[]
for(let n=t.r1;n<=t.r2;n++)for(let e=t.c1;e<=t.c2;e++)r.push(o(e,n))
return r},S=t=>{const r=[]
for(const n of t){const t=F(n)
if(t)for(const n of R(t)){if(g(n))return n
"number"==typeof n&&r.push(n)}else{const t=y(V(n))
if(g(t))return t
r.push(t)}}return r},I=(t,r,n)=>{let e=-1
for(let o=0;o<r.length;o++){const c=r[o]
if(!C(c,t))continue
const s=N(c,t)
if(0==n){if(0==s)return o}else{if(1==n?s>0:0>s)break
e=o}}return e},L=(t,r,n)=>t.length>=r&&t.length<=n
function x(t,r){if(!L(t,1,2))return i
const n=k(V(t[0]))
if(g(n))return n
const e=2==t.length?f(y(V(t[1]))):1
return g(e)?e:0>e?i:r?n.slice(0,e):0==e?"":n.slice(-e)}function O(t,r){if(!L(t,1,1))return i
const n=u(y(V(t[0])))
return g(n)?n:61>n||n>w?d:(t=>{const r=u((t+=719468)/146097),n=t-146097*r,e=u((n-u(n/1460)+u(n/36524)-u(n/146096))/365),o=n-(365*e+u(e/4)-u(e/100)),c=u((5*o+2)/153),s=c+(10>c?3:-9)
return[e+400*r+(s>2?0:1),s,o-u((153*c+2)/5)+1]})(n+b)[r]}const $=t=>{const r=V(t[0])
return null===r?h:r},D=(t,r)=>{const n=S(t)
if(g(n))return n
if(r&&!n.length)return l
let e=0
for(const t of n)e+=t
return A(r?e/n.length:e)},_=(t,r)=>{const n=S(t)
if(g(n))return n
let e=n.length?n[0]:0
for(const t of n)(r?t>e:e>t)&&(e=t)
return e},P={SUM:t=>D(t,0),AVERAGE:t=>D(t,1),MIN:t=>_(t,0),MAX:t=>_(t,1),COUNT:t=>{let r=0
for(const n of t){const t=F(n)
if(t){for(const n of R(t))"number"==typeof n&&r++
continue}const e=V(n);("number"==typeof e||"boolean"==typeof e||"string"==typeof e&&!g(y(e)))&&r++}return r},IF:t=>{if(!L(t,2,3))return i
const r=v(V(t[0]))
return g(r)?r:r?V(t[1]):3==t.length&&V(t[2])},VLOOKUP:t=>{if(!L(t,3,4))return i
const r=$(t)
if(g(r))return r
const n=F(t[1])
if(!n)return i
const e=f(y(V(t[2])))
if(g(e))return e
const c=4!=t.length||v(V(t[3]))
if(g(c))return c
if(1>e)return i
if(e>n.c2-n.c1+1)return a
const s=I(r,R({c1:n.c1,r1:n.r1,c2:n.c1,r2:n.r2}),c?1:0)
return 0>s?h:o(n.c1+e-1,n.r1+s)},INDEX:t=>{if(!L(t,2,3))return i
const r=F(t[0])
if(!r)return i
let n=f(y(V(t[1])))
if(g(n))return n
let e=1
if(3==t.length){if(e=f(y(V(t[2]))),g(e))return e}else r.r1==r.r2&&r.c2>r.c1&&(e=n,n=1)
return 1>n||1>e?i:n>r.r2-r.r1+1||e>r.c2-r.c1+1?a:o(r.c1+e-1,r.r1+n-1)},MATCH:t=>{if(!L(t,2,3))return i
const r=$(t)
if(g(r))return r
const n=F(t[1])
if(!n)return i
let e=1
if(3==t.length&&(e=Math.sign(f(y(V(t[2])))),g(e)))return e
if(n.r1!=n.r2&&n.c1!=n.c2)return h
const o=I(r,R(n),e)
return 0>o?h:o+1},CONCAT:t=>{let r=""
for(const n of t){const t=F(n)
for(const e of t?R(t):[V(n)]){const t=k(e)
if(g(t))return t
r+=t}}return r},LEFT:t=>x(t,1),RIGHT:t=>x(t,0),LEN:t=>{if(!L(t,1,1))return i
const r=k(V(t[0]))
return g(r)?r:r.length},DATE:t=>{if(!L(t,3,3))return i
const r=[]
for(const n of t){const t=f(y(V(n)))
if(g(t))return t
r.push(t)}const[n,e,o]=r
if(1900>n||n>9999)return d
const c=12*n+e-1,s=u(c/12),l=U(s,c-12*s+1,1)+o-1-b
return 61>l||l>w?d:l},YEAR:t=>O(t,0),MONTH:t=>O(t,1),DAY:t=>O(t,2)}
function V(t){switch(t.k){case 0:return t.v
case 1:return o(t.c,t.r)
case 2:return i
case 4:return p
case 6:{const r=V(t.a)
if("+"==t.o)return r
const n=y(r)
return g(n)?n:0==n?0:-n}case 7:{const r=y(V(t.a))
return g(r)?r:r/100}case 3:{const r=P[t.n]
return r&&Object.hasOwn(P,t.n)?r(t.g):p}case 5:return((t,r,n)=>{if("&"==t){const t=k(r)
if(g(t))return t
const e=k(n)
return g(e)?e:t+e}if("="==t||"<>"==t||"<"==t||">"==t||"<="==t||">="==t){if(g(r))return r
if(g(n))return n
const e=N(r,n)
return"="==t?0==e:"<>"==t?0!=e:"<"==t?0>e:">"==t?e>0:"<="==t?0>=e:e>=0}const e=y(r)
if(g(e))return e
const o=y(n)
if(g(o))return o
if("+"==t)return A(e+o)
if("-"==t)return A(e-o)
if("*"==t)return A(e*o)
if("/"==t)return 0==o?l:A(e/o)
if(0==e&&0==o)return d
if(0==e&&0>o)return l
const c=Math.pow(e,o)
return isNaN(c)?d:A(c)})(t.o,V(t.a),V(t.b))}throw 0}return t=>{const{c:r,r:n}=E(t)
return o(r,n)}}function T(t){return g(t)?t:"boolean"==typeof t?t?"TRUE":"FALSE":"string"==typeof t?JSON.stringify(t):null===t?"0":(0==t?0:t)+""}for(const u of r(c).sort()){const r=k(n(o(c,u,"workbook.txt"),"utf8")),f=v(r)
t(o(s,u),{recursive:!0}),e(o(s,u,"values.txt"),r.filter(t=>"="==t.s[0]).map(t=>t.f+"\t"+T(f(t.f))+"\n").join(""))}