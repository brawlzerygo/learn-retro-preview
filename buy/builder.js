/* Built by build/build_builder.mjs from Goat's Build & buy (goat/js/app.js). Do not edit. */
(function(){
const LRB=window.LRB,app=document.getElementById('bapp');if(!LRB||!app||!window.LRB_CARDS)return;
const store={get(k,d){try{const v=localStorage.getItem('lr:buy:'+LRB.k+':'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('lr:buy:'+LRB.k+':'+k,JSON.stringify(v))}catch(e){}}};
const DB=window.LRB_CARDS,BYID=new Map(DB.map(r=>[r.id,r])),DECKS=window.LRB_DECKS,TIERS=LRB.tiers,BS={saved:{}},SITE='https://learnretro.com';
const artURL=r=>LRB.art+(LRB.scans[r.id]||r.id)+'.webp';
const isMonR=r=>r.k!=='spell'&&r.k!=='trap',isExtraR=r=>r.k==='synchro'||r.k==='fusion'||r.k==='xyz';
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const curKey=()=>'buy',go=()=>{},noData=()=>'';
const keyToPath=k=>{if(k.slice(0,5)==='deck-'){const n=decodeURIComponent(k.slice(5)),d=DECKS.find(x=>x.name===n);return LRB.url+(d?d.slug+'/':'')}return LRB.url};
const coverCard=d=>BYID.get(d.poster)||BYID.get(d.main[0]);
const TCG_AFF='https://partner.tcgplayer.com/c/8365168/1780961/21018',tcgOut=u=>/^(www\.)?learnretro\.com$/.test(location.hostname)?TCG_AFF+'?u='+encodeURIComponent(u):u;
const AFF_NOTE='Affiliate link: Learn Retro may earn a commission on TCGplayer orders, at no extra cost to you.';
const modal=document.body.appendChild(document.createElement('div'));modal.id='modal';
function closeModal(){modal.innerHTML=''}
function openModal(html){modal.innerHTML='<div class="scrim" id="scrim"><div class="sheet" role="dialog" aria-modal="true">'+html+'</div></div>';
  document.getElementById('scrim').onclick=e=>{if(e.target.id==='scrim')closeModal()};modal.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeModal)}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.addEventListener('error',e=>{const t=e.target;if(t.tagName!=='IMG')return;if(!t.dataset.retried){t.dataset.retried='1';const u=t.getAttribute('src');setTimeout(()=>{t.src=u+(u.includes('?')?'&':'?')+'r=1'},600);return}t.style.opacity='0'},true);
let TX=null;const texts=()=>TX||(TX=fetch('/buy/cards/text-'+LRB.k+'.json?v='+LRB.v).then(r=>r.json()).catch(()=>({})));
async function showCard(id){const r=BYID.get(+id);if(!r)return;
  openModal('<button class="closex" data-close aria-label="Close">×</button><div class="bcard"><img src="'+artURL(r)+'" alt="'+esc(r.n)+'"><div><h3>'+esc(r.n)+'</h3><p class="bck"></p><p class="bct">Loading card text…</p>'+cardCostBox(r.id)+'</div></div>');
  const t=(await texts())[r.id]||['',''],k=modal.querySelector('.bck'),x=modal.querySelector('.bct');if(!k||modal.querySelector('h3').textContent!==r.n)return;k.textContent=t[1];x.innerHTML=esc(t[0]).replace(/\n/g,'<br>')}
document.addEventListener('click',e=>{const r=e.target.closest('[data-rid]');if(r){e.preventDefault();showCard(r.dataset.rid)}});
const buySets=()=>window.LRB_SETS||{};
function buyLoadSets(){for(const [id,src,have] of [['setsjs',LRB.dir+'sets.js?v='+LRB.v,window.LRB_SETS],['pricesjs',LRB.dir+'prices.js?v='+LRB.v,window.LRB_PRICES]]){if(have||document.getElementById(id))continue;const sc=document.createElement('script');sc.id=id;sc.src=src;sc.onload=()=>{if(curKey()==='buy')renderBuy()};document.head.appendChild(sc)}}
const buyPrice=(id,tier)=>{const P=(window.LRB_PRICES||{}).p||{};const a=P[id];if(!a)return null;return tier==='budget'?a[0]:tier==='collector'?(a[2]!=null?a[2]:a[1]):a[1]};
const prPrice=(pr,tier)=>{const m=[pr[4],pr[5]].filter(x=>x!=null);const best=m.length?Math.min(...m):pr[6];
  return tier==='budget'?(pr[6]!=null&&best!=null?(pr[6]+best)/2:(pr[6]??best)):tier==='collector'?(pr[5]??pr[4]??pr[6]):(best!=null&&pr[6]!=null?Math.max(best,pr[6]):best??pr[6])};
const PRINTSD={};
const RTIER=[/Starlight/,/Ghost/,/Quarter Century/,/Platinum Secret/,/Prismatic (Secret|Ultimate|Collector)/,/Pharaoh/,/Secret/,/Ultimate/,/Gold/,/Ultra/];
const rtier=r=>{const i=RTIER.findIndex(x=>x.test(r||''));return i<0?99:i};
const HIRAR=/Ultra|Secret|Ultimate|Gold|Ghost|Starlight|Platinum|Collector|Pharaoh/i;
const CAPS=[5,10,15,20,25,30,0];
const RGROUPS=[['common','Common','#d9d4cc'],['rare','Rare','linear-gradient(135deg,#ecebef,#b9bcc7)'],['super','Super Rare','linear-gradient(135deg,#9fd0ff,#e6f3ff,#7fb6ef)'],['ultra','Ultra Rare','linear-gradient(135deg,#f6d77a,#fff3c4,#d9a93a)'],
  ['secret','Secret Rare','linear-gradient(135deg,#ffb3c7,#b3f0ff,#d6b3ff,#fff2a8)'],['qc','Quarter Century Secret Rare','linear-gradient(135deg,#c9a24a,#fff,#c0c0c8)'],['star','Starlight Rare','linear-gradient(135deg,#fff,#b3e5ff,#ffc2f0,#fff7b3,#fff)'],['foil','Other foils','linear-gradient(135deg,#d6d6d6,#fff,#c4c4c4)']];
const rgroup=r=>{r=r||'';return /Quarter Century/.test(r)?'qc':/Starlight/.test(r)?'star':/Secret/.test(r)?'secret':/Ultra/.test(r)?'ultra':/^Super Rare$/.test(r)?'super':/^Rare$/.test(r)?'rare':/^Common$|Short Print|Technology Common/.test(r)?'common':'foil'};
const lrank=r=>{const t=rtier(r);return t<99?t:/Super/.test(r||'')?10:/^Rare$/.test(r||'')?11:12};
const YEAR=LRB.year;
const RORDER=['star','qc','secret','ultra','foil','super','rare','common'];
const RDEF={budget:RGROUPS.map(g=>g[0]),tournament:['ultra','secret','qc','star','foil'],collector:RGROUPS.map(g=>g[0])};
const CONDS=[['NM','Near Mint'],['LP','Lightly Played'],['MP','Moderately Played'],['HP','Heavily Played'],['DMG','Damaged']];
const CDEF={budget:['LP','MP'],tournament:['NM'],collector:['NM']};
const rarOf=t=>{const a=BUY.rar&&BUY.rar[t];return Array.isArray(a)&&a.length?a:RDEF[t]};
const condOf=t=>{const a=BUY.cond&&BUY.cond[t];return Array.isArray(a)&&a.length?a:CDEF[t]};
const defPrint=(id,tier)=>{const b=PRINTSD[id%64];const rows=b&&b[id];if(!rows||!rows.length)return null;
  const ok=new Set(rarOf(tier)),allow=pr=>ok.has(rgroup(pr[3]));
  const cand=rows.filter(pr=>pr[1]&&prPrice(pr,tier)!=null),cheap=(a,b)=>prPrice(a,tier)-prPrice(b,tier),first=(xs,f)=>xs.slice().sort(f)[0]||null;
  const s=buySets()[id],orig=s?String(s[0]).toUpperCase():null;
  if(tier==='collector'){if(BUY.cmode==='rare'){const ok2=cand.filter(allow),cc=BUY.ccap;return first(ok2.filter(pr=>!cc||prPrice(pr,tier)<=cc),(a,b)=>lrank(a[3])-lrank(b[3])||cheap(a,b))||first(ok2,cheap)||first(cand,cheap)}
    if(!orig)return null;const o=cand.filter(pr=>pr[1]===orig);return first(o.filter(allow),cheap)||first(o,cheap)}
  if(tier==='budget')return first(cand.filter(allow),cheap)||first(cand,cheap);
  const cap=BUY.cap,modern=cand.filter(pr=>pr[1]!==orig&&allow(pr));
  return first(modern.filter(pr=>!cap||prPrice(pr,tier)<=cap),(a,b)=>lrank(a[3])-lrank(b[3])||cheap(a,b))||first(modern,cheap)||first(cand,cheap)};
function ftLadders(tier){
  const act=buyActive(tier);const key=[tier,BUY.cap,BUY.cmode,BUY.ccap,rarOf(tier).join(),act.map(x=>x.it.id+'x'+x.it.n+(x.it.pr?'p':'')).join(','),Object.keys(PRINTSD).length].join('|');
  if(ftLadders.k===key)return ftLadders.v;
  const ok=new Set(rarOf(tier)),allow=pr=>ok.has(rgroup(pr[3])),out=[];
  for(const {it} of act){
    if(it.pr||!buyOK(it.id)){const p=it.pr?condPrice(it.pr,tier):null;out.push({it,steps:[{pr:it.pr||null,p:p==null?0:p}]});continue}
    const top=defPrint(it.id,tier),b=PRINTSD[it.id%64],rows=(b&&b[it.id])||[];
    if(!top){const p=buyPrice(it.id,tier);out.push({it,steps:[{pr:null,p:p==null?0:p}]});continue}
    const tp=prPrice(top,tier),cand=rows.filter(pr=>pr[1]&&prPrice(pr,tier)!=null&&allow(pr)&&prPrice(pr,tier)<=tp);
    let floor=cand.slice().sort((a,b)=>prPrice(a,tier)-prPrice(b,tier))[0]||top;const steps=[{pr:floor,p:condPrice(floor,tier)}];
    if(tier==='collector'&&BUY.cmode!=='rare'){if(floor!==top)steps.push({pr:top,p:condPrice(top,tier)})}
    else{let r=lrank(floor[3]);for(let k=r-1;k>=lrank(top[3]);k--){const at=cand.filter(pr=>lrank(pr[3])===k).sort((a,b)=>prPrice(a,tier)-prPrice(b,tier))[0];if(at){steps.push({pr:at,p:condPrice(at,tier)})}}
      if(steps[steps.length-1].pr!==top)steps.push({pr:top,p:condPrice(top,tier)})}
    out.push({it,steps})}
  const its=act.map(x=>x.it),shipOf=c=>buyShip(its,c),cards=f=>out.reduce((t,l)=>t+f(l)*l.it.n,0),fc=cards(l=>l.steps[0].p),tc=cards(l=>l.steps[l.steps.length-1].p);
  const v={lines:out,shipOf,floorCards:fc,floor:fc+shipOf(fc),top:tc+shipOf(tc)};
  ftLadders.k=key;ftLadders.v=v;return v}
function ftPlan(tier){
  if(!BUY.max||tier==='budget'||!BUY.items.length)return null;
  const L=ftLadders(tier);const key=ftLadders.k+'|'+BUY.max;if(ftPlan.k===key)return ftPlan.v;
  const cur=L.lines.map(()=>0);let cards=L.floorCards;
  for(;;){let best=-1,bd=Infinity;L.lines.forEach((l,i)=>{if(cur[i]>=l.steps.length-1)return;const d=(l.steps[cur[i]+1].p-l.steps[cur[i]].p)*l.it.n;if(cards+d+L.shipOf(cards+d)<=BUY.max+1e-9&&d<bd){bd=d;best=i}});
    if(best<0)break;cur[best]++;cards+=bd}
  const total=cards+L.shipOf(cards);
  const m=new Map;let atTop=0,n=0;L.lines.forEach((l,i)=>{const st=l.steps[cur[i]];if(st.pr)m.set(l.it.id,st.pr);n+=l.it.n;if(cur[i]===l.steps.length-1)atTop+=l.it.n});
  const v={m,total,atTop,n,floor:L.floor,top:L.top,under:BUY.max<L.floor-1e-9};ftPlan.k=key;ftPlan.v=v;return v}
const pickPrint=(it,tier)=>{if(it.pr)return it.pr;const pl=ftPlan(tier);if(pl&&pl.m.has(it.id))return pl.m.get(it.id);return defPrint(it.id,tier)};
const playedOK=tier=>tier==='tournament'&&condOf('tournament').some(c=>c!=='NM');
const condPrice=(pr,tier)=>playedOK(tier)?(pr[6]!=null?pr[6]:prPrice(pr,'budget')):prPrice(pr,tier);
const itemPrice=(it,tier)=>{if(it.pr)return condPrice(it.pr,tier);const d=pickPrint(it,tier);return d?condPrice(d,tier):buyPrice(it.id,tier)};
const buyTotal=(items,tier)=>{let t=0,miss=0;for(const it of items){const p=itemPrice(it,tier);if(p==null)miss+=it.n;else t+=p*it.n}return {t,miss}};
const buyShip=(items,v)=>{const k=new Set(items.map(it=>it.id)).size;if(!k)return 0;const pk=Math.max(1,Math.round(k*0.65));
  const val=typeof v==='number'?v:buyTotal(items,v||BUY.tier).t,avg=val/pk;return pk*(avg<5?1.02:avg<8?0.6:0.34)};
const fmtDate=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const money=n=>'$'+n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const PRINTS={};
async function buyPrints(id){const b=id%64;if(!PRINTS[b])PRINTS[b]=fetch(`/buy/data/prints/${b}.json?v=${LRB.v}`).then(r=>r.json()).catch(()=>({})).then(j=>(PRINTSD[b]=j));return (await PRINTS[b])[id]||[]}
function buyPrefetch(){const need=[...new Set(BUY.items.map(x=>x.id%64))].filter(b=>!PRINTS[b]);if(!need.length)return;
  Promise.all(need.map(b=>buyPrints(b))).then(()=>{if(curKey()==='buy')renderBuy()})}
let BUY=(()=>{const st=store.get('buy',{});return {items:[],from:'',src:'',edited:false,tier:st.tier||'tournament',cap:CAPS.includes(st.cap)?st.cap:10,cmode:st.cmode==='rare'?'rare':'orig',ccap:CAPS.includes(st.ccap)?st.ccap:0,rar:st.rv===2&&st.rar||{},cond:st.cond||{},max:null,ft:false}})();
const buysave=()=>store.set('buy',{tier:BUY.tier,cap:BUY.cap,cmode:BUY.cmode,ccap:BUY.ccap,rar:BUY.rar,rv:2,cond:BUY.cond});
const BUYTIERS=[
  {id:'budget',name:'Budget',tag:'Play it for less',lines:['The cheapest copy of every card, usually commons and reprints, Lightly or Moderately Played','The Main Deck. Add the Extra and Side Deck if you need them'],
   tip:'Tip: on TCGplayer, tick Lightly Played and Moderately Played to keep the cost down.',pick:r=>r.k==='spell'||r.k==='trap'},
  {id:'tournament',name:'Tournament',tag:'Bling it out',lines:['The flashiest modern print of every card, up to your price cap','Near Mint, ready to sleeve'],
   tip:'Tip: Near Mint is the usual pick for tournament play.',pick:r=>isMonR(r)&&!isExtraR(r)},
  {id:'collector',name:'Collector',tag:'Original or rarest',lines:['The original print of every card','Or the rarest prints, like Starlight and Quarter Century (pick in Fine-tune)'],
   tip:'Tip: on TCGplayer, tick only 1st Edition under Printing.',pick:isExtraR}];
function buyCount(){return BUY.items.reduce((s,x)=>s+x.n,0)}
function buyAdd(id,n=1,z='m'){const r=BYID.get(+id);if(!r)return;const it=BUY.items.find(x=>x.id===r.id&&x.z===z);if(it)it.n=Math.min(9,it.n+n);else BUY.items.push({id:r.id,n:Math.min(9,n),pr:null,z});buysave()}
const bkey=it=>it.z+it.id,bfind=k=>BUY.items.find(x=>bkey(x)===k);
const buyOff=(x,s,all)=>{const ok=a=>(a||[]).filter(id=>BYID.has(+id)).map(Number);return {x:ok(x),s:ok(s),xin:!!all,sin:!!all}};
function buyLoad(d,from,src){BUY.items=[];for(const id of d.main)buyAdd(id);BUY.off=buyOff(d.extra,d.side);BUY.fullx=false;BUY.from=from;BUY.src=src||(from?'d:'+from:'');BUY.edited=false;BUY.max=null;BUY.picked=false;BUY.imp=null;buysave()}
const BUDMAX=20,budP=id=>{const c=COST(),p=c&&c.p[id];return p?p[0]:buyPrice(id,'budget')},budDear=id=>(budP(id)||0)>BUDMAX,isStap=id=>!!BUDGETX&&BUDGETX.has((BYID.get(id)||{}).n);
const stapOnly=ids=>!!BUDGETX&&ids.some(isStap);
const extraWant=(ids,tier)=>tier==='budget'&&stapOnly(ids)?ids.filter(isStap):ids;
const extraBuys=(ids,tier)=>tier==='budget'?extraWant(ids,tier).filter(id=>!budDear(id)):ids;
const sideBuys=(ids,tier)=>tier==='budget'?ids.filter(id=>!budDear(id)):ids;
const dearList=ids=>[...new Set(ids.filter(budDear))].map(id=>`${esc(BYID.get(id).n)} (${money(budP(id))})`).join(', ');
function buyParseDeck(txt){
  const out=[],miss=[];txt=String(txt||'').replace(/^﻿/,'');
  const add=(id,n,z)=>{const r=BYID.get(id);if(r&&r.k!=='token'){const o=out.find(x=>x.id===r.id&&x.z===z);if(o)o.n+=n;else out.push({id:r.id,n,z})}else miss.push('card number '+id)};
  const yk=txt.match(/ydke:\/\/([A-Za-z0-9+/=]*)!([A-Za-z0-9+/=]*)!([A-Za-z0-9+/=]*)!?/);
  if(yk){[1,2,3].forEach(i=>{let b;try{b=atob(yk[i])}catch(e){return}for(let j=0;j+3<b.length;j+=4)add((b.charCodeAt(j)|b.charCodeAt(j+1)<<8|b.charCodeAt(j+2)<<16|b.charCodeAt(j+3)<<24)>>>0,1,i===3?'s':'m')});return {out,miss,kind:'code'}}
  const lines=txt.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  const nums=lines.filter(l=>!/^[#!]/.test(l));
  if(nums.length&&nums.every(l=>/^\d{3,9}$/.test(l))){let z='m';for(const l of lines){if(/^!side/i.test(l))z='s';else if(/^#(main|extra)/i.test(l))z='m';else if(/^\d+$/.test(l))add(+l,1,z)}return {out,miss,kind:'ydk'}}
  if(!window.__byLow){window.__byLow=new Map();for(const r of DB)__byLow.set(r.n.toLowerCase().replace(/[^a-z0-9]/g,''),r)}
  let z='m';
  for(let l of lines){
    const h=l.replace(/[:\-=*#]+/g,' ').trim().toLowerCase();
    if(/^side( deck)?( \(?\d+\)?)?$/.test(h)){z='s';continue}
    if(/^(main|extra)( deck)?( \(?\d+\)?)?$/.test(h)||/^(monsters?|spells?|traps?)( cards?)?( \(?\d+\)?)?$/.test(h)){z='m';continue}
    let n=1,m=l.match(/^(\d{1,2})\s*[xX×]?\s+(.+)$/)||l.match(/^(\d{1,2})[xX×](.+)$/);
    if(m){n=+m[1];l=m[2]}else if((m=l.match(/^(.+?)\s*[xX×]\s*(\d{1,2})$/))){n=+m[2];l=m[1]}
    if(/^\d{3,9}$/.test(l)){add(+l,n,z);continue}
    const r=__byLow.get(l.toLowerCase().replace(/\s*\([^)]*\)\s*$/,'').replace(/[^a-z0-9]/g,''))||__byLow.get(l.toLowerCase().replace(/[^a-z0-9]/g,''));
    if(r)add(r.id,n,z);else miss.push(l)}
  return {out,miss,kind:'list'}}
function buyImport(txt,label,link){
  const p=buyParseDeck(txt);
  if(!p.out.length){BUY.imp={err:true,miss:p.miss.slice(0,12),more:Math.max(0,p.miss.length-12)};renderBuy();return}
  if(BUY.items.length&&BUY.edited&&!confirmReplace())return;
  const zn=x=>x.z==='s'?'s':isExtraR(BYID.get(x.id))?'x':'m',ids=z=>p.out.filter(x=>zn(x)===z).flatMap(x=>Array(x.n).fill(x.id)),mo=link&&p.out.some(x=>zn(x)==='m'),take=p.out.filter(x=>!mo||zn(x)==='m');
  BUY.items=[];for(const x of take)buyAdd(x.id,x.n,x.z);BUY.off=buyOff(ids('x'),ids('s'),!mo);BUY.fullx=false;
  BUY.from='';BUY.src='i:'+(label||'Imported deck');BUY.edited=false;BUY.max=null;BUY.picked=false;buysave();
  BUY.imp={main:mo,n:take.reduce((s,x)=>s+x.n,0),miss:p.miss.slice(0,12),more:Math.max(0,p.miss.length-12)};BUY.impOpen=false;
  BUY.dealAt=performance.now();renderBuy()}
function buyImpHTML(){
  const m=BUY.imp,cnt=m&&!m.err?`<p class="bimpok">${m.main?`Loaded the Main Deck${BUY.src[0]==='i'?' of '+esc(BUY.src.slice(2)):''}, ${m.n} ${m.n===1?'card':'cards'}`:`Imported ${m.n} ${m.n===1?'card':'cards'}${BUY.src[0]==='i'?' from '+esc(BUY.src.slice(2)):''}`}.</p>`:'';
  const miss=m&&m.miss.length?`<p class="bimpmiss">${m.err?`No ${LRB.name} cards found in that deck.`:`Left out ${m.miss.length+m.more===1?"1 card that isn't":(m.miss.length+m.more)+" cards that aren't"} in ${LRB.name}'s card list:`}${m.miss.length?' <span>'+m.miss.map(esc).join(', ')+(m.more?`, and ${m.more} more`:'')+'</span>':''}</p>`:m&&m.err?'<p class="bimpmiss">No cards found. Try a .ydk file, a ydke:// code, or one card per line like "3 Pot of Greed".</p>':'';
  return `<div class="bimp"><span class="bimpor">or</span><button type="button" class="bimpbtn" id="bimpfile">Import a deck file</button><button type="button" class="linkish" id="bimppaste" aria-expanded="${!!BUY.impOpen}">Paste a list</button><input type="file" id="bimpin" accept=".ydk,.txt,text/plain" hidden></div>
   ${BUY.impOpen?`<div class="bimpbox"><label for="bimpta">Paste a deck list, a .ydk file's text, or a ydke:// code</label><textarea id="bimpta" rows="6" placeholder="${esc(LRB.sample)}"></textarea><div class="bimpacts"><button type="button" class="bimpbtn pri" id="bimpgo">Import</button><button type="button" class="linkish" id="bimpx">Cancel</button></div></div>`:''}
   ${cnt}${miss}`}
const tcgName=r=>((window.LRB_PRICES||{}).n||{})[r.id]||TCGNAME[r.n]||r.n;
const TCGNAME={'Stardust Dragon Assault Mode':'Stardust Dragon/Assault Mode','B. Skull Dragon (Archfiend)':'B. Skull Dragon','Flying Kamakiri 1':'Flying Kamakiri #1'};
const KORD=r=>r.k==='spell'?2:r.k==='trap'?3:isExtraR(r)?4:1;
const buyItems=()=>BUY.items.map(it=>({it,r:BYID.get(it.id)})).filter(x=>x.r).sort((a,b)=>KORD(a.r)-KORD(b.r)||a.r.n.localeCompare(b.r.n));
const BUDGETX=null;
const buySkip=(it,r,tier)=>{if(tier!=='budget'||BUY.fullx)return false;const o=BUY.off,x=it.z!=='s'&&isExtraR(r);
  if(x&&BUDGETX&&!isStap(r.id)&&!(o&&o.xin&&o.x.length&&!stapOnly(o.x)))return true;
  return !!(o&&o.lim)&&!it.pr&&(x?o.x:it.z==='s'?o.s:[]).includes(r.id)&&budDear(r.id)};
const buyActive=(tier=BUY.tier)=>buyItems().filter(({it,r})=>!buySkip(it,r,tier));
const buyOK=id=>LRB.plain.includes(id)||!window.LRB_PRICES||!!(window.LRB_PRICES.p||{})[id];
function buyURL(){
  const col=BUY.tier==='collector';
  const m=new Map;for(const {it,r} of buyActive()){if(!buyOK(r.id))continue;const dp=pickPrint(it,BUY.tier);const t=dp?`${dp[0]} [${dp[1]}]`:tcgName(r);m.set(t,(m.get(t)||0)+it.n)}
  return tcgOut('https://www.tcgplayer.com/massentry?productline=YuGiOh&c='+[...m].map(([t,n])=>encodeURIComponent(`${n} ${t}`)).join('||'));
}
const COST=()=>window.LRB_COST;
function loadCost(){if(COST()||window.__costLoading)return;window.__costLoading=1;const s=document.createElement('script');s.src=LRB.dir+'cost.js?v='+LRB.v;
  s.onload=()=>{const b=document.getElementById('pbx');if(b&&b.dataset.k===curKey()){const h=b.dataset.kind==='deck'?deckCostBox(window.__pbxDeck):cardCostBox(+b.dataset.id);if(h)b.outerHTML=h;wirePbx()}if(curKey()==='buy')renderBuy()};document.head.appendChild(s)}
function deckCost(main){const C=COST();if(!C)return null;return [0,1,2].map(t=>{let v=0,n=0;for(const id of main){const p=(C.p[id]||[])[t];if(p!=null){v+=p;n++}}return n?v+buyShip(main.map(id=>({id})),v):null})}
const addCost=ids=>ids.reduce((v,id)=>v+((COST().p[id]||[])[0]||0),0);
const pbxDate=()=>fmtDate(COST().date);
function deckCostBox(o){window.__pbxDeck=o;const c=deckCost(o.main||[]);if(!c||c[0]==null){loadCost();return `<div class="pbx" id="pbx" data-kind="deck" data-k="${esc(curKey())}" hidden></div>`}
  const row=(n,v,w,sub)=>v==null?'':`<div class="pbr"><span>${n}</span><b>${w} ${money(v)}</b><small>${sub}</small></div>`;
  const add=(n,ids,want)=>{const v=addCost(ids),left=dearList(want);return v?`<div class="pbr pbadd"><span>${n}</span><b>+${money(v)}</b><small>Optional, ${ids.length} ${ids.length===1?'card':'cards'} at Budget prices${left?`. Leaves out cards over $${BUDMAX}: ${left}`:''}</small></div>`:''};
  return `<div class="pbx" id="pbx" data-kind="deck" data-k="${esc(curKey())}"><h4>What this deck costs<span>${pbxDate()}</span></h4>${row('Budget',c[0],'from','The Main Deck, cheapest copies, with shipping')}${row('Tournament',c[1],'about','Near Mint modern prints')}${row('Collector',c[2],'about',"Each card's first print")}${add('Extra Deck',extraBuys(o.extra||[],'budget'),extraWant(o.extra||[],'budget'))}${add('Side Deck',sideBuys(o.side||[],'budget'),o.side||[])}<a class="btn small primary" id="pbxbuy" href="${keyToPath('buy')}">Build &amp; buy this deck</a></div>`}
function cardCostBox(id){const C=COST();if(!C){loadCost();return `<div class="pbx" id="pbx" data-kind="card" data-id="${id}" data-k="${esc(curKey())}" hidden></div>`}const p=C.p[id];if(!p||p[0]==null)return '';
  const row=(n,v,sub)=>v==null?'':`<div class="pbr"><span>${n}</span><b>${money(v)}</b>${sub?`<small>${sub}</small>`:''}</div>`;
  return `<div class="pbx pbxc" id="pbx" data-kind="card" data-id="${id}" data-k="${esc(curKey())}"><h4>Price on TCGplayer<span>${pbxDate()}</span></h4>${row('Cheapest copy',p[0],'Lightly or Moderately Played')}${row('Near Mint modern print',p[1])}${row('First print',p[2])}</div>`}
function wirePbx(){const b=document.getElementById('pbxbuy');if(b&&window.__pbxDeck)b.onclick=e=>{e.preventDefault();const o=window.__pbxDeck;buyLoad(o,o.title||o.name||'');BUY.dealAt=performance.now();go('buy')}}
function deckLow(d){if(!window.LRB_PRICES||!d)return null;let t=0;for(const id of d.main){const p=buyPrice(id,'budget');if(p!=null)t+=p}return t?t+buyShip(d.main.map(id=>({id})),t):null}
function buySeoHTML(){
  loadCost();if(!window.LRB_PRICES)return '';
  const rows=TIERS.map(([tag,title])=>{const ds=DECKS.filter(d=>d.tier===tag).map(d=>({d,lo:(deckCost(d.main)||[])[0]||deckLow(d)})).filter(x=>x.lo);if(!ds.length)return '';
    return `<h3>${title}</h3><ul class="bseol">${ds.map(({d,lo})=>{const c=coverCard(d);return `<li>${c?`<span class="artcrop"><img loading="lazy" src="${artURL(c)}" alt=""></span>`:'<span></span>'}<a href="${keyToPath('deck-'+encodeURIComponent(d.name))}">${esc(d.name)}</a><span class="bseop">from <b>${money(lo)}</b></span><button type="button" class="bimpbtn" data-bseo="${esc(d.name)}" aria-label="Build and buy ${esc(d.name)}">Build &amp; buy</button></li>`}).join('')}</ul>`}).join('');
  window.__PAGELD=JSON.stringify({'@context':'https://schema.org','@type':'ItemList',name:LRB.name+' Yu-Gi-Oh! decks and what they cost',itemListElement:DECKS.filter(d=>deckLow(d)).map((d,i)=>({'@type':'ListItem',position:i+1,name:d.name+' deck',url:SITE+keyToPath('deck-'+encodeURIComponent(d.name))}))});
  return `<section class="bpanel bseo"><h2 style="margin-bottom:4px">Every ${LRB.name} deck and what it costs</h2><p class="note" style="margin:0">Each deck's Main Deck on the Budget build, with shipping, at TCGplayer prices of ${fmtDate(window.LRB_PRICES.date)}. Tap Build &amp; buy to load a deck above and see every build.</p>${rows}</section>`}
function deckPickHTML(){
  const savedNames=Object.keys(BS.saved).sort((a,b)=>a.localeCompare(b));
  const opt=(src,d,name)=>{const c=coverCard(d),lo=deckLow(d);return `<button type="button" role="option" class="dopt${BUY.src===src?' on':''}" data-src="${esc(src)}" aria-selected="${BUY.src===src}">
    ${c?`<span class="artcrop dart"><img loading="lazy" src="${artURL(c)}" alt=""></span>`:'<span></span>'}<b>${esc(name)}</b><span class="dpr">${lo!=null?`${money(lo)}<small>Main Deck,<br>shipped</small>`:''}</span></button>`};
  const cur=BUY.src?BUY.src.slice(2):'';
  return `<div class="dpick"><button type="button" class="dpbtn" id="dpbtn" aria-haspopup="listbox" aria-expanded="false"><span${cur?'':' class="ph"'}>${cur?esc(cur):'Pick a deck…'}</span><i aria-hidden="true">▾</i></button>
    <div class="dpop" id="dpop" role="listbox" aria-label="Decks" hidden>
      ${savedNames.length?`<div class="dgrp">My decks</div>${savedNames.map(x=>opt('s:'+x,BS.saved[x],x)).join('')}`:''}
      ${TIERS.map(([tag,title])=>{const ds=DECKS.filter(d=>d.tier===tag);return ds.length?`<div class="dgrp">${title}</div>${ds.map(d=>opt('d:'+d.name,d,d.name)).join('')}`:''}).join('')}
    </div></div>`;
}
const condText=()=>{const n=condOf(BUY.tier).map(c=>(CONDS.find(x=>x[0]===c)||[])[1]).filter(Boolean);return n.length>1?n.slice(0,-1).join(', ')+' and '+n[n.length-1]:n[0]||'Near Mint'};
function ftHTML(){
  const t=BUY.tier,rs=rarOf(t),cs=condOf(t),ci=CAPS.indexOf(BUY.cap),n=BUY.items.length,L=n&&t!=='budget'?ftLadders(t):null,pl=ftPlan(t);
  const rsum=rs.length===RGROUPS.length?'All rarities':rs.slice().sort().join()===RDEF.tournament.slice().sort().join()?'Ultra and up':rs.slice().sort().join()===RDEF.budget.slice().sort().join()?'Up to Ultra':rs.length===1?RGROUPS.find(g=>g[0]===rs[0])[1]+' only':`${rs.length} rarities`;
  const csum=cs.length<=2?cs.map(c=>(CONDS.find(x=>x[0]===c)||[])[1]).join(' or '):cs.join(', ');
  const sum=[t==='tournament'?(BUY.cap?`Up to $${BUY.cap} a card`:'No price cap'):t==='collector'?(BUY.cmode==='rare'?(BUY.ccap?`Rarest prints up to $${BUY.ccap} a card`:'Rarest prints, no cap'):'Original 1st Editions'):'Cheapest copy',BUY.max&&t!=='budget'?`deck under $${BUY.max}`:'',rsum,csum].filter(Boolean);
  const head=`<div class="bfthd"><span class="bstepn">3</span><div class="bftt"><h2>Fine-tune <small>Optional</small></h2><div class="bftsum"><b>${esc(sum[0])}${sum.length>3?' · '+esc(sum[1]):''}</b> · ${esc(sum.slice(sum.length>3?2:1).join(' · '))}</div></div>${BUY.ft?'':'<button type="button" class="btn small" id="ftopen" aria-expanded="false">Change ▾</button>'}</div>`;
  if(!BUY.ft)return `<section class="bpanel bft">${head}</section>`;
  const qp=L?(()=>{const lo=L.floor,hi=L.top;if(hi-lo<20)return [];const step=hi-lo>400?50:hi-lo>120?25:10;return [...new Set([.25,.5,.75,.95].map(f=>Math.round((lo+(hi-lo)*f)/step)*step))].filter(v=>v>lo&&v<hi)})():[];
  const slider=(id,label,val,hint)=>{const k=Math.max(0,CAPS.indexOf(val));return `<div class="bftf"><div class="bftlb">${label}<em id="${id}v">${val?'$'+val+' a card':'No cap'}</em></div>
      <input type="range" id="${id}" class="bftrange" min="0" max="${CAPS.length-1}" step="0.01" value="${k}" aria-label="${label}" aria-valuetext="${val?'$'+val+' a card':'No cap'}"><div class="bftticks">${CAPS.map(c=>`<span${c===val?' class="on"':''}>${c?'$'+c:'No cap'}</span>`).join('')}</div>
      <p class="bfthint">${hint}</p></div>`};
  const kind=t==='collector'?`<div class="bftf"><div class="bftlb">Which prints</div><div class="bftseg" role="radiogroup" aria-label="Which prints">
      <button type="button" role="radio" aria-checked="${BUY.cmode!=='rare'}" data-cm="orig"><b>Original 1st Edition</b><small>Each card's first print, the way it was in ${YEAR}</small></button>
      <button type="button" role="radio" aria-checked="${BUY.cmode==='rare'}" data-cm="rare"><b>Rarest prints</b><small>The flashiest print from any set: Starlight, Quarter Century, Secret...</small></button></div></div>`:'';
  const cap=t==='tournament'?slider('ftcap','Highest rarity up to',BUY.cap,'Each card gets its flashiest modern print at or under this price.')
    :t==='collector'&&BUY.cmode==='rare'?slider('ftccap','Rarest print up to',BUY.ccap,'Each card gets its rarest print at or under this price.'):'';
  const max=t!=='budget'?`<div class="bftf"><div class="bftlb"><label for="ftmax">Keep my deck under</label> <small>optional</small></div>
      <div class="bftmax"><span class="bftin"><b>$</b><input type="number" id="ftmax" inputmode="numeric" min="1" step="1" placeholder="No limit" value="${BUY.max||''}"></span>${qp.map(v=>`<button type="button" class="bftqp${BUY.max===v?' on':''}" data-qp="${v}">$${v}</button>`).join('')}${BUY.max?'<button type="button" class="linkish" id="ftmaxx">Clear</button>':''}</div>
      ${pl?(pl.under?`<p class="bftfit bftwarn">This deck can't go under ${money(pl.floor)}, so that's its total: every card at its cheapest print in your rarities.</p>`:`<p class="bftfit">✓ <b>${money(pl.total)}</b> with shipping · ${pl.atTop} of ${pl.n} cards at their top pick${pl.atTop<pl.n?', the rest stepped down':''}</p>`):''}
      ${L?`<p class="bfthint">This deck starts at ${money(L.floor)} (every card's cheapest print in your rarities) and tops out at ${money(L.top)}${t==='tournament'?` at your ${BUY.cap?'$'+BUY.cap:'no'} cap`:''}. We upgrade the cards that look best for the least money until the next upgrade would go over.</p>`:'<p class="bfthint">Pick a deck first to see what fits.</p>'}</div>`:'';
  const rar=`<div class="bftf"><div class="bftlb">Rarities</div><div class="bfttgl">${RORDER.map(k=>{const g=RGROUPS.find(x=>x[0]===k),on=rs.includes(k);return `<label class="bfttg"><i style="background:${g[2]}"></i><span>${g[1]}</span><input type="checkbox" role="switch" data-rg="${k}"${on?' checked':''} aria-label="${g[1]}"></label>`}).join('')}</div></div>`;
  const cond=`<div class="bftf"><div class="bftlb">Condition <small>you set this on TCGplayer</small></div><div class="bftck">${CONDS.map(([k,nm])=>`<label><input type="checkbox" data-cd="${k}"${cs.includes(k)?' checked':''}><span>${nm}</span></label>`).join('')}</div>
      <p class="bfthint">TCGplayer asks for condition when you add to cart. We'll remind you to tick ${esc(condText())}.</p></div>`;
  return `<section class="bpanel bft open">${head}${kind}${cap}${max}${rar}${cond}<button type="button" class="btn small bftdone" id="ftdone">Done</button></section>`;
}
function ftWire(){
  const $=id=>document.getElementById(id),t=BUY.tier;
  const keep=fn=>{const p=document.querySelector('.bft'),y0=p?p.getBoundingClientRect().top:0;fn();const p2=document.querySelector('.bft');if(p2){const d=p2.getBoundingClientRect().top-y0;if(d)scrollBy(0,d)}};
  if($('ftopen'))$('ftopen').onclick=()=>keep(()=>{BUY.ft=true;renderBuy()});
  if($('ftdone'))$('ftdone').onclick=()=>keep(()=>{BUY.ft=false;renderBuy()});
  const wireSlider=(id,set)=>{const el=$(id);if(!el)return;const show=()=>{const k=Math.round(+el.value),c=CAPS[k];$(id+'v').textContent=c?'$'+c+' a card':'No cap';
      el.parentNode.querySelectorAll('.bftticks span').forEach((x,i)=>x.classList.toggle('on',i===k))};
    el.oninput=show;el.onchange=()=>{const from=+el.value,to=Math.round(from),t0=performance.now(),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const done=()=>keep(()=>{set(CAPS[to]);buysave();renderBuy()});if(rm||from===to){el.value=to;show();done();return}
      (function f(n){const k=Math.min(1,(n-t0)/140);el.value=from+(to-from)*(1-Math.pow(1-k,3));if(k<1)requestAnimationFrame(f);else{show();done()}})(t0)}};
  wireSlider('ftcap',v=>{BUY.cap=v});wireSlider('ftccap',v=>{BUY.ccap=v});
  document.querySelectorAll('[data-cm]').forEach(b=>b.onclick=()=>keep(()=>{BUY.cmode=b.dataset.cm;buysave();renderBuy()}));
  const mx=$('ftmax');if(mx){mx.onchange=()=>keep(()=>{const v=Math.round(+mx.value);BUY.max=v>0?v:null;renderBuy()});mx.onkeydown=e=>{if(e.key==='Enter')mx.blur()}}
  if($('ftmaxx'))$('ftmaxx').onclick=()=>keep(()=>{BUY.max=null;renderBuy()});
  document.querySelectorAll('[data-qp]').forEach(b=>b.onclick=()=>keep(()=>{BUY.max=+b.dataset.qp;renderBuy()}));
  document.querySelectorAll('[data-rg]').forEach(b=>b.onchange=()=>{const a=rarOf(t).slice(),k=b.dataset.rg,i=a.indexOf(k);if(!b.checked){if(a.length===1){b.checked=true;return}a.splice(i,1)}else if(i<0)a.push(k);BUY.rar={...BUY.rar,[t]:a};buysave();
    clearTimeout(ftWire.tm);ftWire.tm=setTimeout(()=>keep(renderBuy),matchMedia('(prefers-reduced-motion: reduce)').matches?0:220)});
  document.querySelectorAll('[data-cd]').forEach(b=>b.onchange=()=>{const a=condOf(t).slice(),k=b.dataset.cd,i=a.indexOf(k);if(!b.checked){if(a.length===1){b.checked=true;return}a.splice(i,1)}else if(i<0)a.push(k);a.sort((x,y)=>CONDS.findIndex(c=>c[0]===x)-CONDS.findIndex(c=>c[0]===y));keep(()=>{BUY.cond={...BUY.cond,[t]:a};buysave();renderBuy()})});
}
function renderBuy(){
  if(!DB.length){app.innerHTML=noData();return}
  {const q=new URLSearchParams(location.search),dk=q.get('deck');if(dk){history.replaceState(history.state,'',location.pathname);
    BUY.items=[];BUY.edited=0;buyImport('ydke://'+dk.replace(/ /g,'+').replace(/^ydke:\/\//,''),(q.get('name')||'My deck').slice(0,60),true);return}}
  buyLoadSets();buyPrefetch();
  const items=buyItems();
  const parts=[['Monsters',r=>isMonR(r)&&!isExtraR(r)],['Spells',r=>r.k==='spell'],['Traps',r=>r.k==='trap']];
  const act=buyActive(),nAll=buyCount(),n=act.reduce((s,x)=>s+x.it.n,0),col=BUY.tier==='collector',T=BUYTIERS.find(t=>t.id===BUY.tier)||BUYTIERS[1];
  const its=act.map(x=>x.it),itsT=t=>buyActive(t).map(x=>x.it),havePrices=!!window.LRB_PRICES,tot=buyTotal(its,BUY.tier);
  const hands=(()=>{const pool=items.map(x=>x.r).filter((r,i,s)=>s.indexOf(r)===i),used=new Set,out={};
    const val=r=>buyPrice(r.id,'collector')||0;
    const want={budget:pool.filter(r=>r.k==='spell'||r.k==='trap'),tournament:pool.filter(r=>isMonR(r)&&!isExtraR(r)),collector:pool.slice().sort((a,b)=>val(b)-val(a))};
    for(const id of ['collector','tournament','budget']){const a=[];for(const r of want[id].concat(pool)){if(a.length===5)break;if(!used.has(r.id)&&!a.includes(r)){a.push(r);used.add(r.id)}}out[id]=a}
    return out})();
  const STARTER=LRB.starter;
  if(!items.length)for(const t of BUYTIERS)hands[t.id]=STARTER[t.id].map(id=>BYID.get(id)).filter(Boolean);
  const tileArt=(()=>{const out={},used=new Set;for(const t of BUYTIERS){const m=(hands[t.id]||[]).find(r=>isMonR(r)&&!used.has(r.id));if(m){used.add(m.id);out[t.id]=artURL(m)}}
    const P=LRB.pool,today=(window.LR_MON_TODAY||[]).join(' '),d=Math.floor(Date.now()/864e5);let k=d*7;
    for(const t of BUYTIERS){if(out[t.id])continue;for(let i=0;i<P.length;i++){const id=P[(k+i)%P.length];if(!used.has(id)&&!today.includes(id)){used.add(id);out[t.id]='/buy/img/'+id+'.webp';k+=i+1;break}}}
    return out})();
  const dealMs=BUY.dealAt?performance.now()-BUY.dealAt:1e9;
  const RAR=LRB.rar;
  const fan=t=>{if(!items.length){const a=RAR[t.id];return `<span class="bfan bhand" role="img" aria-label="${a.map(x=>esc(x[1])+', '+x[2]).join('; ')}">${a.map((x,i)=>`<img src="${x[0]}" alt="" title="${esc(x[1])}, ${x[2]}" style="--k:${i};--i:${i-1};--a:${Math.abs(i-1)};z-index:${5-Math.abs(i-1)}">`).join('')}</span>`}
    const a=hands[t.id]||[];
    return a.length?`<span class="bfan bhand">${a.map((r,i)=>`<img src="${artURL(r)}" alt="" style="--k:${i};--i:${i-(a.length-1)/2};--a:${Math.abs(i-(a.length-1)/2)};z-index:${5-Math.abs(i-(a.length-1)/2)}">`).join('')}</span>`:''};
  const printLabel=(it,r)=>{if(it.pr)return `${esc(it.pr[2])} · ${esc(it.pr[3])}`;const s=buySets()[r.id];if(col&&BUY.cmode!=='rare')return s&&defPrint(r.id,'collector')?`${esc(s[1])} · Original`:'Any print (original not listed)';const dp=pickPrint(it,BUY.tier);return dp?`${esc(dp[2])} · ${esc(dp[3])}`:'Best price, any print'};
  const row=({it,r})=>{const sk=buySkip(it,r,BUY.tier),p=itemPrice(it,BUY.tier),pt=sk?'Skipped':LRB.plain.includes(r.id)?'No price today':!buyOK(r.id)?(LRB.prize.includes(r.id)?'Prize card':'Not on TCGplayer'):p==null?(havePrices?'—':''):money(p*it.n);return `<div class="brow${sk?' bskip':''}"><button type="button" class="bart artcrop" data-rid="${r.id}" aria-label="${esc(r.n)}"><img loading="lazy" src="${artURL(r)}" alt=""></button>
    <div class="bnm"><button type="button" class="linkish" data-rid="${r.id}">${esc(r.n)}</button><span class="bpr bprm">${pt}</span></div>
    <div class="bctl"><button type="button" class="bprint${it.pr?' set':''}" data-bprint="${bkey(it)}" aria-label="Set and rarity for ${esc(r.n)}"><span>${printLabel(it,r)}</span><i aria-hidden="true">▾</i></button>
    <div class="bstep" role="group" aria-label="Copies of ${esc(r.n)}"><button type="button" data-bminus="${bkey(it)}" aria-label="One fewer">−</button><span>${it.n}</span><button type="button" data-bplus="${bkey(it)}" aria-label="One more">+</button></div></div>
    <span class="bpr bprd">${pt}</span><button type="button" class="bx" data-bdel="${bkey(it)}" aria-label="Remove ${esc(r.n)}">×</button></div>`};
  app.innerHTML=`<div class="buy bhastitle">
   <div class="buymain">
    <p class="bback"><a href="/buy/">&larr; Build &amp; buy</a></p>
    <div class="pagehead"><div><h1>Build &amp; buy <span class="bh1f">${LRB.an} ${LRB.name} deck</span>${window.LRTour?' <button type="button" class="lrtour-btn" id="buytour" aria-label="Take the Build and buy tour">Tour</button>':''}</h1><p class="blead">Your deck, in your hands. Pick any deck from ${LRB.year} or build your own, choose your build (cheap commons, blinged-out rarities or the original prints), and send it to TCGplayer in one tap, with your whole list filled in.</p></div></div>
    <section class="bpanel bstart"><div class="bfield"><label id="dplab" class="bnumlab"><span class="bstepn">1</span>Start from a deck</label>${deckPickHTML()}${buyImpHTML()}</div>
     ${(()=>{const O=BUY.off;if(!O||!items.length)return '';const ot=BUY.picked?BUY.tier:'budget',noX=!O.xin||!items.some(x=>x.it.z!=='s'&&isExtraR(x.r)),noS=!O.sin||!items.some(x=>x.it.z==='s');
       const offer=(name,ids,buys,id)=>{const u=buys.filter((x,i)=>buys.indexOf(x)===i).map(i=>BYID.get(i)),c=buys.reduce((t,i)=>t+(buyPrice(i,ot)||0),0);
         return `<div class="bsda"><span class="bsdfan">${u.slice(0,3).map(r=>`<span class="artcrop"><img src="${artURL(r)}" alt=""></span>`).join('')}</span><span><b>${name}</b><small>${buys.length<ids.length&&!(id==='buyextra'&&stapOnly(ids))?`${buys.length} of ${ids.length} cards`:`${buys.length} ${buys.length<ids.length?(buys.length===1?'staple':'staples'):buys.length===1?'card':'cards'}`}${havePrices&&c?` · ${BUY.picked?'':'from '}+${money(c)}`:''}</small></span><button type="button" class="bsdadd" id="${id}" aria-label="Add the ${name}">+ Add</button></div>`};
       return (O.x.length&&noX?offer('Extra Deck',O.x,extraBuys(O.x,ot),'buyextra'):'')+(O.s.length&&noS?offer('Side Deck',O.s,sideBuys(O.s,ot),'buyside'):'')})()}</section>
    <h2 class="bh bnumh"><span class="bstepn">2</span>Pick your build</h2>
    <div class="btiers${dealMs<1600?' bdeal':''}" style="--dt:${Math.round(dealMs)}ms">${BUYTIERS.map((t,ti)=>`<button type="button" style="--t:${ti}" class="btier${BUY.picked&&t.id===BUY.tier?' on':''}" data-tier="${t.id}" aria-pressed="${!!BUY.picked&&t.id===BUY.tier}">
      <span class="tbg" aria-hidden="true"${tileArt[t.id]?` style="--art:url(${new URL(tileArt[t.id],document.baseURI).href})"`:''}></span><span class="bn">${t.name}</span>${fan(t)}<span class="bp">${n&&havePrices?`<b>${money(buyTotal(itsT(t.id),t.id).t+buyShip(itsT(t.id),t.id))}</b><small>est. with shipping</small>`:n?'':'<i class="bpe">Pick a deck to see the price</i>'}<em>${t.tag}</em></span><ul>${t.lines.map(l=>`<li>${l}</li>`).join('')}</ul></button>`).join('')}</div>
    ${BUY.picked?ftHTML():''}
    <section class="bpanel"><div class="bfield bsearch"><label for="buyq">Add a card</label><input type="search" id="buyq" placeholder="Search a card name" autocomplete="off"><div class="bres2" id="buyres" role="listbox" aria-label="Matching cards"></div></div></section>
    <section class="bpanel"><div class="bhead"><h2>Your deck <span>${nAll} ${nAll===1?'card':'cards'}</span></h2>${nAll?'<button type="button" class="linkish" id="buyclr">Clear deck</button>':''}</div>
     ${nAll?`<p class="note" style="margin:0;font-size:13.5px">Your build sets every card. Tap a card's print to pick a different set or rarity for just that card.</p>`+parts.map(([h,f])=>{const a=items.filter(x=>x.it.z!=='s'&&f(x.r));return a.length?`<h3>${h} (${a.reduce((s,x)=>s+x.it.n,0)})</h3>${a.map(row).join('')}`:''}).join('')
       +(()=>{const a=items.filter(x=>x.it.z!=='s'&&isExtraR(x.r));if(!a.length)return '';const sk=a.filter(x=>buySkip(x.it,x.r,'budget')),cnt=a.reduce((s,x)=>s+x.it.n,0);
         return `<div class="bsidehd"><h3>Extra Deck (${cnt})</h3>${BUY.tier==='budget'&&(sk.length||BUY.fullx)?`<button type="button" class="linkish" id="buyfullx">${!BUY.fullx?'Include the full Extra Deck':stapOnly(BUY.off?BUY.off.x:[])||!(BUY.off&&BUY.off.lim)?'Staples only':`Leave out cards over $${BUDMAX}`}</button>`:''}<button type="button" class="linkish" id="buyextrax">Remove Extra Deck</button></div>`
           +(BUY.tier==='budget'&&sk.length?`<p class="note bxnote">${BUDGETX&&sk.some(x=>!budDear(x.r.id))?`Budget buys only the staple Extra Deck monsters. The ${sk.reduce((s,x)=>s+x.it.n,0)} greyed out are skipped.`:`Budget leaves out Extra Deck cards over $${BUDMAX}: ${dearList(sk.map(x=>x.r.id))}.`}</p>`:'')+a.map(row).join('')})()
       +(()=>{const a=items.filter(x=>x.it.z==='s');const sk=a.filter(x=>buySkip(x.it,x.r,'budget')),dn=BUY.tier==='budget'&&sk.length;return a.length?`<div class="bsidehd"><h3>Side Deck (${a.reduce((s,x)=>s+x.it.n,0)})</h3>${dn?'<button type="button" class="linkish" id="buyfulls">Include the full Side Deck</button>':''}<button type="button" class="linkish" id="buysidex">Remove Side Deck</button></div>${dn?`<p class="note bxnote">Budget leaves out Side Deck cards over $${BUDMAX}: ${dearList(sk.map(x=>x.r.id))}.</p>`:''}${a.map(row).join('')}`:''})()
       :`<p class="note" style="margin:0">Your deck is empty. Pick a deck above or search for a card to add it.</p>`}</section>
    ${buySeoHTML()}
   </div>
   <aside class="bpanel buysum"><div class="bsumhd"><h2>Summary</h2>${havePrices?`<span class="bpdate" title="TCGplayer prices, refreshed every day">Prices updated<b>${fmtDate(window.LRB_PRICES.date)}</b></span>`:''}</div>
    <div class="bline"><span>Cards</span><b>${n}</b></div><div class="bline"><span>Build</span><b>${BUY.picked?T.name:'Not picked yet'}</b></div>
    ${n&&!BUY.picked?'<p class="note" style="margin:0;font-size:13.5px">Pick your build in step 2 to see your total.</p>':''}${havePrices&&n&&BUY.picked?`<div class="bline"><span>Card prices</span><b>${money(tot.t)}</b></div><div class="bline"><span>Shipping (est.)</span><b>${money(buyShip(its,BUY.tier))}</b></div><div class="btot"><span>Estimated total</span><b>${money(tot.t+buyShip(its,BUY.tier))}</b></div>${tot.miss?`<p class="note" style="margin:0;font-size:13px">${tot.miss} ${tot.miss===1?'card has':'cards have'} no usable price on TCGplayer, so ${tot.miss===1?'it is':'they are'} not in the total.</p>`:''}`:''}
    <p class="bcapo"><em>Save on shipping</em>After Add to Cart, tap <b>Optimize my cart</b>. TCGplayer moves your cards to fewer sellers.</p>
    <button type="button" class="btn primary bgo" id="buygo"${n&&BUY.picked?'':' disabled'}>1. Send to TCGplayer ↗</button>
    <p class="bcap bcapgo">On TCGplayer, tick ${esc(condText())}, then tap Add to Cart.</p>
    ${n&&BUY.picked?`<a class="btn bopt" data-out href="${tcgOut('https://www.tcgplayer.com/cart/optimizer')}" target="_blank" rel="noopener">2. Optimize my cart ↗</a>`:''}
    <p class="note" style="margin:0;font-size:13px">${col&&BUY.cmode==='rare'?'Tip: Near Mint is the usual pick for rare prints.':T.tip}</p>
    <p class="note affsum" style="margin:0;font-size:12.5px">${AFF_NOTE}</p>
    <p class="note" style="margin:0;font-size:12.5px"><b>Estimate only.</b> ${havePrices?`TCGplayer prices from ${fmtDate(window.LRB_PRICES.date)}. `:''}Your cart may differ, even after Optimize.</p></aside>
  </div>
  <div class="buybar"><div><b>${havePrices&&n&&BUY.picked?money(tot.t+buyShip(its,BUY.tier)):`${n} ${n===1?'card':'cards'}`}</b><small>${!BUY.picked?'Pick your build':havePrices&&n?`est. · ${n} cards · ${T.name}`:T.name}</small></div><button type="button" class="btn primary" id="buygo2"${n&&BUY.picked?'':' disabled'}>1. Send to TCGplayer ↗</button></div>`;
  const $=id=>document.getElementById(id);
  if(window.LRTour){const K='Build &amp; buy tour',steps=[
    {el:'.bstart',kicker:K,title:'Pick a deck',text:'Start from any '+LRB.name+' deck, or import your own from a file or a pasted list. A deck loads the Main Deck, and you can add the Extra Deck and Side Deck with one tap.'},
    {el:'.btiers',kicker:K,title:'Pick your build',text:'Budget is the cheapest copy of every card. Tournament is the flashiest modern print. Collector is each card&#39;s original print. The price shows on each one.'},
    {el:()=>{const p=[...document.querySelectorAll('.bpanel')].find(e=>/^\s*Your deck/.test(e.textContent));if(!p)return null;return [...p.querySelectorAll('*')].find(e=>/\$\d/.test(e.textContent)&&e.getBoundingClientRect().height<110&&e.getBoundingClientRect().width>p.getBoundingClientRect().width*.8)||p.querySelector('.bhead')||p},kicker:K,title:'Check your list',text:'Every card and its price. Change a card&#39;s print, or add and remove copies.'},
    {el:()=>innerWidth<861?document.querySelector('.buybar'):document.querySelector('.buysum'),kicker:K,title:'Send it to TCGplayer',text:'One tap fills your TCGplayer cart. Tap Add to Cart there, then Optimize my cart to get fewer sellers and cheaper shipping.'}];
    if($('buytour'))$('buytour').onclick=()=>LRTour.start('deck',steps);
    if(!window.__buyTourAuto){window.__buyTourAuto=1;LRTour.auto('deck',steps)}}
  const pbtn=$('dpbtn'),pop=$('dpop');
  const setOpen=o=>{pop.hidden=!o;pbtn.setAttribute('aria-expanded',o);if(o){const on=pop.querySelector('.on');if(on)on.scrollIntoView({block:'nearest'})}};
  pbtn.onclick=e=>{e.stopPropagation();setOpen(pop.hidden)};
  pop.onclick=e=>{const b=e.target.closest('[data-src]');if(!b)return;const v=b.dataset.src,nm=v.slice(2);
    const d=v[0]==='s'?BS.saved[nm]:DECKS.find(x=>x.name===nm);if(!d)return;setOpen(false);
    if(BUY.items.length&&BUY.edited&&!confirmReplace())return;buyLoad(d,v[0]==='d'?nm:'',v);
    BUY.dealAt=performance.now();renderBuy()};
  document.querySelectorAll('[data-bseo]').forEach(b=>b.onclick=()=>{const d=DECKS.find(x=>x.name===b.dataset.bseo);if(!d)return;if(BUY.items.length&&BUY.edited&&!confirmReplace())return;buyLoad(d,d.name);BUY.dealAt=performance.now();renderBuy();scrollTo({top:0,behavior:'smooth'})});
  if($('bimpfile'))$('bimpfile').onclick=()=>$('bimpin').click();
  if($('bimpin'))$('bimpin').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;if(f.size>200000){BUY.imp={err:true,miss:[],more:0};renderBuy();return}
    f.text().then(t=>buyImport(t,f.name.replace(/\.(ydk|txt)$/i,'')))};
  if($('bimppaste'))$('bimppaste').onclick=()=>{BUY.impOpen=!BUY.impOpen;renderBuy();const t=$('bimpta');if(t)t.focus()};
  if($('bimpx'))$('bimpx').onclick=()=>{BUY.impOpen=false;renderBuy()};
  if($('bimpgo'))$('bimpgo').onclick=()=>buyImport($('bimpta').value,'Pasted list');
  if(!window.__dpClose){window.__dpClose=1;const shut=()=>{const p=document.getElementById('dpop'),b=document.getElementById('dpbtn');if(p&&!p.hidden){p.hidden=true;b&&b.setAttribute('aria-expanded','false')}};
    document.addEventListener('click',e=>{if(!e.target.closest('.dpick'))shut()});document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()})}
  function confirmReplace(){return window.confirm?confirm('Replace your deck with this one?'):true}
  const q=$('buyq'),res=$('buyres');
  q.oninput=()=>{const s=q.value.trim().toLowerCase();if(s.length<2){res.innerHTML='';return}
    const hits=DB.filter(r=>r.k!=='token'&&r.n.toLowerCase().includes(s)).sort((a,b)=>(b.n.toLowerCase().startsWith(s))-(a.n.toLowerCase().startsWith(s))||a.n.localeCompare(b.n)).slice(0,8);
    res.innerHTML=hits.length?hits.map(r=>{const p=buyPrice(r.id,BUY.tier);return `<button type="button" role="option" data-badd="${r.id}"><img loading="lazy" src="${artURL(r)}" alt=""><span>${esc(r.n)}${p!=null?`<small>${money(p)}</small>`:''}</span><b>${buyOK(r.id)?'+ Add':(LRB.prize.includes(r.id)?'Prize card':'Not on TCGplayer')}</b></button>`}).join(''):'<p class="note" style="margin:6px 8px">No card by that name.</p>'};
  res.onclick=e=>{const b=e.target.closest('[data-badd]');if(!b||!buyOK(+b.dataset.badd))return;buyAdd(b.dataset.badd);BUY.edited=true;renderBuy()};
  q.onfocus=()=>{if(!res.innerHTML)q.oninput()};
  if(!window.__bqClose){window.__bqClose=1;document.addEventListener('pointerdown',e=>{const r=document.getElementById('buyres');if(r&&r.innerHTML&&!e.target.closest('.bsearch'))r.innerHTML=''});
    document.addEventListener('keydown',e=>{const r=document.getElementById('buyres');if(e.key==='Escape'&&r)r.innerHTML=''})}
  app.querySelectorAll('[data-tier]').forEach(b=>b.onclick=()=>{BUY.tier=b.dataset.tier;BUY.picked=true;buysave();renderBuy()});
  ftWire();
  app.querySelector('.buy').onclick=e=>{
    const pb=e.target.closest('[data-bprint]');if(pb){buyPrintMenu(pb.dataset.bprint);return}
    const t=e.target.closest('[data-bplus],[data-bminus],[data-bdel]');if(!t)return;
    const it=bfind(t.dataset.bplus||t.dataset.bminus||t.dataset.bdel);if(!it)return;
    if(t.dataset.bplus)it.n=Math.min(9,it.n+1);else if(t.dataset.bminus)it.n-=1;else it.n=0;
    BUY.items=BUY.items.filter(x=>x.n>0);BUY.edited=true;if(!BUY.items.length){BUY.src='';BUY.from='';BUY.off=null}buysave();renderBuy()};
  if($('buyclr'))$('buyclr').onclick=()=>{BUY.imp=null;BUY.items=[];BUY.off=null;BUY.from='';BUY.src='';BUY.edited=false;buysave();renderBuy()};
  if($('buyfullx'))$('buyfullx').onclick=()=>{BUY.fullx=!BUY.fullx;renderBuy()};
  if($('buyfulls'))$('buyfulls').onclick=()=>{BUY.fullx=true;renderBuy()};
  if($('buyextra'))$('buyextra').onclick=()=>{BUY.items=BUY.items.filter(x=>x.z==='s'||!isExtraR(BYID.get(x.id)));for(const id of BUY.off.x)buyAdd(id);BUY.off.xin=true;BUY.off.lim=true;
    BUY.edited=true;buysave();renderBuy()};
  if($('buyextrax'))$('buyextrax').onclick=()=>{BUY.items=BUY.items.filter(x=>x.z==='s'||!isExtraR(BYID.get(x.id)));if(BUY.off)BUY.off.xin=false;buysave();renderBuy()};
  if($('buyside'))$('buyside').onclick=()=>{BUY.items=BUY.items.filter(x=>x.z!=='s');for(const id of BUY.off.s)buyAdd(id,1,'s');BUY.off.sin=true;BUY.off.lim=true;BUY.edited=true;buysave();renderBuy()};
  if($('buysidex'))$('buysidex').onclick=()=>{BUY.items=BUY.items.filter(x=>x.z!=='s');if(BUY.off)BUY.off.sin=false;buysave();renderBuy()};
  const open=()=>{if(buyCount()&&BUY.picked)buyNudge()};
  $('buygo').onclick=open;$('buygo2').onclick=open;buyBanner();
}
function buyNudge(){
  const tot=(document.querySelector('.buysum .btot b')||{}).textContent||'';
  const o=document.createElement('div');o.className='bkov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','bkh');
  o.innerHTML=`<div class="bkbox"><h2 id="bkh">Two steps on TCGplayer</h2><p class="bksub">Your cart opens in a new tab.</p>
    <div class="bkstep"><i>1</i><div><b>Tap Add to Cart</b><span>Tick ${esc(condText())} first. They apply to every card.</span></div></div>
    <div class="bkstep"><i>2</i><div><b>Tap Optimize my cart</b><span>It moves your cards to fewer sellers.</span></div></div>
    <p class="bkwarn"><b>Don't skip step 2.</b> Before Optimize, shipping alone can cost more than ${tot?`our whole ${esc(tot)} estimate`:'the cards'}.</p>
    <p class="bksub bkfine">Our total is an estimate. Your optimized cart can still come out higher or lower.</p>
    <button type="button" class="btn primary" id="bkgo">Got it, open TCGplayer ↗</button><button type="button" class="linkish bkno" id="bkno">Cancel</button></div>`;
  document.body.appendChild(o);
  const onKey=e=>{if(e.key==='Escape')shut()},shut=()=>{o.remove();document.removeEventListener('keydown',onKey)};
  document.addEventListener('keydown',onKey);o.onclick=e=>{if(e.target===o)shut()};
  document.getElementById('bkno').onclick=shut;
  document.getElementById('bkgo').onclick=()=>{window.open(buyURL(),'_blank','noopener');BUY.sent=tot||' ';shut();buyBanner();scrollTo(0,0)};
  document.getElementById('bkgo').focus();
}
function buyBanner(){
  if(!BUY.sent||document.getElementById('bkban'))return;const host=document.querySelector('.buy');if(!host)return;
  const b=document.createElement('div');b.id='bkban';b.className='bkban';b.setAttribute('role','status');
  b.innerHTML=`<div><b>Step 2: Optimize your cart</b><span>Back from TCGplayer? Tap Optimize${BUY.sent.trim()?` to get close to our ${esc(BUY.sent)} estimate`:''}. Skipping it can double what you pay.</span></div><a data-out href="${tcgOut('https://www.tcgplayer.com/cart/optimizer')}" target="_blank" rel="noopener">Optimize my cart ↗</a><button type="button" aria-label="Close">×</button>`;
  host.before(b);b.querySelector('button').onclick=()=>{BUY.sent=null;b.remove()};
}
async function buyPrintMenu(k){
  const it=bfind(k),id=it&&it.id,r=it&&BYID.get(id);if(!r||!it)return;
  openModal(`<button class="closex" data-close aria-label="Close">×</button><h3 style="margin:0 0 4px">${esc(r.n)}</h3><p class="note" style="margin:0 0 10px">Pick the set and rarity for this card.</p><div class="pmenu"><p class="note">Loading prints…</p></div>`);
  const rows=await buyPrints(id),box=modal.querySelector('.pmenu');if(!box)return;
  const pp=pr=>{const p=prPrice(pr,BUY.tier);return p==null?'':money(p)};
  box.innerHTML=`<button type="button" class="popt${it.pr?'':' on'}" data-pi="-1"><b>Use my build</b><span>${esc((BUYTIERS.find(t=>t.id===BUY.tier)||{}).name||'')} default</span><em>${(()=>{const p=buyPrice(id,BUY.tier);return p==null?'':money(p)})()}</em></button>`+
    (rows.length?rows.map((pr,i)=>`<button type="button" class="popt${it.pr&&it.pr[0]===pr[0]&&it.pr[1]===pr[1]?' on':''}" data-pi="${i}"><b>${esc(pr[2])}</b><span>${esc(pr[3])} · ${esc(pr[1])}${pr[5]!=null&&pr[4]==null?' · 1st Edition':''}</span><em>${pp(pr)}</em></button>`).join('')
      :'<p class="note">TCGplayer lists no separate prints for this card.</p>');
  box.onclick=e=>{const b=e.target.closest('[data-pi]');if(!b)return;const i=+b.dataset.pi;it.pr=i<0?null:rows[i];BUY.edited=true;closeModal();renderBuy()};
}



renderBuy();
})();
