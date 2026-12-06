(()=>{
const $=s=>document.querySelector(s),E=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),N=v=>Number.isFinite(+v)?+v:0;
const TY=["Conflit agriculteurs-éleveurs","Conflit intercommunautaire","Violence basée sur le genre","Réponse de paix","Autre"],TC=["#C0762E","#8C2F2B","#6B3F7A","#6B7A45","#7A6B5A"],
CT=["Urgence","Soins médicaux","Aide juridique","Soutien psychosocial","Hébergement","Réinsertion économique"],AA=["Éleveurs","Agriculteurs","Autorités locales","Forces de sécurité","Communautés"],
IN="mt-1 w-full rounded-2xl border border-line bg-cream px-4 py-2.5 text-sm",TB={inc:"incidents",news:"news",ann:"annuaire"},K="synex-demo-v1";
const T={last:["Dernier événement","Latest event","آخر حدث"],ev:["Derniers événements","Latest events","آخر الأحداث"],evA:["Tout le journal","Full log","السجل كاملاً"],nw:["Actualités","News","الأخبار"],nwA:["Toutes les actualités","All news","كل الأخبار"],
yr:["Année","Year","السنة"],pv:["Province","Province","الولاية"],ty:["Type","Type","النوع"],sr:["Rechercher…","Search…","بحث…"],rs:["Réinitialiser","Reset","إعادة ضبط"],more:["Voir plus","Show more","عرض المزيد"],dt:["Date","Date","التاريخ"],gv:["Gravité par province","Severity by province","الخطورة بحسب الولاية"],
k:[["Événements","Events","الأحداث"],["Localités","Localities","المحلّات"],["Acteurs","Actors","الأطراف"],["Décès","Deaths","الوفيات"]],none:["Aucune donnée publiée pour le moment.","No published data yet.","لا توجد بيانات منشورة بعد."],
cr:["Limites : geoBoundaries (ODbL). Fond © OpenStreetMap.","Boundaries: geoBoundaries (ODbL). Basemap © OpenStreetMap.","الحدود: geoBoundaries (ODbL). الخلفية © OpenStreetMap."],ex:["Export","Export","تصدير"],bl:["Blessés","Injured","جرحى"],zoom:["Cliquez pour zoomer","Click to zoom in","انقر للتكبير"],zm:["Zoomer sur ce groupe","Zoom to this group","تكبير على هذه المجموعة"],
cl:["Les cercles numérotés regroupent les événements proches : survolez ou touchez-les pour le détail, zoomez pour les séparer.","Numbered circles group nearby events: hover or tap for details, zoom in to split them.","الدوائر المرقّمة تجمع الأحداث المتقاربة: مرّر المؤشر أو المس للتفاصيل، وكبّر لفصلها."],
sim:["Simulé","Simulated","محاكى"],lc:["Localité","Locality","المحلّة"],pp:["Par page","Per page","لكل صفحة"],pv2:["Précédent","Previous","السابق"],nx:["Suivant","Next","التالي"],gm:["Mois","Month","الشهر"],gy:["Année","Year","السنة"],
jt:["Détail de l’événement","Event details","تفاصيل الحدث"],cd2:["Coordonnées","Coordinates","الإحداثيات"],nr:["Aucun événement ne correspond à ces filtres.","No event matches these filters.","لا يوجد حدث يطابق هذه المرشحات."]};
const D={inc:[],news:[],ann:[],set:{nom:"Synex",slogan:"",editeur:"",seuil_moyen:3,seuil_eleve:10},f:{y:"",p:"",t:"",q:""},sb:null,adm:false,ses:null,tab:"ov",ed:null,M:{},tg:"m",j:{q:"",pg:1,ps:10,x:new Set()},A:{}};
const feats=()=>(window.CHAD_ADM1&&window.CHAD_ADM1.features)||[],PV=()=>feats().map(f=>f.properties.shapeName).sort();
const byD=(a,b)=>String(b.date||"").localeCompare(String(a.date||"")),pub=()=>D.inc.filter(x=>x.statut==="publie"),pnews=()=>D.news.filter(x=>x.statut==="publie").sort(byD);
const fds=d=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(d||""));return m?m[3]+"/"+m[2]+"/"+m[1]:E(d||"")};
const IC={ed:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',on:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',off:'<path d="M17.9 17.9A10.9 10.9 0 0 1 12 19c-6.5 0-10-7-10-7a18 18 0 0 1 5.1-5.9M9.9 4.2A9.7 9.7 0 0 1 12 5c6.5 0 10 7 10 7a18 18 0 0 1-2.2 3.2"/><path d="m1 1 22 22"/>',dl:'<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>'};
const ib=(a,v,l,ic,c="")=>`<button type="button" data-${a}="${v}" class="pill ib ${c}" title="${l}" aria-label="${l}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[ic]}</svg></button>`;
const fd=d=>{const x=new Date(d+"T00:00:00");return isNaN(x)?E(d):x.toLocaleDateString(["fr","en","ar"][LG],{day:"numeric",month:"long",year:"numeric"})};
const lvl=d=>d>=N(D.set.seuil_eleve)?2:d>=N(D.set.seuil_moyen)?1:0,tci=x=>Math.max(0,TY.indexOf(x));
const stt=l=>({n:l.length,loc:new Set(l.map(i=>String(i.localite||"").toLowerCase()).filter(Boolean)).size,act:new Set(l.flatMap(i=>String(i.acteurs||"").split(";").map(s=>s.trim()).filter(Boolean))).size,d:l.reduce((s,i)=>s+N(i.deces),0)});
const flt=()=>pub().filter(i=>(!D.f.y||String(i.date).startsWith(D.f.y))&&(!D.f.p||i.province===D.f.p)&&(!D.f.t||i.type===D.f.t)&&(!D.f.q||[i.localite,i.province,i.acteurs,i.type,i.resume].join(" ").toLowerCase().includes(D.f.q)));
function toast(m){const e=document.createElement("div");e.setAttribute("role","status");e.className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-ink text-cream rounded-full px-5 py-2.5 text-sm shadow-lg z-50";e.textContent=m;document.body.append(e);setTimeout(()=>e.remove(),2800)}

/* ---------- Données : démo locale ou Supabase (schéma id + data jsonb) ---------- */
const inR=(x,y,r)=>{let o=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])o=!o}return o};
function seed(){let s=11;const r=()=>(s=(s*1664525+1013904223)>>>0)/4294967296,F=feats();if(!F.length)return[];
return Array.from({length:160},(_,i)=>{const f=F[i%F.length],g=f.geometry,ring=g.type==="MultiPolygon"?g.coordinates[0][0]:g.coordinates[0],xs=ring.map(p=>p[0]),ys=ring.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys);let lo=ring[0][0],la=ring[0][1];
for(let k=0;k<400;k++){const a=x0+r()*(Math.max(...xs)-x0),b=y0+r()*(Math.max(...ys)-y0);if(inR(a,b,ring)){lo=a;la=b;break}}
const q=r(),a=Math.floor(r()*5),b=(a+1+Math.floor(r()*4))%5;return{id:"d"+i,date:new Date(Date.UTC(2025,0,1)+r()*680*864e5).toISOString().slice(0,10),province:f.properties.shapeName,departement:"Zone simulée",localite:"Localité fictive "+(i+1),lat:+la.toFixed(4),lon:+lo.toFixed(4),
type:TY[q<.4?0:q<.66?1:q<.78?2:q<.94?3:4],acteurs:AA[a]+"; "+AA[b],deces:r()<.2?1+Math.floor(r()*6):0,blesses:Math.floor(r()*8),resume:"Cas simulé, sans correspondance avec un signalement réel.",statut:"publie",exemple:true}})}
const dnews=()=>[["2026-10-05","Veille communautaire","Scénario simulé : remontée d’une alerte locale vers les équipes de veille."],["2026-09-18","Dialogue préventif","Exemple fictif d’une rencontre entre acteurs communautaires."],["2026-08-27","Partage des ressources","Publication simulée d’une information de prévention."],["2026-07-12","Mécanisme d’orientation","Scénario de démonstration d’orientation vers les services compétents."]].map(([date,titre,texte],i)=>({id:"n"+i,date,titre,texte,statut:"publie",exemple:true}));
const persist=()=>{try{localStorage.setItem(K,JSON.stringify({inc:D.inc,news:D.news,ann:D.ann,set:D.set}))}catch(e){toast("Stockage local indisponible.")}};
async function load(){const c=window.APP_CONFIG;
if(c&&c.SUPABASE_URL&&!/VOTRE/.test(c.SUPABASE_URL)&&window.supabase){D.sb=D.sb||supabase.createClient(c.SUPABASE_URL,c.SUPABASE_ANON_KEY);
const{data:s}=await D.sb.auth.getSession();D.ses=s.session;D.adm=false;if(D.ses){const r=await D.sb.rpc("is_admin");D.adm=r.data===true}
for(const[k,n]of Object.entries(TB)){const{data,error}=await D.sb.from(n).select("id,data");if(!error)D[k]=(data||[]).map(r=>({...r.data,id:r.id}))}
const{data}=await D.sb.from("settings").select("id,data").eq("id","site");if(data&&data[0])D.set={...D.set,...data[0].data}}
else{try{const j=JSON.parse(localStorage.getItem(K));if(j)Object.assign(D,j);else{D.inc=seed();D.news=dnews();persist()}}catch(e){D.inc=seed();D.news=dnews()}}
render()}
async function save(k,id,o){if(D.sb){const{error}=k==="set"?await D.sb.from("settings").upsert({id:"site",data:o}):await D.sb.from(TB[k]).upsert({id,data:o});if(error)return toast("Écriture refusée (droits administrateur requis).");await load()}
else{if(k==="set")D.set=o;else{const a=D[k],i=a.findIndex(x=>x.id===id);i>=0?a[i]={...o,id}:a.push({...o,id})}persist();render()}toast("Enregistré.")}
async function del(k,id){if(D.sb){const{error}=await D.sb.from(TB[k]).delete().eq("id",id);if(error)return toast("Suppression refusée.");await load()}else{D[k]=D[k].filter(x=>x.id!==id);persist();render()}toast("Supprimé.")}
async function bulk(rows){if(D.sb){const{error}=await D.sb.from("incidents").upsert(rows.map(o=>({id:uid("i"),data:o})));if(error)return toast("Import refusé : "+error.message);await load()}else{rows.forEach(o=>D.inc.push({...o,id:uid("i")}));persist();render()}}
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* ---------- Carte interactive (Leaflet + ADM1 + regroupement de points) ---------- */
const tch=()=>!!(window.matchMedia&&matchMedia("(hover: none)").matches);
/* Synthèse d'un groupe d'incidents : total, décès, répartition par type, provinces */
const cs=l=>{const ty=TY.map(x=>l.filter(i=>i.type===x).length),pv={};l.forEach(i=>{const p=i.province||"—";pv[p]=(pv[p]||0)+1});
return{n:l.length,d:l.reduce((s,i)=>s+N(i.deces),0),ty,pv:Object.entries(pv).sort((a,b)=>b[1]-a[1]),top:ty.indexOf(Math.max(...ty))}};
const csum=(l,full)=>{const s=cs(l);
return`<div class="sx-c"><p class="sx-h"><b>${s.n}</b> ${t(U.ev)} · <b>${s.d}</b> ${t(U.dc)}</p>${TY.map((x,i)=>s.ty[i]?`<p class="sx-r"><i style="background:${TC[i]}"></i><span>${E(x)}</span><b>${s.ty[i]}</b></p>`:"").join("")}
<p class="sx-m">${s.pv.slice(0,3).map(([p,c])=>E(p)+" ("+c+")").join(" · ")}${s.pv.length>3?" …":""}</p>
${full?`<button type="button" data-cz class="sx-b">${t(T.zm)}</button>`:`<p class="sx-m sx-hint">${t(T.zoom)}</p>`}</div>`};
const dot=(LF,i)=>{const c=TC[tci(i.type)],d=N(i.deces),z=d?18:13;
return LF.divIcon({className:"sx-dot",html:`<i style="background:${c};width:${z}px;height:${z}px${d?`;box-shadow:0 0 0 4px ${c}40`:""}"></i>`,iconSize:[z,z]})};
const ipop=i=>{const c=TC[tci(i.type)];
return`<div class="sx-p">${i.exemple?`<span class="sx-d">${t(T.sim)}</span>`:""}<p class="sx-t">${E(i.localite)}</p>
<p class="sx-m">${E(i.province)}${i.departement?" · "+E(i.departement):""} · ${fd(i.date)}</p>
<p class="sx-ty"><i style="background:${c}"></i>${E(i.type)}</p>
<div class="sx-k"><span><b>${N(i.deces)}</b> ${t(U.dc)}</span><span><b>${N(i.blesses)}</b> ${t(T.bl)}</span></div>
${i.acteurs?`<p class="sx-m">${E(i.acteurs)}</p>`:""}${i.resume?`<p class="sx-s">${E(i.resume)}</p>`:""}</div>`};
function mount(id,list){const el=$("#"+id),LF=window.L;if(!el)return;const F=window.CHAD_ADM1;
if(!LF||!F||!LF.map){el.innerHTML='<p class="p-6 text-sm text-mute">Carte indisponible : vérifiez la connexion.</p>';return}
if(D.M[id])D.M[id].remove();const m=D.M[id]=LF.map(el,{scrollWheelZoom:false,preferCanvas:true}),tc=tch();
m.createPane("mask");m.getPane("mask").style.zIndex=300;
LF.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"© OpenStreetMap",bounds:[[7,13],[24.2,24.2]]}).addTo(m);
const pr={};list.forEach(i=>{const p=pr[i.province]=pr[i.province]||{n:0,d:0};p.n++;p.d+=N(i.deces)});
const g=LF.geoJSON(F,{style:f=>{const v=pr[f.properties.shapeName];return{color:"#C9B89C",weight:1,fillColor:v?FILL[lvl(v.d)]:"#E6DAC6",fillOpacity:v?.85:.5}},
onEachFeature:(f,l)=>{const n=f.properties.shapeName,v=pr[n]||{n:0,d:0};l.bindTooltip(E(n),{sticky:true});l.bindPopup(`<b>${E(n)}</b><br>${v.n} ${t(U.ev)} · ${v.d} ${t(U.dc)}`);l.on({mouseover:()=>l.setStyle({weight:2.5,color:"#2B2118"}),mouseout:()=>g.resetStyle(l)})}}).addTo(m);
/* Regroupement : un cercle numéroté par grappe, couleur = type dominant, taille = effectif */
const CL=!!LF.markerClusterGroup,
ic=c=>{const s=cs(c.getAllChildMarkers().map(x=>x.options.inc)),col=TC[s.top],z=s.n<10?38:s.n<50?46:56;
return LF.divIcon({className:"sx-cl",html:`<div style="width:${z}px;height:${z}px;background:${col};box-shadow:0 0 0 5px ${col}40"><span>${s.n}</span></div>`,iconSize:[z,z]})},
cg=CL?LF.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:56,spiderfyOnMaxZoom:true,chunkedLoading:true,zoomToBoundsOnClick:!tc,iconCreateFunction:ic}):LF.layerGroup(),ms=[];
list.forEach(i=>{const a=+i.lat,b=+i.lon;if(i.lat===""||i.lon===""||i.lat==null||i.lon==null||!Number.isFinite(a)||!Number.isFinite(b)||a<7||a>24||b<13||b>25)return;
const mk=LF.marker([a,b],{icon:dot(LF,i),inc:i,alt:String(i.localite||""),riseOnHover:true});
if(!tc)mk.bindTooltip(`<b>${E(i.localite)}</b><br>${fd(i.date)} · ${E(i.type)}`,{direction:"top",offset:[0,-6],className:"sx-tip"});
mk.bindPopup(ipop(i),{className:"sx-pop",maxWidth:270});ms.push(mk)});
if(CL)cg.addLayers(ms);else ms.forEach(x=>x.addTo(cg));cg.addTo(m);
if(CL){let cur;
if(!tc){cg.on("clustermouseover",a=>a.layer.bindTooltip(csum(a.layer.getAllChildMarkers().map(x=>x.options.inc)),{direction:"top",offset:[0,-4],className:"sx-tip",opacity:1}).openTooltip());cg.on("clustermouseout",a=>a.layer.unbindTooltip())}
else{cg.on("clusterclick",a=>{cur=a.layer;a.layer.bindPopup(csum(a.layer.getAllChildMarkers().map(x=>x.options.inc),true),{className:"sx-pop",maxWidth:270}).openPopup()});
m.on("popupopen",e=>{const n=e.popup.getElement(),b=n&&n.querySelector("[data-cz]");if(b)b.onclick=()=>{e.popup.close();cur&&cur.zoomToBounds({padding:[30,30]})}})}}
const holes=[];F.features.forEach(f=>{const gm=f.geometry;if(!gm)return;(gm.type==="Polygon"?[gm.coordinates]:gm.coordinates).forEach(pg=>pg.forEach(r=>holes.push(r.map(c=>[c[1],c[0]]))))});
LF.polygon([[[-90,-360],[-90,360],[90,360],[90,-360]],...holes],{pane:"mask",renderer:LF.svg({pane:"mask"}),stroke:false,fillColor:"#EFE6D6",fillOpacity:1,interactive:false}).addTo(m);
const gb=g.getBounds();m.fitBounds(gb.pad(.04),{maxZoom:6});m.setMinZoom(m.getZoom());m.setMaxBounds(gb.pad(.12));m.options.maxBoundsViscosity=1;requestAnimationFrame(()=>el.isConnected&&m.invalidateSize())}
const lg=l=>`<div class="flex flex-wrap gap-x-3 gap-y-1 text-xs mt-3">${TY.map((x,i)=>`<span class="flex items-center gap-1"><i class="w-2.5 h-2.5 rounded-full inline-block" style="background:${TC[i]}"></i>${E(x)} (${l.filter(e=>e.type===x).length})</span>`).join("")}</div>
<div class="flex flex-wrap gap-x-3 gap-y-1 text-xs mt-2 items-center"><span class="text-mute">${t(U.dc)}</span>${U.bd.map((b,i)=>`<span class="flex items-center gap-1"><i class="w-3 h-3 rounded inline-block" style="background:${FILL[i]}"></i>${t(b[0])}</span>`).join("")}</div><p class="text-[11px] text-mute mt-2">${t(T.cl)}</p><p class="text-[10px] text-mute mt-1">${t(T.cr)}</p>`;

/* ---------- Accueil : carte, dernier événement, actualités ---------- */
window.hero=()=>{const P=pub(),s=stt(P);H($("#demoT"),"");$("#badge").textContent=P.some(x=>x.exemple)?t(U.badge):"";const el=$("#mapHero");if(el)el.style.height="340px";mount("mapHero",P);H($("#legendH"),lg(P));H($("#heroInfo"),`<p class="text-sm text-mute"><b class="text-ink">${s.n}</b> ${t(U.ev)} · <b class="text-ink">${s.d}</b> ${t(U.dc)}</p>`)};
window.counters=()=>{const s=stt(pub());[s.n,s.loc,s.act,s.d].forEach((v,i)=>{const el=$("#c"+i);if(!el)return;const s0=performance.now(),f=n=>{const k=Math.min(1,(n-s0)/1100);el.textContent=Math.round(v*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})};
const A0=window.rApercu;
window.rApercu=()=>{const P=[...pub()].sort(byD),a=P[0],nw=pnews().slice(0,4),ar=arr();
const ev=a?`<div class="grid lg:grid-cols-12 gap-5 mt-6"><article class="lg:col-span-5 card lift p-6 rv bg-ink text-cream border-ink relative overflow-hidden"><div class="absolute -top-10 -end-10 w-40 h-40 rounded-full opacity-20" style="background:${TC[tci(a.type)]}"></div>
<p class="kick !text-cream/70 flex items-center gap-2"><span class="relative flex w-2.5 h-2.5"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-ochre opacity-75"></span><span class="relative inline-flex rounded-full w-2.5 h-2.5 bg-ochre"></span></span>${t(T.last)}</p>
<h3 class="text-3xl font-extrabold mt-3">${E(a.localite)}</h3><p class="text-sm opacity-75 mt-1">${E(a.province)} · ${fd(a.date)}</p><p class="text-sm mt-4 opacity-90">${E(a.resume)}</p>
<div class="mt-5 flex flex-wrap gap-2 text-xs font-semibold"><span class="rounded-full px-3 py-1" style="background:${TC[tci(a.type)]}">${E(a.type)}</span><span class="rounded-full px-3 py-1 bg-white/15">${N(a.deces)} ${t(U.dc)}</span></div></article>
<ol class="lg:col-span-7 space-y-3">${P.slice(1,5).map((e,i)=>`<li class="card lift p-4 rv flex gap-4 items-center" style="transition-delay:${(i+1)*90}ms"><span class="w-1.5 self-stretch rounded-full" style="background:${TC[tci(e.type)]}"></span><div class="flex-1 min-w-0"><p class="font-bold truncate">${E(e.localite)} <span class="font-normal text-mute text-sm">· ${E(e.province)}</span></p><p class="text-xs text-mute mt-0.5">${fd(e.date)} · ${E(e.type)}</p></div><span class="text-sm font-bold ${N(e.deces)?"text-bord":"text-mute"}">${N(e.deces)} ${t(U.dc)}</span></li>`).join("")}</ol></div>`:`<p class="card p-8 text-center text-mute mt-6">${t(T.none)}</p>`;
const nws=nw.length?`<div class="grid md:grid-cols-6 gap-4 mt-6">${nw.map((n,i)=>`<a href="#news" class="card lift group p-6 rv block ${i===0?"md:col-span-6 lg:col-span-3 bg-bord text-cream border-bord":"md:col-span-3 lg:col-span-1"}" style="transition-delay:${i*90}ms"><time class="kick ${i?"":"!text-cream/70"}">${fd(n.date)}</time><h3 class="font-bold ${i?"text-lg":"text-2xl"} mt-2">${E(n.titre)}</h3><p class="text-sm mt-2 ${i?"text-mute":"opacity-90"} line-clamp-3">${E(n.texte)}</p><span class="inline-block mt-3 transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1">${ar}</span></a>`).join("")}</div>`:`<p class="card p-8 text-center text-mute mt-6">${t(T.none)}</p>`;
return A0()+`<section class="mt-16"><div class="flex flex-wrap justify-between items-end gap-3 rv"><div><p class="kick">${t(U.kick)}</p><h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">${t(T.ev)}</h2></div><a href="#tableau-de-bord" class="pill">${t(T.evA)} ${ar}</a></div>${ev}</section>
<section class="mt-16"><div class="flex flex-wrap justify-between items-end gap-3 rv"><h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight">${t(T.nw)}</h2><a href="#news" class="pill">${t(T.nwA)} ${ar}</a></div>${nws}</section>`};
window.news=()=>{const l=pnews(),ys=[...new Set(l.map(n=>String(n.date).slice(0,4)))].sort().reverse();if(ny!=="all"&&!ys.includes(ny))ny="all";
H($("#newsL"),l.filter(n=>ny==="all"||String(n.date).startsWith(ny)).map((n,i)=>`<article class="card lift p-6 group rv" style="transition-delay:${(i%6)*70}ms"><time class="kick">${fd(n.date)}</time><h3 class="font-bold text-xl mt-2">${E(n.titre)}</h3><p class="text-mute text-sm mt-2">${E(n.texte)}</p><span class="inline-block mt-3 text-bord transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1">${arr()}</span></article>`).join("")||`<p class="text-mute">${t(T.none)}</p>`);
H($("#newsF"),[["all",t(U.all)],...ys.map(y=>[y,y])].map(([v,n])=>`<button class="pill ${v===ny?"on":""}" data-a="ny" data-v="${v}">${n}</button>`).join(""))};

/* ---------- Pagination partagée (journal public + administration) ---------- */
const pager=(n,pg,ps,sc,w)=>{const P=Math.max(1,Math.ceil(n/ps)),a=n?(pg-1)*ps+1:0,b=Math.min(n,pg*ps),nums=[...new Set([1,pg-1,pg,pg+1,P].filter(p=>p>=1&&p<=P))].sort((x,y)=>x-y);let pb="";
nums.forEach((p,i)=>{if(i&&p-nums[i-1]>1)pb+='<span class="px-1 text-mute">…</span>';pb+=`<button type="button" data-pg="${sc}|${p}" class="pill !px-3 !py-1 ${p===pg?"on":""}" ${p===pg?'aria-current="page"':""}>${p}</button>`});
const nb=(p,lb,s,dis)=>`<button type="button" data-pg="${sc}|${p}" aria-label="${lb}" class="pill !px-3 !py-1 ${dis?"opacity-40 pointer-events-none":""}" ${dis?"disabled":""}><span class="inline-block rtl:rotate-180">${s}</span></button>`;
return`<div class="flex flex-wrap items-center justify-between gap-3 mt-4 text-sm"><p class="text-mute tabular-nums">${a}–${b} / ${n}</p><div class="flex items-center gap-1 flex-wrap" style="direction:ltr">${nb(pg-1,w.pv,"‹",pg<=1)}${pb}${nb(pg+1,w.nx,"›",pg>=P)}</div>
<label class="text-xs text-mute flex items-center gap-2">${w.pp}<select data-ps="${sc}" class="rounded-full border border-line bg-cream px-2 py-1 text-sm">${[10,25,50,100].map(v=>`<option ${v===ps?"selected":""}>${v}</option>`).join("")}</select></label></div>`};
const pw=()=>({pv:t(T.pv2),nx:t(T.nx),pp:t(T.pp)});

/* ---------- Tableau de bord : courbe de tendance (lignes uniquement) ---------- */
const PEACE=TY[3],loc=()=>["fr","en","ar"][LG];
function series(l){const g=D.tg,n=g==="y"?4:7,key=i=>String(i.date).slice(0,n),ok=l.filter(i=>/^\d{4}(-\d{2})?$/.test(key(i))&&key(i).length===n);if(!ok.length)return null;
const b={};ok.forEach(i=>{const k=key(i),o=b[k]=b[k]||[0,0,0];i.type===PEACE?o[1]++:o[0]++;o[2]+=N(i.deces)});
const ks=Object.keys(b).sort(),all=[];
if(g==="y"){for(let y=+ks[0];y<=+ks[ks.length-1];y++)all.push(String(y))}
else{let[y,m]=ks[0].split("-").map(Number);const[y2,m2]=ks[ks.length-1].split("-").map(Number);while(y<y2||(y===y2&&m<=m2)){all.push(y+"-"+String(m).padStart(2,"0"));if(++m>12){m=1;y++}}}
const K=all.slice(g==="y"?-10:-24),S=[0,1,2].map(j=>K.map(k=>(b[k]||[0,0,0])[j]));return{K,S}}
const klab=k=>k.length===4?k:new Date(+k.slice(0,4),+k.slice(5,7)-1,1).toLocaleDateString(loc(),{month:"short",year:"2-digit"});
const SC=["#2B2118","#6B7A45","#8C2F2B"];
function trd(l){const el=$("#trend");if(!el)return;const s=series(l);
H($("#serF"),U.ser.map((n,i)=>`<button type="button" class="pill flex items-center gap-1 ${ser[i]?"":"opacity-40"}" data-ser="${i}" aria-pressed="${!!ser[i]}"><span class="w-2 h-2 rounded-full" style="background:${SC[i]}"></span>${t(n)}</button>`).join("")+`<span class="w-px bg-line mx-1"></span>`+[["m",T.gm],["y",T.gy]].map(([v,n])=>`<button type="button" class="pill ${D.tg===v?"on":""}" data-gr="${v}">${t(n)}</button>`).join(""));
if(!s)return H(el,'<p class="text-sm text-mute p-6 text-center">—</p>');
const{K,S}=s,n=K.length,X=i=>34+(n===1?236:i*472/(n-1)),mx=Math.max(1,...S.flatMap((a,j)=>ser[j]?a:[])),Y=v=>150-v/mx*130,st=Math.ceil(n/12),r=n>16?2.4:3;
const Ln=(a,c,nm)=>`<polyline fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${a.map((v,i)=>X(i)+","+Y(v)).join(" ")}"/>${a.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="${r}" fill="${c}"><title>${klab(K[i])} · ${nm} : ${v}</title></circle>`).join("")}`;
H(el,`<svg viewBox="0 0 540 175" class="w-full" role="img" aria-label="${t(U.tr)}"><g stroke="#E4D9C7">${[0,.5,1].map(k=>`<line x1="30" x2="530" y1="${150-k*130}" y2="${150-k*130}"/>`).join("")}</g>
<g font-size="9" fill="#7A6B5A">${K.map((k,i)=>i%st===0?`<text x="${X(i)}" y="168" text-anchor="middle">${klab(k)}</text>`:"").join("")}<text x="24" y="24" text-anchor="end">${mx}</text><text x="24" y="153" text-anchor="end">0</text></g>${[0,1,2].map(j=>ser[j]?Ln(S[j],SC[j],t(U.ser[j])):"").join("")}</svg>`)}

/* ---------- Tableau de bord : filtres, indicateurs, carte ---------- */
window.rTab=()=>`<p class="kick rv">${t(TABS[5][1])}</p><div class="flex flex-wrap justify-between items-end gap-4 rv"><h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">${t(U.d_t)}</h2></div><div id="fb" class="card p-4 mt-6"></div><div id="dr"></div>`;
window.dash=()=>{const P=pub(),ys=[...new Set(P.map(i=>String(i.date).slice(0,4)))].filter(y=>y.length===4).sort().reverse(),ps=[...new Set(P.map(i=>i.province).filter(Boolean))].sort();
const sel=(k,l,o)=>`<label class="kick block">${l}<select data-f="${k}" class="${IN} normal-case tracking-normal font-medium"><option value="">${t(U.all)}</option>${o.map(x=>`<option ${D.f[k]===x?"selected":""}>${E(x)}</option>`).join("")}</select></label>`;
H($("#fb"),`<div class="grid sm:grid-cols-2 lg:grid-cols-[1fr_1.3fr_1.8fr_auto] gap-3 items-end">${sel("y",t(T.yr),ys)}${sel("p",t(T.pv),ps)}${sel("t",t(T.ty),TY)}<button type="button" data-x="rst" class="pill !py-2.5">${t(T.rs)}</button></div>`);dres()};
function dres(){const l=flt(),s=stt(l),bt=TY.map((x,i)=>[x,l.filter(e=>e.type===x).length,TC[i]]),mx=Math.max(1,...bt.map(x=>x[1])),pr={};
l.forEach(i=>{const p=pr[i.province||"—"]=pr[i.province||"—"]||{n:0,d:0};p.n++;p.d+=N(i.deces)});const prs=Object.entries(pr).sort((a,b)=>b[1].d-a[1].d||b[1].n-a[1].n).slice(0,6);
H($("#dr"),`<div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">${[s.n,s.loc,s.act,s.d].map((v,i)=>`<div class="card p-5"><p class="text-4xl font-extrabold tabular-nums ${["text-ink","text-ochre","text-olive","text-bord"][i]}">${v}</p><p class="text-sm text-mute mt-1">${t(T.k[i])}</p></div>`).join("")}</div>
<div class="grid lg:grid-cols-12 gap-5 mt-5"><div class="lg:col-span-7 card p-5"><div class="flex justify-between flex-wrap gap-2"><h3 class="font-bold">${t(U.tr)}</h3><div id="serF" class="flex flex-wrap items-center gap-2 text-xs"></div></div><div id="trend" class="mt-2" style="direction:ltr"></div></div>
<div class="lg:col-span-5 card p-5"><h3 class="font-bold mb-3">${t(U.th_t)} <span class="text-xs font-normal text-mute">${t(U.clk)}</span></h3>${bt.map(([n,c,col])=>`<button type="button" data-ft="${E(n)}" class="w-full text-start group mb-3"><div class="flex justify-between text-sm"><span class="${D.f.t===n?"font-bold":""}">${E(n)}</span><span class="text-mute">${c}</span></div><div class="h-2.5 rounded-full bg-line mt-1 overflow-hidden"><div class="bar h-full rounded-full" style="width:${c/mx*100}%;background:${col}"></div></div></button>`).join("")}</div>
<div class="lg:col-span-7 card p-5"><h3 class="font-bold mb-2">${t(U.cm)}</h3><div id="mapD" style="height:420px" class="rounded-2xl overflow-hidden"></div>${lg(l)}</div>
<div class="lg:col-span-5 card p-5"><h3 class="font-bold mb-2">${t(T.gv)}</h3>${prs.map(([p,v])=>{const b=lvl(v.d);return`<div class="flex items-center justify-between gap-2 py-2 border-t border-line first:border-0"><div><b class="text-sm">${E(p)}</b><p class="text-xs text-mute">${v.n} ${t(U.ev)} · ${v.d} ${t(U.dc)}</p></div><span class="text-xs font-semibold rounded-full px-2.5 py-1 text-white" style="background:${BC[b]}">${t(U.bd[b][0])}</span></div>`}).join("")||"—"}<p class="text-xs text-mute mt-3">${t(U.gr_n)}</p></div></div>
<div class="card p-5 mt-5"><div class="flex flex-wrap items-center justify-between gap-3 mb-3"><h3 class="font-bold">${t(U.jr)} <span id="jrc" class="text-xs font-normal text-mute"></span></h3>
<div class="flex flex-wrap items-center gap-2"><input data-jq type="search" value="${E(D.j.q)}" placeholder="${E(t(U.sr))}" aria-label="${E(t(U.sr))}" class="rounded-full border border-line bg-cream px-4 py-1.5 text-sm w-full sm:w-64"><span class="kick">${t(T.ex)}</span><button type="button" data-x="csv" class="pill">CSV</button><button type="button" data-x="xlsx" class="pill on">Excel</button></div></div><div id="jrb"></div></div>`);
trd(l);mount("mapD",l);jrn()}

/* ---------- Journal : modèle du fichier HTML (recherche) + pagination ---------- */
const jfl=()=>{const q=D.j.q;return flt().filter(i=>!q||[i.localite,i.province,i.departement,i.acteurs,i.type,i.resume].join(" ").toLowerCase().includes(q)).sort(byD)};
function jrn(){const el=$("#jrb");if(!el)return;const r=jfl(),J=D.j,P=Math.max(1,Math.ceil(r.length/J.ps));J.pg=Math.min(J.pg,P);const o=(J.pg-1)*J.ps,sl=r.slice(o,o+J.ps),hd=[U.jc[0],T.dt,T.lc,U.jc[3],U.jc[4],U.jc[5]];
$("#jrc").textContent="· "+r.length;
H(el,`<div class="sc"><table class="w-full text-sm min-w-[640px]"><tr class="text-[11px] text-mute uppercase">${hd.map(c=>`<th class="p-2 text-start">${t(c)}</th>`).join("")}</tr>${sl.map((e,i)=>{const op=J.x.has(e.id);return`<tr class="border-t border-line hover:bg-cream transition align-top"><td class="p-2 text-mute tabular-nums">${o+i+1}</td><td class="p-2 whitespace-nowrap">${fd(e.date)}</td>
<td class="p-2"><button type="button" data-jx="${E(e.id)}" aria-expanded="${op}" class="text-start font-semibold hover:text-bord inline-flex items-center gap-1"><span class="text-bord text-xs inline-block transition ${op?"rotate-90":""} rtl:rotate-180">▸</span>${E(e.localite)}</button><p class="text-xs text-mute ps-4">${E(e.province)}</p></td>
<td class="p-2"><i class="w-2 h-2 rounded-full inline-block me-1" style="background:${TC[tci(e.type)]}"></i>${E(e.type)}</td><td class="p-2">${E(e.acteurs)}</td><td class="p-2 ${N(e.deces)?"font-bold text-bord":""}">${N(e.deces)}</td></tr>${op?`<tr class="bg-cream"><td></td><td colspan="5" class="p-3 text-sm"><p class="kick mb-1">${t(T.jt)}</p>${e.resume?`<p>${E(e.resume)}</p>`:""}<p class="text-xs text-mute mt-1">${N(e.blesses)} ${t(T.bl)}${e.lat!==""&&e.lat!=null&&e.lon!==""&&e.lon!=null?` · ${t(T.cd2)} ${E(e.lat)}, ${E(e.lon)}`:""}${e.exemple?` · <b class="text-ochre">${t(T.sim)}</b>`:""}</p></td></tr>`:""}`}).join("")||`<tr><td colspan="6" class="p-6 text-center text-mute">${t(T.nr)}</td></tr>`}</table></div>${r.length?pager(r.length,J.pg,J.ps,"jr",pw()):""}`)}
const dl=(b,n)=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)};
const rows=()=>jfl().map(i=>({date:i.date,province:i.province,departement:i.departement,localite:i.localite,lat:i.lat,lon:i.lon,type:i.type,acteurs:i.acteurs,deces:N(i.deces),blesses:N(i.blesses),resume:i.resume}));
function exp(k,r=rows(),n="synex-evenements-"+new Date().toISOString().slice(0,10),sh="Événements"){if(!r.length)return toast("Aucune donnée à exporter.");
if(k==="xlsx"&&window.XLSX){const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.json_to_sheet(r),sh);XLSX.writeFile(w,n+".xlsx")}
else{const c=[...new Set(r.flatMap(x=>Object.keys(x)))],q=v=>{let s=String(v??"");if(/^[=+\-@]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'};dl(new Blob(["\ufeff"+c.join(";")+"\r\n"+r.map(x=>c.map(y=>q(x[y])).join(";")).join("\r\n")],{type:"text/csv;charset=utf-8"}),n+".csv")}}

/* ---------- Administration : listings filtrables, triables, paginés ---------- */
const ST=[["brouillon","Brouillon"],["publie","Publié"]],FM={
inc:{l:"Incidents",s:"un incident",ti:i=>i.localite,sb:i=>fd(i.date)+" · "+E(i.type),on:"Publié",off:"Brouillon",tg:["Publier","Dépublier"],df:{type:TY[0],statut:"brouillon"},f:[["date","Date","date",1],["province","Province","text",1,"PV"],["departement","Département"],["localite","Localité","text",1],["lat","Latitude (7 à 24)","number"],["lon","Longitude (13 à 25)","number"],["type","Type","select",1,TY],["acteurs","Acteurs (séparés par ;)"],["deces","Décès","number"],["blesses","Blessés","number"],["resume","Résumé factuel, sans nom de victime","textarea",0,0,1],["statut","Statut","select",0,ST]]},
news:{l:"Actualités",s:"une actualité",ti:i=>i.titre,sb:i=>fd(i.date),on:"Publié",off:"Brouillon",tg:["Publier","Dépublier"],df:{statut:"brouillon"},f:[["titre","Titre","text",1,0,1],["date","Date","date",1],["texte","Texte","textarea",1,0,1],["statut","Statut","select",0,ST]]},
ann:{l:"Annuaire",s:"un service",ti:i=>i.nom,sb:i=>E(i.categorie)+(i.tel?" · "+E(i.tel):""),on:"Confirmé",off:"À confirmer",tg:["Confirmer","Retirer"],df:{categorie:CT[0]},f:[["nom","Nom du service","text",1],["categorie","Catégorie","select",1,CT],["localite","Localité"],["tel","Téléphone"],["horaires","Horaires"],["confirme","Coordonnées confirmées (publiées)","check",0,0,1]]}};
const MENU=[["ov","Vue d’ensemble"],["inc","Incidents"],["news","Actualités"],["ann","Annuaire"],["imp","Import Excel / CSV"],["set","Paramètres"]];
const isOn=(k,x)=>k==="ann"?!!x.confirme:x.statut==="publie",ge=v=>v!==""&&v!=null&&Number.isFinite(+v),hasGeo=x=>ge(x.lat)&&ge(x.lon),outGeo=x=>hasGeo(x)&&(+x.lat<7||+x.lat>24||+x.lon<13||+x.lon>25),yr=d=>String(d||"").slice(0,4);
const op=o=>(typeof o==="function"?o():o).map(x=>Array.isArray(x)?x:[x,x]),demo=x=>x.exemple?' <span class="text-[10px] text-ochre font-bold">DÉMO</span>':"";
const stF=k=>({k:"st",l:"Statut",o:[["on",FM[k].on],["off",FM[k].off]],t:(x,v)=>isOn(k,x)===(v==="on")}),
years=k=>({k:"y",l:"Année",o:()=>[...new Set(D[k].map(x=>yr(x.date)).filter(y=>y.length===4))].sort().reverse(),t:(x,v)=>yr(x.date)===v});
const bdg=(k,x)=>{const ok=isOn(k,x);return`<span class="text-xs font-semibold rounded-full px-2.5 py-1 whitespace-nowrap ${ok?"bg-olive/15 text-olive":"bg-ochre/15 text-ochre"}">${ok?FM[k].on:FM[k].off}</span>`};
const STC=k=>({k:"st",l:"Statut",d:1,s:x=>isOn(k,x)?1:0,r:x=>bdg(k,x)});
const AC_={
inc:{ph:"Localité, province, acteurs, résumé…",sf:["localite","province","departement","acteurs","type","resume"],d:["date",-1],
cols:[{k:"date",l:"Date",d:-1,s:x=>x.date||"",r:x=>`<span class="whitespace-nowrap tabular-nums">${fds(x.date)}</span>`},
{k:"localite",l:"Localité",d:1,s:x=>String(x.localite||"").toLowerCase(),r:x=>`<b>${E(x.localite)}</b>${demo(x)}<p class="text-xs text-mute">${E(x.province)}${x.departement?" · "+E(x.departement):""}</p>`},
{k:"type",l:"Type",d:1,s:x=>x.type||"",r:x=>`<i class="w-2 h-2 rounded-full inline-block me-1" style="background:${TC[tci(x.type)]}"></i>${E(x.type)}`},
{k:"acteurs",l:"Acteurs",r:x=>E(x.acteurs)},
{k:"deces",l:"Décès",d:-1,s:x=>N(x.deces),r:x=>`<span class="${N(x.deces)?"font-bold text-bord":""}">${N(x.deces)}</span>`},
{k:"blesses",l:"Blessés",d:-1,s:x=>N(x.blesses),r:x=>N(x.blesses)},
{k:"geo",l:"GPS",d:-1,s:x=>hasGeo(x)?(outGeo(x)?1:2):0,r:x=>!hasGeo(x)?'<span class="text-ochre text-xs font-semibold">Manquantes</span>':outGeo(x)?'<span class="text-bord text-xs font-semibold">Hors Tchad</span>':'<span class="text-olive font-bold">✓</span>'}],
fl:[stF("inc"),years("inc"),{k:"p",l:"Province",o:()=>[...new Set(D.inc.map(x=>x.province).filter(Boolean))].sort(),t:(x,v)=>x.province===v},{k:"ty",l:"Type",o:()=>TY,t:(x,v)=>x.type===v},
{k:"g",l:"Coordonnées",o:[["ok","Valides"],["none","Manquantes"],["out","Hors Tchad"]],t:(x,v)=>v==="none"?!hasGeo(x):v==="out"?outGeo(x):hasGeo(x)&&!outGeo(x)},
{k:"o",l:"Origine",o:[["demo","Démonstration"],["reel","Saisie réelle"]],t:(x,v)=>!!x.exemple===(v==="demo")}]},
news:{ph:"Titre, texte…",sf:["titre","texte"],d:["date",-1],
cols:[{k:"date",l:"Date",d:-1,s:x=>x.date||"",r:x=>`<span class="whitespace-nowrap tabular-nums">${fds(x.date)}</span>`},
{k:"titre",l:"Titre",d:1,s:x=>String(x.titre||"").toLowerCase(),r:x=>`<b>${E(x.titre)}</b>${demo(x)}<p class="text-xs text-mute line-clamp-1">${E(x.texte)}</p>`}],
fl:[stF("news"),years("news"),{k:"o",l:"Origine",o:[["demo","Démonstration"],["reel","Saisie réelle"]],t:(x,v)=>!!x.exemple===(v==="demo")}]},
ann:{ph:"Nom, catégorie, localité, téléphone…",sf:["nom","categorie","localite","tel","horaires"],d:["nom",1],
cols:[{k:"nom",l:"Service",d:1,s:x=>String(x.nom||"").toLowerCase(),r:x=>`<b>${E(x.nom)}</b>${demo(x)}`},
{k:"categorie",l:"Catégorie",d:1,s:x=>x.categorie||"",r:x=>E(x.categorie)},{k:"localite",l:"Localité",d:1,s:x=>String(x.localite||"").toLowerCase(),r:x=>E(x.localite)},
{k:"tel",l:"Téléphone",r:x=>E(x.tel)},{k:"horaires",l:"Horaires",r:x=>E(x.horaires)}],
fl:[stF("ann"),{k:"c",l:"Catégorie",o:()=>CT,t:(x,v)=>x.categorie===v}]}};
const mkA=k=>({q:"",f:{},sk:AC_[k].d[0],sd:AC_[k].d[1],pg:1,ps:25,sel:new Set()}),ga=k=>D.A[k]||(D.A[k]=mkA(k)),ac_=k=>[...AC_[k].cols,STC(k)];
const cmp=(a,b)=>typeof a==="number"&&typeof b==="number"?a-b:String(a).localeCompare(String(b),"fr",{numeric:true,sensitivity:"base"});
function aview(k){const A=ga(k),C=AC_[k],q=A.q.trim().toLowerCase(),c=ac_(k).find(x=>x.k===A.sk)||C.cols[0];
return D[k].filter(x=>(!q||C.sf.map(f=>x[f]).join(" ").toLowerCase().includes(q))&&C.fl.every(f=>!A.f[f.k]||f.t(x,A.f[f.k]))).sort((a,b)=>(c.s?cmp(c.s(a),c.s(b)):0)*A.sd||cmp(String(b.date||""),String(a.date||""))||cmp(String(a.id),String(b.id)))}
const aslice=k=>{const A=ga(k),r=aview(k),P=Math.max(1,Math.ceil(r.length/A.ps));A.pg=Math.min(A.pg,P);return{r,sl:r.slice((A.pg-1)*A.ps,A.pg*A.ps)}};
const thd=(c,A)=>c.s?`<th class="p-2 text-start" aria-sort="${A.sk===c.k?(A.sd>0?"ascending":"descending"):"none"}"><button type="button" data-as="${c.k}" class="inline-flex items-center gap-1 uppercase text-[11px] text-mute font-semibold hover:text-ink">${c.l}<span class="${A.sk===c.k?"text-ink":"opacity-30"}" aria-hidden="true">${A.sk===c.k?(A.sd>0?"↑":"↓"):"↕"}</span></button></th>`:`<th class="p-2 text-start uppercase text-[11px] text-mute font-semibold">${c.l}</th>`;
function adList(){const k=D.tab,C=AC_[k],el=$("#atb");if(!C||!el)return;const A=ga(k),ids=new Set(D[k].map(x=>x.id));A.sel=new Set([...A.sel].filter(i=>ids.has(i)));
const{r,sl}=aslice(k),all=sl.length&&sl.every(x=>A.sel.has(x.id)),cols=ac_(k),F=FM[k];
const bar=A.sel.size?`<div class="flex flex-wrap items-center gap-2 mb-3 rounded-2xl bg-ink text-cream px-4 py-2.5 text-sm" role="region" aria-label="Actions groupées"><b class="tabular-nums">${A.sel.size}</b> sélectionné(s)<span class="flex-1"></span><button type="button" data-bk="on" class="pill !py-1 !text-ink">${F.tg[0]}</button><button type="button" data-bk="off" class="pill !py-1 !text-ink">${F.tg[1]}</button><button type="button" data-bk="del" class="pill !py-1 !text-bord">Supprimer</button>${A.sel.size<r.length?`<button type="button" data-bk="sel" class="underline underline-offset-2">Tout sélectionner (${r.length})</button>`:""}<button type="button" data-bk="clr" class="underline underline-offset-2">Désélectionner</button></div>`:"";
H(el,`${bar}<p class="text-xs text-mute mb-2" aria-live="polite"><b class="text-ink tabular-nums">${r.length}</b> résultat(s) sur ${D[k].length}</p><div class="sc"><table class="w-full text-sm min-w-[620px]"><thead><tr><th class="p-2 w-8"><input type="checkbox" data-aall ${all?"checked":""} aria-label="Tout sélectionner sur cette page"></th>${cols.map(c=>thd(c,A)).join("")}<th class="p-2"></th></tr></thead><tbody>${sl.map(x=>{const on=isOn(k,x),sel=A.sel.has(x.id);return`<tr class="border-t border-line hover:bg-cream transition align-top ${sel?"bg-cream":""}"><td class="p-2"><input type="checkbox" data-ac="${E(x.id)}" ${sel?"checked":""} aria-label="Sélectionner"></td>${cols.map(c=>`<td class="p-2">${c.r(x)}</td>`).join("")}<td class="p-2 text-end whitespace-nowrap">${ib("ed",E(x.id),"Modifier","ed")} ${ib("tg",E(x.id),F.tg[on?1:0],on?"off":"on")} ${ib("dl",E(x.id),"Supprimer","dl","!text-bord")}</td></tr>`}).join("")||`<tr><td colspan="${cols.length+2}" class="p-8 text-center text-mute">Aucun enregistrement ne correspond à ces critères.</td></tr>`}</tbody></table></div>${r.length?pager(r.length,A.pg,A.ps,k,{pv:"Page précédente",nx:"Page suivante",pp:"Par page"}):""}`)}
const ctool=k=>{const A=ga(k),C=AC_[k];return`<div class="card p-4 mt-5"><div class="flex flex-wrap items-end gap-3"><label class="kick block grow min-w-[12rem]">Recherche<input data-aq type="search" value="${E(A.q)}" placeholder="${E(C.ph)}" class="${IN} normal-case tracking-normal font-medium"></label>${C.fl.map(f=>`<label class="kick block">${f.l}<select data-af="${f.k}" class="${IN} normal-case tracking-normal font-medium"><option value="">Tous</option>${op(f.o).map(([v,l])=>`<option value="${E(v)}" ${A.f[f.k]===String(v)?"selected":""}>${E(l)}</option>`).join("")}</select></label>`).join("")}<button type="button" data-ar class="pill !py-2.5">Réinitialiser</button><span class="hidden sm:block w-px self-stretch bg-line"></span><button type="button" data-ax="csv" class="pill !py-2.5">CSV</button><button type="button" data-ax="xlsx" class="pill !py-2.5">Excel</button></div></div>`};
const fh=([k,l,ty="text",r,o,fu],v)=>{const id="f-"+k,c=fu?"sm:col-span-2":"",rq=r?" required":"";let h;
if(ty==="select")h=`<select id="${id}" data-k="${k}" class="${IN}">${o.map(x=>{const[a,z]=Array.isArray(x)?x:[x,x];return`<option value="${E(a)}" ${String(v)===String(a)?"selected":""}>${E(z)}</option>`}).join("")}</select>`;
else if(ty==="textarea")h=`<textarea id="${id}" data-k="${k}" rows="4" class="${IN}"${rq}>${E(v)}</textarea>`;
else if(ty==="check")return`<label class="${c} flex items-center gap-2 text-sm"><input type="checkbox" data-k="${k}" ${v?"checked":""}> ${l}</label>`;
else h=`<input id="${id}" data-k="${k}" type="${ty}" ${ty==="number"?'step="any" min="0"':""} value="${E(v)}" class="${IN}"${rq}${o==="PV"?` list="dl-pv"`:""}>${o==="PV"?`<datalist id="dl-pv">${PV().map(x=>`<option value="${E(x)}">`).join("")}</datalist>`:""}`;
return`<div class="${c}"><label for="${id}" class="kick block">${l}${r?" *":""}</label>${h}</div>`};

/* Tiroir d'ajout / modification + boîte de confirmation */
function drawer(k,id){const F=FM[k],cur=id?D[k].find(x=>x.id===id)||{}:{};D.ed=id||null;let el=$("#dw");if(!el){el=document.createElement("div");el.id="dw";document.body.append(el)}
el.innerHTML=`<div data-dwc class="fixed inset-0 z-50 bg-ink/40"></div><aside role="dialog" aria-modal="true" aria-labelledby="dwt" class="fixed z-50 top-0 bottom-0 end-0 w-full max-w-xl bg-paper border-s border-line shadow-2xl flex flex-col" style="padding-top:env(safe-area-inset-top,0px)"><div class="flex items-center justify-between gap-3 p-5 border-b border-line"><h3 id="dwt" class="font-bold text-lg">${id?"Modifier":"Ajouter "+F.s}${demo(cur)}</h3><button type="button" data-dwc class="pill !px-3" aria-label="Fermer">✕</button></div>
<form id="rf" class="flex-1 overflow-y-auto p-5 grid sm:grid-cols-2 gap-4 content-start">${F.f.map(f=>fh(f,cur[f[0]]??F.df[f[0]]??"")).join("")}</form>
<div class="p-4 border-t border-line flex gap-2 justify-end" style="padding-bottom:max(1rem,env(safe-area-inset-bottom,0px))"><button type="button" data-dwc class="pill">Annuler</button><button form="rf" class="bg-ink text-cream rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-bord transition">${id?"Enregistrer":"Ajouter"}</button></div></aside>`;
document.documentElement.style.overflow="hidden";const f=el.querySelector("input:not([type=checkbox]),select,textarea");f&&f.focus()}
function closeDrawer(){const el=$("#dw");if(el)el.remove();document.documentElement.style.overflow="";D.ed=null}
const ask=(m,ok="Confirmer")=>new Promise(res=>{const o=document.createElement("div");o.id="cf";o.className="fixed inset-0 z-[60] bg-ink/50 flex items-center justify-center p-4";
o.innerHTML=`<div role="alertdialog" aria-modal="true" class="card p-6 max-w-sm w-full shadow-2xl"><p class="text-sm">${m}</p><div class="flex justify-end gap-2 mt-5"><button type="button" data-n class="pill">Annuler</button><button type="button" data-y class="bg-bord text-cream rounded-full px-5 py-2 text-sm font-semibold hover:bg-ink transition">${ok}</button></div></div>`;
const c=v=>{o.remove();removeEventListener("keydown",kd);res(v)},kd=e=>{if(e.key==="Escape")c(false)};o.onclick=e=>{if(e.target===o||e.target.closest("[data-n]"))c(false);else if(e.target.closest("[data-y]"))c(true)};addEventListener("keydown",kd);document.body.append(o);o.querySelector("[data-n]").focus()});

/* Écritures groupées (un seul aller-retour réseau par lot) */
async function bset(k,ids,fn,msg){const rs=D[k].filter(x=>ids.has(x.id)).map(x=>{const{id,...o}=x;return[id,fn({...o})]});if(!rs.length)return;
if(D.sb){for(let i=0;i<rs.length;i+=500){const{error}=await D.sb.from(TB[k]).upsert(rs.slice(i,i+500).map(([id,o])=>({id,data:o})));if(error)return toast("Écriture refusée (droits administrateur requis).")}await load()}
else{rs.forEach(([id,o])=>{const i=D[k].findIndex(x=>x.id===id);if(i>=0)D[k][i]={...o,id}});persist();render()}toast(msg)}
async function bdel(k,ids,msg){ids=[...ids];if(!ids.length)return;
if(D.sb){for(let i=0;i<ids.length;i+=100){const{error}=await D.sb.from(TB[k]).delete().in("id",ids.slice(i,i+100));if(error)return toast("Suppression refusée.")}await load()}
else{const s=new Set(ids);D[k]=D[k].filter(x=>!s.has(x.id));persist();render()}toast(msg||"Supprimé.")}
async function purge(){const m={};["inc","news","ann"].forEach(k=>m[k]=D[k].filter(x=>x.exemple).map(x=>x.id));
if(D.sb){for(const k in m)for(let i=0;i<m[k].length;i+=100){const{error}=await D.sb.from(TB[k]).delete().in("id",m[k].slice(i,i+100));if(error)return toast("Suppression refusée.")}await load()}
else{for(const k in m){const s=new Set(m[k]);D[k]=D[k].filter(x=>!s.has(x.id))}persist();render()}toast("Données de démonstration supprimées.")}
const tgl=(k,on)=>o=>{k==="ann"?o.confirme=on:o.statut=on?"publie":"brouillon";return o};

/* Vues : vue d'ensemble, paramètres, import, listings */
function body(){const k=D.tab;
if(k==="ov"){const I=D.inc,dr=I.filter(x=>!isOn("inc",x)).length,ng=I.filter(x=>!hasGeo(x)).length,og=I.filter(outGeo).length,nd=D.news.filter(x=>!isOn("news",x)).length,na=D.ann.filter(x=>!isOn("ann",x)).length,dm=[...I,...D.news,...D.ann].filter(x=>x.exemple).length,
c=[[I.length,"Incidents",(I.length-dr)+" publié(s)"],[dr,"Incidents en brouillon","à relire et publier"],[D.news.length,"Actualités",(D.news.length-nd)+" publiée(s)"],[na,"Contacts à confirmer","sur "+D.ann.length+" au total"]],
td=[["inc","st","off",dr,"incident(s) en brouillon à relire et publier"],["inc","g","none",ng,"incident(s) sans coordonnées, absents de la carte"],["inc","g","out",og,"incident(s) avec des coordonnées hors du Tchad"],["news","st","off",nd,"actualité(s) en brouillon"],["ann","st","off",na,"contact(s) de l’annuaire à confirmer"]].filter(x=>x[3]);
return`<h2 class="text-3xl font-extrabold tracking-tight">Vue d’ensemble</h2><div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">${c.map(([v,l,s],i)=>`<div class="card p-5"><p class="text-4xl font-extrabold tabular-nums ${["text-ink","text-ochre","text-olive","text-bord"][i]}">${v}</p><p class="text-sm font-semibold mt-1">${l}</p><p class="text-xs text-mute">${s}</p></div>`).join("")}</div>
<div class="grid lg:grid-cols-2 gap-5 mt-5"><div class="card p-5"><h3 class="font-bold mb-2">À traiter</h3>${td.map(([k2,f,v,n,l])=>`<button type="button" data-go="${k2}|${f}|${v}" class="w-full flex items-center justify-between gap-3 py-2.5 border-t border-line first:border-0 text-start text-sm hover:text-bord transition"><span><b class="tabular-nums">${n}</b> ${l}</span><span aria-hidden="true">→</span></button>`).join("")||'<p class="text-sm text-mute">Tout est à jour.</p>'}
${dm?`<div class="mt-4 rounded-2xl bg-cream p-4 text-sm"><p><b>${dm}</b> enregistrement(s) de démonstration sont encore présents.</p><button type="button" data-purge class="pill !text-bord mt-2">Purger les données de démonstration</button></div>`:""}</div>
<div class="card p-5"><h3 class="font-bold mb-2">Derniers incidents saisis</h3>${[...I].sort(byD).slice(0,6).map(x=>`<div class="flex justify-between gap-3 py-2 border-t border-line first:border-0 text-sm"><span><b>${E(x.localite)}</b> <span class="text-mute">· ${E(x.province)}</span></span><span class="text-mute whitespace-nowrap">${fd(x.date)}</span></div>`).join("")||'<p class="text-sm text-mute">Aucun incident.</p>'}<button type="button" data-ad="inc" class="pill on mt-4">Gérer les incidents</button></div></div>`}
if(k==="set"){const s=D.set,f=(i,l,v,ty="text")=>`<div><label class="kick block" for="${i}">${l}</label><input id="${i}" type="${ty}" value="${E(v)}" ${ty==="number"?'min="0"':""} class="${IN}"></div>`;
return`<h2 class="text-3xl font-extrabold tracking-tight">Paramètres</h2><form id="sf" class="card p-5 mt-5 grid sm:grid-cols-2 gap-4">${f("s-nom","Nom de la plateforme",s.nom)}${f("s-ed","Organisation éditrice",s.editeur)}${f("s-mo","Seuil gravité modérée (décès)",s.seuil_moyen,"number")}${f("s-el","Seuil gravité élevée (décès)",s.seuil_eleve,"number")}<button class="sm:col-span-2 bg-ink text-cream rounded-full py-3 font-semibold hover:bg-bord transition">Enregistrer</button></form>`}
if(k==="imp")return`<h2 class="text-3xl font-extrabold tracking-tight">Import Excel / CSV</h2><div class="card p-5 mt-5"><p class="text-sm text-mute">Colonnes obligatoires : <b>date</b> (AAAA-MM-JJ ou JJ/MM/AAAA) et <b>localite</b>. Les lignes sont importées en brouillon. Maximum 5 000 lignes, 5 Mo.</p><button type="button" data-x="tpl" class="pill mt-3">Télécharger le modèle Excel</button><label class="kick block mt-5" for="fi">Fichier .xlsx, .xls ou .csv</label><input id="fi" type="file" accept=".xlsx,.xls,.csv" class="${IN}"></div>`;
const F=FM[k];return`<div class="flex flex-wrap justify-between items-end gap-3"><h2 class="text-3xl font-extrabold tracking-tight">${F.l}</h2><button type="button" data-nw class="bg-ink text-cream rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-bord transition">+ Ajouter ${F.s}</button></div>${ctool(k)}<div class="card p-4 mt-4"><div id="atb"></div></div>`}
const login=()=>`<div class="max-w-md mx-auto card p-8"><p class="kick">Administration</p><h2 class="text-3xl font-extrabold mt-1">Connexion</h2>${D.ses?'<p class="text-sm text-bord mt-3">Ce compte n’a pas les droits d’administration.</p><button type="button" data-ad="out" class="pill mt-3">Se déconnecter</button>':`<form id="lg" class="mt-5 space-y-3"><div><label class="kick block" for="lm">E-mail</label><input id="lm" name="m" type="email" autocomplete="username" required class="${IN}"></div><div><label class="kick block" for="lp">Mot de passe</label><input id="lp" name="p" type="password" autocomplete="current-password" required class="${IN}"></div><button class="w-full bg-ink text-cream rounded-full py-3 font-semibold hover:bg-bord transition">Se connecter</button><p id="le" role="alert" class="text-xs text-mute">${D.sb?"":"Démo : demo@synex.test / demo1234"}</p></form>`}</div>`;
const pend=k=>k==="inc"||k==="news"||k==="ann"?D[k].filter(x=>!isOn(k,x)).length:0;
const adm=()=>!D.adm?login():`<p class="kick mb-3">Administration${D.sb?"":" · mode démo (données dans ce navigateur)"}</p><div class="grid lg:grid-cols-[230px_1fr] gap-6 items-start"><aside class="card p-3 lg:sticky lg:top-24"><nav aria-label="Administration" class="flex lg:flex-col gap-1 overflow-x-auto">${MENU.map(([k,l])=>{const n=AC_[k]?D[k].length:"",p=pend(k);return`<button type="button" data-ad="${k}" class="dl text-start rounded-2xl px-4 py-2.5 text-sm font-medium whitespace-nowrap flex items-center gap-2 ${D.tab===k?"on":""}" ${D.tab===k?'aria-current="page"':""}>${l}${n!==""?`<span class="ms-auto ps-2 text-[11px] tabular-nums opacity-70">${n}</span>`:""}${p?`<span class="w-2 h-2 rounded-full bg-ochre" title="${p} à traiter"></span>`:""}</button>`}).join("")}</nav><div class="hidden lg:block border-t border-line mt-3 pt-3 px-2 text-xs text-mute"><p class="truncate">${E(D.ses?D.ses.user.email:"")}</p><button type="button" data-ad="out" class="pill !py-1 mt-2">Se déconnecter</button></div></aside><div class="min-w-0">${body()}<button type="button" data-ad="out" class="pill mt-6 lg:hidden">Se déconnecter</button></div></div>`;
const admRender=()=>{H($("#admin"),adm());adList()};
const pd=v=>{v=String(v||"").trim();let m=v.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return m[1]+"-"+m[2]+"-"+m[3];m=v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);return m?`${m[3]}-${m[2].padStart(2,"0")}-${m[1].padStart(2,"0")}`:""},nm=v=>{const x=parseFloat(String(v).replace(",","."));return Number.isFinite(x)?x:""};
async function imp(f){if(!window.XLSX)return toast("Lecteur Excel indisponible.");if(f.size>5e6)return toast("Fichier trop volumineux (5 Mo max).");
try{const w=XLSX.read(await f.arrayBuffer(),{cellDates:true}),rs=XLSX.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{defval:"",raw:false,dateNF:"yyyy-mm-dd"}).slice(0,5000),ok=[];let bad=0;
rs.forEach(r0=>{const r={};for(const k in r0)r[k.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")]=r0[k];const d=pd(r.date),lo=String(r.localite||"").trim(),de=nm(r.deces)||0,bl=nm(r.blesses)||0;if(!d||!lo||de<0||bl<0){bad++;return}
ok.push({date:d,province:String(r.province||"").trim(),departement:String(r.departement||"").trim(),localite:lo,lat:nm(r.lat),lon:nm(r.lon),type:TY.includes(String(r.type).trim())?String(r.type).trim():"Autre",acteurs:String(r.acteurs||"").trim(),deces:de,blesses:bl,resume:String(r.resume||"").trim(),statut:"brouillon",exemple:false})});
if(ok.length)await bulk(ok);toast(ok.length+" ligne(s) importée(s) en brouillon"+(bad?", "+bad+" ignorée(s)":"")+".");if(ok.length){D.tab="inc";D.A.inc=mkA("inc");D.A.inc.f.st="off";admRender()}}catch(e){toast("Fichier illisible.")}}

/* ---------- Rendu et événements ---------- */
const R0=window.render;
window.render=function(){Object.values(D.M).forEach(m=>m.remove());D.M={};R0();admRender();$("#foot").insertAdjacentHTML("beforeend",' · <a href="#admin" class="underline">Admin</a>');
if(D.set.nom)document.title=document.title.replace(/^Synex/,D.set.nom);document.querySelectorAll(".panel.on .rv:not(.in)").forEach(e=>io?io.observe(e):e.classList.add("in"));if($("#apercu.on"))counters()};
document.addEventListener("click",async e=>{const b=e.target.closest("[data-x],[data-ft],[data-ad],[data-ed],[data-tg],[data-dl],[data-pg],[data-ser],[data-gr],[data-as],[data-ar],[data-nw],[data-dwc],[data-bk],[data-go],[data-purge],[data-ax],[data-jx]");if(!b)return;const d=b.dataset;
if(d.x==="csv"||d.x==="xlsx")exp(d.x);
else if(d.x==="rst"){D.f={y:"",p:"",t:"",q:""};D.j.q="";D.j.pg=1;dash()}
else if(d.x==="tpl"){if(!window.XLSX)return;const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.aoa_to_sheet([["date","province","departement","localite","lat","lon","type","acteurs","deces","blesses","resume"]]),"Incidents");XLSX.writeFile(w,"modele_incidents.xlsx")}
else if(d.ft!==undefined){D.f.t=D.f.t===d.ft?"":d.ft;D.j.pg=1;dres()}
else if(d.pg){const[sc,p]=d.pg.split("|");if(sc==="jr"){D.j.pg=+p;jrn()}else{ga(sc).pg=+p;adList()}}
else if(d.ser!==undefined){ser[+d.ser]^=1;trd(flt())}
else if(d.gr){D.tg=d.gr;trd(flt())}
else if(d.jx!==undefined){D.j.x.has(d.jx)?D.j.x.delete(d.jx):D.j.x.add(d.jx);jrn()}
else if(d.ad){if(d.ad==="out"){if(D.sb){await D.sb.auth.signOut();D.ses=null;D.adm=false;await load()}else{D.adm=false;D.ses=null;render()}return}D.tab=d.ad;D.ed=null;admRender()}
else if(d.as){const k=D.tab,A=ga(k),c=ac_(k).find(x=>x.k===d.as);if(!c)return;if(A.sk===c.k)A.sd*=-1;else{A.sk=c.k;A.sd=c.d||1}A.pg=1;adList()}
else if(d.ar!==undefined){D.A[D.tab]=mkA(D.tab);admRender()}
else if(d.nw!==undefined)drawer(D.tab);
else if(d.ed)drawer(D.tab,d.ed);
else if(d.tg){const k=D.tab,r=D[k].find(x=>x.id===d.tg);if(r)await bset(k,new Set([d.tg]),tgl(k,!isOn(k,r)),"Enregistré.")}
else if(d.dl){const k=D.tab,r=D[k].find(x=>x.id===d.dl);if(r&&await ask(`Supprimer <b>${E(FM[k].ti(r))}</b> ? Cette action est irréversible.`,"Supprimer")){ga(k).sel.delete(d.dl);await bdel(k,[d.dl])}}
else if(d.bk){const k=D.tab,A=ga(k);
if(d.bk==="clr"){A.sel.clear();adList()}
else if(d.bk==="sel"){aview(k).forEach(x=>A.sel.add(x.id));adList()}
else if(d.bk==="del"){const s=new Set(A.sel);if(await ask(`Supprimer définitivement <b>${s.size}</b> enregistrement(s) ? Cette action est irréversible.`,"Supprimer")){A.sel.clear();await bdel(k,s,s.size+" supprimé(s).")}}
else{const on=d.bk==="on",s=new Set(A.sel);A.sel.clear();await bset(k,s,tgl(k,on),s.size+(on?" mis en ligne.":" retiré(s) de la publication."))}}
else if(d.go){const[k,f,v]=d.go.split("|");D.tab=k;D.A[k]=mkA(k);D.A[k].f[f]=v;admRender();scrollTo({top:0,behavior:"smooth"})}
else if(d.purge!==undefined){if(await ask("Supprimer tous les enregistrements de <b>démonstration</b> (incidents, actualités, annuaire) ? Vos saisies réelles ne sont pas touchées.","Purger"))await purge()}
else if(d.ax){const k=D.tab,r=aview(k).map(x=>{const{id,exemple,...o}=x;return o});exp(d.ax,r,"synex-"+k+"-"+new Date().toISOString().slice(0,10),FM[k].l)}
else if(d.dwc!==undefined)closeDrawer()});
let tm;
document.addEventListener("input",e=>{const el=e.target;
if(el.dataset.jq!==undefined){D.j.q=el.value.toLowerCase().trim();D.j.pg=1;clearTimeout(tm);tm=setTimeout(jrn,200)}
else if(el.dataset.aq!==undefined){const A=ga(D.tab);A.q=el.value;A.pg=1;clearTimeout(tm);tm=setTimeout(adList,180)}});
document.addEventListener("change",e=>{const el=e.target;
if(el.dataset.f!==undefined){D.f[el.dataset.f]=el.value;D.j.pg=1;dres()}
else if(el.dataset.af!==undefined){const A=ga(D.tab);A.f[el.dataset.af]=el.value;A.pg=1;adList()}
else if(el.dataset.ps!==undefined){const sc=el.dataset.ps,v=+el.value;if(sc==="jr"){D.j.ps=v;D.j.pg=1;jrn()}else{const A=ga(sc);A.ps=v;A.pg=1;adList()}}
else if(el.dataset.ac!==undefined){const A=ga(D.tab);el.checked?A.sel.add(el.dataset.ac):A.sel.delete(el.dataset.ac);adList()}
else if(el.dataset.aall!==undefined){const k=D.tab,A=ga(k);aslice(k).sl.forEach(x=>el.checked?A.sel.add(x.id):A.sel.delete(x.id));adList()}
else if(el.id==="fi"&&el.files[0]){imp(el.files[0]);el.value=""}});
document.addEventListener("submit",async e=>{const f=e.target;if(!f.id)return;e.preventDefault();
if(f.id==="lg"){const m=f.elements.m.value.trim(),p=f.elements.p.value;if(!D.sb){if(m==="demo@synex.test"&&p==="demo1234"){D.adm=true;D.ses={user:{email:m}};render()}else $("#le").textContent="Identifiants incorrects.";return}
const{error}=await D.sb.auth.signInWithPassword({email:m,password:p});if(error)$("#le").textContent="Identifiants incorrects.";else await load()}
else if(f.id==="rf"){const k=D.tab,F=FM[k],o={};F.f.forEach(([n,,ty])=>{const el=f.querySelector(`[data-k="${n}"]`);o[n]=ty==="check"?el.checked:ty==="number"?(el.value===""?"":+el.value):el.value.trim()});
if(k==="inc"&&((o.lat!==""&&(o.lat<7||o.lat>24))||(o.lon!==""&&(o.lon<13||o.lon>25))))return toast("Coordonnées hors du Tchad.");
const eid=D.ed,prev=D[k].find(x=>x.id===eid)||{},{id:_,...keep}=prev,id=eid||uid(k[0]);closeDrawer();await save(k,id,{...keep,...o,exemple:false})}
else if(f.id==="sf")await save("set","site",{...D.set,nom:$("#s-nom").value.trim()||"Synex",editeur:$("#s-ed").value.trim(),seuil_moyen:N($("#s-mo").value),seuil_eleve:N($("#s-el").value)})});
addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#dw")&&!$("#cf"))closeDrawer()});
const st=document.createElement("style");st.textContent=`.leaflet-container{font-family:inherit;border-radius:1rem;background:#EFE6D6}.line-clamp-3{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.line-clamp-1{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
.sx-dot i{display:block;border-radius:50%;border:2px solid #fff;box-sizing:content-box;margin:-2px 0 0 -2px;box-shadow:0 1px 3px rgba(43,33,24,.5)}
.sx-cl div{border-radius:50%;border:2px solid #fff;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;cursor:pointer;transition:transform .2s;box-sizing:border-box}.sx-cl div:hover{transform:scale(1.12)}
.leaflet-tooltip.sx-tip{background:#FBF8F2;color:#2B2118;border:1px solid #E4D9C7;border-radius:.9rem;padding:8px 11px;box-shadow:0 10px 24px -12px rgba(43,33,24,.45);font-size:12px;line-height:1.35;white-space:normal;max-width:240px}.leaflet-tooltip.sx-tip:before{display:none}
.sx-h{font-size:13px;margin-bottom:5px}.sx-r{display:flex;align-items:center;gap:6px;font-size:12px}.sx-r i,.sx-ty i{width:8px;height:8px;border-radius:50%;display:inline-block;flex:none}.sx-r span{flex:1}.sx-m{font-size:11.5px;color:#7A6B5A;margin-top:4px}.sx-hint{font-style:italic}
.sx-b{margin-top:8px;background:#2B2118;color:#F5EFE6;border-radius:999px;padding:6px 14px;font-size:12px;font-weight:600;cursor:pointer}
.sx-pop .leaflet-popup-content-wrapper{border-radius:1rem;background:#FBF8F2;color:#2B2118;box-shadow:0 12px 28px -14px rgba(43,33,24,.5)}.sx-pop .leaflet-popup-tip{background:#FBF8F2}.sx-pop .leaflet-popup-content{margin:12px 14px}
.sx-t{font-weight:800;font-size:15px}.sx-ty{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;margin-top:6px}.sx-k{display:flex;gap:14px;font-size:12px;margin-top:6px}.sx-k b{font-size:15px}.sx-s{font-size:12px;margin-top:6px;line-height:1.4}
.sx-d{display:inline-block;background:#C0762E;color:#fff;font-size:10px;font-weight:700;border-radius:999px;padding:1px 8px;margin-bottom:4px}`;document.head.append(st);
$("#contenu").insertAdjacentHTML("beforeend",'<section id="admin" class="panel"></section>');IDS.push("admin");
render();nav();load();
})();
