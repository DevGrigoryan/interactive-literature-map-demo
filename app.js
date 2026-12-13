
"use strict";
const safeUrl=u=>/^https:\/\/[^\s"'<>]+$/.test(u||"")?u:"#";
const CFG=Object.assign({mode:"full",version:"dev",geoLookup:true},window.ILM_CONFIG||{});
const SEED=window.SEED_FILE||[],I18=window.SEED_I18N_FILE||{},CUR=window.CURATION||{cats:{},setting:{},pop:[]},USER=window.USER_BOOKS||[],ANCH=window.ANCHORS||{},WD=window.WD_BOOKS||[],WORLDB=window.WORLD_BOOKS||[],OLB=window.OL_BOOKS||[];
const SN="AL|Алабама|Alabama;AK|Аляска|Alaska;AZ|Аризона|Arizona;AR|Арканзас|Arkansas;CA|Калифорния|California;CO|Колорадо|Colorado;CT|Коннектикут|Connecticut;DE|Делавэр|Delaware;DC|Округ Колумбия|District of Columbia;FL|Флорида|Florida;GA|Джорджия|Georgia;HI|Гавайи|Hawaii;ID|Айдахо|Idaho;IL|Иллинойс|Illinois;IN|Индиана|Indiana;IA|Айова|Iowa;KS|Канзас|Kansas;KY|Кентукки|Kentucky;LA|Луизиана|Louisiana;ME|Мэн|Maine;MD|Мэриленд|Maryland;MA|Массачусетс|Massachusetts;MI|Мичиган|Michigan;MN|Миннесота|Minnesota;MS|Миссисипи|Mississippi;MO|Миссури|Missouri;MT|Монтана|Montana;NE|Небраска|Nebraska;NV|Невада|Nevada;NH|Нью-Гэмпшир|New Hampshire;NJ|Нью-Джерси|New Jersey;NM|Нью-Мексико|New Mexico;NY|Нью-Йорк|New York;NC|Северная Каролина|North Carolina;ND|Северная Дакота|North Dakota;OH|Огайо|Ohio;OK|Оклахома|Oklahoma;OR|Орегон|Oregon;PA|Пенсильвания|Pennsylvania;RI|Род-Айленд|Rhode Island;SC|Южная Каролина|South Carolina;SD|Южная Дакота|South Dakota;TN|Теннесси|Tennessee;TX|Техас|Texas;UT|Юта|Utah;VT|Вермонт|Vermont;VA|Виргиния|Virginia;WA|Вашингтон|Washington;WV|Западная Виргиния|West Virginia;WI|Висконсин|Wisconsin;WY|Вайоминг|Wyoming";
const AU={"Стивен Кинг":"Stephen King","Джей Энсон":"Jay Anson","Айра Левин":"Ira Levin","Питер Страуб":"Peter Straub","Вашингтон Ирвинг":"Washington Irving","Питер Бенчли":"Peter Benchley","Томас Трайон":"Thomas Tryon","Уильям Питер Блэтти":"William Peter Blatty","Роберт Блох":"Robert Bloch","Ричард Матесон":"Richard Matheson","Дин Кунц":"Dean Koontz","Энн Райс":"Anne Rice","Шарлин Харрис":"Charlaine Harris","Рэй Брэдбери":"Ray Bradbury","Дэн Симмонс":"Dan Simmons","Натаниэль Готорн":"Nathaniel Hawthorne","Г. Ф. Лавкрафт":"H. P. Lovecraft","Джо Хилл":"Joe Hill","Деннис Лихэйн":"Dennis Lehane","Джон Апдайк":"John Updike","Донна Тартт":"Donna Tartt","Тони Моррисон":"Toni Morrison","Томас Харрис":"Thomas Harris","Марк З. Данилевски":"Mark Z. Danielewski","Джон Киел":"John Keel","Джон Берендт":"John Berendt","Энн Риверс Сиддонс":"Anne Rivers Siddons","Грэйди Хендрикс":"Grady Hendrix","Уильям Фолкнер":"William Faulkner","Майкл Макдауэлл":"Michael McDowell","Роберт Маккаммон":"Robert McCammon","Кормак Маккарти":"Cormac McCarthy","Джефф Вандермеер":"Jeff VanderMeer","Гиллиан Флинн":"Gillian Flynn","Дэниел Вудрелл":"Daniel Woodrell","Трумен Капоте":"Truman Capote","Джо Лансдейл":"Joe R. Lansdale","Элис Сиболд":"Alice Sebold","Тони Хиллерман":"Tony Hillerman","Стивен Грэм Джонс":"Stephen Graham Jones","Майкл Лизи":"Michael Lesy","Джош Малерман":"Josh Malerman","Джон Кракауэр":"Jon Krakauer","Стефани Майер":"Stephenie Meyer"};
const SR={},SE={},SEn={},RG={};SN.split(";").forEach(s=>{const[a,r,e]=s.split("|");SR[a]=r;SEn[a]=e;SE[e]=a;RG["US-"+a]={ru:r,en:e}});
const CATS=["horror","mystery","thriller","detective"];
const L={
en:{title:"Interactive Literature Map",ph:"Book, author, city or state",reset:"Reset view",night:"Night",day:"Day",c_all:"ALL BOOKS",c_horror:"HORROR",c_mystery:"MYSTERY",c_thriller:"THRILLERS",c_detective:"DETECTIVES",lgNo:"no books",lg1:"1 book",lg2:"2 books",lg3:"3+ books",kr:"Real place",kf:"Fictional place",ka:"Approximate place",homeT:"Where the books go",
 stats:(b,p,s)=>`${b} books, ${p} places in ${s} regions (US states and countries). The map covers the whole world.`,hint:"Hover a dot to see the cover. Mouse wheel or ↑ ↓ to zoom, ← → to pan. Gray regions have no books yet.",
 back:"← All regions",none:"Nothing found. Try an author, city or state.",noBooks:"No books yet: the state stays gray.",all:n=>`Show all places of this book (${n})`,hideAll:"Hide places on the map",places:"Locations",more:"and",others:"More in this region",
 load:"Loading description from sources…",nodesc:"No description in this language found in the sources.",neterr:"Could not load the description. Check your connection.",src:"Source",near:"placed near",fic:"fictional",enCover:"English edition cover",unver:"Place and coordinates are not yet verified against sources.",nob:"no books",
 pl:n=>n==1?"book":"books",err1:"Part of the map failed to load. Check your connection and refresh (F5).",err2:"Could not load state borders. The map works without state fill.",
 p_street:"street / address",p_neighborhood:"neighborhood",p_city:"city",p_approximate:"approximate",p_state:"state",rNear:"Near you",rPop:"Recommended",km:"km away",loading:"Loading…",stackT:"books at this place",hist:"listed in the source as",noBooksCity:"No books here yet.",cities:"Cities and places",books:"Books",usT:"United States",worldT:"World",unnamed:"Unnamed place"},
ru:{title:"Интерактивная литературная карта",ph:"Книга, автор, город или штат",reset:"Сбросить вид",night:"Ночь",day:"День",c_all:"ВСЕ КНИГИ",c_horror:"УЖАСЫ",c_mystery:"МИСТИКА",c_thriller:"ТРИЛЛЕРЫ",c_detective:"ДЕТЕКТИВЫ",lgNo:"нет книг",lg1:"1 книга",lg2:"2 книги",lg3:"3 и больше",kr:"Реальное место",kf:"Вымышленное место",ka:"Приблизительное место",homeT:"Куда идут книги",
 stats:(b,p,s)=>`${b} книг, ${p} мест в ${s} регионах (штаты США и страны). Карта охватывает весь мир.`,hint:"Наведи курсор на точку: всплывёт обложка. Колесо мыши или ↑ ↓ — масштаб, ← → — сдвиг. Серые регионы пока без книг.",
 back:"← Все регионы",none:"Ничего не найдено. Попробуй автора, город или штат.",noBooks:"Пока ни одной книги: штат остаётся серым.",all:n=>`Показать все места книги (${n})`,hideAll:"Скрыть места на карте",places:"Места действия",more:"и ещё",others:"Ещё в этом регионе",
 load:"Загружаю описание из источников…",nodesc:"Описание на этом языке в источниках не найдено.",neterr:"Не удалось загрузить описание. Проверь интернет.",src:"Источник",near:"условно у",fic:"вымышленное",enCover:"обложка английского издания",unver:"Место и координаты пока не проверены по источникам.",nob:"нет книг",
 pl:n=>n%10==1&&n%100!=11?"книга":[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?"книги":"книг",err1:"Часть карты не загрузилась. Проверь интернет и обнови страницу (F5).",err2:"Не удалось загрузить границы штатов. Карта работает без заливки штатов.",
 p_street:"улица / адрес",p_neighborhood:"район",p_city:"город",p_approximate:"приблизительно",p_state:"штат",rNear:"Рядом с вами",rPop:"Рекомендуем",km:"км от вас",loading:"Загрузка…",stackT:"книг в этом месте",hist:"в источнике указано",noBooksCity:"Здесь пока нет книг.",cities:"Города и места",books:"Книги",usT:"Соединённые Штаты",worldT:"Мир",unnamed:"Место без названия"}};
let lang="en",th="night",CAT="all";try{lang=localStorage.getItem("ilm-lang")||"en";th=localStorage.getItem("ilm-theme")||"night"}catch(e){}
const t=k=>L[lang][k],$=id=>document.getElementById(id),P=$("p"),Q=$("q"),R=$("r");
const norm=s=>String(s==null?"":s).toLowerCase().replace(/ё/g,"е").replace(/[’']/g,"'");
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const enc=encodeURIComponent,sim=s=>norm(s).replace(/[^a-zа-я0-9]+/g," ").trim(),key=(en,a)=>sim(en)+"|"+sim((a||"").split(" ").pop());
const EMPTY={type:"FeatureCollection",features:[]};
const pad=()=>innerWidth>800?{top:30,left:230,right:390,bottom:60}:{top:90,left:20,right:20,bottom:Math.round(innerHeight*.58)};
const Z={street:16.3,neighborhood:14,city:11.5,approximate:9.5,state:7},R0={street:70,neighborhood:800,city:4000,approximate:20000,state:0};
const kmd=(a,b)=>{const r=Math.PI/180,x=(b[0]-a[0])*r*Math.cos((a[1]+b[1])*r/2),y=(b[1]-a[1])*r;return 6371*Math.hypot(x,y)};
const catsFrom=gs=>{const s=gs.join("|").toLowerCase();if(/humou?r|comed|satir|parod|farce/.test(s))return[];const c=[];if(/horror|gothic|ghost|haunt|vampire|zombie|slasher|macabre/.test(s))c.push("horror");if(/myster|supernatural|paranormal|occult|weird/.test(s))c.push("mystery");if(/thriller|suspense|psychological/.test(s))c.push("thriller");if(/detective|crime|noir|whodunit|police|murder/.test(s))c.push("detective");return c};
/* ---- model: works with places ---- */
const W=[],WK={},PL=[],SW={},FB={},FG={},FP={},DIAG={hiddenByGenre:[],dropped:[],crowded:0,anchored:0,badAnchors:[],stateMismatch:0};
const SP={address:"street",city:"city",area:"approximate",state:"state",neighborhood:"neighborhood",street:"street",approximate:"approximate"};
function work(en,au,o){const k=key(en,au);let w=WK[k];if(!w){w=WK[k]=Object.assign({i:W.length,key:k,en,auE:au,pl:[]},o);W.push(w)}else{for(const x in o)if(o[x]&&!w[x])w[x]=o[x];w.cats=[...new Set([...(w.cats||[]),...(o.cats||[])])]}return w}
function addPlace(w,p){if(p.ll&&w.pl.some(q=>q.ll&&kmd(q.ll,p.ll)<25))return;if(!p.ll&&w.pl.some(q=>!q.ll&&q.st==p.st))return;p.w=w.i;w.pl.push(p)}
function ingestSeed(arr){arr.forEach(r=>{const cats=CUR.cats[r.id]||r.cats||[];if(!cats.length){DIAG.hiddenByGenre.push(r.work.title.en);return}
const i=I18[r.id]||r.i18n||{},auR=r.work.authors[0],w=work(r.work.title.en,(r.work.authors_en&&r.work.authors_en[0])||AU[auR]||auR,{ru:r.work.title.ru,auR,y:r.work.year,ge:i.g,gr:r.work.genres_ru,cats}),pr=SP[r.place.precision]||"approximate";SW[r.id]=w;if(r.place.cc)regionFor(r.place.cc);
addPlace(w,{ll:pr=="state"?null:[r.place.lon,r.place.lat],st:r.place.cc||("US-"+r.place.state),prec:pr,fic:r.place.kind=="fictional",ne:i.p,nr:r.place.name_ru,pe:i.x,pr:r.place.prototype_ru,set:(CUR.setting||{})[r.id]||"t"})})}
function pip(r,x,y){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>y)!=(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c}
function stateAt(x,y,loose){let n=null,d=1.2;for(const a in FG){const b=FB[a];if(x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3])for(const p of FG[a])if(pip(p[0],x,y))return a;if(loose){const c=FP[a],e=Math.hypot(c[0]-x,c[1]-y);if(e<d){d=e;n=a}}}return n}
const HIST={SU:["СССР","USSR"],DD:["ГДР","East Germany (GDR)"],YU:["Югославия","Yugoslavia"],CS:["Чехословакия","Czechoslovakia"],AN:["Нидерландские Антильские острова","Netherlands Antilles"],ZR:["Заир","Zaire"],BU:["Бирма","Burma"],TP:["Восточный Тимор (прежний код)","East Timor (former code)"]};
const CLS={Africa:"DZ AO BJ BW BF BI CM CV CF TD KM CG CD CI DJ EG GQ ER SZ ET GA GM GH GN GW KE LS LR LY MG MW ML MR MU YT MA MZ NA NE NG RE RW ST SN SC SL SO ZA SS SD TZ TG TN UG EH ZM ZW SH",Asia:"AF AM AZ BH BD BT BN KH CN CY GE HK IN ID IR IQ IL JP JO KZ KW KG LA LB MO MY MV MN MM NP KP OM PK PS PH QA SA SG KR LK SY TW TJ TH TL TR TM AE UZ VN YE",Europe:"AL AD AT BY BE BA BG HR CZ DK EE FO FI FR DE GI GR GG HU IS IE IM IT JE XK LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SE CH UA GB VA AX SJ","North America":"AI AG AW BS BB BZ BM VG CA KY CR CU CW DM DO SV GL GD GP GT HT HN JM MQ MX MS NI PA PR BL KN LC MF PM VC SX TT TC VI","South America":"AR BO BR CL CO EC FK GF GY PY PE SR UY VE",Oceania:"AS AU CK FJ PF GU KI MH FM NR NC NZ NU NF MP PW PG PN WS SB TK TO TV VU WF"},C2C={};
Object.entries(CLS).forEach(([c,x])=>x.split(" ").forEach(k=>C2C[k]=c));
const dn=l=>{try{return new Intl.DisplayNames([l],{type:"region"})}catch(e){return null}},DNr=dn("ru"),DNe=dn("en");
function regionFor(cc){if(!RG[cc])RG[cc]={ru:(DNr&&DNr.of(cc))||cc,en:(DNe&&DNe.of(cc))||cc,cont:C2C[cc]};return cc}
/* records of a catalog source (Wikidata, Open Library): the region is always found by the modern borders, the historical country is kept only as a note */
function ingestWD(arr){(arr||[]).forEach(r=>{let pr=r.prec,lat=r.lat,lon=r.lon;
if(r.geo=="mismatch"||pr=="unknown"){DIAG.dropped.push(r.en);return}
const cats=r.cats||catsFrom(r.ge||[]);if(!cats.length){DIAG.hiddenByGenre.push(r.en);return}
const cc=String(r.cc||"US").toUpperCase();
if(pr=="country"){const c=GZ.find(g=>g.cap&&g.reg==cc);if(!c){DIAG.dropped.push(r.en);return}lat=c.ll[1];lon=c.ll[0];pr="approximate"}
if(typeof lat!="number"||typeof lon!="number"||Math.abs(lat)>85){DIAG.dropped.push(r.en);return}
let a=stateAt(lon,lat,cc=="US");
if(cc=="US"&&(!a||!a.startsWith("US-")))a=r.stn&&SE[r.stn]?"US-"+SE[r.stn]:null;
if(!a&&cc!="US"){if(HIST[cc]){DIAG.dropped.push(r.en);return}a=regionFor(cc)}
if(!a||(cc=="US"&&!a.startsWith("US-"))){DIAG.dropped.push(r.en);return}
if(cc=="US"&&r.stn&&SE[r.stn]&&"US-"+SE[r.stn]!=a)DIAG.stateMismatch++;
const w=work(r.en,r.aE,{ru:r.ru,auR:r.aR,y:r.y,ge:(r.ge||[]).join(", "),gr:(r.gr||[]).join(", "),te:r.te,tr:r.tr,q:r.q,cats,isbn:r.isbn,img:r.img}),p0=["street","neighborhood","city","state","approximate"].includes(pr)?pr:"approximate";
addPlace(w,{ll:p0=="state"?null:[lon,lat],st:a,prec:p0,fic:false,wd:1,hist:HIST[cc]?cc:null,ne:r.pe,nr:r.pr,ce:r.ce,cr:r.cr,set:"t"})})}
/* approximate placement: books known only to a state (or to a vague region) get a real, plausible reference place inside that state */
function anchors(){const cnt={},ck=p=>p.ll.map(x=>x.toFixed(3)).join(),nc=p=>FP[p.st]&&kmd(p.ll,FP[p.st])<70;W.forEach(w=>w.pl.forEach(p=>{if(p.wd&&p.ll&&["approximate","city"].includes(p.prec)){const k=ck(p);cnt[k]=(cnt[k]||0)+1}}));
W.forEach(w=>w.pl.forEach(p=>{if(!p.wd||!p.ll||!String(p.st).startsWith("US-"))return;const n=cnt[ck(p)]||0;if((p.prec=="approximate"&&n>=4)||(p.prec=="city"&&n>=3&&nc(p))){p.prec="state";p.ll=null;DIAG.crowded++}}));
const used={},hasUS=Object.keys(FG).some(k=>k.startsWith("US-")),ok=(a,x)=>!hasUS||stateAt(x[3],x[2])==a;/* without US state polygons the reference places cannot be validated, so they are accepted instead of dropping the books */
W.forEach(w=>w.pl.forEach(p=>{if(p.prec!="state")return;const A=(String(p.st).startsWith("US-")&&ANCH[p.st.slice(3)])||{},sp=String(p.set||"t").split(":"),hint=sp[1],g=sp[0]=="n"?"n":"t",o=g=="n"?"t":"n",c=[];
const all=[...(A[g]||[]),...(A[o]||[])];all.forEach(x=>{if(ok(p.st,x))c.push(x);else DIAG.badAnchors.push(p.st+": "+x[0])});
if(!c.length)all.forEach(x=>{if(stateAt(x[3],x[2],1)==p.st)c.push(x)});
if(!c.length){p.drop=1;DIAG.dropped.push(w.en+" ("+p.st+")");return}
const prim=c.filter(x=>(A[g]||[]).includes(x)),pool=prim.length?prim:c,hx=hint&&c.find(x=>x[0]==hint),n=hx?0:(used[p.st+g]=(used[p.st+g]||0)+1),x=hx||pool[(n-1)%pool.length];
p.ll=[x[3],x[2]];p.prec="approximate";p.anch={en:x[0],ru:x[1]};DIAG.anchored++}))}
function cityOf(p){const Ls=GZR[p.st]||[];let b=null,bd=45;Ls.forEach(g=>{const d=kmd(g.ll,p.ll);if(d<bd){bd=d;b=g}});if(b)return{k:b.k,en:b.n,ru:b.ru||b.n};let en,ru;if(p.anch){en=p.anch.en;ru=p.anch.ru}else if(p.ce||p.cr){en=p.ce;ru=p.cr}else{en=String(p.ne||"").split(",")[0].trim();ru=String(p.nr||"").split(",")[0].trim()}en=en||ru||"";ru=ru||en;return{k:p.st+"|"+sim(en),en,ru}}
function finalize(){PL.length=0;W.forEach(w=>{w.pl=w.pl.filter(p=>!p.drop&&p.ll);w.pl.forEach(p=>{p.i=PL.length;PL.push(p)});w.off=!w.pl.length||!w.cats.length});PL.forEach(p=>p.cy=cityOf(p));CC=null}
/* ---- helpers ---- */
const tt=w=>lang=="ru"?(w.ru||w.en):w.en,au=w=>lang=="ru"?(w.auR||w.auE):(w.auE||w.auR),gn=w=>lang=="ru"?(w.gr||""):(w.ge||""),
pn=p=>lang=="ru"?(p.nr||p.ne||""):(p.ne||p.nr||""),px=p=>lang=="ru"?p.pr:(p.pe||""),sn=a=>RG[a]?(lang=="ru"?RG[a].ru:RG[a].en):a,an=p=>p.anch?(lang=="ru"?p.anch.ru:p.anch.en):"";
const cname=p=>(lang=="ru"?p.cy.ru:p.cy.en)||t("unnamed");const kc=p=>p.prec=="approximate"?"a":p.fic?"f":"r",KN={r:"kr",f:"kf",a:"ka"};
const vis=w=>!w.off&&(CAT=="all"||w.cats.includes(CAT));
const stW=a=>W.filter(w=>vis(w)&&w.pl.some(p=>p.st==a));let CC=null;const cnt=a=>{if(!CC){CC={};W.forEach(w=>{if(!vis(w))return;new Set(w.pl.map(p=>p.st)).forEach(r=>CC[r]=(CC[r]||0)+1)})}return CC[a]||0};
const hue=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return h};
const cvH=(w,c)=>`<div class="cv ${c||""}" data-w="${w.i}" data-t="${esc(tt(w))}" data-a="${esc(au(w))}"></div>`;
/* ---- covers: ISBN -> Open Library title+author (verified) -> Wikidata image -> Wikipedia lead image -> placeholder ---- */
const jf=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
let chain=Promise.resolve();const qq=f=>new Promise(res=>{chain=chain.then(f).then(res,()=>res(null)).then(()=>new Promise(r=>setTimeout(r,300)))});
const olS=p=>qq(()=>jf("https://openlibrary.org/search.json?fields=key,title,author_name,cover_i&"+p));
let CV={},DC={};try{CV=JSON.parse(localStorage.getItem("ilm-covers")||"{}");DC=JSON.parse(localStorage.getItem("ilm-descriptions")||"{}")}catch(e){}
const sv=()=>{try{localStorage.setItem("ilm-covers",JSON.stringify(CV));localStorage.setItem("ilm-descriptions",JSON.stringify(DC))}catch(e){}};
const probe=u=>new Promise(ok=>{const i=new Image();let d=0;const f=v=>{if(!d){d=1;ok(v)}};i.onload=()=>f(i.naturalWidth>1);i.onerror=()=>f(false);setTimeout(()=>f(false),9000);i.src=u});
const cu=c=>"https://covers.openlibrary.org/b/id/"+c+"-M.jpg?default=false",isbnU=i=>"https://covers.openlibrary.org/b/isbn/"+i+"-M.jpg?default=false",lastw=s=>sim(String(s||"").split(/[ ,]+/).filter(Boolean).pop()||"");
async function findCover(w,l){const t0=l=="ru"?w.ru:w.en,a0=l=="ru"?w.auR:w.auE;
if(l=="en")for(const s of(w.isbn||[]).slice(0,3))if(await probe(isbnU(s)))return{u:isbnU(s),s:"isbn"};
if(t0){const j=await olS("limit=6&title="+enc(t0.replace(/’/g,"'"))+"&author="+enc(a0||"")+(l=="ru"?"&language=rus":""));if(j===null)return undefined;const tn=sim(t0),sn=lastw(a0);
for(const d of j.docs||[]){const dt=sim(d.title);if(!(dt==tn||dt.startsWith(tn+" "))||!(d.author_name||[]).some(x=>sim(x).includes(sn)))continue;w.ok=w.ok||d.key;if(d.cover_i){const u=cu(d.cover_i);if(await probe(u))return{u,s:"openlibrary"}}}}
if(l=="en"&&w.img){const u="https://commons.wikimedia.org/wiki/Special:FilePath/"+enc(w.img)+"?width=300";if(await probe(u))return{u,s:"wikidata"}}
try{const x=await wtitles(w),tl=x[l];if(tl){const s=await jf(sumU(l,tl)),u=s.thumbnail&&s.thumbnail.source;if(u&&await probe(u))return{u,s:"wikipedia"}}}catch(e){}
return null}
function coverFor(w,l){const k=l+"|"+w.key,c=CV[k];if(c&&c.u)return Promise.resolve(c);if(c&&c.t&&Date.now()-c.t<6048e5)return Promise.resolve(null);const f="_c"+l;if(w[f])return w[f];
return w[f]=findCover(w,l).then(async r=>{if(r===undefined){w[f]=null;return null}if(!r&&l=="ru"){const e=await coverFor(w,"en");if(e)r={u:e.u,s:e.s,en:1}}CV[k]=r||{t:Date.now()};sv();return r})}
function hyd(root){root.querySelectorAll(".cv[data-w]").forEach(el=>{if(el._d===lang)return;el._d=lang;coverFor(W[el.dataset.w],lang).then(r=>{if(!r)return;el.style.backgroundImage='url("'+r.u+'")';el.classList.add("has");el.title=r.en?t("enCover"):""})})}
/* ---- descriptions: only from sources (Wikipedia en/ru, Open Library as English fallback) ---- */
const sumU=(l,x)=>`https://${l}.wikipedia.org/api/rest_v1/page/summary/${enc(x.replace(/ /g,"_"))}`;
async function wtitles(w){if(w.wt)return w.wt;let en=w.te||null;
if(!en){const sur=lastw(w.auE),j=await jf(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${enc('"'+w.en.replace(/’/g,"'")+'" '+(w.auE||"")+" novel")}&srlimit=3&format=json&origin=*`);
for(const h of j.query.search){const s=await jf(sumU("en",h.title)).catch(()=>null);if(s&&s.type=="standard"&&/novel|novella|book|story|memoir|non-?fiction|poem|literary/i.test(s.description||s.extract.slice(0,160))&&norm(s.extract+" "+(s.description||"")).includes(sur)){en=h.title;w._es=s;break}}}
let ru=w.tr||null;if(!ru&&en){const j=await jf(`https://en.wikipedia.org/w/api.php?action=query&titles=${enc(en)}&prop=langlinks&lllang=ru&format=json&origin=*`).catch(()=>null);if(j){const p=Object.values(j.query.pages)[0];ru=p.langlinks&&p.langlinks[0]["*"]||null}}
return w.wt={en,ru}}
async function getDesc(w,l){const k=l+"|"+w.key;if(k in DC)return DC[k];let r=null;
try{const x=await wtitles(w),tl=x[l];if(tl){const s=l=="en"&&w._es&&w._es.title==tl?w._es:await jf(sumU(l,tl));if(s&&s.extract&&s.type!="disambiguation")r={t:s.extract,u:s.content_urls.desktop.page,s:"Wikipedia ("+l+")"}}
if(!r&&l=="en"){await coverFor(w,"en");if(w.ok){const o=await jf("https://openlibrary.org"+w.ok+".json"),d=o.description&&(o.description.value||o.description);if(d)r={t:String(d).split(/\r?\n\r?\n/)[0],u:"https://openlibrary.org"+w.ok,s:"Open Library"}}}}catch(e){return undefined}
DC[k]=r;sv();return r}
/* ---- accounts, submissions, subscriptions (available when the site is opened from the server) ---- */
const LA={
en:{signin:"Sign in",register:"Create account",login:"Sign in",logout:"Sign out",email:"E-mail",pw:"Password",pw10:"Password (at least 10 characters)",name:"Name",addbook:"Add a book",mine:"My submissions",plan:"Subscription",admin:"Admin panel",
offline:"Accounts work when the site is opened from the server. Run start_server.bat and open http://localhost:8080 in the browser.",close:"Close",send:"Send for moderation",sent:"Thank you! The book was sent for moderation and will appear on the map after approval.",
t_en:"Title (English)",t_ru:"Title (Russian, optional)",a_en:"Author (English)",a_ru:"Author (Russian, optional)",year:"Year",genres:"Genres",country:"Country",state:"State",p_en:"Place of action (English)",p_ru:"Place of action (Russian, optional)",lat:"Latitude",lon:"Longitude",pick:"Pick on map",ptype:"Place type",source:"Source link (required)",note:"Note for moderators",
noacc:"No account yet?",hasacc:"Already have an account?",st_pending:"on moderation",st_approved:"published",st_rejected:"rejected",none:"You have not sent any books yet.",free:"Free",premium:"Premium",subscribe:"Subscribe to Premium",
payoff:"Payments are not connected yet.",premon:"Your Premium subscription is active.",freed:"Browse the map, search, recommendations. Up to 5 books on moderation at a time.",premd:"Up to 30 books on moderation at a time.",pickhint:"Click the place on the map…",demo:"Accounts, submissions and subscriptions are disabled in this static demo. The full version runs with the included Python server.",
settings:"Account settings",chpw:"Change password",curpw:"Current password",pwchanged:"Password changed. Other sessions were signed out.",export:"Download my data",exportd:"Your account details, submissions and subscription records as a JSON file.",delacct:"Delete my account",deld:"Your account is anonymized and you are signed out. Pending submissions are removed; books already published stay on the map. This cannot be undone.",delconfirm:"Delete your account permanently?",deldone:"Your account was deleted.",until:"until",paytest:"Test mode: no real payment is taken.",noserver:"The server is not responding. Start the Python server and reload the page.",
rules:"Only horror, mystery, thriller and detective books. A moderator checks every submission and its source.",pt_street:"street / address",pt_neighborhood:"neighborhood",pt_city:"city",pt_approximate:"approximate (region)",
err:{other:"Something went wrong",invalid_state:"Check the state: it is only for US places.",last_admin:"You are the only administrator. Promote another administrator first.",length_required:"Bad request.",bad_origin:"Request blocked. Reload the page.",invalid_email:"Invalid e-mail address.",weak_password:"Password must have at least 10 characters.",email_taken:"This e-mail is already registered.",bad_credentials:"Wrong e-mail or password.",rate_limited:"Too many attempts. Please try later.",csrf:"Session expired. Reload the page.",not_logged_in:"Please sign in first.",limit_reached:"You have too many books waiting for moderation.",duplicate:"This book is already waiting for moderation.",invalid_genres:"Choose at least one genre.",invalid_coordinates:"Check latitude and longitude.",invalid_source:"The source must be a link starting with http:// or https://.",invalid_precision:"Choose the place type.",invalid_year:"Check the year.",missing_title:"Enter the title.",missing_author:"Enter the author.",missing_place:"Enter the place.",missing_country:"Choose the country.",payments_not_configured:"Payments are not connected yet.",forbidden:"No access.",server_error:"Server error."}},
ru:{signin:"Войти",register:"Создать аккаунт",login:"Войти",logout:"Выйти",email:"E-mail",pw:"Пароль",pw10:"Пароль (не короче 10 символов)",name:"Имя",addbook:"Добавить книгу",mine:"Мои заявки",plan:"Подписка",admin:"Админ-панель",
offline:"Аккаунты работают, когда сайт открыт через сервер. Запусти start_server.bat и открой в браузере http://localhost:8080",close:"Закрыть",send:"Отправить на модерацию",sent:"Спасибо! Книга отправлена на модерацию и появится на карте после одобрения.",
t_en:"Название (английское)",t_ru:"Название (русское, по желанию)",a_en:"Автор (английское написание)",a_ru:"Автор (русское написание, по желанию)",year:"Год",genres:"Жанры",country:"Страна",state:"Штат",p_en:"Место действия (по-английски)",p_ru:"Место действия (по-русски, по желанию)",lat:"Широта",lon:"Долгота",pick:"Выбрать на карте",ptype:"Тип места",source:"Ссылка на источник (обязательно)",note:"Заметка для модераторов",
noacc:"Ещё нет аккаунта?",hasacc:"Уже есть аккаунт?",st_pending:"на модерации",st_approved:"опубликовано",st_rejected:"отклонено",none:"Вы пока не отправляли книги.",free:"Бесплатно",premium:"Premium",subscribe:"Оформить Premium",
payoff:"Оплата пока не подключена.",premon:"Подписка Premium активна.",freed:"Карта, поиск, рекомендации. До 5 книг на модерации одновременно.",premd:"До 30 книг на модерации одновременно.",pickhint:"Нажми на место на карте…",demo:"В этой статической демо-версии аккаунты, заявки и подписки отключены. Полная версия работает с приложенным сервером на Python.",
settings:"Настройки аккаунта",chpw:"Сменить пароль",curpw:"Текущий пароль",pwchanged:"Пароль изменён. Остальные сессии завершены.",export:"Скачать мои данные",exportd:"Данные аккаунта, заявки и записи о подписке одним файлом JSON.",delacct:"Удалить мой аккаунт",deld:"Аккаунт обезличивается, вы выходите из системы. Заявки на модерации удаляются, уже опубликованные книги остаются на карте. Действие необратимо.",delconfirm:"Удалить аккаунт без возможности восстановления?",deldone:"Аккаунт удалён.",until:"до",paytest:"Тестовый режим: реальная оплата не списывается.",noserver:"Сервер не отвечает. Запустите сервер на Python и обновите страницу.",
rules:"Только книги жанров ужасы, мистика, триллеры и детективы. Модератор проверяет каждую заявку и источник.",pt_street:"улица / адрес",pt_neighborhood:"район",pt_city:"город",pt_approximate:"приблизительно (регион)",
err:{other:"Что-то пошло не так",invalid_state:"Проверь штат: он указывается только для мест в США.",last_admin:"Вы единственный администратор. Сначала назначьте другого администратора.",length_required:"Некорректный запрос.",bad_origin:"Запрос заблокирован. Обновите страницу.",invalid_email:"Неверный адрес e-mail.",weak_password:"Пароль должен быть не короче 10 символов.",email_taken:"Этот e-mail уже зарегистрирован.",bad_credentials:"Неверный e-mail или пароль.",rate_limited:"Слишком много попыток. Попробуй позже.",csrf:"Сессия устарела. Обнови страницу.",not_logged_in:"Сначала войди в аккаунт.",limit_reached:"У вас слишком много книг на модерации.",duplicate:"Эта книга уже ждёт модерации.",invalid_genres:"Выбери хотя бы один жанр.",invalid_coordinates:"Проверь широту и долготу.",invalid_source:"Источник должен быть ссылкой на http:// или https://.",invalid_precision:"Выбери тип места.",invalid_year:"Проверь год.",missing_title:"Укажи название.",missing_author:"Укажи автора.",missing_place:"Укажи место.",missing_country:"Выбери страну.",payments_not_configured:"Оплата пока не подключена.",forbidden:"Нет доступа.",server_error:"Ошибка сервера."}}};
let ME=null,SERVER=false,MENU=false,PICKCB=null,FORM={},PAY="off",ENVN="production";
const ta=k=>LA[lang][k],ea=c=>LA[lang].err[c]||(LA[lang].err.other+" ("+c+")");
const cook=n=>decodeURIComponent((document.cookie.split("; ").find(x=>x.startsWith(n+"="))||"").split("=").slice(1).join("="));
async function api(path,body){const h={Accept:"application/json"},o={credentials:"same-origin",headers:h};if(body!==undefined&&!cook("ilm_csrf")){try{await fetch("/api/me",{credentials:"same-origin"})}catch(e){}}if(body!==undefined){o.method="POST";h["Content-Type"]="application/json";h["X-CSRF-Token"]=cook("ilm_csrf");o.body=JSON.stringify(body)}
const r=await fetch(path,o);let j=null;try{j=await r.json()}catch(e){}if(!r.ok){const e=new Error((j&&j.error)||"http_"+r.status);e.code=e.message;throw e}return j}
async function initAccount(){if(CFG.mode=="static"||!/^https?:/.test(location.protocol)){acctRender();return}try{const j=await api("/api/me");SERVER=true;ME=j.user;PAY=j.payments;ENVN=j.env}catch(e){SERVER=false}acctRender()}
async function loadCommunity(){if(CFG.mode=="static"||!/^https?:/.test(location.protocol))return[];try{return await jf("/api/books")}catch(e){return[]}}
function acctRender(){const a=$("acct");if(!a)return;let h;
if(!SERVER)h=`<button class="abtn" data-a="offline">${ta("signin")}</button>`;
else if(!ME)h=`<button class="abtn" data-a="login">${ta("signin")}</button>`;
else h=`<button class="abtn" data-a="menu" aria-expanded="${MENU}"><span>${esc(ME.name)}</span><span>▾</span></button>${MENU?`<div class="amenu"><div class="who">${esc(ME.email)}<span class="badge">${ta(ME.plan)}</span></div><button data-a="addbook">${ta("addbook")}</button><button data-a="mine">${ta("mine")}</button><button data-a="billing">${ta("plan")}</button><button data-a="settings">${ta("settings")}</button>${ME.role!="user"?`<a href="/admin/">${ta("admin")}</a>`:""}<button data-a="logout">${ta("logout")}</button></div>`:""}`;
a.innerHTML=h}
function openMd(h){const m=$("md");m.innerHTML=h;m.classList.add("on")}
function closeMd(hideOnly){const m=$("md");m.classList.remove("on");if(!hideOnly)m.innerHTML=""}
function toast(t0){const e=$("toast");e.textContent=t0;e.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display="none",7000)}
const dlg=h=>`<div class="mdc" role="dialog" aria-modal="true">${h}</div>`;
function mdOffline(){openMd(dlg(`<h2>${ta("signin")}</h2><p>${esc(CFG.mode=="static"?ta("demo"):(/^https?:/.test(location.protocol)?ta("noserver"):ta("offline")))}</p><button class="pbtn" data-m="close">${ta("close")}</button>`))}
function mdLogin(msg,email){openMd(dlg(`<h2>${ta("login")}</h2><label class="fld"><span>${ta("email")}</span><input id="f_email" type="email" autocomplete="username" value="${esc(email)}"></label><label class="fld"><span>${ta("pw")}</span><input id="f_pw" type="password" autocomplete="current-password"></label><div class="merr" id="merr">${esc(msg)}</div><button class="pbtn pri" data-m="dologin">${ta("login")}</button> <button class="pbtn" data-m="close">${ta("close")}</button><p class="mut sm">${ta("noacc")} <a href="#" data-m="reg">${ta("register")}</a></p>`))}
function mdReg(msg,v){v=v||{};openMd(dlg(`<h2>${ta("register")}</h2><label class="fld"><span>${ta("name")}</span><input id="f_name" maxlength="60" autocomplete="name" value="${esc(v.name)}"></label><label class="fld"><span>${ta("email")}</span><input id="f_email" type="email" autocomplete="username" value="${esc(v.email)}"></label><label class="fld"><span>${ta("pw10")}</span><input id="f_pw" type="password" autocomplete="new-password"></label><div class="merr" id="merr">${esc(msg)}</div><button class="pbtn pri" data-m="doreg">${ta("register")}</button> <button class="pbtn" data-m="close">${ta("close")}</button><p class="mut sm">${ta("hasacc")} <a href="#" data-m="login">${ta("login")}</a></p>`))}
function mdAdd(msg){const F=FORM,cs=[["US",lang=="ru"?"Соединённые Штаты":"United States"],...Object.keys(RG).filter(k=>!k.startsWith("US-")).map(k=>[k,sn(k)]).sort((a,b)=>a[1].localeCompare(b[1]))],sts=Object.keys(SEn).map(a=>[SEn[a],lang=="ru"?SR[a]:SEn[a]]).sort((a,b)=>a[1].localeCompare(b[1]));
openMd(dlg(`<h2>${ta("addbook")}</h2><p class="mut sm">${ta("rules")}</p>
<label class="fld"><span>${ta("t_en")}</span><input id="f_en" maxlength="200" value="${esc(F.en)}"></label><label class="fld"><span>${ta("t_ru")}</span><input id="f_ru" maxlength="200" value="${esc(F.ru)}"></label>
<div class="two"><label class="fld"><span>${ta("a_en")}</span><input id="f_aE" maxlength="120" value="${esc(F.aE)}"></label><label class="fld"><span>${ta("a_ru")}</span><input id="f_aR" maxlength="120" value="${esc(F.aR)}"></label></div>
<label class="fld"><span>${ta("year")}</span><input id="f_y" type="number" min="1" max="2200" value="${esc(F.y)}"></label>
<div class="fld"><span>${ta("genres")}</span><div class="cks">${CATS.map(c=>`<label><input type="checkbox" data-g="${c}"${(F.cats||[]).includes(c)?" checked":""}> ${t("c_"+c)}</label>`).join("")}</div></div>
<div class="two"><label class="fld"><span>${ta("country")}</span><select id="f_cc">${cs.map(([k,n])=>`<option value="${k}"${(F.cc||"US")==k?" selected":""}>${esc(n)}</option>`).join("")}</select></label><label class="fld" id="f_stw"><span>${ta("state")}</span><select id="f_stn"><option value=""></option>${sts.map(([v,n])=>`<option value="${esc(v)}"${F.stn==v?" selected":""}>${esc(n)}</option>`).join("")}</select></label></div>
<label class="fld"><span>${ta("p_en")}</span><input id="f_pe" maxlength="200" value="${esc(F.pe)}"></label><label class="fld"><span>${ta("p_ru")}</span><input id="f_pr" maxlength="200" value="${esc(F.pr)}"></label>
<div class="two"><label class="fld"><span>${ta("lat")}</span><input id="f_lat" value="${esc(F.lat)}"></label><label class="fld"><span>${ta("lon")}</span><input id="f_lon" value="${esc(F.lon)}"></label></div><button class="pbtn" type="button" data-m="pick">${ta("pick")}</button>
<label class="fld"><span>${ta("ptype")}</span><select id="f_prec">${["street","neighborhood","city","approximate"].map(x=>`<option value="${x}"${(F.prec||"city")==x?" selected":""}>${ta("pt_"+x)}</option>`).join("")}</select></label>
<label class="fld"><span>${ta("source")}</span><input id="f_src" maxlength="500" placeholder="https://" value="${esc(F.source_url)}"></label><label class="fld"><span>${ta("note")}</span><textarea id="f_note" maxlength="1000">${esc(F.note)}</textarea></label>
<div class="merr" id="merr">${esc(msg)}</div><button class="pbtn pri" data-m="send">${ta("send")}</button> <button class="pbtn" data-m="close">${ta("close")}</button>`));
$("f_stw").style.display=(F.cc||"US")=="US"?"":"none"}
function readForm(){const v=id=>($(id)||{}).value||"";FORM={en:v("f_en"),ru:v("f_ru"),aE:v("f_aE"),aR:v("f_aR"),y:v("f_y"),cats:[...document.querySelectorAll("#md [data-g]")].filter(i=>i.checked).map(i=>i.dataset.g),cc:v("f_cc")||"US",stn:v("f_stn"),pe:v("f_pe"),pr:v("f_pr"),lat:v("f_lat"),lon:v("f_lon"),prec:v("f_prec")||"city",source_url:v("f_src"),note:v("f_note")}}
async function mdMine(){let l=[];try{l=await api("/api/submissions/mine")}catch(e){}openMd(dlg(`<h2>${ta("mine")}</h2>${l.length?l.map(x=>`<div class="srow"><span>${esc(x.title)}<br><span class="mut sm">${esc(x.place)}${x.reason?" · "+esc(x.reason):""}</span></span><span class="st-${esc(x.status)}">${ta("st_"+x.status)}</span></div>`).join(""):`<p class="mut">${ta("none")}</p>`}<p><button class="pbtn" data-m="close">${ta("close")}</button></p>`))}
async function mdBilling(msg){try{const j=await api("/api/me");ME=j.user||ME;PAY=j.payments;ENVN=j.env}catch(e){}const prem=ME&&ME.plan=="premium",until=prem&&ME.premium_until?new Date(ME.premium_until*1000).toLocaleDateString(lang=="ru"?"ru-RU":"en-GB"):"";
const action=prem?`<p class="mok">${ta("premon")}${until?" "+ta("until")+" "+esc(until):""}</p>`:(PAY=="off"?`<p class="mut sm">${ta("payoff")}</p>`:`${PAY=="test"?`<p class="mut sm">${ta("paytest")}</p>`:""}<button class="pbtn pri" data-m="subscribe">${ta("subscribe")}</button>`);
openMd(dlg(`<h2>${ta("plan")}</h2><div class="plan"><b>${ta("free")}</b><p class="mut sm">${ta("freed")}</p></div><div class="plan"><b>${ta("premium")}</b><p class="mut sm">${ta("premd")}</p>${action}</div><div class="merr" id="merr">${esc(msg)}</div><button class="pbtn" data-m="close">${ta("close")}</button>`))}
function mdSettings(msg,ok){openMd(dlg(`<h2>${ta("settings")}</h2><div class="${ok?"mok":"merr"}" id="merr">${esc(msg)}</div>
<h3>${ta("chpw")}</h3><label class="fld"><span>${ta("curpw")}</span><input id="f_cur" type="password" autocomplete="current-password"></label><label class="fld"><span>${ta("pw10")}</span><input id="f_new" type="password" autocomplete="new-password"></label><button class="pbtn" data-m="chpw">${ta("chpw")}</button>
<h3>${ta("export")}</h3><p class="mut sm">${ta("exportd")}</p><button class="pbtn" data-m="export">${ta("export")}</button>
<h3>${ta("delacct")}</h3><p class="mut sm">${ta("deld")}</p><label class="fld"><span>${ta("pw")}</span><input id="f_del" type="password" autocomplete="current-password"></label><button class="pbtn danger" data-m="delacct">${ta("delacct")}</button>
<p><button class="pbtn" data-m="close">${ta("close")}</button></p>`))}
async function exportData(){try{const r=await fetch("/api/account/export",{credentials:"same-origin"});if(!r.ok)throw new Error("http_"+r.status);const u=URL.createObjectURL(await r.blob()),a=document.createElement("a");a.href=u;a.download="interactive-literature-map-account-data.json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}catch(x){mdSettings(ea("server_error"))}}
async function doLogout(){try{await api("/api/logout",{})}catch(e){}ME=null;MENU=false;acctRender()}
$("acct").onclick=e=>{e.stopPropagation();const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;if(a=="offline")return mdOffline();if(a=="login")return mdLogin();if(a=="menu"){MENU=!MENU;acctRender();return}MENU=false;acctRender();if(a=="addbook"){mdAdd()}else if(a=="mine")mdMine();else if(a=="billing")mdBilling();else if(a=="settings")mdSettings();else if(a=="logout")doLogout()};
$("md").onclick=async e=>{if(e.target.id=="md"){closeMd();return}const b=e.target.closest("[data-m]");if(!b)return;e.preventDefault();const m=b.dataset.m,v=id=>($(id)||{}).value||"";
if(m=="close")closeMd();else if(m=="reg")mdReg();else if(m=="login")mdLogin();
else if(m=="dologin"){try{const j=await api("/api/login",{email:v("f_email"),password:v("f_pw")});ME=j.user;closeMd();acctRender()}catch(x){mdLogin(ea(x.code),v("f_email"))}}
else if(m=="doreg"){const d={name:v("f_name"),email:v("f_email"),password:v("f_pw")};try{const j=await api("/api/register",d);ME=j.user;closeMd();acctRender()}catch(x){mdReg(ea(x.code),d)}}
else if(m=="pick"){readForm();closeMd(true);PICKCB=ll=>{FORM.lat=ll.lat.toFixed(5);FORM.lon=ll.lng.toFixed(5);mdAdd()};toast(ta("pickhint"))}
else if(m=="send"){readForm();const d={...FORM,y:FORM.y?+FORM.y:null};if(d.cc!="US")d.stn="";try{await api("/api/submissions",d);FORM={};openMd(dlg(`<h2>${ta("addbook")}</h2><p class="mok">${ta("sent")}</p><button class="pbtn" data-m="close">${ta("close")}</button>`))}catch(x){mdAdd(ea(x.code))}}
else if(m=="chpw"){try{await api("/api/account/password",{current:v("f_cur"),new:v("f_new")});mdSettings(ta("pwchanged"),1)}catch(x){mdSettings(ea(x.code))}}
else if(m=="export")exportData();
else if(m=="delacct"){if(!confirm(ta("delconfirm")))return;try{await api("/api/account/delete",{password:v("f_del")});ME=null;MENU=false;closeMd();acctRender();toast(ta("deldone"))}catch(x){mdSettings(ea(x.code))}}
else if(m=="subscribe"){try{const j=await api("/api/billing/checkout",{plan:"premium"});if(j.url){window.open(j.url,"_blank","noopener");closeMd()}else{await initAccount();mdBilling()}}catch(x){mdBilling(ea(x.code))}}};
$("md").onchange=e=>{if(e.target.id=="f_cc")$("f_stw").style.display=e.target.value=="US"?"":"none"};
addEventListener("click",e=>{if(MENU&&!(e.target.closest&&e.target.closest("#acct"))){MENU=false;acctRender()}});
addEventListener("keydown",e=>{if(e.key=="Escape"){closeMd();if(MENU){MENU=false;acctRender()}}});
/* ---- panel ---- */
let VIEW={t:"home"},SEL=null,ALL=false,BPD=EMPTY,map,STD=EMPTY,SPT=EMPTY;
const flag={us:()=>`<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#fff"/><g fill="#b22234">${[0,2,4,6,8,10,12].map(i=>`<rect y="${(i*16/13).toFixed(2)}" width="24" height="${(16/13).toFixed(2)}"/>`).join("")}</g><rect width="10" height="8.6" fill="#3c3b6e"/></svg>`,ru:()=>`<svg viewBox="0 0 24 16"><rect width="24" height="16" fill="#fff"/><rect y="5.33" width="24" height="5.34" fill="#0039a6"/><rect y="10.67" width="24" height="5.33" fill="#d52b1e"/></svg>`};
const where=p=>esc(pn(p))+(p.anch?`<span class="mut"> · ${t("near")} ${esc(an(p))}</span>`:"")+(p.hist&&HIST[p.hist]?`<span class="mut"> · ${t("hist")}: ${esc(HIST[p.hist][lang=="ru"?0:1])}</span>`:"");
const card=(w,p)=>`<div class="bk" data-w="${w.i}" data-p="${p.i}">${cvH(w)}<div><h3>${esc(tt(w))}</h3><div class="en">${lang=="ru"&&w.ru&&w.ru!=w.en?esc(w.en)+" · ":""}${esc(au(w))} · ${w.y||""}</div><div class="pl">${where(p)}<span class="mut"> · ${sn(p.st)}</span></div><div class="mut sm">${esc(gn(w))}</div></div></div>`;
const CONT={Europe:"Европа",Asia:"Азия",Africa:"Африка","North America":"Северная Америка","South America":"Южная Америка",Oceania:"Океания",Other:"Другое"};
function home(){VIEW={t:"home"};clr();const keys=Object.keys(RG),vw=W.filter(vis),srt=(x,y)=>cnt(y)-cnt(x)||sn(x).localeCompare(sn(y)),
chip=x=>`<button class="chip${cnt(x)?"":" z"}" data-a="${x}">${esc(sn(x))} <b>${cnt(x)}</b></button>`,
sec=(title,ks,open)=>{const ss=new Set(ks),n=W.filter(w=>vis(w)&&w.pl.some(p=>ss.has(p.st))).length;return`<details${open||n?" open":""}><summary>${esc(title)}<b>${n}</b></summary><div class="chips">${ks.sort(srt).map(chip).join("")}</div></details>`},
us=keys.filter(k=>k.startsWith("US-")),g={};keys.filter(k=>!k.startsWith("US-")).forEach(k=>{const ct=RG[k].cont||C2C[k],c=CONT[ct]?ct:"Other";(g[c]=g[c]||[]).push(k)});
P.innerHTML=`<h2>${t("homeT")}</h2><p class="mut">${t("stats")(vw.length,PL.filter(p=>vis(W[p.w])).length,keys.filter(x=>cnt(x)).length)}</p>`+sec(t("usT"),us,1)+["Europe","Asia","Africa","North America","South America","Oceania","Other"].filter(c=>g[c]).map(c=>sec(lang=="ru"?CONT[c]:c,g[c])).join("")+`<p class="mut sm">${t("hint")}</p>`}
function showState(a){VIEW={t:"state",a};clr();const l=stW(a),cs={};l.forEach(w=>w.pl.forEach(p=>{if(p.st==a){(cs[p.cy.k]=cs[p.cy.k]||{p,ws:new Set()}).ws.add(w.i)}}));
const have=Object.entries(cs).sort((x,y)=>y[1].ws.size-x[1].ws.size||cname(x[1].p).localeCompare(cname(y[1].p))),extra=(GZR[a]||[]).filter(g=>!cs[g.k]).slice(0,a.startsWith("US-")?8:12).map(g=>[g.k,{p:{cy:{k:g.k,en:g.n,ru:g.ru||g.n}},ws:new Set()}]),
ch=[...have,...extra].map(([k,o])=>`<button class="chip${o.ws.size?"":" z"}" data-a="${a}" data-city="${esc(k)}">${esc(cname(o.p))} <b>${o.ws.size}</b></button>`).join("");
P.innerHTML=`<button class="back" data-a="">${t("back")}</button><h2>${sn(a)}</h2><p class="mut">${l.length?l.length+" "+t("pl")(l.length):t("noBooks")}</p>${ch?`<h3>${t("cities")}</h3><div class="chips">${ch}</div>`:""}${l.length?`<h3>${t("books")}</h3>`:""}`+l.map(w=>card(w,w.pl.find(p=>p.st==a))).join("");hyd(P)}
function showCity(a,k,nf){VIEW={t:"city",a,k};clr();const ps=PL.filter(p=>p.st==a&&p.cy.k==k&&vis(W[p.w])),g=GZK[k];
if(!ps.length){if(!g){showState(a);return}P.innerHTML=`<button class="back" data-a="${a}">${t("back")}</button><h2>${esc(lang=="ru"?(g.ru||g.n):g.n)}</h2><p class="mut">${sn(a)} · ${t("noBooksCity")}</p>`;if(!nf&&map)map.flyTo({center:g.ll,zoom:9.5,speed:1.3});return}
const ws=[...new Set(ps.map(p=>p.w))].map(i=>W[i]);
P.innerHTML=`<button class="back" data-a="${a}">${t("back")}</button><h2>${esc(cname(ps[0]))}</h2><p class="mut">${sn(a)} · ${ws.length} ${t("pl")(ws.length)}</p>`+ws.map(w=>card(w,ps.find(p=>p.w==w.i))).join("");hyd(P);
if(!nf&&map){const b=ps.reduce((b,p)=>[Math.min(b[0],p.ll[0]),Math.min(b[1],p.ll[1]),Math.max(b[2],p.ll[0]),Math.max(b[3],p.ll[1])],[180,90,-180,-90]);if(b[0]==b[2]&&b[1]==b[3])map.flyTo({center:ps[0].ll,zoom:Math.min(Z[ps[0].prec]||10,11.5),speed:1.3});else map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:pad(),maxZoom:12,duration:900})}}
function showPlace(ps){VIEW={t:"loc",ps:ps.map(p=>p.i)};clr();const ws=[...new Set(ps.map(p=>p.w))].map(i=>W[i]).filter(vis);
P.innerHTML=`<button class="back" data-a="">${t("back")}</button><h2>${esc(an(ps[0])||pn(ps[0]))}</h2><p class="mut">${sn(ps[0].st)} · ${ws.length} ${t("stackT")}</p>`+ws.map(w=>card(w,ps.find(p=>p.w==w.i))).join("");hyd(P)}
function showWork(w,p){VIEW={t:"work",w:w.i,p:p.i};if(SEL&&SEL.i!=w.i)clr();SEL=w;const o=stW(p.st).filter(x=>x.i!=w.i);
P.dataset.w=w.i;P.innerHTML=`<button class="back" data-a="">${t("back")}</button><div class="big">${cvH(w,"lg")}<div><h2>${esc(tt(w))}</h2><div class="mut">${lang=="ru"&&w.ru&&w.ru!=w.en?esc(w.en)+"<br>":""}${esc(au(w))} · ${w.y||""}</div><div class="mut sm">${esc(gn(w))}</div></div></div>
<div id="ds" class="mut">${t("load")}</div>
<h3>${t("places")}</h3>${w.pl.map(q=>`<div class="pp" data-p="${q.i}"><i class="dot ${kc(q)}"></i><span>${where(q)}<span class="mut sm"> · ${sn(q.st)} · ${t(KN[kc(q)])}${q.fic&&kc(q)=="a"?" · "+t("fic"):""} · ${t("p_"+q.prec)}${px(q)?"<br>"+esc(px(q)):""}</span></span></div>`).join("")}
${w.pl.length>1?`<button class="allb" data-all="1">${ALL?t("hideAll"):t("all")(w.pl.length)}</button>`:""}
<p class="mut sm">${t("unver")}</p>${o.length?`<h3>${t("others")}: ${sn(p.st)}</h3>`+o.map(x=>card(x,x.pl.find(q=>q.st==p.st))).join(""):""}`;
hyd(P);P.scrollTop=0;getDesc(w,lang).then(r=>{const b=$("ds");if(!b||P.dataset.w!=w.i)return;b.className="";b.innerHTML=r===undefined?`<span class="mut">${t("neterr")}</span>`:r?`<p>${esc(r.t)}</p><div class="mut sm">${t("src")}: <a href="${esc(safeUrl(r.u))}" target="_blank" rel="noopener noreferrer">${esc(r.s)}</a></div>`:`<span class="mut">${t("nodesc")}</span>`})}
function clr(){SEL=null;ALL=false;if(map&&map.getSource("bp")){BPD=EMPTY;map.getSource("bp").setData(EMPTY)}}
function setAll(on){ALL=on;BPD=on?{type:"FeatureCollection",features:SEL.pl.map((p,i)=>({type:"Feature",geometry:{type:"Point",coordinates:p.ll},properties:{n:i+1}}))}:EMPTY;map.getSource("bp").setData(BPD);
if(on){const b=SEL.pl.reduce((b,p)=>[Math.min(b[0],p.ll[0]),Math.min(b[1],p.ll[1]),Math.max(b[2],p.ll[0]),Math.max(b[3],p.ll[1])],[180,90,-180,-90]);map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:pad(),maxZoom:9,duration:900})}showWork(SEL,PL[VIEW.p])}
const fitState=a=>{if(FB[a])map.fitBounds(FB[a],{padding:pad(),maxZoom:8,duration:900})};
function openWork(p){map.flyTo({center:p.ll,zoom:Z[p.prec]||8,speed:1.3});showWork(W[p.w],p)}
const wp=w=>w.pl.find(p=>true);
function render(){if(VIEW.t=="work"&&!vis(W[VIEW.w]))VIEW={t:"home"};if(VIEW.t=="state")showState(VIEW.a);else if(VIEW.t=="city")showCity(VIEW.a,VIEW.k,1);else if(VIEW.t=="loc")showPlace(VIEW.ps.map(i=>PL[i]));else if(VIEW.t=="work"){const a=ALL;showWork(W[VIEW.w],PL[VIEW.p]);ALL=a}else home();
$("lg").innerHTML=`<span><i style="background:#2c4147;border:1px solid #6d7f83"></i>${t("lgNo")}</span><span><i style="background:var(--c1)"></i>${t("lg1")}</span><span><i style="background:var(--c2)"></i>${t("lg2")}</span><span><i style="background:var(--c3)"></i>${t("lg3")}</span><span><i class="o" style="background:var(--re)"></i>${t("kr")}</span><span><i class="o" style="background:var(--vi)"></i>${t("kf")}</span><span><i class="o" style="background:var(--cr);opacity:.5;border:2px solid var(--cr)"></i>${t("ka")}</span><span style="font-size:10px;opacity:.55">${CFG.mode=="static"?"Static demo \u00b7 ":""}v${esc(CFG.version)}</span>`;
document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));document.querySelectorAll("[data-ip]").forEach(e=>e.placeholder=t(e.dataset.ip));
$("gm").innerHTML=["all",...CATS].map(c=>`<button role="option" data-c="${c}" aria-selected="${c==CAT}">${t("c_"+c)}</button>`).join("");$("gl").textContent=t("c_"+CAT);
$("th").textContent=th=="night"?"☾ "+t("night"):"☀ "+t("day");document.documentElement.lang=lang;
$("len").innerHTML=flag.us()+"<span>ENG</span>";$("lru").innerHTML=flag.ru()+"<span>RUS</span>";$("len").setAttribute("aria-pressed",lang=="en");$("lru").setAttribute("aria-pressed",lang=="ru");
document.body.dataset.t=th;acctRender();if(Q.value)Q.oninput()}
P.onclick=e=>{const c=e.target.closest(".chip,.back,.bk,.pp,.allb");if(!c)return;
if(c.dataset.city)return showCity(c.dataset.a,c.dataset.city);
if(c.classList.contains("allb"))return setAll(!ALL);
if(c.classList.contains("pp")){const p=PL[c.dataset.p];map.flyTo({center:p.ll,zoom:Z[p.prec]||8,speed:1.3});VIEW.p=p.i;return}
if(c.classList.contains("bk"))return openWork(PL[c.dataset.p]);
const a=c.dataset.a;if(!a)return home();showState(a);fitState(a)};
/* ---- search (respects the genre filter) ---- */
Q.oninput=()=>{const q=norm(Q.value.trim());if(q.length<2){R.innerHTML="";return}const ts=q.split(/\s+/),
rs=W.filter(w=>{if(!vis(w))return false;w.hay=w.hay||norm([w.en,w.ru,w.auE,w.auR,w.ge,w.gr,...w.pl.flatMap(p=>[p.ne,p.nr,p.pe,p.pr,p.anch&&p.anch.en,p.anch&&p.anch.ru,RG[p.st]&&RG[p.st].ru,RG[p.st]&&RG[p.st].en])].join(" "));return ts.every(x=>w.hay.includes(x))}).slice(0,8);
R.innerHTML=rs.length?rs.map(w=>`<button data-w="${w.i}"><b>${esc(tt(w))}</b><br><small>${esc(au(w))} · ${esc(pn(w.pl[0]))}, ${sn(w.pl[0].st)}</small></button>`).join(""):`<div class="none">${t("none")}</div>`};
R.onclick=e=>{const b=e.target.closest("button");if(!b)return;R.innerHTML="";Q.value="";openWork(W[b.dataset.w].pl[0])};
/* ---- genre filter ---- */
$("gb").onclick=()=>{const o=$("gm").classList.toggle("on");$("gb").setAttribute("aria-expanded",o)};
$("gm").onclick=e=>{const b=e.target.closest("button");if(!b)return;CAT=b.dataset.c;$("gm").classList.remove("on");applyData()};
addEventListener("click",e=>{if(!e.target.closest||!e.target.closest(".ddw"))$("gm").classList.remove("on")});
/* ---- recommendations ---- */
const REC={list:[],i:0,u:null,city:"",mode:"pop",timer:null,hold:false};
function recBuild(){const out=[];
if(REC.u){const d=[];W.forEach(w=>{if(!vis(w))return;let b=1e9,bp=null;w.pl.forEach(p=>{const x=kmd(REC.u,p.ll);if(x<b){b=x;bp=p}});if(bp)d.push([b,w,bp])});d.sort((a,b)=>a[0]-b[0]);d.filter(x=>x[0]<2500).slice(0,6).forEach(x=>out.push({w:x[1],p:x[2],km:Math.round(x[0])}));if(out.length)REC.mode="near"}
if(!out.length){REC.mode="pop";const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},fav=shuf((CUR.pop||[]).map(id=>SW[id]).filter(w=>w&&vis(w))).slice(0,3),rest=shuf(W.filter(w=>vis(w)&&!fav.includes(w)));[...fav,...rest].slice(0,8).forEach(w=>out.push({w,p:w.pl[0]}));shuf(out)}
REC.list=out;REC.i=0;recShow(false)}
function recHTML(){const x=REC.list[REC.i];if(!x)return"";const l=REC.mode=="near"?t("rNear")+(REC.city?" · "+esc(REC.city):""):t("rPop");
return`<div class="rl">${l}</div><div class="rc" tabindex="0" role="button" data-ri="${REC.i}">${cvH(x.w)}<div><h3>${esc(tt(x.w))}</h3><div class="mut sm">${esc(au(x.w))} · ${x.w.y||""}</div><div class="sm">${esc(pn(x.p))} · ${sn(x.p.st)}</div>${x.km!=null?`<div class="mut sm">~${x.km} ${t("km")}</div>`:""}</div></div><div class="dots">${REC.list.map((_,i)=>`<button type="button" data-d="${i}" aria-label="${i+1}" aria-current="${i==REC.i}"></button>`).join("")}</div>`}
let swapT=0;
function recShow(anim){const R2=$("rec");if(!REC.list.length){R2.style.display="none";return}R2.style.display="";
const put=()=>{R2.innerHTML=recHTML();hyd(R2);const c=R2.querySelector(".rc");if(c&&anim){c.classList.add("i");requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.remove("i")))}};
clearTimeout(swapT);const c=R2.querySelector(".rc");if(anim&&c){c.classList.add("o");swapT=setTimeout(put,180)}else put()}
function recNext(){if(REC.hold||document.hidden||REC.list.length<2)return;REC.i=(REC.i+1)%REC.list.length;recShow(true)}
$("rec").onclick=e=>{const d=e.target.closest("[data-d]");if(d){REC.i=+d.dataset.d;recShow(true);return}const c=e.target.closest(".rc");if(c){const x=REC.list[REC.i];if(x)openWork(x.p)}};
$("rec").onkeydown=e=>{if(e.key=="Enter"&&e.target.classList.contains("rc")){const x=REC.list[REC.i];if(x)openWork(x.p)}};
["mouseenter","focusin"].forEach(v=>$("rec").addEventListener(v,()=>REC.hold=true));["mouseleave","focusout"].forEach(v=>$("rec").addEventListener(v,()=>REC.hold=false));
async function locate(){if(CFG.geoLookup===false)return;try{const j=await Promise.race([jf("https://get.geojs.io/v1/ip/geo.json"),new Promise((_,r)=>setTimeout(r,4500))]),la=+j.latitude,lo=+j.longitude;
if(isFinite(la)&&isFinite(lo)){REC.u=[lo,la];REC.city=j.city||"";recBuild()}}catch(e){}}
/* ---- base map data ---- */
const BASE={glyphs:"https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",url:"https://tiles.openfreemap.org/planet",tiles:null,att:'<a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer">OpenFreeMap</a> © <a href="https://openmaptiles.org/" target="_blank" rel="noopener noreferrer">OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',fr:["Noto Sans Regular"],fb:["Noto Sans Bold"]};
async function loadBase(){try{const j=await jf("https://tiles.openfreemap.org/styles/liberty");BASE.glyphs=j.glyphs||BASE.glyphs;const s=Object.values(j.sources).find(x=>x.type=="vector");if(s){BASE.url=s.url||null;BASE.tiles=s.tiles||null;BASE.att=s.attribution||BASE.att}
const f=[];j.layers.forEach(l=>{let x=l.layout&&l.layout["text-font"];if(Array.isArray(x)&&x[0]=="literal")x=x[1];if(Array.isArray(x)&&typeof x[0]=="string")f.push(x)});
const rg=f.find(x=>!/bold|italic/i.test(x.join())),bd=f.find(x=>/bold/i.test(x.join()));if(rg)BASE.fr=rg;if(bd)BASE.fb=bd}catch(e){}}
function bbox(g){let b=[180,90,-180,-90];(function f(a){if(typeof a[0]=="number")b=[Math.min(b[0],a[0]),Math.min(b[1],a[1]),Math.max(b[2],a[0]),Math.max(b[3],a[1])];else a.forEach(f)})(g.coordinates);return b}
function centroid(g){let best=null,ba=-1;(g.type=="Polygon"?[g.coordinates]:g.coordinates).forEach(p=>{const r=p[0];let a=0,x=0,y=0;for(let i=0,j=r.length-1;i<r.length;j=i++){const f=r[j][0]*r[i][1]-r[i][0]*r[j][1];a+=f;x+=(r[j][0]+r[i][0])*f;y+=(r[j][1]+r[i][1])*f}a/=2;if(Math.abs(a)>ba){ba=Math.abs(a);best=[x/(6*a),y/(6*a)]}});return best}
function fixAM(g){(g.type=="Polygon"?[g.coordinates]:g.coordinates).forEach(p=>p.forEach(r=>{let mn=180,mx=-180;r.forEach(c=>{mn=Math.min(mn,c[0]);mx=Math.max(mx,c[0])});if(mx-mn>180)r.forEach(c=>{if(c[0]>0)c[0]-=360})}))}
const NE_RAW="https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/",NE_CDN="https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/";
async function fetchFirst(urls){for(const u of urls){try{return await jf(u)}catch(e){}}return null}
async function worldAtlas(){try{const[t0,m]=await Promise.all([jf("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json"),jf("https://cdn.jsdelivr.net/npm/world-countries@5/countries.json")]),num={};m.forEach(c=>num[c.ccn3]=c);
return{features:topojson.feature(t0,t0.objects.countries).features.map(f=>{const c=num[String(f.id).padStart(3,"0")];return{type:"Feature",geometry:f.geometry,properties:c?{ISO_A2_EH:c.cca2,NAME_EN:c.name.common,NAME_RU:c.translations&&c.translations.rus&&c.translations.rus.common,CONTINENT:c.region=="Americas"?(c.subregion=="South America"?"South America":"North America"):c.region=="Antarctic"?"Antarctica":c.region}:{}}})}}catch(e){return null}}
const loadCountries=async z=>(await fetchFirst([NE_RAW+"ne_"+z+"m_admin_0_countries.geojson",NE_CDN+"ne_"+z+"m_admin_0_countries.geojson"]))||await worldAtlas();
let GZ=[],GZR={},GZK={};
function gzIndex(){GZR={};GZK={};GZ.forEach(g=>{g.k=g.reg+"|g:"+sim(g.n);GZK[g.k]=g;(GZR[g.reg]=GZR[g.reg]||[]).push(g)});Object.values(GZR).forEach(a=>a.sort((x,y)=>y.pop-x.pop))}
async function loadCities(){const j=await fetchFirst([NE_RAW+"ne_50m_populated_places.geojson",NE_RAW+"ne_50m_populated_places_simple.geojson"]);if(!j)return false;
j.features.forEach(f=>{const q={};for(const k in f.properties)q[k.toLowerCase()]=f.properties[k];const g=f.geometry&&f.geometry.coordinates,cc=String(q.iso_a2||"").toUpperCase();if(!g||!/^[A-Z]{2}$/.test(cc))return;let reg=cc;if(cc=="US"){const a=SE[q.adm1name];if(!a)return;reg="US-"+a}
GZ.push({n:q.name||q.nameascii,ru:q.name_ru||null,reg,ll:[g[0],g[1]],pop:+q.pop_max||+q.pop_min||0,cap:+q.adm0cap==1&&cc!="US"})});gzIndex();return true}
function countryFeat(f){const q=f.properties||{},cc=[q.ISO_A2_EH,q.ISO_A2].find(v=>/^[A-Z]{2}$/.test(v||""));if(!cc||cc=="US"||cc=="AQ")return null;RG[cc]={ru:q.NAME_RU||(DNr&&DNr.of(cc))||q.NAME,en:q.NAME_EN||q.NAME,cont:q.CONTINENT};return{type:"Feature",geometry:f.geometry,properties:{a:cc,ru:RG[cc].ru,en:RG[cc].en,n:0}}}
async function refineBorders(){try{const c=await loadCountries(50);if(!c)return;const by={};STD.features.forEach(f=>by[f.properties.a]=f);
c.features.forEach(f=>{const x=countryFeat(f);if(!x)return;const a=x.properties.a,g=x.geometry,old=by[a];if(old)old.geometry=g;else{STD.features.push(x);x.properties.n=cnt(a);by[a]=x}
FB[a]=bbox(g);FG[a]=g.type=="Polygon"?[g.coordinates]:g.coordinates;if(!FP[a]){FP[a]=centroid(g);SPT.features.push({type:"Feature",geometry:{type:"Point",coordinates:FP[a]},properties:by[a].properties})}});
stCount();map.getSource("states").setData(STD);map.getSource("sp").setData(SPT);render()}catch(e){}}
async function loadStates(){const fs=[];let ok=true;
try{const x=await jf("https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json"),fc=topojson.feature(x,x.objects.states);fc.features.filter(f=>SE[f.properties.name]).forEach(f=>{const a="US-"+SE[f.properties.name];fixAM(f.geometry);fs.push({type:"Feature",geometry:f.geometry,properties:{a,ru:SR[a.slice(3)],en:SEn[a.slice(3)],n:0}})})}catch(e){ok=false}
{const c=await loadCountries(110);if(c)c.features.forEach(f=>{const x=countryFeat(f);if(x)fs.push(x)});else ok=false}
fs.forEach(f=>{const g=f.geometry,a=f.properties.a;FB[a]=bbox(g);FG[a]=g.type=="Polygon"?[g.coordinates]:g.coordinates;FP[a]=centroid(g)});
STD={type:"FeatureCollection",features:fs};SPT={type:"FeatureCollection",features:fs.map(f=>({type:"Feature",geometry:{type:"Point",coordinates:FP[f.properties.a]},properties:f.properties}))};if(!ok)err(t("err2"));return ok}
function err(x){const e=$("err");e.textContent=x;e.style.display="block";clearTimeout(err.t);err.t=setTimeout(()=>e.style.display="none",8000)}
/* ---- map data (respects the genre filter) ---- */
let LOCS={};
function feats(){LOCS={};PL.forEach(p=>{if(!vis(W[p.w]))return;const k=p.ll[0].toFixed(4)+","+p.ll[1].toFixed(4);(LOCS[k]=LOCS[k]||[]).push(p)});
return{type:"FeatureCollection",features:Object.entries(LOCS).map(([k,ps])=>{const cs=ps.map(kc),c=cs.includes("r")?"r":cs.includes("f")?"f":"a",p=ps.reduce((a,b)=>R0[b.prec]>R0[a.prec]?b:a);
return{type:"Feature",geometry:{type:"Point",coordinates:p.ll},properties:{k,i:ps[0].i,c,cn:ps[0].cy.en,cr:ps[0].cy.ru,n:new Set(ps.map(x=>x.w)).size,hc:R0[p.prec]>=4000?"L":"S",r0:R0[p.prec]/(78271.517*Math.cos(p.ll[1]*Math.PI/180))}}})}}
function dataBounds(){const v=PL.filter(p=>vis(W[p.w]));if(!v.length)return[[-170,-55],[180,75]];let b=[180,90,-180,-90];v.forEach(p=>{b=[Math.min(b[0],p.ll[0]),Math.min(b[1],p.ll[1]),Math.max(b[2],p.ll[0]),Math.max(b[3],p.ll[1])]});return[[b[0]-2,Math.max(-80,b[1]-2)],[b[2]+2,Math.min(80,b[3]+2)]]}
const stCount=()=>STD.features.forEach(f=>{f.properties.n=cnt(f.properties.a)});
function applyData(){CC=null;stCount();if(map&&map.getSource("books")){const fc=feats();map.getSource("books").setData(fc);map.getSource("halo").setData(fc);map.getSource("states").setData(STD);map.getSource("sp").setData(SPT)}recBuild();render()}
/* ---- map style ---- */
function sty(tm,l){const d=tm=="night",C=d?{land:"#14232d",water:"#0b141b",park:"#173129",bld:"#1d3441",rd:"#2f4a56",rdM:"#4a6a74",lbl:"#9db4b8",halo:"#14232d",bd:"#0f1a24",gray:"#2c4147",dot:"#0f1a24",b2:"#a8bcc0",b4:"#6c8790",re:"#3fb8af",vi:"#a58be0",cr:"#d8cfa8"}:{land:"#e7ede8",water:"#c3d9dd",park:"#d3e3d4",bld:"#d2dbd5",rd:"#ffffff",rdM:"#f3d9ad",lbl:"#3e5b5f",halo:"#e7ede8",bd:"#f4f1e8",gray:"#9db5b0",dot:"#ffffff",b2:"#4d666a",b4:"#8ea4a8",re:"#12806f",vi:"#6d4fc2",cr:"#8a7a3b"};
const ip=(...s)=>["interpolate",["linear"],["zoom"],...s],src={type:"vector",maxzoom:14,attribution:BASE.att};if(BASE.url)src.url=BASE.url;else src.tiles=BASE.tiles;
const V=(sl,ty,id,o)=>Object.assign({id,type:ty,source:"ofm","source-layer":sl},o),cls=(...a)=>["in",["get","class"],["literal",a]];
const rw=(a,b,c)=>["interpolate",["exponential",1.6],["zoom"],a[0],a[1],b[0],b[1],c[0],c[1]],rl={"line-cap":"round","line-join":"round"};
const nm=l=="ru"?["coalesce",["get","name:ru"],["get","name:latin"],["get","name"]]:["coalesce",["get","name_en"],["get","name:latin"],["get","name"]];
const halo=[];for(let z=0;z<=22;z++)halo.push(z,["min",300,["*",["get","r0"],Math.pow(2,z)]]);
const lab=(id,c,mn,mx,sz)=>V("place","symbol",id,{filter:["==",["get","class"],c],minzoom:mn,maxzoom:mx,layout:{"text-field":nm,"text-font":BASE.fr,"text-size":sz},paint:{"text-color":C.lbl,"text-halo-color":C.halo,"text-halo-width":1.3}});
const fc=feats(),big=(a,b)=>["case",[">",["get","n"],1],a,b];
return{version:8,glyphs:BASE.glyphs,sources:{ofm:src,states:{type:"geojson",data:STD},sp:{type:"geojson",data:SPT},books:{type:"geojson",data:fc,cluster:true,clusterRadius:44,clusterMaxZoom:10,clusterProperties:{s:["+",["get","n"]]}},halo:{type:"geojson",data:fc},bp:{type:"geojson",data:BPD}},layers:[
{id:"bg",type:"background",paint:{"background-color":C.land}},
V("landcover","fill","lc",{filter:cls("wood","grass","wetland"),paint:{"fill-color":C.park,"fill-opacity":.55}}),
V("park","fill","pk",{paint:{"fill-color":C.park,"fill-opacity":.8}}),
V("water","fill","wa",{paint:{"fill-color":C.water}}),
V("waterway","line","ww",{minzoom:8,paint:{"line-color":C.water,"line-width":ip(8,.4,14,2)}}),
{id:"sf",type:"fill",source:"states",paint:{"fill-color":["case",[">",["get","n"],0],["step",["get","n"],"#e0a030",2,"#e8742c",3,"#e8442c"],C.gray],"fill-opacity":ip(1,.95,4,.95,7,.5,10,0)}},
{id:"sl",type:"line",source:"states",paint:{"line-color":C.b2,"line-width":ip(1,.5,4,.9,7,1.4),"line-opacity":ip(1,.95,5,.95,7,0)}},
V("boundary","line","b4",{minzoom:4,filter:["all",["==",["get","admin_level"],4],["!=",["get","maritime"],1]],layout:rl,paint:{"line-color":C.b4,"line-width":ip(4,.4,6,.8,10,1.3),"line-opacity":ip(5,0,7,.85)}}),
V("boundary","line","b2",{filter:["all",["==",["get","admin_level"],2],["!=",["get","maritime"],1]],layout:rl,paint:{"line-color":C.b2,"line-width":ip(0,.5,4,1,8,1.7,12,2.4),"line-opacity":ip(5,0,7,1)}}),
{id:"sh",type:"line",source:"states",filter:["==",["get","a"],""],paint:{"line-color":d?"#eae6da":"#1b2f36","line-width":2.5}},
V("transportation","line","r1",{minzoom:6,filter:cls("motorway","trunk"),layout:rl,paint:{"line-color":C.rdM,"line-width":rw([6,.6],[12,2.5],[18,16])}}),
V("transportation","line","r2",{minzoom:8,filter:cls("primary"),layout:rl,paint:{"line-color":C.rdM,"line-width":rw([8,.5],[12,2],[18,13])}}),
V("transportation","line","r3",{minzoom:10,filter:cls("secondary","tertiary"),layout:rl,paint:{"line-color":C.rd,"line-width":rw([10,.4],[13,1.8],[18,11])}}),
V("transportation","line","r4",{minzoom:12,filter:cls("minor","service","track"),layout:rl,paint:{"line-color":C.rd,"line-width":rw([12,.3],[14,1.2],[18,8])}}),
V("transportation","line","r5",{minzoom:15,filter:cls("path"),paint:{"line-color":C.rd,"line-opacity":.6,"line-width":1}}),
V("building","fill","bd",{minzoom:13,paint:{"fill-color":C.bld,"fill-opacity":ip(13,0,15,1),"fill-outline-color":C.halo}}),
{id:"stl",type:"symbol",source:"sp",minzoom:2,maxzoom:7.5,layout:{"text-field":["get",l=="ru"?"ru":"en"],"text-font":BASE.fb,"text-size":ip(2,8,6,14),"text-transform":"uppercase","text-letter-spacing":.06},paint:{"text-color":["case",[">",["get","n"],0],"#0b1520",C.lbl]}},
lab("pc","city",5,12,ip(5,11,10,16)),lab("pt2","town",8,14,ip(8,10,13,14)),lab("pv","village",11,16,ip(11,10,15,13)),
V("place","symbol","pn",{filter:cls("suburb","neighbourhood","quarter"),minzoom:12,layout:{"text-field":nm,"text-font":BASE.fr,"text-size":ip(12,10,16,13)},paint:{"text-color":C.lbl,"text-halo-color":C.halo,"text-halo-width":1.2}}),
V("transportation_name","symbol","rn",{minzoom:12,layout:{"symbol-placement":"line","text-field":nm,"text-font":BASE.fr,"text-size":ip(12,9,18,13)},paint:{"text-color":C.lbl,"text-halo-color":C.halo,"text-halo-width":1.2}}),
{id:"ha",type:"circle",source:"halo",filter:["==",["get","hc"],"L"],paint:{"circle-radius":["interpolate",["linear"],["zoom"],...halo],"circle-color":"#e0a030","circle-opacity":ip(5,0,8,.2,11,.16,13,0),"circle-stroke-color":"#e0a030","circle-stroke-width":1,"circle-stroke-opacity":ip(5,0,8,.5,11,.4,13,0)}},
{id:"hs",type:"circle",source:"halo",filter:["==",["get","hc"],"S"],paint:{"circle-radius":["interpolate",["linear"],["zoom"],...halo],"circle-color":"#e0a030","circle-opacity":ip(8,0,12,.18),"circle-stroke-color":"#e0a030","circle-stroke-width":1,"circle-stroke-opacity":ip(8,0,12,.4)}},
{id:"cl",type:"circle",source:"books",filter:["has","point_count"],paint:{"circle-color":"#e0a030","circle-radius":["step",["get","s"],15,5,19,10,24],"circle-stroke-width":3,"circle-stroke-color":C.dot}},
{id:"cn",type:"symbol",source:"books",filter:["has","point_count"],layout:{"text-field":["to-string",["get","s"]],"text-font":BASE.fb,"text-size":12,"text-allow-overlap":true},paint:{"text-color":"#0b1520"}},
{id:"pt",type:"circle",source:"books",filter:["!",["has","point_count"]],paint:{"circle-color":["match",["get","c"],"f",C.vi,"a",C.cr,C.re],"circle-opacity":["match",["get","c"],"a",.45,1],"circle-radius":ip(3,big(8,5),12,big(11,8),17,big(14,11)),"circle-stroke-width":2.5,"circle-stroke-color":["match",["get","c"],"a",C.cr,C.dot]}},
{id:"stk",type:"symbol",source:"books",filter:["all",["!",["has","point_count"]],[">",["get","n"],1]],layout:{"text-field":["to-string",["get","n"]],"text-font":BASE.fb,"text-size":11,"text-allow-overlap":true},paint:{"text-color":"#0b1520"}},
{id:"ctl",type:"symbol",source:"halo",minzoom:5,layout:{"text-field":["get",l=="ru"?"cr":"cn"],"text-font":BASE.fr,"text-size":ip(5,10,12,12),"text-anchor":"top","text-offset":[0,1.1],"text-optional":true},paint:{"text-color":d?"#e0c070":"#7a5a10","text-halo-color":C.halo,"text-halo-width":1.4}},
{id:"bpr",type:"circle",source:"bp",paint:{"circle-radius":17,"circle-color":"rgba(0,0,0,0)","circle-stroke-color":"#ffffff","circle-stroke-width":3}},
{id:"bpn",type:"symbol",source:"bp",layout:{"text-field":["to-string",["get","n"]],"text-font":BASE.fb,"text-size":13,"text-offset":[0,-2.3],"text-allow-overlap":true},paint:{"text-color":"#ffffff","text-halo-color":"#000000","text-halo-width":2}}]}}
/* ---- interaction ---- */
let last="",pop;const tip=$("tip");
const uw=ps=>[...new Set(ps.map(p=>p.w))].map(i=>W[i]);
const popH=(ws,tot,p)=>{const w=ws[0];return`<div class="pc"><div class="cvs">${ws.slice(0,4).map(x=>cvH(x)).join("")}</div><div><b>${esc(tt(w))}</b>${(tot||ws.length)>1?` <span class="mut">${t("more")} ${(tot||ws.length)-1}</span>`:""}<div class="mut sm">${esc(au(w))} · ${w.y||""}</div><div class="sm">${esc(pn(p||w.pl[0]))}</div></div></div>`};
function showPop(ws,ll,tot,p){pop.setLngLat(ll).setHTML(popH(ws,tot,p)).addTo(map);hyd(pop.getElement())}
function hover(e){const f=map.queryRenderedFeatures(e.point,{layers:["pt","cl"]}),cv=map.getCanvas();
if(!f.length){if(last){pop.remove();last=""}cv.style.cursor="";stateHover(e);return}
tip.style.display="none";map.setFilter("sh",["==",["get","a"],""]);cv.style.cursor="pointer";const c=f.find(x=>x.properties.cluster);
if(!c){const ps=f.flatMap(x=>LOCS[x.properties.k]||[]);if(!ps.length)return;const k="p"+ps.map(p=>p.i).join();if(k==last)return;last=k;showPop(uw(ps),f[0].geometry.coordinates,0,ps[0])}
else{const k="c"+c.properties.cluster_id;if(k==last)return;last=k;map.getSource("books").getClusterLeaves(c.properties.cluster_id,12,0).then(ls=>{if(last==k)showPop(uw(ls.flatMap(l=>LOCS[l.properties.k]||[])).slice(0,4),c.geometry.coordinates,c.properties.s)})}}
function stateHover(e){if(map.getZoom()>=8){tip.style.display="none";return}const s=map.queryRenderedFeatures(e.point,{layers:["sf"]})[0];
if(!s){tip.style.display="none";map.setFilter("sh",["==",["get","a"],""]);return}const a=s.properties.a,n=cnt(a);
map.setFilter("sh",["==",["get","a"],a]);map.getCanvas().style.cursor="pointer";tip.textContent=sn(a)+" · "+(n?n+" "+t("pl")(n):t("nob"));tip.style.display="block";tip.style.left=e.point.x+14+"px";tip.style.top=e.point.y+14+"px"}
function click(e){if(PICKCB){const c=PICKCB;PICKCB=null;c(e.lngLat);return}const f=map.queryRenderedFeatures(e.point,{layers:["pt","cl"]});
if(f.length){const c=f.find(x=>x.properties.cluster);if(c){map.getSource("books").getClusterExpansionZoom(c.properties.cluster_id).then(z=>map.easeTo({center:c.geometry.coordinates,zoom:z+.5}));return}
const ps=f.flatMap(x=>LOCS[x.properties.k]||[]);if(!ps.length)return;if(new Set(ps.map(p=>p.w)).size>1){showPlace(ps);map.flyTo({center:ps[0].ll,zoom:Math.max(map.getZoom(),Z[ps[0].prec]||8)})}else openWork(ps[0]);return}
if(map.getZoom()<8){const s=map.queryRenderedFeatures(e.point,{layers:["sf"]})[0];if(s){showState(s.properties.a);fitState(s.properties.a)}}}
function restyle(){pop&&pop.remove();last="";map.setStyle(sty(th,lang))}
function setLang(l){lang=l;try{localStorage.setItem("ilm-lang",l)}catch(e){}render();recShow(false);restyle()}
async function start(){
if(typeof maplibregl=="undefined"){document.body.innerHTML='<p style="padding:30px;font:16px system-ui;color:#eee;background:#0f1a24">Internet connection required: the MapLibre library did not load (cdn.jsdelivr.net). / Нужен интернет: не загрузилась библиотека MapLibre.</p>';return}
if(!window.SEED_FILE)err("The data files (data/*.js) were not found. Keep the data folder next to index.html.");
ingestSeed(SEED);ingestSeed(USER);ingestSeed(WORLDB);P.innerHTML=`<p class="mut">${t("loading")}</p>`;
await loadBase();await loadStates();await loadCities();const com=await loadCommunity();ingestWD(WD);ingestWD(OLB);ingestWD(com);anchors();finalize();stCount();
console.info("ILM diagnostics",DIAG);window.ILM_DIAG=DIAG;
render();recBuild();locate();initAccount();setInterval(recNext,7000);
map=new maplibregl.Map({container:"map",style:sty(th,lang),bounds:dataBounds(),fitBoundsOptions:{padding:pad(),maxZoom:5},minZoom:1.3,maxZoom:19,dragRotate:false,pitchWithRotate:false,attributionControl:{compact:true}});
map.keyboard.disable();map.touchZoomRotate.disableRotation();map.addControl(new maplibregl.NavigationControl({showCompass:false}),"bottom-right");
refineBorders();pop=new maplibregl.Popup({closeButton:false,closeOnClick:false,offset:14,maxWidth:"300px"});
const safe=f=>e=>{try{f(e)}catch(x){}};map.on("mousemove",safe(hover));map.on("click",safe(click));map.getCanvas().addEventListener("mouseleave",()=>{pop.remove();last="";tip.style.display="none"});
let shown=0;map.on("error",()=>{if(!shown++)err(t("err1"))});
$("len").onclick=()=>setLang("en");$("lru").onclick=()=>setLang("ru");
$("th").onclick=()=>{th=th=="night"?"day":"night";try{localStorage.setItem("ilm-theme",th)}catch(e){}render();restyle()};
$("rs").onclick=()=>{map.fitBounds(dataBounds(),{padding:pad(),maxZoom:5});home()};
addEventListener("keydown",e=>{if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||$("md").classList.contains("on")||e.ctrlKey||e.altKey)return;const k=e.key,z=map.getZoom();
if(k=="ArrowUp"||k=="+"||k=="=")map.easeTo({zoom:z+.8,duration:250});else if(k=="ArrowDown"||k=="-")map.easeTo({zoom:z-.8,duration:250});
else if(k=="ArrowLeft")map.panBy([-140,0],{duration:250});else if(k=="ArrowRight")map.panBy([140,0],{duration:250});else if(k=="Escape"){home();$("gm").classList.remove("on")}else return;e.preventDefault()})}
start();
