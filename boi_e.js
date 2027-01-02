(function(root,factory){ if(typeof module==='object'&&module.exports) module.exports=factory(); else root.PokeEngine=factory(); })(typeof self!=='undefined'?self:this,function(){
'use strict';
const HARD=[2,3,6,8,12,14,20,31,67,123,131], I=Math.trunc, F=Math.floor, NA=216;
const SEL={"1":["S"],"2":["S"],"5":["T"],"8":["E","r",4,null,"back"],"27":["F"],"158":["A","all",9,"samerow"],"6":["E","q6",1],"7":["E","q7",1],"9":["E","hp",1],"10":["E","all",9],"11":["E","r",3],"13":["A","r",1],"14":["E","all",9,"front"],"15":["E","all",9,"back"],"17":["A","hp%",1],"18":["E","all",9,"half"],"19":["E","atk",1],"20":["E","r",3,null,"front"],"21":["E","r",4],"22":["E","r",1],"23":["D","r",1],"24":["A","all",9],"25":["A","hp%",3],"26":["E","r",4,null,"t4"],"28":["X","all",12,"race1"],"29":["E","hp",2],"30":["A","atk",1],"31":["E","r",1,null,"dps"],"32":["E","r",1,null,"t11_7"],"33":["E","r",1,"front"],"34":["E","r",1,null,"t10"],"35":["E","def",1],"36":["A","atk",3],"37":["X","all",12,"race2"],"38":["E","all",9,"bigrow"],"41":["A","atk",2],"42":["E","all",9,"bighalf"],"43":["A","hp%",1,"notme"],"44":["X","all",12,"race3"],"45":["A","all",9,"front"],"46":["A","all",9,"myhalf"],"49":["E","r",2],"50":["E","atk",2],"51":["X","all",12,"race4"],"54":["A","all",9,"notme"],"56":["A","all",9,"c169"],"57":["E","all",9,"c170"],"58":["A","r",3],"59":["A","all",9,"dps"],"60":["A","all",9,"sup"],"62":["E","r",3,null,"back"],"63":["E","all",9,"t3"],"64":["E","hp",3],"66":["AS","atk",1],"68":["A","hp%",2],"69":["A","crit",1],"70":["A","r",4],"71":["E","atk",3],"72":["A","all",9],"73":["E","r",4,null,"front"],"80":["A","atk",4],"101":["E","atk",4],"105":["E","r",2,null,"front"],"113":["X","all",12,"races35"],"114":["X","all",12,"races26"],"115":["X","all",12,"races56"],"116":["X","all",12,"races1234"],"117":["E","def",2],"126":["A","hp",4],"135":["A","r",3,"dps"],"136":["A","all",9,"ctrl"],"137":["A","all",4,"slow"],"138":["A","hp",2,"back"],"143":["E","dr",1],"144":["E","dr",1],"145":["A","all",9,"#61511"],"146":["A","all",9,"#52511"],"151":["A","all",9,"#71501"],"152":["A","all",9,"#72502"],"153":["A","def",1],"155":["A","hp",3],"120":["E","hp",3],"154":["E","hp",1,"half"],"156":["X","all",12,"race5"],"157":["X","all",12,"mycfg"],"159":["X","all",12,"race6"],"160":["X","all",12,"mycfg"],"163":["E","r",1,"nomark"],"164":["E","all",9,"other"],"165":["A","a111",1],"166":["E","r",4,null,"dps"],"167":["A","r",1],"168":["A","r",1],"169":["E","all",9],"74":["E","all",9,"#13505"],"79":["A","r",2],"130":["E","r",1],"131":["A","all",9,"c670"],"132":["A","hp",1],"133":["E","all",9,"c671"],"139":["E","all",9,"h14"],"140":["A","all",9,"h14"],"141":["E","all",9,"h23"],"142":["A","all",9,"h23"],"147":["E","r",3,"t4"],"148":["A","all",9,"spdlow"],"149":["E","a123",2],"150":["E","a124",2],"55":["E","r",5],"75":["A","hp%",2],"76":["A","hp%",3],"81":["A","hp%",4],"90":["DB","r",1],"91":["A","atk",1,"notme"],"102":["E","atk",5],"104":["A","r",5],"106":["A","atk",2,"notme"],"170":["W"],"171":["E","hp%max",1],"172":["A","spdmin",1,"notme"],"173":["E","all",9,"x"],"901":["D","r",1,"less"],"95":["E","crit",1],"97":["E","crit",3],"98":["E","crit",4],"99":["A","atk",5],"100":["A","hp%",5],"82":["A","spd",1],"94":["E","spdmin",1],"96":["E","crit",2],"103":["D","all",12],"4":["C"],"12":["E","r",1,null,"back"],"39":["E","spd",1],"40":["E","def",1],"47":["AS","hp",1],"48":["E","spd",3],"52":["A","all",9,"raceN5"],"53":["A","all",9,"back"],"61":["A","atk",2],"77":["E","r",1,null,"t12"],"119":["A","all",9,"race6"]};
const ne=a=>a&&a.length>0;
class Rng{ constructor(s){this.a=s>>>0;} next(){ this.a=(this.a+0x6D2B79F5)>>>0; let t=this.a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; } }
// ---------- данные и язык скриптов
function parse(s){
  const out={mode:null,k:0,glob:[],groups:[]}; if(!s||s==='null') return out;
  let cur=null,depth=0; const nw=()=>{const g={trig:[],sel:0,ops:[],w:0}; out.groups.push(g); return g;};
  const R=/(&&|&|\$|#|\?@|\?|@|\^|~)(\d+)(?:_(\d+))?|(\()|(\))/g; let m;
  while((m=R.exec(s))){
    const k=m[1]; if(m[4]){cur=nw();depth++;continue;} if(m[5]){cur=null;depth--;continue;}
    const n=+m[2];
    if(k==='^'||k==='~'){out.mode=k;out.k=n;continue;}
    if(k==='&&'){out.glob.push(n);continue;}
    if(cur===null) cur=nw();
    if(k==='&') cur.trig.push(n); else if(k==='$') cur.sel=n;
    else{ let a=m[3]?+m[3]:0; if(out.mode==='~'&&k==='#'&&m[3]){cur.w=a;a=0;} cur.ops.push([k==='#'?'E':'B',n,a]); }
  }
  for(const g of out.groups){g.E=g.ops.filter(o=>o[0]==='E').map(o=>o[1]);g.B=g.ops.filter(o=>o[0]==='B').map(o=>[o[1],o[2]]);} // заранее: удары и статусы
  return out;
}
function load(J){
  const D={J}; const un=t=>{const M=new Map(); for(const r of J[t].rows){const o={}; J[t].cols.forEach((c,i)=>{o[c]=r[i];}); M.set(o.id,o);} return M;};
  for(const t of ['SK','TR','BU','EF','HERO','MEGA']) D[t]=un(t);
  D.TQ=J.TQ; D.RR=J.RR; D.SKG=new Map();
  for(const x of D.SK.values()){ if(!D.SKG.has(x.GroupID)) D.SKG.set(x.GroupID,new Map()); D.SKG.get(x.GroupID).set(x.Level,x.id); }
  D.pc=new Map(); D.et=new Map(); D.ti=new Map(); D.bt=new Map(); D.ec=new Map(); return D;
}
function script(D,s){ let r=D.pc.get(s); if(r===undefined){r=parse(s);D.pc.set(s,r);} return r; }
class Unit{ constructor(b,d,side){
  const D=b.D; this.id=d.id;this.side=side;this.cfg=d.cfg;this.pos=d.pos;this.lv=d.lv;this.star=d.star||0;
  this.base=new Array(NA).fill(0.5).fill(0); for(const k in d.attrs) if(+k<NA) this.base[+k]=d.attrs[k];
  this.maxhp=d.maxhp||this.base[42]; this.mh0=this.maxhp; this.hp=d.hp!==undefined?d.hp:this.maxhp; this.skills=d.skills.slice();
  const h=D.HERO.get(this.cfg)||{}; this.race=h.HeroRace||0; this.htype=h.HeroType||0;
  const m=d.mega||0; this.el=(D.MEGA.has(m)?D.MEGA.get(m).u_HeroElement:h.u_HeroElement)||[];
  for(const s of this.skills){const S=D.SK.get(s); if(S&&S.GroupID>=601&&S.GroupID<=618&&String(S.s_Name).startsWith('Тераллизация')) this.el=[S.GroupID-600];} // тера заменяет типы
  this.buffs=new Map();this.frozen=[];this.dead=false;this.field=false;this.acted=false;this.cnt={};this.cocoon=0;this.reserve=!!d.reserve;this.tmp=[];this.s1=null;this.sw=null;this.vb=1;this.bver=0;this.bt=new Uint8Array(64);this.acl=null;this.acm=0;this.va=1;this.vt=1;this.vs=1;this.aver=0;this.aval=null;this.sver=0;this.sval=false;this.tver=0;this.tix=new Array(130).fill(null);this.tsw=null;this.ts1=null;this.swk='';this.swc=null;this.pl={};this.did=[0,0,0]; } }
class Ctx{ constructor(u,sk,tgt,atk){this.u=u||null;this.sk=sk||null;this.tgt=tgt||null;this.atk=atk||null;this.dmg=0;this.dmg0=0;this.hits=[];this.eff=null;this.chain=0;this.hs=null;this.excl=[];this.ord=0;this.n=1;this.got=null;} }
const over1=(T,k)=>T.u_OverValue.some(o=>o.length===1&&o[0]===k);
function ssort(L,key){ const V=L.map((x,i)=>[key(x),i,x]); V.sort((p,q)=>p[0]<q[0]?-1:p[0]>q[0]?1:p[1]-q[1]); return V.map(t=>t[2]); }
function touch(u,x){ u.vb++; if(x.v.length) u.va++; if(x.k.any||x.k.t[44]) u.vt++; if(x.c===851||x.c===5250333) u.vs++; }
const pairs=o=>{const r=[];for(const k in o) r.push(+k,o[k]);return r;};
function allv(u){ u.vb++;u.va++;u.vt++;u.vs++; }
class Battle{
  constructor(D,atk,df,seed=1,maxround=20,trainers=[[],[]],balls=null){
    this.D=D;this.rng=new Rng(seed);this.maxround=maxround;this.round=0;this.uid=0;this.log=[];this.trace=true;this.depth=0;
    this.units=atk.map(d=>new Unit(this,d,0)).concat(df.map(d=>new Unit(this,d,1)));
    this.wait=this.units.filter(u=>u.reserve);this.units=this.units.filter(u=>!u.reserve);
    const f=new Unit(this,{id:0,cfg:0,pos:0,lv:0,attrs:{},skills:[],hp:1,maxhp:1},2);f.field=true;this.field=f;
    this.tr=[0,1].map(sd=>{const t=new Unit(this,{id:-1-sd,cfg:0,pos:0,lv:0,attrs:{},skills:trainers[sd],hp:1,maxhp:1},sd);t.field=true;return t;});
    this.bl=(balls||[]).map((x,sd)=>{const t=new Unit(this,{id:-3-sd,cfg:0,pos:0,lv:0,attrs:x.attrs,skills:x.skills},sd);t.field=true;return t;});
    this.unk={};this.cur=null;this.balance=9;this.balbuf=1112005;this.gone=[];this.tell=null;this.spd0={};this.ovr=0;this.k2=0;
  }
  everyone(){return this.units.concat(this.wait,this.gone);}
  note(k){this.unk[k]=(this.unk[k]||0)+1;}
  ev(){if(this.trace)this.log.push(Array.prototype.slice.call(arguments));}
  rnd(){return this.rng.next();}
  alive(s){return this.units.filter(u=>u.side===s&&!u.dead);}
  allb(){return this.units.concat([this.field],this.tr);}
  // ---------- характеристики
  cond(u,x){
    const c=x.T.u_ExecuteCondition; if(!ne(c)) return true;
    if(c[0]===1){const h=u.hp*100,m=c[1]*u.maxhp; return c[2]===0?h>=m:h<=m;}
    if(c[0]===2) return this.round>x.rnd;
    if(c[0]===3){for(const z of this.field.buffs.values()) if(c.indexOf(z.c,1)>0) return true; return false;}
    if(c[0]===4){for(const z of u.buffs.values()) if(z.T.Type===c[1]) return true; return false;}
    return true;
  }
  sealed(u){if(u.sver!==u.vs){u.sver=u.vs;u.sval=this.sealed0(u);}return u.sval;}
  sealed0(u){for(const x of u.buffs.values()) if(x.c===851||x.c===5250333) return true; return false;}
  comp(T){
    let k=T._k; if(k) return k; const s=T.s_Script,E=[]; if(s){const G=script(this.D,s).groups; if(G.length) for(const [q,i] of G[0].ops) if(q==='E'&&this.D.EF.has(i)) E.push(this.D.EF.get(i));}
    const t=new Uint8Array(64); for(const e of E) if(e.Type<64) t[e.Type]=1; T._k=k={E,t,only9:E.length>0&&E.every(e=>e.Type===9),tl:pairs(this.bytype(s)),any:this.tids(s).length>0,o:T.u_OverValue.length>0,c:ne(T.u_ExecuteCondition)}; return k;
  }
  attr(u){
    let m=0; if(u.aver===u.va){ const C=u.acl; if(C===null) return u.aval; for(let i=0;i<C.length;i++) if(this.cond(u,C[i])) m|=1<<i; if(m===u.acm&&C.length<31) return u.aval; }
    const a=u.base.slice(), B=u.base; let C=null; m=0; // набор статусов сменился или переключилось условие
    for(const x of u.buffs.values()){ if(!x.v.length||!x.on) continue; if(x.k.c){(C=C||[]).push(x); if(!this.cond(u,x)) continue; m|=1<<(C.length-1);} const v=x.v; for(let j=0;j<v.length;j++) a[v[j][0]]+=v[j][1]; }
    for(let i=2;i<8;i++) a[40+i]=I(B[40+i]*(10000+a[30+i]-B[30+i])/10000+a[20+i]-B[20+i]);
    u.aver=u.va;u.aval=a;u.acl=C;u.acm=m; return a;
  }
  types(u){ const t=u.bt; if(u.bver!==u.vb){u.bver=u.vb;t.fill(0);for(const x of u.buffs.values()){const E=x.k.E;for(let i=0;i<E.length;i++)if(E[i].Type<64)t[E[i].Type]=1;}} return t; }
  has(u,T){if(!this.types(u)[T]) return null; for(const x of u.buffs.values()) if(x.on&&x.k.t[T]&&this.cond(u,x)) return x; return null;}
  ef_of(x,T){for(const e of x.k.E) if(e.Type===T) return e; return null;}
  hastype(u,t){let n=0; for(const x of u.buffs.values()) if(x.T.Type===t) n++; return n;}
  hascfg(u,c){let n=0; for(const x of u.buffs.values()) if(x.c===c) n++; return n;}
  // ---------- значения эффектов
  val(v,src,tgt,ctx){
    if(!ne(v)) return 0; const w=v[0]===1?src:tgt; if(!w) return 0;
    const k=v[1], m=v.length>3?v[3]/1e4:0;
    if(k===1){ const t=v[2]; if(t===1) return w.hp*m; if(t===42) return w.maxhp*m; if(t===2) return w.mh0*m; if(t>=3&&t<=7) return w.base[t+40]*m; return this.attr(w)[t]*m; }
    if(k===3) return (ctx?ctx.dmg:0)*m;
    if(k===5) return v[2]*m;
    if(k===6) return (w.maxhp-w.hp)*m;
    if(k===8){let s=0; for(const x of w.buffs.values()) if(x.on) for(const i in x.sh) s+=x.sh[i]; return s*m;}
    if(k===9) return w.star||0;
    if(k===10) return w.cocoon*m;
    this.note('ParamVal вид '+k); return 0;
  }
  amount(E,src,tgt,ctx){
    const x=this.val(E.u_ParamVal1,src,tgt,ctx), y=this.val(E.u_ParamVal2,src,tgt,ctx), o=E.ParamOper;
    if(o===0) return x+E.FixedValue; if(o===1) return x+y; if(o===3) return Math.min(x,y); if(o===4) return Math.max(x,y); if(o===6) return x*y; if(o===7) return Math.min(x/Math.max(1,ctx?ctx.n:1),y); if(o===8) return x+this.rnd()*(y-x);
    this.note('ParamOper '+o); return x;
  }
  // ---------- выбор целей
  atkv(u){const a=this.attr(u); return Math.max(a[43],a[44]);}
  half(p){return p===1||p===2||p===5||p===6?0:1;}
  filt(f,u,L){
    if(!f) return L; let r;
    const hc=x=>HARD.some(t=>this.hastype(x,t));
    if(f==='front'){r=L.filter(x=>x.pos<=4);return r.length?r:L;}
    if(f==='back'){r=L.filter(x=>x.pos>4);return r.length?r:L;}
    if(f==='half'){const h=this.half(u.pos);r=L.filter(x=>this.half(x.pos)===h);return r.length?r:L;}
    if(f==='other'){const h=this.half(u.pos),h2=L.some(x=>this.half(x.pos)===h)?h:1-h;return L.filter(x=>this.half(x.pos)!==h2);}
    if(f==='myhalf'){const h=this.half(u.pos);return L.filter(x=>this.half(x.pos)===h);}
    if(f==='bigrow'){const A=L.filter(x=>x.pos<=4),B=L.filter(x=>x.pos>4);return A.length>=B.length?A:B;}
    if(f==='bighalf'){const h=this.half(u.pos),A=L.filter(x=>this.half(x.pos)===h),B=L.filter(x=>this.half(x.pos)!==h);return A.length>=B.length?A:B;}
    if(f==='raceN5') return L.filter(x=>x!==u&&x.race===5);
    if(f.slice(0,5)==='races') return L.filter(x=>f.slice(5).includes(String(x.race)));
    if(f.slice(0,4)==='race') return L.filter(x=>x.race===+f.slice(4));
    if(f==='notme') return L.filter(x=>x!==u);
    if(f==='dps') return L.filter(x=>x.htype===1||x.htype===2);
    if(f==='sup'||f==='t34') return L.filter(x=>x.htype===3||x.htype===4);
    if(f==='h14'||f==='h23') return L.filter(x=>f.slice(1).includes(String(x.htype)));
    if(f==='less') return this.alive(u.side).length<this.alive(1-u.side).length?L:[];
    if(f==='spdlow'){const s=this.attr(u)[47];return L.filter(x=>this.attr(x)[47]<s);}
    if(f==='balance') return L.filter(x=>x.htype===1||x.htype===3);
    if(f==='ctrl') return L.filter(hc);
    if(f==='slow'){const s=this.attr(u)[47];return L.filter(x=>this.attr(x)[47]<s&&hc(x));}
    if(f[0]==='#') return L.filter(x=>x.cfg===+f.slice(1));
    if(f==='mycfg') return L.filter(x=>x.cfg===u.cfg);
    if(f==='samerow') return L.filter(x=>(x.pos<=4)===(u.pos<=4));
    if(f==='nomark') return L.filter(x=>!this.hascfg(x,850));
    if(f==='x') return [];
    if(f[0]==='c') return L.filter(x=>this.hascfg(x,+f.slice(1))>0);
    if(f[0]==='t') return L.filter(x=>f.slice(1).split('_').some(t=>this.hastype(x,+t)));
    return L;
  }
  pool(p,u){
    if(p==='E') return this.units.filter(x=>x.side!==u.side&&!x.dead);
    if(p==='A'||p==='AS') return this.units.filter(x=>x.side===u.side&&!x.dead);
    if(p==='X') return this.units.filter(x=>!x.dead);
    if(p==='DB') return this.units.filter(x=>x.side===u.side&&x.dead);
    if(p==='D') return this.units.filter(x=>x.side===u.side&&x.dead&&!this.has(x,17));
    return [];
  }
  shuffle(L){L=L.slice();for(let i=L.length-1;i>0;i--){const j=F(this.rnd()*(i+1));const t=L[i];L[i]=L[j];L[j]=t;}return L;}
  cands(n,u,ctx,op){
    let s=SEL[n]; if(!s){this.note('выбор $'+n);s=['E','r',1];}
    if(s[0]==='S') return [[[u]],1,false];
    if(s[0]==='C') return [[ctx.atk&&!ctx.atk.dead?[ctx.atk]:[]],1,false];
    if(s[0]==='W') return [[[this.tr[u.side]]],1,false];
    if(s[0]==='F') return [[[this.field]],1,false];
    if(s[0]==='T') return [[ctx.tgt&&!ctx.tgt.dead?[ctx.tgt]:[]],1,false];
    let L=this.filt(s.length>3?s[3]:null,u,this.pool(s[0],u)); const k=s[1],cnt=s[2];
    if(s[0]==='E'&&ctx.sk&&op&&op[0]==='E'){
      let M=this.pool('E',u).filter(x=>this.has(x,38)&&!this.has(x,58));
      if(M.length){
        M=M.slice(0,cnt); const all=Math.max(1,L.length); L=L.filter(x=>!M.includes(x));
        if(k==='all'){ if(L.length+M.length>=this.pool('E',u).length) return [[M.concat(L)],cnt,false]; return [[M,L],all,true]; }
        if(k==='r') return [[M,L],cnt,true];
        return [[M.concat(this.pysl(this.sorted(k,L,u),cnt-M.length))],cnt,false];
      }
    }
    if(k==='all') return [[L],cnt,false];
    if(k==='r'){
      if(s.length>4){let P=this.filt(s[4],u,L);P=P.length<L.length?P:L;return [[P,L.filter(x=>!P.includes(x))],cnt,true];}
      return [[L],cnt,true];
    }
    L=this.sorted(k,s[0]!=='AS'?L:L.filter(x=>x!==u),u).slice(0,cnt);
    if(s[0]==='AS') L=[u].concat(L);
    return [[L],cnt+(s[0]==='AS'?1:0),false];
  }
  pysl(L,n){return L.slice(0,n);}
  sorted(k,L,u){
    if(k==='q6'||k==='q7'){const Q=this.D.TQ[k==='q6'?6:7][(u.pos||1)-1];return ssort(L,x=>Q.indexOf(x.pos));}
    let key; if(k==='hp') key=x=>x.hp; else if(k==='hp%max') key=x=>-x.hp/x.maxhp; else if(k==='spdmin') key=x=>this.attr(x)[47]; else if(k==='hp%') key=x=>x.hp/x.maxhp; else if(k==='atk') key=x=>-this.atkv(x);
    else if(k==='spd') key=x=>-this.attr(x)[47]; else if(k==='def') key=x=>this.attr(x)[45]; else if(k==='crit') key=x=>-this.attr(x)[103]; else if(/^a\d+$/.test(k)) key=x=>-this.attr(x)[+k.slice(1)]; else if(k==='dr') key=x=>this.attr(x)[112]; else return L;
    return ssort(L,key);
  }
  select(n,u,ctx,op){
    const [G,cnt,r]=this.cands(n,u,ctx,op); if(!r) return G[0].slice();
    let out=[]; for(const g of G){ if(out.length>=cnt) break; out=out.concat(this.shuffle(g).slice(0,cnt-out.length)); } return out;
  }
  // ---------- статусы
  add(u,c,by,ctx,free=false,ondead=false){
    const T=this.D.BU.get(c); if(!T||(u.dead&&!free&&!ondead)) return null;
    const fl=T.Flag,ty=T.Type;
    if(!free&&(ty||fl)&&(this.types(u)[25]||this.types(u)[26])) for(const x of u.buffs.values()){
      if(!x.on||!(x.k.t[25]||x.k.t[26])) continue;
      for(const e of x.k.E){
        if(e.Type===25&&ty&&e.u_Params.indexOf(ty,1)>0&&this.cond(u,x)){this.ev('imm',u.id,c);return null;}
        if(e.Type===26&&e.u_Params.indexOf(fl,1)>0&&this.cond(u,x)&&ty){this.ev('imm',u.id,c);if(over1(x.T,13))this.rem(u,x);return null;}
      }
    }
    const ct=T.CoexistType;
    if(ct===7){if(this.hascfg(u,c)>=T.CoexistValue) return null;}
    else if(ct===1){if(this.hascfg(u,c)) for(const x of [...u.buffs.values()]) if(x.c===c) this.rem(u,x,'repl');}
    else if(ct===3){for(const x of [...u.buffs.values()]) if((ty&&x.T.Type===ty)||x.c===c) this.rem(u,x,'repl');}
    this.uid++; const x={uid:this.uid,c,T,by:by||null,v:[],sh:{},left:T.LastTime,rnd:this.round,cnt:{},on:true,k:this.comp(T)};
    this.init(u,x,by,ctx||null); touch(u,x),u.buffs.set(x.uid,x);
    if(x.on&&this.sealed(u)&&T.FrozenType===2){x.on=false;allv(u);}
    this.ev('add',u.id,c,x.uid,by?by.id:null);
    if(!free) this.on_add(u,x);
    return x;
  }
  init(u,x,by,ctx){
    for(const e of x.k.E){
      const t=e.Type;
      if(t===7||t===8){const v=ne(e.u_ParamVal1)?I(this.amount(e,by,u,ctx)):e.FixedValue; x.v.push([e.u_Params[0],t===7?v:-v]); if(e.u_Params[0]===32) this.newmax(u,x);}
      else if(t===9)x.sh[e.id]=I(this.amount(e,by,u,ctx)); // «Щит» (117) размер не меняет (по записям)
      else if(t===59) x.sh[e.id]=I(this.amount(e,by,u,ctx));
      else if(t===51||t===53) x.sh[e.id]=I(this.amount(e,by,u,ctx));
      else if(t===15){
        const p=e.u_Params,v=ne(e.u_ParamVal1)?I(this.amount(e,by,u,ctx)):e.FixedValue; x.v.push([p[0],-v]);
        if(by){ const key=by.buffs.size*-100000-x.uid;
          by.va++,by.buffs.set(key,{uid:key,c:x.c,T:Object.assign({},x.T,{s_Script:'#9999',u_ExecuteCondition:[],u_OverValue:[],Type:0}),by,v:[[p[1],I(v*p[3]/10000)]],sh:{},left:99,rnd:this.round,cnt:{},on:true,k:NOK});
          x.cnt.steal=by; x.cnt.sk=(x.cnt.sk||[]).concat([key]); }
      }
    }
  }
  newmax(u,x){ let p=0; for(const y of [...u.buffs.values(),x]) for(const [k,v] of y.v) if(k===32) p+=v; const m=I(u.base[42]*(10000+p)/10000); u.hp+=m-u.maxhp; u.maxhp=m; }
  rem(u,x,why='gone'){
    if(!u.buffs.has(x.uid)) return; touch(u,x),u.buffs.delete(x.uid);
    if(x.cnt.steal) for(const k of x.cnt.sk) x.cnt.steal.va++,x.cnt.steal.buffs.delete(k);
    this.ev('rem',u.id,x.c,x.uid,why);
    if((x.c===851||x.c===5250333)&&!this.sealed(u)){allv(u);for(const y of u.buffs.values()) y.on=true;}
    if((why==='gone'||why==='death')&&x.k.t[33]) this.endsplit(u,x);
    if(why!=='death') this.on_rem(u,x,why);
  }
  relm(p,w,u,x){const rel=w===u?0:w.side===u.side?1:2; return (p[1]===rel||(p[1]===1&&rel===0))&&(p[2]===0&&x.c===p[3]||p[2]===1&&x.T.Type===p[3]);}
  on_add(u,x){
    if(x.c===851||x.c===5250333) allv(u); if(x.c===851||x.c===5250333) for(const y of u.buffs.values()) if(y.T.FrozenType===2) y.on=false;
    if(u.field) return;
    const Z=this.byspeed(); for(let j=0;j<Z.length;j++){const w=Z[j],H=this.trigs(w,31); if(H!==NONE) for(const [t,s,z] of H) if(this.relm(t.u_Type,w,u,x)) this.fire(w,t,s,z,new Ctx(w,null,u,x.by));}
  }
  on_rem(u,x,why){
    const k=why==='repl'?3:why==='expire'?4:0;
    const Z=this.byspeed(); for(let j=0;j<Z.length;j++){const w=Z[j],H=this.trigs(w,32); if(H!==NONE) for(const [t,s,z] of H){const p=t.u_Type; if(this.relm(p,w,u,x)&&(p[4]===0||p[4]===k)) this.fire(w,t,s,z,new Ctx(w,null,u,x.by));}}
  }
  // ---------- триггеры
  index(u){
    const m=u.tix; m.fill(null); u.tver=u.vt; u.tsw=u.sw?Object.assign({},u.sw):null;
    for(const x of u.buffs.values()) if(x.on&&x.k.t[44]) for(const e of x.k.E) if(e.Type===44) (u.tsw=u.tsw||{})[e.u_Params[0]]=e.u_Params[1];
    const key=u.tsw?JSON.stringify(u.tsw):''; if(key!==u.swk){u.swk=key;u.swc=new Map();u.ts1=null;}
    for(const x of u.buffs.values()) if(x.on&&x.k.any){const B=u.tsw?pairs(this.swtype(u,x.T.s_Script)):x.k.tl; for(let j=0;j<B.length;j+=2){const ty=B[j]; if(m[ty]) m[ty].push(x,B[j+1]); else m[ty]=[x,B[j+1]];}}
  }
  swtype(u,s){ let r=u.swc.get(s); if(r===undefined){r={}; for(let i of this.tids(s)){if(u.tsw[i]!==undefined)i=u.tsw[i]; const t=this.D.TR.get(i); if(t)(r[t.u_Type[0]]=r[t.u_Type[0]]||[]).push(t);} u.swc.set(s,r);} return r; }
  trigs(u,ty){
    if(u.field&&!u.tmp.length) return NONE; if(u.tver!==u.vt) this.index(u);
    const m=u.tix[ty],s=(u.ts1||this.skidx(u))[ty]; if(!m&&!s&&!u.tmp.length) return NONE; let out=NONE;
    if(m) for(let i=0;i<m.length;i+=2){const x=m[i]; if(x.k.c&&!this.cond(u,x)) continue; if(out===NONE) out=[]; for(const t of m[i+1]) out.push([t,x.cnt,x.by||u]);}
    if(s) for(let i=0;i<s.length;i+=2){ if(s[i]&&this.sealed(u)) continue; if(out===NONE) out=[]; for(const t of s[i+1]) out.push([t,u.cnt,u]); }
    for(let i of u.tmp){if(u.tsw&&u.tsw[i]!==undefined)i=u.tsw[i]; const t=this.D.TR.get(i); if(t&&t.u_Type[0]===ty){if(out===NONE) out=[]; out.push([t,u.cnt,u]);}}
    return out;
  }
  skidx(u){ const r=u.ts1=[]; for(const S of this.s1(u)){const B=u.tsw?this.swtype(u,S.s_Script1):this.bytype(S.s_Script1); for(const ty in B) (r[ty]=r[ty]||[]).push(S.Type===4,B[ty]);} return r; }
  s1(u){ if(u.s1===null) u.s1=u.skills.map(s=>this.D.SK.get(s)).filter(S=>S&&S.s_Script1); return u.s1; }
  bytype(s){ let r=this.D.bt.get(s); if(r===undefined){r={}; for(const i of this.tids(s)){const t=this.D.TR.get(i); if(t)(r[t.u_Type[0]]=r[t.u_Type[0]]||[]).push(t);} this.D.bt.set(s,r);} return r; }
  tids(s){ let r=this.D.ti.get(s); if(r===undefined){r=[]; if(s&&s.includes('&')) for(const g of script(this.D,s).groups) r.push(...g.trig); this.D.ti.set(s,r);} return r; }
  pcond(u,t,ctx){
    const P=t.ParamType,v=t.u_ParamValue; if(!P) return true;
    const w=ne(v)?({1:u,3:ctx.atk,4:ctx.tgt,5:this.field})[v[0]]||null:null;
    if([1,2,3,4,8,9,10,11,13,17].includes(P)&&!w) return false;
    if(P===1) return this.hascfg(w,v[1])>0;
    if(P===2||P===9){let y=false; for(let i=1;i<v.length;i++) if(this.hastype(w,v[i])) y=true; return P===2?y:!y;}
    if(P===23){const z=ctx.tgt; return !!z&&(v[2]===0?u.hp*z.maxhp>=z.hp*u.maxhp:u.hp*z.maxhp<z.hp*u.maxhp);}
    if(P===901) return this.alive(u.side).length>=this.alive(1-u.side).length;
    if(P===3) return w.htype===v[1];
    if(P===4) return w.race===v[1];
    if(P===7){ if(!ctx.tgt) return false; const x=v[2]===1?u.hp:this.attr(u)[v[2]],y=v[2]===1?ctx.tgt.hp:this.attr(ctx.tgt)[v[2]]; return v[3]===0?x>y:x<=y; }
    if(P===8) return this.hascfg(w,v[1])===0;
    if(P===10){const n=this.hascfg(w,v[1]);return v[3]===0?n>=v[2]:n<=v[2];}
    if(P===11){const z=w.hp*100,m=v[1]*w.maxhp;return v[2]===0?z>=m:z<=m;}
    if(P===14){const m=this.attr(u)[v[1]];return this.alive(u.side).every(x=>this.attr(x)[v[1]]<=m);}
    if(P===13) return this.hascfg(this.field,v[1])>0;
    if(P===15) return v[2]===0?ctx.chain>=v[1]:ctx.chain<v[1];
    if(P===16) return (u.pos<=4)===(v[1]===0);
    if(P===17){let n=0;for(const x of w.buffs.values()) if(x.T.Flag===v[1]) n++;return n>=v[2];}
    if(P===18){const s=this.choose(u,true);return !!s&&s.Type===3&&this.round===v[1];}
    if(P===19){const n=this.alive(v[1]===0?u.side:1-u.side).length;return v[3]===0?n>=v[2]:n<=v[2];}
    if(P===20||P===22){
      let L,pc,o; if(P===20){const sd=v[1]===1?u.side:1-u.side;L=this.units.filter(x=>x.side===sd);pc=v[2];o=v[3];}
      else{L=this.units.filter(x=>x.side===u.side&&this.half(x.pos)===this.half(u.pos));pc=v[1];o=v[2];}
      let h=0,m=0;for(const x of L){if(!x.dead)h+=x.hp;m+=x.maxhp;} h*=100;m*=pc; return o===0?h>=m:h<m;
    }
    this.note('ParamType '+P);return false;
  }
  limit(t,cnt,test){
    let c=cnt[t.id]; if(!c) c=cnt[t.id]=[this.round,0,0]; if(c[0]!==this.round){c[0]=this.round;c[1]=0;}
    const L=t.u_TriggerLimit; if(c[1]>=L[0]||(L[1]<99&&c[2]>=L[1])) return false; if(!test){c[1]++;c[2]++;} return true;
  }
  odds(u,t,ctx){
    let p=t.Odds*100;
    if(t.Sign&&this.types(u)[36]) for(const x of u.buffs.values()) if(x.on&&x.k.t[36]) for(const e of x.k.E) if(e.Type===36&&e.u_Params[0]===t.Sign) p+=e.u_Params[2]*100;
    if(t.OddsType===1&&ctx.tgt&&ctx.tgt.side!==u.side) p=p*(10000+this.attr(u)[109]-this.attr(ctx.tgt)[110])/10000;
    else if(t.OddsType===1) p=p*(10000+this.attr(u)[109])/10000;
    else if(this.k2&&u===this.cur&&ctx.tgt&&ctx.tgt.side!==u.side) p*=0.5;
    return p;
  }
  fire(u,t,cnt,src,ctx){
    if(t.Dead&&u.dead) return false; if(!this.limit(t,cnt,true)) return false;
    if(ctx.tgt&&ctx.tgt.dead&&t.TargetType===4&&!t.TargetDead) return false;
    if(!this.pcond(u,t,ctx)) return false; if(this.depth>12){this.note('глубина цепочки');return false;}
    const p=this.odds(u,t,ctx); if((t.Odds<100||t.OddsType===1)&&!(this.rnd()*10000<p)) return false;
    this.limit(t,cnt,false);
    const T=({1:u,3:ctx.atk,4:ctx.tgt})[t.TargetType]||null;
    this.depth++; this.run(t._p||(t._p=script(this.D,t.s_Script)),u,ctx,T,t,null,src); this.depth--; return true;
  }
  fireall(u,ty,ctx,test,one=true){ const H=this.trigs(u,ty); if(H===NONE) return 0; let n=0; for(const [t,s,z] of H) if((!test||test(t.u_Type))&&(one||t.TargetType||t.s_Script.includes('$5'))) n+=this.fire(u,t,s,z,ctx)?1:0; return n; }
  // ---------- исполнение скрипта
  run(S,u,ctx,T,trig,skill,src){
    src=src||u; let G=S.groups;
    if(S.mode==='^'){ const g=G.find(g=>this.cands(g.sel,u,ctx)[0].some(l=>l.length)); G=g?[g]:[]; }
    else if(S.mode==='~'){ let w=0; for(const g of G) w+=g.w; let r=this.rnd()*w,k=0; for(let j=0;j<G.length;j++){r-=G[j].w;if(r<0){k=j;break;}} G=[G[k]]; }
    for(const g of G){
      const old=u.tmp; if(skill&&g.trig.length) u.tmp=u.tmp.concat(g.trig);
      const n=this.redir(u,skill,g.sel); const L=n?this.select(n,u,ctx,g.ops.length?g.ops[0]:null):(T?[T]:[]);
      ctx.n=L.length;
      if(skill&&L.length&&L[0]&&L[0].side!==u.side) ctx.ord=1;
      for(let j=0;j<g.E.length;j++) this.effect(g.E[j],src,L,ctx,skill);
      for(let j=0;j<g.B.length;j++){ const i=g.B[j][0],a=g.B[j][1]; for(const q of L){
        if(a){const p=a*100*(10000+this.attr(u)[109]-this.attr(q)[110])/10000; if(!(this.rnd()*10000<p)) continue;}
        if(q.dead&&!(trig&&trig.TargetDead)) continue;
        this.add(q,i,src,ctx,false,q.dead);
      }}
      u.tmp=old;
    }
  }
  redir(u,skill,n){ if(skill&&this.types(u)[35]) for(const x of u.buffs.values()) if(x.on&&x.k.t[35]) for(const e of x.k.E) if(e.Type===35&&e.u_Params[0]===skill.GroupID&&e.u_Params[1]===n) return e.u_Params[2]; return n; }
  // ---------- эффекты
  effect(i,u,L,ctx,skill){
    const E=this.D.EF.get(i); if(!E){this.note('нет эффекта '+i);return;} const t=E.Type;
    if(t>=2&&t<=5){this.strike(E,u,L,ctx,skill);return;}
    if(t===1||t===48){
      for(const q of L){ if(q.dead) continue; if(t===1&&E.HurtType===1&&skill) this.fireall(u,5,new Ctx(u,skill,q,u),p=>p[1]===1); let a=this.amount(E,u,q,ctx);
        if(t===1){const A=this.attr(u),Q=this.attr(q);a=a*Math.max(0.0001,(10000+A[113]+Q[114])/10000); if(ctx.hs!==null&&u===this.cur) a=a*ctx.hs;}
        const free=q.maxhp-q.hp; this.heal(q,I(a),u,i); if(E.u_Params[0]===74503&&I(a)>free&&!this.has(q,23)){const c=new Ctx(u,skill,q,u);c.dmg=I(a)-free;this.add(q,E.u_Params[1],u,c);} if(t===1&&E.HurtType===1) this.fireall(u,10,new Ctx(u,skill,q,u),p=>p[1]===1); }
      if(t===1&&E.HurtType===1&&skill) ctx.hits.push([null,1,0]); return;
    }
    for(const q of L){ if(!q) continue; const P=E.u_Params, B=[...q.buffs.values()];
      if(t===6){ if(this.immloss(q,6)) continue; const a=Math.min(I(this.amount(E,u,q,ctx)),q.hp); this.hurt(q,a,u,i,ctx); }
      else if(t===20||t===21) this.strip(q,E,u);
      else if(t===22){ const n=P[0]; let X=B.filter(x=>P.indexOf(x.T.Flag,1)>0); X=n>=X.length?X:this.shuffle(X).slice(0,n); for(const x of X) this.rem(q,x); }
      else if(t===46){ if(q.dead||this.immloss(q,46)) continue; const a=I(this.amount(E,u,q,ctx)*(ctx.hs!==null&&u===this.cur?ctx.hs:1)); this.hurt(q,Math.min(a,q.hp),u,i,ctx); }
      else if(t===16) this.revive(q,I(this.amount(E,u,q,ctx)),u,i);
      else if(t===41) this.ev('show',q.id,i);
      else if(t===47){ for(const x of B) if(x.T.Type===P[1]) x.left+=P[0]; }
      else if(t===54){ const x=B.find(x=>x.T.Type===44&&x.T.Flag===1); if(x){this.rem(q,x);const y=this.add(u,x.c,u);if(y){y.sh=Object.assign({},x.sh);y.left=x.left;}} }
      else if(t===45){ const x=[...u.buffs.values()].find(x=>P.indexOf(x.T.Type,2)>1); if(x){this.rem(u,x);this.add(q,x.c,u);} }
      else if(t===14){}
      else if(t===60){const m=Math.min(I(this.amount(E,u,q,ctx)),q.hp-u.hp,u.maxhp-u.hp); if(m>0&&!q.dead){q.hp-=m;u.hp+=m;u.did[0]+=m;u.did[1]+=m;q.did[2]+=m; if(this.tell)this.tell.push({'р':this.round,'что':'обмен здоровьем','кто':u.id,'кому':q.id,'сколько':m,'осталось':q.hp}); this.ev('swap',u.id,q.id,m);this.hpcheck(q);}}
      else if(t===44) {q.sw=Object.assign({},q.sw,{[P[0]]:P[1]});q.vt++;}
      else if(t===39||t===40){ const A=t===39?u:q,Z=t===39?q:u,n=P[1]; for(const x of [...A.buffs.values()].filter(x=>x.uid>0&&x.T.Flag===(t===39?2:1)).slice(0,n)){this.rem(A,x);const y=this.add(Z,x.c,x.by);if(y){y.left=x.left;y.sh=Object.assign({},x.sh);}} }
      else this.note('эффект типа '+t+' вне статуса');
    }
  }
  strip(q,E,u){ const p=E.u_Params,X=[...q.buffs.values()].filter(x=>p.indexOf(p[1]===0?x.c:x.T.Type,2)>1).slice(0,p[0]); for(const x of X){ if(E.Type===21&&E.id===71501115) this.expire(q,x); this.rem(q,x); } }
  immloss(q,k){ if(!this.types(q)[28]) return false; for(const x of q.buffs.values()) if(x.on&&x.k.t[28]) for(const e of x.k.E) if(e.Type===28&&e.u_Params.includes(k)) return true; return false; }
  heal(q,a,u,i){ if(q.dead) return; if(a>0&&this.has(q,23)) a=0; a=Math.max(0,a); const h=Math.min(a,q.maxhp-q.hp); q.hp+=h; if(u)u.did[1]+=h; if(this.tell&&h>0)this.tell.push({'р':this.round,'что':'лечение','кто':u?u.id:null,'кому':q.id,'сколько':h,'эффект':i,'осталось':q.hp}); this.ev('heal',q.id,i,a,h); }
  restraint(u,q){ let m=0; for(const e of u.el){let p=1; for(const f of q.el){const c=this.D.RR[e+'_'+f]; p*=(c===undefined?10000:c)/10000;} if(p>m) m=p;} if(!u.el.length) m=1; return I((1+(m-1)*0.5)*10000+1e-6); }
  race(a,c){ if(a===7&&c>=1&&c<=4) return 1.185; if(a===7&&(c===5||c===6)) return 1.135; if((a===5||a===6)&&c>=1&&c<=4) return 1.135; if((a===5||a===6)&&(c===5||c===6)&&a!==c) return 1.1; return 1; }
  strike(E,u,L,ctx,skill){
    const t=E.Type,ht=E.HurtType,act=ht===2||ht===3||ht===4,res=[],i=E.id,W=t===2||t===3; ctx.eff=E;
    const pl=!!skill&&(ht>=10&&skill.Type===11||ht===5&&skill.Type===10); L=L.filter(q=>q&&!q.dead); if(u.dead&&act) return;
    if(act||pl) for(const q of L){ if(q.dead) continue; const c=new Ctx(u,skill,q,u);c.eff=E;c.chain=L.length; this.fireall(u,5,c,p=>p[1]===ht); this.fireall(q,6,c,p=>p[1]===ht); }
    ctx.dmg0=ctx.dmg; const crits=[];
    for(const q of L){
      if(q.dead) continue; const c=new Ctx(u,skill,q,u);c.eff=E; const A=this.attr(u),Q=this.attr(q); let miss=false,crit=false,a;
      if(W){
        if(ht){const h=Math.max(3000,Math.min(10000,A[106]-Q[105]));miss=this.rnd()*10000>=h;}
        if(!miss){const p=Math.max(0,Math.min(10000,A[103]-Q[104]));crit=this.rnd()*10000<p;}
      }
      if(miss){this.ev('miss',q.id,i);continue;}
      if(this.has(q,27)||t===4&&this.immloss(q,4)){this.ev('dmg',q.id,i,0,0,0);this.ev('immune',q.id,i);res.push([q,0,false]);continue;}
      if(W){
        const ph=t===2; a=this.amount(E,u,q,ctx); const K=400+1.775*q.lv, pen=Math.min(1,Math.max(0,A[102]-Q[129])/10000), df=Q[ph?45:46]*(1-pen);
        const k1=Math.max(0.05,1+(A[ph?123:124]-Q[ph?125:126])/10000), k2=Math.max(0.05,1+(A[111]-Q[112])/10000);
        a=a*this.restraint(u,q)/10000*k1*k2*(K/(K+df))*this.race(u.race,q.race);
        if(A[127]||Q[128]) a=Math.max(0,a+A[127]-Q[128]);
        {const x=this.has(u,61); if(x) a=a*(1-this.ef_of(x,61).u_Params[0]/10000);}
        if(crit) a=a*Math.max(1,(A[107]-Q[108])/10000);
      } else { a=this.amount(E,u,q,ctx); if(t===5) a=a*this.dotf(u,q); }
      if(ctx.hs!==null&&(act||u===this.cur)) a=a*ctx.hs; else if(this.k2&&u===this.cur&&W) a=a*0.5;
      if(act||pl){ const x=this.has(u,32); if(x){const e=this.ef_of(x,32); for(const z of this.pool('E',u)) if(z!==q&&!this.hastype(z,3)){const m=I(a*e.u_Params[1]/10000);this.hurt(z,this.absorb(z,m,i),u,e.id,c,m);}} }
      if(q.dead) continue;
      const d=this.deal(q,Math.max(1,I(a)),u,i,c,t,L); res.push([q,d,crit]); ctx.dmg+=d+this.ovr; ctx.hits.push([q,ht||t,crit]); if(crit&&d>0) crits.push(I(a));
      if(act) this.wake(q,skill); this.used(u,q,i,ctx);
    }
    if(!act){ if(W){ this.critheal(u,crits); for(const [q,d,cr] of res){const c=new Ctx(u,skill,q,u);c.dmg=d;c.eff=E; if(cr)this.oncrit(u,c); if(q.dead)this.fireall(u,15,c);} } if(pl){for(const q of L) this.temp(q,1); this.temp(u,12);} return; }
    const tot=ctx.dmg-ctx.dmg0;
    if(tot>0&&!u.dead){ const V=[]; for(const x of u.buffs.values()) if(x.on&&x.k.t[10]&&this.cond(u,x)) V.push(this.ef_of(x,10).u_Params[0]); for(let n=0;n<res.length;n++) for(const s of V) this.heal(u,I(tot*s/10000),u,-10); }
    this.critheal(u,crits); let one=true;
    for(const [q,d,cr] of res){
      const c=new Ctx(u,skill,q,u);c.dmg=d;c.eff=E;
      c.hs=ctx.hs; if(!u.dead){this.fireall(u,10,c,p=>p[1]===ht,one);one=false;} c.hs=null;
      if(!ctx.got) this.fireall(q,11,c,p=>p[1]===ht); else if(!ctx.got.some(z=>z[0]===q&&z[1]===ht)) ctx.got.push([q,ht,c]);
      if(!u.dead) this.fireall(u,12,c,p=>!!skill&&p[1]===skill.HurtType&&(p[2]===0||p[2]===1&&cr||p[2]===2&&!cr));
      c.hs=ctx.hs; if(cr) this.oncrit(u,c); c.hs=null; if(q.dead) this.fireall(u,15,c); if(!ctx.excl.includes(q)) ctx.excl.push(q);
    }
    for(const q of L) this.temp(q,1);
  }
  oncrit(u,c){ this.fireall(c.tgt,27,c,p=>p[1]===0); this.fireall(u,26,c,p=>p[1]===0); for(const w of this.alive(u.side)) this.fireall(w,26,c,p=>p[1]===1); }
  critheal(u,crits){ if(!crits.length) return; let cd=0; for(const x of crits) cd+=x; for(const w of this.alive(u.side)){const x=this.has(w,14); if(x){const e=this.ef_of(x,14); for(const q of this.alive(w.side)) this.heal(q,I(cd*e.u_Params[1]/10000),w,e.id);}} }
  temp(q,k){ let R=null; for(const x of q.buffs.values()) if(x.k.o&&over1(x.T,k)) (R=R||[]).push(x); if(R) for(const x of R) this.rem(q,x); }
  wake(q,skill){ for(const x of [...q.buffs.values()].filter(x=>x.k.o)) for(const o of x.T.u_OverValue) if(o.length>1&&o[0]===1){ if(skill&&o.indexOf(skill.GroupID,2)>1) continue; if(this.rnd()*10000<o[1]) this.rem(q,x); } }
  deal(q,a,u,i,ctx,t,L){
    let ab=a; a=this.absorb(q,a,i); const W=t===2||t===3; let x;
    if(W&&a>0){ x=this.has(q,34); if(x&&x.by&&x.by!==q&&!x.by.dead){const e=this.ef_of(x,34),p=e.u_Params,w=x.by; if(!(p[1]===10000&&L.includes(w))){const m=F(a*p[0]/10000),m2=F(m*p[1]/10000);this.hurt(w,this.absorb(w,m2,i),u,e.id,ctx,m2);a-=m;ab-=m;}} }
    x=this.has(q,33);
    if(x&&W&&a>0){ const n=this.alive(q.side),m=F(a/n.length); x.cnt.last=m; for(const z of n) if(z!==q) this.hurt(z,this.absorb(z,m,i),u,83,ctx,m); ab-=a-m;a=m; }
    x=this.has(q,50); if(x){const e=this.ef_of(x,50); if(e.u_Params.includes(t)) a=Math.min(a,I(this.amount(e,q,q)));}
    const gl=W&&this.has(q,63),gp=gl?this.ef_of(gl,63).u_Params[0]:0; const ov=q.dead?0:Math.max(0,I(a)-q.hp),h=this.hurt(q,a,u,i,ctx,ab); this.ovr=ov;
    if(gp&&h>0) for(const z of this.alive(q.side)) if(z!==q&&this.has(z,63)){const m=I(h*gp/10000); if(m>0) this.hurt(z,this.absorb(z,m,i),gl.by||u,645140921,ctx,m);}
    if(W&&h>0){ x=this.has(q,43); if(x&&u&&!u.dead){let y=I(h*this.ef_of(x,43).u_Params[0]/10000);y=this.absorb(u,y,6109241);this.hurt(u,y,q,6109241,ctx);} }
    return h;
  }
  absorb(q,a,i){
    if(a<=0) return a; const ty=this.types(q); for(const T of SHT) if(ty[T]) for(const x of [...q.buffs.values()]){ if(!x.on) continue;
      for(const e of x.k.E){ if(e.Type!==T||!x.sh[e.id]) continue; if(a<=0) return 0;
        const s=Math.min(a,x.sh[e.id]); a-=s;x.sh[e.id]-=s;this.ev('abs',q.id,e.id,s);
        if(x.sh[e.id]<=0&&T===9){if(x.k.only9)this.rem(q,x,'used');} } }
    const w=this.tr[q.side];
    if(w.buffs.size&&a>0) for(const x of [...w.buffs.values()]) for(const e of x.k.E) if(e.Type===59&&x.sh[e.id]&&a>0){const s=Math.min(a,x.sh[e.id]);a-=s;x.sh[e.id]-=s;this.ev('abs',q.id,e.id,s);if(x.sh[e.id]<=0)this.rem(w,x,'used');}
    return a;
  }
  hurt(q,a,u,i,ctx,full){
    if(q.dead) return 0; a=Math.max(0,a); if(a>=q.hp){const x=this.has(q,62); if(x){this.rem(q,x);if(x.c===645140050){q.hp=q.maxhp;q.skills=q.skills.filter(s=>{const S=this.D.SK.get(s);return !S||S.Type!==2&&S.Type!==3;});q.s1=q.ts1=null;q.sw=Object.assign({},q.sw,{645140011:0});allv(q);if(this.tell)this.tell.push({'р':this.round,'что':'лечение','кто':q.id,'кому':q.id,'сколько':q.maxhp,'осталось':q.hp});}this.ev('dmg',q.id,i,0,0,full===undefined||full===null?a:full);return 0;}} const h=Math.min(a,q.hp); q.hp-=h; if(u&&u!==q)u.did[0]+=h; q.did[2]+=h; if(this.tell)this.tell.push({'р':this.round,'что':'урон','кто':u?u.id:null,'кому':q.id,'сколько':h,'эффект':i,'осталось':q.hp}); this.ev('dmg',q.id,i,h,a,full===undefined||full===null?a:full);
    if(q.hp<=0){
      for(const x of [...q.buffs.values()]) if(x.on&&x.k.t[52]){ const e=this.ef_of(x,52); q.hp=1; this.rem(q,x); for(const y of [...q.buffs.values()]) if((e.u_Params2||[]).includes(y.T.Type)) this.rem(q,y); for(const c of e.u_Params.slice(1)) this.add(q,c,q); return h; }
      this.die(q,u);
    } else this.hpcheck(q);
    return h;
  }
  hpcheck(q){
    for(const [t,s,z] of this.trigs(q,25)) if(q.hp*100<t.u_Type[1]*q.maxhp) this.fire(q,t,s,z,new Ctx(q,null,q,q));
    for(const w of this.alive(q.side)) for(const [t,s,z] of this.trigs(w,20)){ let h=0,m=0; for(const x of this.units) if(x.side===q.side){if(!x.dead)h+=x.hp;m+=x.maxhp;} if(h*100<t.u_Type[1]*m) this.fire(w,t,s,z,new Ctx(w,null,q,q)); }
  }
  die(q,u){
    q.dead=true;q.hp=0;this.ev('die',q.id); if(this.tell)this.tell.push({'р':this.round,'что':'гибель','кто':u?u.id:null,'кому':q.id}); const c=new Ctx(q,null,q,u);
    for(const [t,s,z] of this.trigs(q,16)) if(t.u_Type[1]===0) this.fire(q,t,s,z,c);
    if(!q.dead) return;
    for(const w of this.byspeed()){ if(w===q) continue;
      for(const [t,s,z] of this.trigs(w,16)) if(t.u_Type[1]===2&&w.side!==q.side) this.fire(w,t,s,z,new Ctx(w,null,q,u));
      for(const [t,s,z] of this.trigs(w,35)){const k=t.u_Type[1]; if(k===3||k===1&&w.side===q.side) this.fire(w,t,s,z,new Ctx(w,null,q,u));} }
    for(const [t,s,z] of this.trigs(q,35)) if(t.u_Type[1]===0) this.fire(q,t,s,z,c);
    for(const w of this.alive(q.side)) if(w!==q){this.hpcheck(w);break;} else break;
    for(const x of [...q.buffs.values()].filter(x=>x.k.t[56])) this.passon(q,x);
    for(const x of [...q.buffs.values()]){ const f=x.T.FrozenType; if(x.uid<0) continue; if(f===0) this.rem(q,x,'death'); else if(f===2&&q.buffs.has(x.uid)){touch(q,x),q.buffs.delete(x.uid);q.frozen.push(x);} }
    for(const w of this.units) for(const x of [...w.buffs.values()]) if(x.by===q&&over1(x.T,9)) this.rem(w,x);
  }
  revive(q,a,u,i){
    if(!q.dead||this.has(q,17)) return; q.dead=false;
    for(const x of q.frozen){touch(q,x),q.buffs.set(x.uid,x);this.ev('add',q.id,x.c,x.uid,u.id);} q.frozen=[];
    q.hp=Math.min(q.maxhp,Math.max(1,I(a*Math.max(0.05,(10000+this.attr(u)[113]+this.attr(q)[114])/10000)))); if(this.tell)this.tell.push({'р':this.round,'что':'воскрешение','кто':u.id,'кому':q.id,'сколько':q.hp}); this.ev('relive',q.id,i,q.hp); this.enter(q);
  }
  enter(q){this.fireall(q,28,new Ctx(q,null,q,q)); for(const w of this.byspeed()) if(w!==q) this.fireall(w,128,new Ctx(w,null,q,q),p=>p[1]===(w.side===q.side?1:2));}
  expire(q,x){ for(const e of x.k.E){ if(e.Type===19&&!q.dead) this.tick(q,x,e); if(e.Type===53&&!q.dead&&x.sh[e.id]&&e.u_Params.length) this.heal(q,I(x.sh[e.id]*e.u_Params[0]/10000),q,e.id); if(e.Type===33&&!q.dead) this.endsplit(q,x); } }
  endsplit(q,x){ const m=x.cnt.last; if(m) for(const e of x.k.E) if(e.Type===33) for(const z of this.alive(q.side)) if(z!==q) this.heal(z,this.D.old83?m:I(m*Math.max(0.0001,(10000+this.attr(z)[114])/10000)),x.by,e.id); }
  tick(q,x,e){ const u=x.by; let a=I(this.amount(e,u,q)*this.dotf(u,q)); const full=a; a=this.absorb(q,a,e.id); this.hurt(q,a,u,e.id,null,full); this.used(null,q,e.id); }
  used(u,q,i,ctx){ for(const w of (u?[u]:this.byspeed())) for(const [t,s,z] of this.trigs(w,30)) if(t.u_Type[2]===i&&w.side!==q.side) this.fire(w,t,s,z,ctx?this.sub(ctx,w,null,q,u):new Ctx(w,null,q,u||w)); }
  dotf(u,q){ const A=this.attr(u),Q=this.attr(q),x=Math.max(-520,Q[101]),d=x+450+1.775*q.lv; return Math.max(0.05,d>0?1-0.85*x/d:1)*Math.max(0.05,1+(A[111]-Q[112])/10000); }
  // ---------- ход
  byspeed(){return this.bsp||(this.bsp=ssort(this.units,u=>-this.spd0[u.id]));}
  next_actor(){ let best=null,bs=0; for(const u of this.units){ if(u.dead||u.acted) continue; const s=this.attr(u)[47]; if(!best||s>bs||s===bs&&this.rnd()<0.5){best=u;bs=s;} } return best; }
  groupof(u,g){ if(!this.types(u)[30]) return g; for(const x of u.buffs.values()) if(x.on&&x.k.t[30]&&this.cond(u,x)){const p=this.ef_of(x,30).u_Params; for(let k=0;k<p.length;k+=2) if(p[k]===g) return p[k+1];} return g; }
  skillrow(u,s){ let S=this.D.SK.get(s); if(!S) return null; let g=S.GroupID; for(let n=0;n<3;n++){const h=this.groupof(u,g);if(h===g)break;g=h;} if(g!==S.GroupID){const m=this.D.SKG.get(g); if(m) S=this.D.SK.get(m.get(S.Level)||m.get(Math.max(...m.keys())));} return S; }
  skset(u){ const r={}; for(const s of u.skills){const S=this.D.SK.get(s); if(S&&(S.Type===1||S.Type===2||S.Type===3||S.Type===7)) r[S.Type]=this.skillrow(u,s);} return r; }
  options(u){
    const R=this.skset(u),A=this.attr(u),out=[]; let rest=1; const L=ssort([3,2,1].map(k=>R[k]).filter(S=>S),S=>-S.Priority);
    L.forEach((S,n)=>{ const t=S.Type; let p=1;
      if(t===3){ if(S.StartRound&&(this.round<S.StartRound||(this.round-S.StartRound)%(S.CoolDown+1))) return; if(this.noex(u)) return; p=(S.SkillOdds+A[122])/10000; }
      else if(t===2) p=(S.SkillOdds+A[121])/10000;
      p=Math.max(0,Math.min(1,p)); if(n===L.length-1) p=1; if(p>0&&rest>0){out.push([S,rest*p]);rest*=1-p;} });
    return out;
  }
  noex(u){ if(!this.types(u)[25]) return false; for(const x of u.buffs.values()) if(x.on&&x.k.t[25]) for(const e of x.k.E) if(e.Type===25&&e.u_Params.indexOf(u.cfg,1)>0) return true; return false; }
  choose(u,peek){ const O=this.options(u); if(!O.length) return null; if(peek) return O[0][0]; let r=this.rnd(); for(const [S,p] of O){r-=p;if(r<0)return S;} return O[O.length-1][0]; }
  turn(u){
    u.acted=true;this.cur=u; {const c=new Ctx(u,null,null,u);this.fireall(u,99,c);this.fireall(u,100,c);} if(u.dead) return;
    let x=this.has(u,11),T=null,S=null; if(x){if(this.options(u).some(p=>p[0].IgnoreCtr)) S=this.choose(u); if(!S||!S.IgnoreCtr){if(this.tell)this.tell.push({'р':this.round,'что':'пропуск хода','кто':u.id,'статус':x.c});this.ev('stun',u.id,x.c);return;}}
    x=S?null:this.has(u,13);
    if(x){ const p=this.ef_of(x,13).u_Params; if(this.rnd()*10000<p[0]){ S=this.skset(u)[7]||null; if(p[1]===0) T=x.by&&!x.by.dead?x.by:null; else{const L=this.units.filter(z=>!z.dead&&z!==u);T=L[F(this.rnd()*L.length)];} } }
    if(!S) S=this.choose(u); if(!S) return;
    if(this.tell)this.tell.push({'р':this.round,'что':'навык','кто':u.id,'навык':S.id,'вид':S.Type,'имя':S.s_Name}); this.ev('skill',u.id,S.id,S.Type); const P=script(this.D,S.s_Script),ht=S.HurtType, own=p=>p[1]===S.Type||p[1]===S.GroupID;
    for(let k=0;k<2;k++){
      const ctx=new Ctx(u,S,null,u);ctx.hs=k?0.5:null;ctx.got=[];this.k2=k;
      for(const i of P.glob) delete u.cnt[i]; for(const g of P.groups) for(const i of g.trig) delete u.cnt[i];
      this.fireall(u,3,ctx,own); u.tmp=u.tmp.concat(P.glob);
      if(T){for(const g of P.groups) for(const [kk,i] of g.ops) if(kk==='E') this.effect(i,u,[T],ctx,S);} else this.run(P,u,ctx,null,null,S);
      u.tmp=[];
      for(const [q,h,c] of ctx.got){c.hs=null;this.fireall(q,11,c,p=>p[1]===h);}
      if(ctx.hits.some(h=>h[1]===1)&&!u.dead) this.fireall(u,12,ctx,p=>p[1]===1);
      for(const q of ctx.excl.slice()) if(!q.dead) this.fireall(q,14,new Ctx(q,S,u,u));
      if(!u.dead){this.fireall(u,13,ctx,p=>p[1]===S.GroupID);this.fireall(u,17,ctx);}
      this.temp(u,5);
      for(const w of this.byspeed()){ if(w===u||w.dead) continue; const ty=w.side===u.side?19:18; if(this.trigs(w,ty)!==NONE) this.fireall(w,ty,new Ctx(w,S,u,u)); }
      if(!u.dead&&S.Type!==7) this.fireall(u,21,this.sub(ctx,u,S,null,u),own);
      this.marks(u,ctx);
      if(u.dead||k||S.NoCombo) break; let go=false;
      for(const [t,s,z] of this.trigs(u,22)) if(t.u_Type[1]===ht&&this.fire(u,t,s,z,new Ctx(u,S,null,u))) go=true;
      if(!go) break; for(const x of u.buffs.values()) if(x.c===6109025||x.c===6109035) x.left=1;
    }
    this.k2=0; if(!u.dead) this.fireall(u,101,new Ctx(u,S,null,u));
    for(const x of [...u.buffs.values()]) if(x.k.t[57]) this.passon(u,x);
    if(S.Type===1||S.Type===2) this.plates(u);
  }
  plates(u){ for(const s of u.skills){const S=this.D.SK.get(s); if(!S||S.Type!==11||u.dead||this.round<(u.pl[s]===undefined?S.StartRound:u.pl[s])) continue; u.pl[s]=this.round+S.CoolDown+1; this.cast(u,S);} }
  cast(u,S){ if(this.tell)this.tell.push({'р':this.round,'что':u.id<-2?'квикбол':u.field?'тренер':'плита','кто':u.id,'навык':S.id,'имя':S.s_Name}); this.ev('skill',u.id,S.id,S.Type); const P=script(this.D,S.s_Script); for(const i of P.glob) delete u.cnt[i]; for(const g of P.groups) for(const i of g.trig) delete u.cnt[i]; const old=u.tmp; u.tmp=u.tmp.concat(P.glob); this.run(P,u,new Ctx(u,S,null,u),null,null,S); u.tmp=old; }
  trainers(){ for(const t of this.tr) for(const s of t.skills){const S=this.D.SK.get(s); if(this.round>=S.StartRound&&(this.round-S.StartRound)%(S.CoolDown+1)===0) this.cast(t,S);} }
  passon(u,x){ const L=this.alive(u.side).filter(z=>z!==u); if(!L.length) return; const q=L[F(this.rnd()*L.length)]; touch(u,x),u.buffs.delete(x.uid);this.ev('rem',u.id,x.c,x.uid,'pass');
    if(this.hascfg(q,x.c)<x.T.CoexistValue){this.uid++;x.uid=this.uid;x.v=[];this.init(q,x,x.by,null);touch(q,x),q.buffs.set(x.uid,x);this.ev('add',q.id,x.c,x.uid,null);} }
  sub(ctx,u,S,q,a){const c=new Ctx(u,S,q,a);c.hs=ctx.hs;return c;}
  marks(u,ctx){ if(u.dead||!ctx.ord) return; for(const x of [...u.buffs.values()]) if(x.k.t[24]&&u.buffs.has(x.uid)&&!u.dead){const e=this.ef_of(x,24);let a=I(this.amount(e,x.by,u)*this.dotf(x.by,u)*(ctx.hs!==null?ctx.hs:1));const full=a;a=this.absorb(u,a,e.id);this.hurt(u,a,x.by,e.id,null,full);} }
  speeds(){this.bsp=null;this.spd0={};for(const u of this.units)this.spd0[u.id]=this.attr(u)[47];}
  start(){
    this.speeds(); for(const sd of [0,1]){ // запасной на скамье: +5…12 % двойной АТК всей команде на 2 раунда
      const w=this.wait.find(u=>u.side===sd); let c=0; if(w) for(let k=201001;k<201040&&k<=201000+w.star-4;k++) if(this.D.BU.has(k)) c=k;
      if(c) for(const u of this.units) if(u.side===sd) this.add(u,c,u);
    }
    for(const u of this.byspeed()) for(const s of u.skills.slice()) this.passive(u,s);
    if(this.units.concat(this.wait).some(u=>u.cfg===62513||u.cfg===51513)) for(const [c,T] of this.D.BU) if(T.s_Script==='#96') this.add(this.field,c,this.field);
    for(const u of this.byspeed()) this.fireall(u,1,new Ctx(u,null,null,u));
  }
  passive(u,s){const S=this.D.SK.get(s); if(S&&S.Type===4) this.run(script(this.D,S.s_Script),u,new Ctx(u,S,null,u),null,null,null);}
  round_start(){
    this.round++;this.speeds();
    for(const side of [0,1]) for(const u of this.wait.filter(x=>x.side===side)){ const d=this.units.find(x=>x.side===side&&x.dead);
      if(d&&this.round>1){ this.wait.splice(this.wait.indexOf(u),1);u.pos=d.pos;this.units[this.units.indexOf(d)]=u;this.gone.push(d);if(this.tell)this.tell.push({'р':this.round,'что':'выход','кто':u.id,'вместо':d.id});this.spd0[u.id]=this.attr(u)[47];this.bsp=null;this.ev('upline',u.id,d.id); for(const s of u.skills)this.passive(u,s); this.fireall(u,1,new Ctx(u,null,null,u));this.enter(u); } }
    for(const u of this.units) u.acted=false;
    if(this.round>this.balance) for(const u of this.units) this.add(u,this.balbuf,u,null,true);
    this.daynight(); const L=[];
    for(const u of this.byspeed()) for(const [t,s,z] of this.trigs(u,2)){const p=t.u_Type; if(p.length<2||p[1]===this.round) L.push([-t.Priority*10+(s!==u.cnt?1:0),u,t,s,z]);}
    for(const [,u,t,s,z] of ssort(L,z=>z[0])) this.fire(u,t,s,z,new Ctx(u,null,null,u));
    this.trainers();
    for(const u of this.bl){const n=(this.round-1)%4; if(u.skills[n]&&!this.over()) this.cast(u,this.D.SK.get(u.skills[n]));}
  }
  daynight(){ const r=this.round; for(const x of [...this.field.buffs.values()]) if(x.k.t[55]){ const p=this.ef_of(x,55).u_Params,A=this.units.concat(this.wait),m=A.some(u=>u.cfg===p[0]),s=A.some(u=>u.cfg===p[2]);
    const c=m&&s&&r<=8?(r%2?p[1]:p[3]):m&&!s&&r<=4?p[1]:s&&!m&&r<=4?p[3]:0; if(c) this.add(this.field,c,x.by); } }
  round_end(){
    for(const u of this.byspeed()){ for(const [t,s,z] of this.trigs(u,24)) if(s===u.cnt) this.fire(u,t,s,z,new Ctx(u,null,null,u)); if(this.over()) return; }
    const all=(U,f)=>{const L=[];for(const u of U)for(const x of u.buffs.values())if(x.uid>0&&f(x))L.push([x.uid,u,x]);return L.sort((p,q)=>p[0]-q[0]);};
    for(const [,u,x] of all(this.units,x=>x.k.any||x.k.t[18]||x.k.t[37])){
      if(!u.buffs.has(x.uid)||!x.on) continue;
      if(x.k.any) for(const [t,s,z] of this.trigs(u,24)) if(s===x.cnt) this.fire(u,t,s,z,new Ctx(u,null,null,u));
      if(!u.dead&&x.k.t[18]&&u.buffs.has(x.uid)) this.tick(u,x,this.ef_of(x,18));
      if(!u.dead&&x.k.t[37]&&u.buffs.has(x.uid)){const e=this.ef_of(x,37);let m=I(this.amount(e,x.by,u));m=this.hurt(u,this.absorb(u,m,e.id),x.by,e.id,null);this.heal(x.by,I(m*e.u_Params[0]/10000),x.by,e.id);}
      if(this.over()) return;
    }
    for(const [,u,x] of all(this.allb(),x=>x.left<99)){ if(!u.buffs.has(x.uid)||x.left>=99) continue; x.left--; if(x.left<=0){this.rem(u,x,'expire');this.expire(u,x);} if(this.over()) return; }
  }
  over(){ for(const s of [0,1]) if(!this.units.some(u=>u.side===s&&!u.dead)&&!this.wait.some(u=>u.side===s)) return true; return false; }
  play(){ this.start(); while(this.round<this.maxround&&!this.over()){ this.round_start(); while(!this.over()){const u=this.next_actor();if(!u)break;this.turn(u);} if(this.over())break; this.round_end(); } return this.result(); }
  result(){ const n=s=>this.alive(s).length+this.wait.filter(u=>u.side===s).length,a=n(0),d=n(1); return {win:d===0&&a>0?1:0,rounds:this.round,a,d}; }
}
const SHT=[51,53,9],NONE=Object.freeze([]),NOK={E:[],t:new Uint8Array(64),only9:false,tl:[],any:false,c:false};
// ---------- сборка бойцов (перенос build.py и sim.py)
const TC='normal fire water grass electric ice fighting poison ground flying psychic bug rock ghost dragon dark steel fairy stellar_azure stellar_white stellar_vermilion stellar_black'.split(' ');
const teraN=t=>typeof t==='string'&&isNaN(+t)?TC.indexOf(t)+1:+t||0;
function plate(D,code,M,lvl){ const p=D.J.PLATES[code]; if(!p) return []; const G=D.SKG.get(p[0]); if(lvl) return [G.get(Math.min(+lvl,Math.max(...G.keys())))]; const pts=p[1][Math.min(M['плита'][0],Math.max(...Object.keys(p[1])))]*D.J.GEMS[M['плита'][1]]; let l=1; for(const [n,from] of p[2]) if(pts>=from) l=n; return [G.get(l)]; }
function trainers(D,M,t){ if(!t) return []; const row=c=>(D.J.TRAIN[c]||[]).find(r=>r[0]>=M['тренеры'])||null,m=row(t.main); return (m?[m[1]]:[]).concat((t.help||[]).slice(0,M['помощники']).map(row).filter(r=>r).map(r=>r[2])); }
function balls(D,J,k,T){
  const own=J['режим']==='как есть',M=modeOf(D,own?'19 звёзд':J['режим']),L=J['балл_'+k]||[],q=own&&J['квик_'+k]||M['квик'],[lv,gr]=D.J.QUICK,a={106:10000,107:15000};
  for(const [i,v] of (lv[q[0]]||[]).concat(gr[q[1]]||[])) a[40+i]=(a[40+i]||0)+v;
  if(T) for(const i of [42,43,44]) a[i]=(a[i]||0)+T.reduce((s,f)=>s+(f.attrs[i]||0),0)*D.J.RATIO[q[1]]/1e4/7; // доля сумм команды с запасным
  return {attrs:a,skills:L.slice(0,4).map(x=>{const id=Math.floor((Array.isArray(x)?+x[0]:+x)/100),st=own&&Array.isArray(x)?+x[1]:M['парадокс'],C=D.J.BALLS[id];if(!C)return 0;const S=Object.keys(C).map(Number);return C[S.includes(st)?st:Math.min(...S)];})};
}
const modeOf=(D,m)=>m&&typeof m==='object'?m:D.J.MODES[m]||{'ступень':+m,'уровень':null,'навыки':null,'тера':20,z:true,'плита':[4,7],'тренеры':60,'помощники':2,'квик':[210,7],'парадокс':3,'усердие':[4,4]};
function megarow(D,hero,m){ if(m===0) return null; if(m!==undefined&&m!==null&&m>2) return D.MEGA.get(m)||null; for(const x of D.MEGA.values()) if(x.MegeID===hero&&x.Lv===10&&x.Type===(m||1)) return x; return null; }
function weapon(D,hero,star){ const b=new Map(); for(const [hs,S] of D.J.EXCL[hero]||[]) if(hs<=star) for(const s of S) b.set(D.SK.has(s)?D.SK.get(s).GroupID:s,s); return [...b.values()]; }
const tera=(D,n,lv)=>{const s=n&&(D.J.TERA[lv]||{})[n]; return s?[s]:[];};
function build(D,hero,md,o){
  const J=D.J,M=modeOf(D,md),star=M['ступень'],h=D.HERO.get(hero),m=(J.STAR[hero]||{})[star]; if(!h||!m) throw new Error('у покемона '+hero+' нет ступени '+star);
  const lv=o.lv||M['уровень'],skl=M['навыки'],L=skl?{1:skl,2:skl,3:skl,4:skl}:(J.LEVELS[J.STARTYPE[o.species]||'T7']||{})[star]; let sk=[];
  for(const g of [h.NormalAttID].concat(h.u_SkillID)){const S=D.SKG.get(g);if(!S)continue;const t=D.SK.get(S.get(Math.min(...S.keys()))).Type,n=L[t]||1;sk.push(S.get(n)||S.get(Math.max(...[...S.keys()].filter(k=>k<=n))));}
  const mr=megarow(D,hero,o.mega),bg=J.BADGES[o.badge];
  sk=sk.concat(weapon(D,hero,star),mr&&mr.Peculiarity?[mr.Peculiarity]:[],o.race||[],plate(D,o.plate,M),bg?[bg[1]]:[],o.tm||[],tera(D,o.nature,M['тера']),M.z?o.z||[]:[],o.team||[]);
  const a=Object.assign({},(J.GEAR[md]||J.GEAR['19 звёзд'])[h.HeroType][h.HeroRace===5||h.HeroRace===6?h.HeroRace:0]),plus=(k,v)=>{a[k]=(a[k]||0)+v;},up=(lv||m[0])/m[0];
  if(o.nature) for(const [k,v] of J.TERASTAT[M['тера']]) plus(k,v);
  if(J.PLATES[o.plate]) for(const [k,v] of J.PLATESTAT[o.plate][M['плита'][0]]) plus(k,v);
  for(const [k,v] of J.WEAP[hero]||[]) plus(k,v);
  for(const [k,v] of m[1]) if(k<100) plus(k-30,I(v*up));
  for(const [k,v] of h.u_InitialAttribute) if(k>100) plus(k,v);
  for(const p of mr?mr.u_AddRacial:[]) if(p.length&&p[0]<200) plus(p[0],p[1]);
  for(const p of bg?bg[0]:[]) plus(p[0],p[1]);
  { const c=J.PICK[hero]||[[7,14,7,14][h.HeroType-1],h.HeroType<3?[1,5]:[4,6]],nat=+o.nat||c[0],eff=ne(o.eff)?o.eff:c[1],al=M['усердие'];
    for(const [k,v] of J.NAT[nat]||[]) plus(k,v);
    for(let i=0;i<Math.min(eff.length,al.length);i++) for(const [k,v] of (J.EFF[eff[i]]||{})[al[i]]||[]) plus(k,v);
    for(const [k,v] of (J.EFFLV[md]||J.EFFLV['19 звёзд'])[J.ETYPE[hero]]||[]) plus(10+k,v); }
  for(const s of sk) for(const p of (D.SK.get(s)||{}).u_Attribute||[]) if(p.length) plus(p[0],p[1]);
  for(let i=2;i<8;i++) a[40+i]=I((a[10+i]||0)*(10000+(a[30+i]||0))/10000)+(a[20+i]||0);
  return {id:o.id,cfg:hero,pos:o.pos,lv:lv||m[0],star,mega:mr?mr.id:0,skills:sk,attrs:a};
}
function pickOf(D,x,M,T){ const c=D.J.PICK[x['покемон']]||[0,[]],n=+x['натура']||c[0],e=ne(x['усердие'])?x['усердие']:c[1]; return {'покемон':x['покемон'],'умения':skillsOf(D,x,T).map(i=>[i,D.SK.get(i).s_Name]),'натура':n,'натура_имя':D.J.NATN[n]||'','усердие':e.map((b,i)=>[b,D.J.EFFN[b],M['усердие'][i]])}; }
function formation(D,heroes){
  const n={}; for(const h of heroes){const r=D.HERO.get(h).HeroRace;n[r]=(n[r]||0)+1;} const best=new Map();
  for(const [g,rg,S] of D.J.FORM) if(rg.length&&rg.every(p=>p.length&&(n[p[0]]||0)>=p[1])){const t=rg.reduce((q,p)=>q+p[1],0); if(!best.has(g)||t>best.get(g)[0]) best.set(g,[t,S]);}
  return [].concat(...[...best.values()].map(v=>v[1]));
}
const top=(D,L)=>(L||[]).map(i=>{const S=D.SK.get(i);if(!S)return i;const G=D.SKG.get(S.GroupID);return G.get(Math.max(...G.keys()));}); // ТМ всегда наивысшего уровня
function reform(D,T,l){ const r=D.J.REFORM[Math.min(+l||0,26)]; if(!r) return T; for(const f of T){ f.skills.push(r[0]); if(f.reserve){ f.skills.push(r[1]); const s=(D.J.STAR[f.cfg]||{})[f.star],w=D.J.WEAP[f.cfg]||[];
  for(const [k,v] of r[2]){ if(k>100) f.attrs[k]=(f.attrs[k]||0)+v; else if(k===27) f.attrs[47]=(f.attrs[47]||0)+v; else{ let q=0; if(s) for(const [i,x] of s[1]) if(i===k+10) q+=I(x*f.lv/s[0]); for(const [i,x] of w) if(i===k-20) q+=x; f.attrs[k+10]=(f.attrs[k+10]||0)+I(q*v/10000); } } } } return T; }
function merge(D,TM,TL){ const b=new Map(); for(const i of TM.concat(TL)){const S=D.SK.get(i),g=S?S.GroupID:i; if(!b.has(g)) b.set(g,i); else if(S&&S.Level>D.SK.get(b.get(g)).Level) b.set(g,i);} return [...b.values()]; }
const RING=10913,ringer=(D,T)=>T.some(x=>(x['тм']||[]).some(i=>D.SK.has(i)&&D.SK.get(i).GroupID===RING))?null:T.find(x=>(x['тм']===undefined||x['тм']===null)&&!x['запас'])||null; // поле не складывается: одному на команду
const skillsOf=(D,x,T)=>x['тм']!==undefined&&x['тм']!==null?merge(D,top(D,x['тм']),[]):D.J.TALPICK[D.HERO.get(x['покемон']).HeroType].filter(g=>g!==RING||ringer(D,T)===x).slice(0,7).map(g=>Math.max(...D.SKG.get(g).values()));
function team(D,T,mode,side){
  const fm=formation(D,T.filter(x=>!x['запас']).map(x=>x['покемон'])),K=D.J.KEYS;
  return T.map((x,n)=>{ const M0=modeOf(D,'19 звёзд'),nat=teraN(x['тера']),res=!!x['запас'],pos=res?9:x['место']||n+1,id=(side===0?1:11)+n,hero=x['покемон'];
    if(mode==='как есть'){
      const h=D.HERO.get(hero),L=x['уровни']||[3,3,3,3]; let sk=h.u_SkillID.slice(0,L.length).map((g,i)=>{const S=D.SKG.get(g);return S.get(L[i])||S.get(Math.max(...S.keys()));});
      const N=D.SKG.get(h.NormalAttID); if(N) sk.push([...N.values()][0]);
      const LT=merge(D,x['тм']||[],x['таланты']||[]);
      sk=sk.concat(LT,x['раса']||[],x['оружие']||weapon(D,hero,x['звёзды']===undefined?19:x['звёзды']),x.z||[],fm); const mr=megarow(D,hero,x['мега']); sk=sk.concat(mr&&mr.Peculiarity?[mr.Peculiarity]:[],tera(D,nat,x['тера_уровень']||20),plate(D,x['плита'],M0,x['плита_уровень']),D.J.BADGES[x['значок']]?[D.J.BADGES[x['значок']][1]]:[]); const a={};
      for(const k in x['характеристики']) a[k in K?K[k]:+k]=x['характеристики'][k];
      if(!(101 in a)){let q=0; for(const i of x['тм']||[]) for(const p of (D.SK.get(i)||{}).u_Attribute||[]) if(p.length&&p[0]===101) q+=p[1]; if(q) a[101]=q;}
      if(x['натура']){let q=0; for(const [k,v] of D.J.NAT[x['натура']]||[]) if(k===121) q+=v; if(q) a[121]=(a[121]||0)+q;}
      for(let k=2;k<8;k++) if(!(40+k in a)) a[40+k]=1; if(!(106 in a)) a[106]=10000; if(!(107 in a)) a[107]=15000;
      return {id,cfg:hero,pos,lv:x['уровень']||340,star:x['звёзды']===undefined?19:x['звёзды'],mega:mr?mr.id:0,skills:sk,attrs:a,reserve:res};
    }
    return Object.assign(build(D,hero,mode,{nature:nat,plate:x['плита'],badge:x['значок'],tm:skillsOf(D,x,T),race:x['раса'],z:x.z,mega:x['мега'],pos,id,species:x['ключ'],team:fm,nat:x['натура'],eff:x['усердие']}),{reserve:res}); });
}
const teams=(D,J)=>[reform(D,team(D,J.a,J['режим'],0),J['бол_a']),reform(D,team(D,J.d,J['режим'],1),J['бол_d'])];
const trainersOf=(D,J)=>{const M=modeOf(D,J['режим']==='как есть'?'19 звёзд':J['режим']);return [trainers(D,M,J['трен_a']),trainers(D,M,J['трен_d'])];};
function simulate(D,J,N=100,seed=1,o={}){
  const [A,B]=teams(D,J),TR=trainersOf(D,J),BL=[balls(D,J,'a',A),balls(D,J,'d',B)],QB=[[0,0],[0,0]],S=new Map(),H=[],F=[]; let w=0,l=0,R=0;
  for(const f of A.concat(B)) S.set(f.id,{id:f.id,'покемон':f.cfg,'урон':0,'лечение':0,'получил':0,'дожил':0});
  for(let s=seed;s<seed+N;s++){
    const b=new Battle(D,A,B,s,20,TR,BL);b.trace=false;const r=b.play();w+=r.win;l+=r.a===0?1:0;R+=r.rounds;H[r.rounds-1]=(H[r.rounds-1]||0)+1;F.push([s,r.a===0?-1:r.win,r.rounds]);
    b.bl.forEach((u,i)=>{QB[i][0]+=u.did[0];QB[i][1]+=u.did[1];});
    for(const u of b.everyone()){const q=S.get(u.id);q['урон']+=u.did[0];q['лечение']+=u.did[1];q['получил']+=u.did[2];q['дожил']+=u.dead?0:1;}
  }
  for(const q of S.values()){for(const k of ['урон','лечение','получил'])q[k]=Math.round(q[k]/N);q['дожил']/=N;}
  const miss=[];for(const T of [J.a,J.d])for(const x of T){if(x['плита']&&!D.J.PLATES[x['плита']])miss.push('плита '+x['плита']);if(x['значок']&&!D.J.BADGES[x['значок']])miss.push('значок '+x['значок']);}
  for(const t of [J['трен_a'],J['трен_d']])if(t)for(const c of [t.main].concat(t.help||[]))if(c&&!D.J.TRAIN[c])miss.push('тренер '+c);
  for(const k of 'ad') for(const x of J['балл_'+k]||[]) if(x&&!D.J.BALLS[Math.floor((Array.isArray(x)?+x[0]:+x)/100)]) miss.push('квикбол '+x);
  const out={a:w/N,d:l/N,draw:(N-w-l)/N,rounds:R/N,n:N,'бойцы_a':A.map(f=>S.get(f.id)),'бойцы_d':B.map(f=>S.get(f.id)),'квик_a':{'урон':Math.round(QB[0][0]/N),'лечение':Math.round(QB[0][1]/N)},'квик_d':{'урон':Math.round(QB[1][0]/N),'лечение':Math.round(QB[1][1]/N)},'длина':Array.from({length:20},(_,i)=>(H[i]||0)/N),'пропущено':[...new Set(miss)]};
  for(const k of 'ad') if(J['режим']!=='как есть') out['выбор_'+k]=J[k].map(x=>pickOf(D,x,modeOf(D,J['режим']),J[k]));
  if(o['бой']){ // типичный: самый частый исход, длина ближе всего к средней
    const k=w>=l?1:-1,L=F.filter(f=>f[1]===k),P=L.length?L:F,m=P.reduce((q,f)=>q+f[2],0)/P.length,z=P.reduce((q,f)=>Math.abs(f[2]-m)<Math.abs(q[2]-m)?f:q);
    const b=new Battle(D,A,B,z[0],20,TR,BL);b.trace=false;b.tell=[];const r=b.play();out['бой']={'зерно':z[0],'победа':r.a===0?'d':r.win?'a':'ничья','раунды':r.rounds,'события':b.tell};
  }
  return out;
}
return {load,parse,Battle,Rng,build,formation,team,simulate,trainersOf,balls,teams,reserve:true,SEL};
});
