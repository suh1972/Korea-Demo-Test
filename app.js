
const defaults={"plan":[["18.–21. september","Eksempel på solorejse","TEST: tid i byen og på en café."]],"companion":[["3. september","Kastrup – eksempel","TEST: afrejse, ingen rigtig billet.",0],["4.–5. september","Busan – eksempel","TEST: gåtur ved vandet.",1],["5.–6. september","Gyeongju – eksempel","TEST: museer.",2],["6.–10. september","Andong – eksempel","TEST: besøg en park.",3],["10.–14. september","Seoul – eksempel","TEST: byvandring.",4],["14.–17. september","Jeju – eksempel","TEST: strandtur.",5]],"hotels":[["TEST – Eksempelhotel","Eksempel på booking","Ingen rigtig reservation","hotel","","2027-09-04","2027-09-06"],["TEST – Prøvefly","Fiktiv afgang","Ingen rigtig billet","fly","flight-summary","2027-09-03","2027-09-04"]],"notes":[],"misc":[{"date":"2027-09-04","title":"TEST – Husk paraply","text":"Eksempel på en note med flere linjer."},{"date":"2027-09-05","title":"TEST – Cafébesøg","text":"Eksempel på en kort note."}],"roots":[],"expenses":[["TEST – Morgenmad",65,"2027-09-04",65,"DKK",1,"",""],["TEST – Museum",90,"2027-09-04",90,"DKK",1,"",""],["TEST – Transport",42,"2027-09-05",42,"DKK",1,"",""]],"budget":10000,"favs":[],"pack":[["Pas",false],["Rejseforsikring",false],["Tøj til regn",true],["Opladere",false]],"shopping":[["TEST – En lille gave",false],["TEST – Postkort",true]],"places":["Seoul","Busan","Gyeongju","Jeju","Andong","Hadong","Jirisan","Jeonju","Namhae"],"daily":{"2027-09-03":"TEST – En fiktiv rejsedag.","2027-09-04":"TEST – Eksempel på en længere tekst, der går over flere linjer."},"flight_summary":""};let s=JSON.parse(JSON.stringify(defaults)),page='';try{let x=localStorage.getItem('mykorea2027-demo201');if(x)s={...defaults,...JSON.parse(x)}}catch(e){}const $=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));function save(){try{localStorage.setItem('mykorea2027-demo201',JSON.stringify(s))}catch(e){alert('Lagring ikke tilgængelig. Eksportér dine data.')}}s.shopping=Array.isArray(s.shopping)?s.shopping:[];s.misc=Array.isArray(s.misc)?s.misc:[];if(!Array.isArray(s.companion)){s.companion=s.plan.filter(x=>/companion|alex/i.test(x[1]));s.plan=s.plan.filter(x=>!/companion|alex/i.test(x[1]));save()}
const days=Array.from({length:35},(_,i)=>new Date(Date.UTC(2027,8,3+i)).toISOString().slice(0,10));
s.daily=s.daily&&typeof s.daily==='object'?s.daily:{};
s.sights=s.sights&&typeof s.sights==='object'?s.sights:{};
s.sightHidden=s.sightHidden&&typeof s.sightHidden==='object'?s.sightHidden:{};
s.sightCustom=s.sightCustom&&typeof s.sightCustom==='object'?s.sightCustom:{};
const tabs=[['budget','Budget','Rejsens udgifter'],['pack','✓ Pakkeliste','Husk det hele'],['plan','Rejseplan','3. september – 7. oktober'],['road','Seværdigheder','Idébank'],['hotels','✈ Bookinger','Fly, hoteller & billeje'],['notes','✎ Dagbog','Rejseminder'],['shopping','Shopping & souvenirs','Køb med hjem'],['misc','✎ Diverse & noter','Til alt det andet'],['companion','👥 Rejsen med Alex','3.–17. september']];const menuIcons={budget:'<svg class="menu-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="9" cy="6" rx="6" ry="3"/><path d="M3 6v4c0 1.7 2.7 3 6 3M3 10v4c0 1.7 2.7 3 6 3"/><ellipse cx="15" cy="14" rx="6" ry="3"/><path d="M9 14v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4"/></svg>',plan:'<svg class="menu-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5l6-2 6 2 6-2v7M3 5v15l6-2 6 2 6-2v-3M9 3v15M15 5v3"/><path d="M21 11a4 4 0 0 0-8 0c0 3 4 6 4 6s4-3 4-6z"/><circle cx="17" cy="11" r="1"/></svg>',shopping:'<svg class="menu-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="7" width="16" height="14" rx="2"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></svg>'};menuIcons.road='<svg class="menu-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9Q5.5 10 8 4h8q2.5 6 6 5l-2 3H4Z"/><path d="M6 12v8m12-8v8M10 20v-6h4v6M3 20h18"/></svg>';$('nav').innerHTML=tabs.map(([k,t,sub],i)=>`<button type="button" class="menu-tile" data-page="${k}" data-tone="${['sage','rose','sand'][i%3]}" aria-controls="view" aria-expanded="false" onclick="openPage('${k}')"><span class="menu-title">${menuIcons[k]||`<span class="menu-icon menu-glyph" aria-hidden="true">${esc(t.split(' ')[0])}</span>`}<span>${esc(menuIcons[k]?t:t.substring(t.indexOf(' ')+1))}</span></span><small>${esc(sub)}</small><span class="menu-arrow" aria-hidden="true"></span></button>`).join('');
$('count').textContent=Math.max(0,Math.ceil((new Date('2027-09-03T10:00:00+02:00')-new Date())/86400000))+' dage til afrejse';
let menuHomeY=0;
function openPage(p){
 if(document.body.classList.contains('budget-focus'))return;
 recoverMenuDrag();const nav=$('nav'),view=$('view'),panel=$('menuPanel178'),bar=$('menuBar178');
 const button=[...nav.querySelectorAll('.menu-tile')].find(b=>b.dataset.page===p);if(!button)return;
 if(page===p){page='';view.innerHTML='';view.hidden=true;panel.hidden=true;document.querySelector('main').inert=false;document.body.classList.remove('menu-focus178');button.setAttribute('aria-expanded','false');window.scrollTo(0,menuHomeY);return;}
 if(!page)menuHomeY=window.scrollY;
 page=p;if(p==='budget')budgetListsOpen.clear();
 const clone=button.cloneNode(true);clone.setAttribute('aria-expanded','true');bar.replaceChildren(clone);panel.hidden=false;view.hidden=false;
 document.querySelector('main').inert=true;document.body.classList.add('menu-focus178');view.scrollTop=0;render();view.scrollTop=0;
}

function sectionFrame(content){return '<div class="section-frame">'+content+'</div>'}
function render(){parkBudgetEditor();if(smoothDrag)return;if(bookingDrag&&page==='hotels'&&bookingDrag.list.isConnected)return;if(!page){$('view').innerHTML='';return}let h='';
 if(page==='pack'||page==='shopping')h+=personalRender(page);
 if(page==='plan'||page==='companion')h+=dailyPlan(page);
 if(page==='hotels')h=bookingMarkup();
 if(page==='budget')h+=budgetRender();
 if(page==='road')h+=sectionFrame(roadMarkup());
 if(page==='misc')h+=sectionFrame(miscMarkup());
 if(page==='notes')h=albumMarkup()+legacyNotesMarkup();
 $('view').innerHTML=h;if(page==='notes')drawAlbum();
}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='my-korea-TEST-201-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function restore(e){try{let x=JSON.parse(await e.target.files[0].text());if(!Array.isArray(x.plan)||!Array.isArray(x.expenses))throw Error();s={...defaults,shopping:[],daily:{},sights:{},sightHidden:{},sightCustom:{},...x};if(!Array.isArray(s.companion)){s.companion=s.plan.filter(x=>/companion|alex/i.test(x[1]));s.plan=s.plan.filter(x=>!/companion|alex/i.test(x[1]))}save();render()}catch(e){alert('Kunne ikke læse sikkerhedskopien')}}

const ownPerson=()=> 'demo';
const personName=()=> 'Testperson';
const personalKey=k=>k;
const pencilIcon='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15z"/></svg>';
const trashIcon='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg>';
function startLongEdit(f){if(f.tagName==='TEXTAREA'&&f.value&&!f.value.endsWith('\n')){f.value+='\n';f.dispatchEvent(new Event('input',{bubbles:true}));}f.focus({preventScroll:true});try{f.setSelectionRange(f.value.length,f.value.length)}catch{}}
function finishLongValue(f,original){if(f.tagName==='TEXTAREA'&&f.value===original+'\n'){f.value=original;f.dispatchEvent(new Event('input',{bubbles:true}));}return f.value;}
function focusCardField(button,selector){
 const card=button.closest(selector); const fields=[...card.querySelectorAll('textarea,input:not([type=hidden]):not([type=checkbox])')];
 if(!fields.length)return;
 if(button._finishEdit){button._finishEdit(true);return;}
 const previous=document.querySelector('.focus-pencil.is-editing');if(previous&&previous!==button){previous._finishEdit?.(true);if(!button.isConnected)return;}
 const original=fields.map(f=>({f,value:f.value,change:f.onchange}));
 original.forEach(({f})=>{f.onchange=null;f.readOnly=false;f.dataset.editInitial=f.value});
 const label=button.getAttribute('aria-label');button.classList.add('is-editing');button.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>';button.setAttribute('aria-label','Gem ændring');
 const cancel=document.createElement('button');cancel.type='button';cancel.className='pencil-icon cancel-edit';cancel.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';cancel.setAttribute('aria-label','Annullér');const pair=document.createElement('span');pair.className='edit-button-pair';button.before(pair);pair.append(button,cancel);
 const hidden=[...card.querySelectorAll('.delete-icon')].map(e=>[e,e.hidden]);hidden.forEach(([e])=>e.hidden=true);
 button._finishEdit=(commit)=>{button._finishEdit=null;button.classList.remove('is-editing');button.innerHTML=pencilIcon;button.setAttribute('aria-label',label);pair.before(button);pair.remove();hidden.forEach(([e,v])=>e.hidden=v);original.forEach(({f,value,change})=>{delete f.dataset.editInitial;f.onchange=change;f.readOnly=true;if(!commit){f.value=value;f.dispatchEvent(new Event('input',{bubbles:true}));}else if(finishLongValue(f,value)!==value&&change){change.call(f,new Event('change'));}});};
 cancel.onclick=()=>button._finishEdit(false);if(card.matches(".note-sort-row"))miscPrepareDate195(card,button);startLongEdit(fields.find(f=>f.tagName==='TEXTAREA')||fields[0]);
}
function prepareEditFields(){document.querySelectorAll('.focus-pencil:not(.is-editing)').forEach(b=>{const selector=b.getAttribute('onclick')?.match(/focusCardField\(this,'([^']+)'\)/)?.[1];if(selector)b.closest(selector)?.querySelectorAll('textarea,input:not([type=hidden]):not([type=checkbox])').forEach(f=>{f.readOnly=true;f.onclick=()=>{if(f.readOnly)b.click()}})});}
new MutationObserver(prepareEditFields).observe(document.body,{childList:true,subtree:true});prepareEditFields();

function personalRender(k){
 if(k==='budget')return budgetRender();
 return ['demo'].map(w=>{const mine=true,v=s[k]||[];
 return `<article class="personal-list"><div class="personal-items">${personalRows(k,v,mine)}</div>${mine?`${personalAddMarkup(k)}`:''}</article>`
 }).join('')
}
function personalEditText(k,i,button){
 if(!['pack','shopping'].includes(k))return;
 const row=s[personalKey(k)]?.[i]; if(!row)return;
 const el=button.closest('.personal-item'); if(el.classList.contains('editing'))return;
 // Finish an earlier edit before opening another, without discarding its draft.
 const previous=document.querySelector('.personal-item.editing');if(previous){previous.querySelector('textarea')?.focus({preventScroll:true});return;}
 el.classList.add('editing');el.innerHTML=`<form class="inline-list-edit" onsubmit="event.preventDefault();savePersonalText('${k}',${i},this)"><input class="trip-check" type="checkbox" aria-label="Afkryds punkt" ${row[1]?'checked':''} onchange="personalCheck('${k}',${i},this.checked)"><textarea rows="1" aria-label="Rediger punkt" required oninput="growListEdit(this)">${esc(row[0])}</textarea><button type="submit" class="pencil-icon" aria-label="Gem ændring"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg></button><button type="button" class="pencil-icon cancel-edit" aria-label="Annullér" onclick="render()"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></form>`;
 const input=el.querySelector('textarea');input.dataset.editInitial=input.value;growListEdit(input);input.focus({preventScroll:true});input.setSelectionRange(input.value.length,input.value.length);
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();el.querySelector('form').requestSubmit()}else if(e.key==='Escape'){e.preventDefault();render()}});
}
function growListEdit(el){el.style.height='0px';el.style.height=Math.max(parseFloat(getComputedStyle(el).lineHeight)||24,el.scrollHeight)+'px'}
function savePersonalText(k,i,form){if(!['pack','shopping'].includes(k))return;const row=s[personalKey(k)]?.[i],value=form.querySelector('textarea').value.trim();if(!row||!value)return;if(row[0]!==value){row[0]=value;save()}render()}
 

function personalCheck(k,i,v){s[k][i][1]=v;save()}
function personalDelete(k,i){if(document.querySelector('.personal-item.editing'))return;const row=s[k][i];if(!row)return;askDelete('Vil du slette '+row[0]+'?',()=>{if(s[k][i]!==row)return;s[k].splice(i,1);save();render()})}
function personalRows(k,v,mine){return v.map((x,i)=>`<div class="compact-item personal-item" data-index="${i}"><label class="trip-check-label"><input class="trip-check" type="checkbox" ${x[1]?'checked':''} ${mine?'':'disabled'} onchange="personalCheck('${k}',${i},this.checked)"><span class="personal-item-text">${esc(x[0])}</span></label>${mine?`<button type="button" class="pencil-icon" aria-label="Rediger punkt" onclick="personalEditText('${k}',${i},this)">${pencilIcon}</button><button type="button" class="delete-icon" aria-label="Slet punkt" onclick="personalDelete('${k}',${i})">${trashIcon}</button>`:''}</div>`).join('')}
const listAddDrafts=new Map();
function personalAddMarkup(k){const state=listAddDrafts.get(k),open=Boolean(state);
 return `<div class="list-add"><button type="button" class="list-add-trigger" ${open?'hidden':''} onclick="openPersonalAdd(this)"><span aria-hidden="true">+</span> Tilføj</button><form class="list-add-form" ${open?'':'hidden'} onsubmit="event.preventDefault();finishPersonalAdd()"><span class="new-list-check" aria-hidden="true"></span><div class="list-add-input"><textarea id="item" rows="1" aria-label="Nyt punkt" placeholder="Skriv her…" autocomplete="off" oninput="growListEdit(this);listAddDrafts.set(page,{value:this.value})">${esc(state?.value||'')}</textarea></div><div class="list-add-actions"><button type="submit" class="pencil-icon" aria-label="Gem nyt punkt"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L19 7"/></svg></button><button type="button" class="cancel-edit pencil-icon" aria-label="Annullér" onclick="listAddDrafts.delete(page);render()"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div></form></div>`}
function openPersonalAdd(btn){if(document.querySelector('.personal-item.editing'))return;listAddDrafts.set(page,{value:''});btn.hidden=true;const form=btn.nextElementSibling;form.hidden=false;const field=form.querySelector('textarea');growListEdit(field);field.focus({preventScroll:true})}
function personalAdd(keepFocus=true){if(!['pack','shopping'].includes(page)||document.querySelector('.personal-item.editing'))return false;const input=$('item'),v=input?.value.trim();if(!v)return false;
 const list=s[personalKey(page)];list.push([v,false]);save();listAddDrafts.set(page,{value:''});input.value='';growListEdit(input);const rows=input.closest('.personal-list')?.querySelector('.personal-items');if(rows)rows.innerHTML=personalRows(page,list,true);if(keepFocus)input.focus({preventScroll:true});return true}
function finishPersonalAdd(){if(document.querySelector('.personal-item.editing'))return;personalAdd(false);listAddDrafts.delete(page);render()}

const roadDescriptions={"Seongsan Ilchulbong": "Et imponerende vulkankrater med fantastisk udsigt over havet og Jejus østkyst.", "Seopjikoji": "En smuk kyststrækning med blomster, grønne bakker, lavaklipper og et fyrtårn.", "Seongeup Folk Village": "En traditionel landsby med stråtækte huse og lavastensmure, hvor vi kan opleve det gamle Jeju.", "O’sulloc Tea Museum": "Grønne teplantager, hvor vi kan nyde koreansk grøn te, matchais og kager.", "Cheonjiyeon Falls": "Et 22 meter højt vandfald omgivet af frodig natur og hyggelige vandrestier.", "Haenyeo ved Seongsan Ilchulbong": "Jejus berømte havkvinder dykker uden iltflasker efter skaldyr. Dykningen afhænger af vejret.", "Haenyeo Museum": "Et museum om havkvindernes fascinerende historie, udstyr og levevis gennem generationer."};
const destinations={Seoul:['seoul','Seouls skyline og paladser'],Andong:['andong','Hahoe Folk Village'],Busan:['busan','Haeundae og Sky Capsule'],Gyeongju:['gyeongju','Paladser ved aftenstid'],Jeju:['jeju','Seongsan Ilchulbong']};
function photo(n){let a=destinations[n];return a?`<figure class="destination"><button class="photo" onclick="showPhoto('${n}')" aria-label="Åbn billede af ${n}"><img src="./${a[0]}.webp" alt="${a[1]}"></button><figcaption>${a[1]} · AI-illustration</figcaption></figure>`:''}
function showPhoto(n){let a=destinations[n];$('photoFull').src='./'+a[0]+'.webp';$('photoCaption').textContent=a[1]+' · AI-illustration';$('photoDialog').showModal()}
const roadImages={"Seongsan Ilchulbong": "road-seongsan.webp", "Seopjikoji": "road-seopjikoji.webp", "Seongeup Folk Village": "road-seongeup.webp", "O’sulloc Tea Museum": "road-osulloc.webp", "Cheonjiyeon Falls": "road-cheonjiyeon.webp", "Haenyeo ved Seongsan Ilchulbong": "road-haenyeo.webp", "Haenyeo Museum": "road-haenyeo-museum.webp"};function roadPhoto(n){let a=roadImages[n];return a?`<figure class="destination"><img style="width:100%;height:auto;border-radius:14px;display:block" src="./${a}" alt="${esc(n)}" loading="lazy"><figcaption>AI-illustration</figcaption></figure>`:"";}
const planOpen=new Set(),planDayOpen=new Set();
function rememberPlanCity(el){if(!el.isConnected)return;el.open?planOpen.add(el.dataset.start):planOpen.delete(el.dataset.start)}
function rememberPlanDay(el){if(!el.isConnected)return;el.open?planDayOpen.add(el.dataset.key):planDayOpen.delete(el.dataset.key)}
const planLabel=d=>new Date(d+'T12:00:00').toLocaleDateString('da-DK',{weekday:'long',day:'numeric',month:'long'});
const planRange=(a,b)=>{const fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('da-DK',{day:'numeric',month:'short'});return a===b?fmt(a):fmt(a)+' – '+fmt(b)};
function planGroupSpecs(k){return k==='companion'?[['Kastrup',0,1],['Busan',1,3],['Gyeongju',2,4],['Andong',3,8],['Seoul',7,12],['Jeju',11,15]]:[['Min rejse',14,34],['Incheon',33,34],['Kastrup',34,35]]}
function routeGroupIndex(k,row,idx,groups){const name=String(row[1]||'').toLowerCase(),date=String(row[0]||'');if(Number.isInteger(row[3])&&row[3]>=0&&row[3]<groups.length)return row[3];if(k==='companion'){const n=groups.findIndex(([place])=>name.includes(place.toLowerCase()));if(n>=0)return n;return Math.min(idx,groups.length-1)}if(name.includes('incheon'))return 1;if(name.includes('kastrup'))return 2;return 0}
function routeRow(k,row,i){const text=row.slice(0,3).join('\n');return `<article class="route-info"><span class="plan-auto-field" data-replicated-value="${esc(text)}"><textarea rows="1" aria-label="Ruteoplysninger" placeholder="Dato, sted og oplysninger…" oninput="this.parentElement.dataset.replicatedValue=this.value" onchange="editRoute('${k}',${i},this.value)">${esc(text)}</textarea></span><div class="action-row201"><button type="button" class="pencil-icon focus-pencil" aria-label="Rediger ruteoplysning" onclick="focusCardField(this,'.route-info')">${pencilIcon}</button><button class="delete-icon" aria-label="Slet ruteoplysning" onclick="deleteRoute('${k}',${i})">${trashIcon}</button></div></article>`}
function editRoute(k,i,text){const row=s[k][i];if(!row)return;const lines=text.split('\n');row[0]=lines.shift()||'';row[1]=lines.shift()||'';row[2]=lines.join('\n');save()}
function deleteRoute(k,i){askDelete('Vil du slette denne ruteoplysning?',()=>{s[k].splice(i,1);save();render()})}
function addRoute(k,index){const name=planGroupSpecs(k)[index][0];s[k].push(['',name,'',index]);planOpen.add(k+':'+index);save();render()}
function dailyPlan(k){if(k==='plan'){const ds=days.slice(0,35),key='plan:0';return ds.map(d=>{const dk=key+':'+d;return `<section class="plan-day flat-plan-day" data-key="${dk}"><div class="day-card"><div class="flat-plan-date">${esc(planLabel(d))}</div><span class="plan-auto-field" data-replicated-value="${esc(s.daily[d]||'')}"><textarea rows="1" aria-label="Dagens planer" placeholder="Skriv dagens planer…" oninput="this.parentElement.dataset.replicatedValue=this.value" onchange="s.daily['${d}']=this.value;save();mirrorPlanDay('${d}',this)">${esc(s.daily[d]||'')}</textarea></span></div><div class="action-row201"><button type="button" class="pencil-icon focus-pencil" aria-label="Rediger dagens planer" onclick="focusCardField(this,'.flat-plan-day')">${pencilIcon}</button></div></section>`}).join('');}const groups=planGroupSpecs(k);return groups.map(([place,a,b],idx)=>{
 const ds=days.slice(a,b),key=k+':'+idx;
 const rows=s[k].map((row,i)=>({row,i})).filter(({row,i})=>routeGroupIndex(k,row,i,groups)===idx);
 return `<details class="plan-city" data-start="${key}" ${planOpen.has(key)?'open':''} ontoggle="rememberPlanCity(this)"><summary><span>${esc(place)}</span><small>${esc(planRange(ds[0],ds.at(-1)))}</small></summary><div class="plan-city-content">${photo(place)}${rows.map(({row,i})=>routeRow(k,row,i)).join('')}${ds.map(d=>{const dk=key+':'+d;return `<section class="plan-day flat-plan-day" data-key="${dk}"><div class="day-card"><div class="flat-plan-date">${esc(planLabel(d))}</div><span class="plan-auto-field" data-replicated-value="${esc(s.daily[d]||'')}"><textarea rows="1" aria-label="Dagens planer" placeholder="Skriv dagens planer…" oninput="this.parentElement.dataset.replicatedValue=this.value" onchange="s.daily['${d}']=this.value;save();mirrorPlanDay('${d}',this)">${esc(s.daily[d]||'')}</textarea></span></div><div class="action-row201"><button type="button" class="pencil-icon focus-pencil" aria-label="Rediger dagens planer" onclick="focusCardField(this,'.flat-plan-day')">${pencilIcon}</button></div></section>`}).join('')}${place==='Busan'?photo('Gyeongju'):''}<div class="section-add-row"><button class="section-add" onclick="addRoute('${k}',${idx})">+ Tilføj ruteoplysning</button></div></div></details>`
 }).join('')}
function mirrorPlanDay(date,input){document.querySelectorAll('.plan-day').forEach(el=>{if(el.dataset.key.endsWith(':'+date)){const t=el.querySelector('textarea');if(t!==input){t.value=input.value;t.parentElement.dataset.replicatedValue=input.value}}})}
let bookingDrag=null, bookingFrame=0, bookingSuppressClick=0, bookingDialogState=null;
const bookingText=x=>x.slice(0,3).map(v=>String(v??'')).filter(v=>v!=='').join('\n');
// Keep single line breaks; remove only empty lines, without rewriting stored bookings on view.
function compactBookingText(value){return String(value??'').replace(/\r\n?/g,'\n').replace(/\n(?:[^\S\n]*\n)+/g,'\n').replace(/^(?:[^\S\n]*\n)+|(?:\n[^\S\n]*)+$/g,'')}
function compactBookingInput(el){const text=compactBookingText(el.value);if(el.value!==text)el.value=text;if(el.parentElement?.dataset)el.parentElement.dataset.replicatedValue=text;return text}

const bookingLabel=x=>bookingText(x).split('\n').find(line=>line.trim())?.trim().slice(0,80)||'Booking uden navn';
function bookingTrash(i){return `<button type="button" class="delete-icon" aria-label="Slet" title="Slet" onclick="askDelete('Vil du slette dette punkt?',()=>del(${i}))"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button>`;}
function bookingIndex(el){return Number(el.closest('.booking-card').dataset.bookingIndex);}

function bookingField(row){
 const v=esc(compactBookingText(bookingText(row)));
 return `<div class="booking-field booking-free" data-replicated-value="${v}"><textarea readonly rows="1" aria-label="Bookingoplysninger" placeholder="Skriv bookingoplysninger…" oninput="this.parentElement.dataset.replicatedValue=this.value" onchange="bookingEditFree(this)">
${v}</textarea></div>`;
}
const bookingCategories={fly:'Fly',hotel:'Hoteller',transport:'Billeje & transport',train:'Tog',other:'Diverse'};
const bookingOpen=new Set();
function bookingCategory(row){
 if(Object.hasOwn(bookingCategories,row[3]))return row[3];
 const head=[row[0],row[1]].join(' ').toLowerCase(),all=[...row.slice(0,3)].join(' ').toLowerCase();
 if(/billeje|lejebil|biludlej|car rental|rent.a.car|hyundai|\bavis\b|\bhertz\b|\bktx\b|\btogbillet|\btransport\b|\bchauffør\b|\bfærge\b/.test(all))return 'transport';
 if(/\bfly\w*|hjemrejse|afrejse|\bflight\b|\bairline\b|\bcp[h]\b|\bicn\b|\bsk\s*\d{2,4}\b/.test(head)||/\bflybillet|\bflight number|\bsk\s*\d{2,4}\b/.test(all))return 'fly';
 return 'hotel';
}
// Display the existing shared flight summary as a normal booking without rewriting
// synced data merely by opening the page. Materialize it on the next booking action.
const flightBookingMarker='flight-summary',flightBookingDeleted='flight-summary-deleted';
function bookingHasFlightMarker(){return s.hotels.some(r=>r[4]===flightBookingMarker||r[4]===flightBookingDeleted)}
function bookingRows(){if(bookingHasFlightMarker()||!compactBookingText(s.flight_summary??'TEST – Fiktiv flyrejse'))return s.hotels;return [[s.flight_summary??'TEST – Fiktiv flyrejse','','','fly',flightBookingMarker],...s.hotels]}
function ensureFlightBooking(){const rows=bookingRows();if(rows!==s.hotels)s.hotels=rows}
function bookingIndices(category){return bookingRows().map((r,i)=>r[4]!==flightBookingDeleted&&bookingCategory(r)===category?i:-1).filter(i=>i>=0).sort((a,b)=>(bookingRows()[a][5]||'9999').localeCompare(bookingRows()[b][5]||'9999'));}
function bookingDelete(i){askDelete('Vil du slette dette punkt?',()=>{ensureFlightBooking();const row=s.hotels[i];if(!row)return;if(row[4]===flightBookingMarker)s.hotels[i]=['','','','fly',flightBookingDeleted];else s.hotels.splice(i,1);save();render()})}

function bookingInsertAt(category,pos,row){
 const ids=bookingIndices(category);
 const index=pos<ids.length?ids[pos]:ids.length?ids.at(-1)+1:s.hotels.length;
 s.hotels.splice(index,0,row);
}
function bookingToggle(el){if(!el.isConnected)return;if(el.open)bookingOpen.add(el.dataset.category);else bookingOpen.delete(el.dataset.category);}
function bookingEditFree(el){
 ensureFlightBooking();const row=s.hotels[bookingIndex(el)];if(!row)return;const value=compactBookingInput(el);if(compactBookingText(bookingText(row))===value)return;
 const category=bookingCategory(row);row[0]=value;row[1]='';row[2]='';row[3]=category;save();
}
function bookingCard(x,i){return `<article class="booking-card" data-booking-index="${i}">${bookingDateMarkup(x)}${bookingField(x)}<div class="booking-actions booking-side-actions"><button type="button" class="pencil-icon focus-pencil" aria-label="Rediger booking" onclick="openBookingEdit(bookingIndex(this))">${pencilIcon}</button><button type="button" class="delete-icon" aria-label="Slet" title="Slet" onclick="bookingDelete(bookingIndex(this))"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button></div></article>`;}
function bookingMarkup(){
 return sectionFrame(Object.entries(bookingCategories).map(([key,label])=>`<details class="booking-group booking-group-${key}" data-category="${key}" ${bookingOpen.has(key)?'open':''} ontoggle="bookingToggle(this)"><summary onclick="if(bookingDrag)event.preventDefault()">${({fly:'✈️ ',hotel:'🏨 ',transport:'🚗 ',train:'🚆 ',other:''})[key]}${esc(label)}</summary><div class="booking-group-content"><div id="bookingOrderList-${key}" class="booking-order-list" data-category="${key}">${bookingIndices(key).map(i=>bookingCard(bookingRows()[i],i)).join('')}</div><div class="booking-group-footer"><button type="button" class="section-add booking-add" onclick="openBookingAdd('${key}')">+ Tilføj booking</button></div></div></details>`).join(''));
}
function bookingRender(){const y=window.scrollY;render();if(!page)window.scrollTo(0,y);}
// Use frame-by-frame movement rather than layout swaps or CSS transitions.
const bookingReduced=()=>Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
const bookingEase=t=>t*t*(3-2*t);
function bookingGeometry(list){
 const rows=[...list.children],listTop=list.getBoundingClientRect().top;
 const rects=rows.map(r=>r.getBoundingClientRect());
 const tops=rects.map(r=>r.top-listTop),heights=rects.map(r=>r.height);
 return {rows,indices:rows.map(bookingIndex),tops,heights,gap:rows.length>1?tops[1]-tops[0]-heights[0]:12,base:JSON.stringify(s.hotels),current:rows.map(()=>0),lastFrame:null};
}
function bookingTargetOrder(d,pos){
 const order=d.rows.map((_,i)=>i);
 const [n]=order.splice(d.index,1);order.splice(pos,0,n);return order;
}
function bookingSlotTargets(d,order){
 const target=d.rows.map(()=>0);let top=d.tops[0]??0;
 for(const i of order){target[i]=top-d.tops[i];top+=d.heights[i]+d.gap;}
 return target;
}
function bookingDraw(d,values){
 for(let i=0;i<values.length;i++){
  const transform=`translate3d(0,${values[i].toFixed(3)}px,0)`;
  if(d.rows[i].style.transform!==transform)d.rows[i].style.transform=transform;
 }
}
function bookingFrameStep(d,target,time){
 const dt=d.lastFrame===null?16:Math.min(40,Math.max(1,time-d.lastFrame));
 d.lastFrame=time;
 const tau=bookingReduced()?35:76;
 d.current=d.current.map((v,i)=>i===d.index?target[i]:v+(target[i]-v)*(1-Math.exp(-dt/tau)));
 bookingDraw(d,d.current);
}
function bookingPointerDown(e){
 if(!e.isPrimary||e.button!==0||bookingDrag)return;
 document.activeElement?.blur();
 ensureFlightBooking();const row=e.currentTarget.closest('.booking-card'),list=row.parentElement;
 if(!list.isConnected)return;
 const rect=row.getBoundingClientRect(),g=bookingGeometry(list),index=g.rows.indexOf(row);
 bookingDrag={...g,index,id:e.pointerId,row,list,y:e.clientY,startY:e.clientY,offset:e.clientY-rect.top,moved:false,settling:false,position:index};
 list.setPointerCapture(e.pointerId);
 list.addEventListener('pointermove',bookingPointerMove);
 list.addEventListener('pointerup',bookingPointerEnd);
 list.addEventListener('pointercancel',bookingPointerEnd);
 list.addEventListener('lostpointercapture',bookingPointerEnd);
}
function bookingPointerMove(e){
 const d=bookingDrag;if(!d||d.settling||d.id!==e.pointerId)return;d.y=e.clientY;
 if(!d.moved&&Math.abs(d.y-d.startY)<6)return;
 if(!d.moved){
  d.moved=true;d.list.classList.add('booking-moving');d.row.classList.add('booking-dragging');
  bookingFrame=requestAnimationFrame(bookingDragTick);
 }
}
function bookingReposition(d,time){
 const desiredTop=d.y-d.offset-d.list.getBoundingClientRect().top,center=desiredTop+d.heights[d.index]/2;
 d.position=d.tops.reduce((n,top,i)=>n+(i!==d.index&&center>top+d.heights[i]/2?1:0),0);
 // A neighbour starts moving before its midpoint is crossed, and moves
 // proportionally to the gesture, rather than jumping at a threshold.
 const amount=d.heights[d.index]+d.gap;
 const target=d.tops.map((top,i)=>{
  if(i===d.index)return desiredTop-top;
  const midpoint=top+d.heights[i]/2,range=Math.max(24,Math.min(95,(d.heights[i]+d.heights[d.index])*.22));
  const delta=i>d.index?center-midpoint:midpoint-center;
  const t=Math.max(0,Math.min(1,(delta+range)/(2*range)));
  return (i>d.index?-1:1)*amount*bookingEase(t);
 });
 bookingFrameStep(d,target,time);
}
function bookingDragTick(time){
 const d=bookingDrag;if(!d||!d.moved||d.settling)return;
 if(!d.list.isConnected){bookingDrag=null;return;}
 const edge=80,h=window.innerHeight;
 const speed=d.y<edge?-Math.min(14,(edge-d.y)/3):d.y>h-edge?Math.min(14,(d.y-h+edge)/3):0;
 if(speed)$('view').scrollBy(0,speed);
 bookingReposition(d,time);
 bookingFrame=requestAnimationFrame(bookingDragTick);
}
function bookingSettle(d,order,commit){
 d.settling=true;
 d.list.classList.add('booking-moving','booking-settling');
 d.list.inert=true;
 const unchanged=JSON.stringify(s.hotels)===d.base;
 if(!unchanged||!commit)order=d.rows.map((_,i)=>i);
 d.row?.classList.remove('booking-dragging');d.row?.classList.add('booking-settle-active');
 const from=d.current.slice(),target=bookingSlotTargets(d,order);
 const travel=Math.max(0,...target.map((v,i)=>Math.abs(v-from[i])));
 // Always interpolate, even when the device requests reduced motion.
 // In that case the user-requested reorder uses a shorter, gentle movement.
 const duration=bookingReduced()?Math.min(190,Math.max(105,travel*.43)):Math.min(450,Math.max(275,travel*.65));
 let start=null;
 const done=()=>{
  if(bookingDrag!==d)return;
  const stillUnchanged=JSON.stringify(s.hotels)===d.base;
  if(commit&&unchanged&&stillUnchanged&&order.some((i,j)=>i!==j)){const prior=s.hotels.slice();const reordered=prior.slice();order.forEach((i,j)=>reordered[d.indices[j]]=prior[d.indices[i]]);s.hotels=reordered;}
  d.list.classList.remove('booking-moving','booking-settling');
  // No layout mutation occurs before the animation reaches its exact end.
  for(const [j,i] of order.entries()){
   const row=d.rows[i];row.classList.remove('booking-settle-active');row.style.transform='';row.dataset.bookingIndex=d.indices[j];d.list.appendChild(row);
  }
  d.list.inert=false;bookingDrag=null;
  if(!unchanged||!stillUnchanged){if(page==='hotels')bookingRender();alert('Bookingerne er ændret. Prøv at flytte igen.');}
  else if(commit&&order.some((i,j)=>i!==j))save();
 };
 const settleFrame=time=>{
  if(bookingDrag!==d||!d.list.isConnected){if(bookingDrag===d)bookingDrag=null;return;}
  if(start===null)start=time;
  const p=Math.min(1,(time-start)/duration),ease=bookingEase(p);
  d.current=from.map((v,i)=>v+(target[i]-v)*ease);
  bookingDraw(d,d.current);
  if(p<1)bookingFrame=requestAnimationFrame(settleFrame);
  else bookingFrame=requestAnimationFrame(done); // paint the final visual positions first
 };
 bookingFrame=requestAnimationFrame(settleFrame);
}
function bookingPointerEnd(e){
 const d=bookingDrag;if(!d||d.settling||d.id!==e.pointerId)return;
 cancelAnimationFrame(bookingFrame);
 for(const [name,fn] of [['pointermove',bookingPointerMove],['pointerup',bookingPointerEnd],['pointercancel',bookingPointerEnd],['lostpointercapture',bookingPointerEnd]])d.list.removeEventListener(name,fn);
 d.settling=true;
 if(d.list.hasPointerCapture(e.pointerId))d.list.releasePointerCapture(e.pointerId);
 if(!d.list.isConnected){bookingDrag=null;return;}
 bookingSuppressClick=Date.now()+450;
 if(!d.moved){bookingDrag=null;if(JSON.stringify(s.hotels)!==d.base){bookingRender();return;}if(e.type==='pointerup')openBookingMove(bookingIndex(d.row));return;}
 if(e.type==='pointerup'){d.y=e.clientY??d.y;const center=d.y-d.offset-d.list.getBoundingClientRect().top+d.heights[d.index]/2;d.position=d.tops.reduce((n,top,i)=>n+(i!==d.index&&center>top+d.heights[i]/2?1:0),0);}
 bookingSettle(d,bookingTargetOrder(d,d.position),e.type==='pointerup');
}
function bookingHandleClick(el){if(Date.now()<bookingSuppressClick||bookingDrag)return;openBookingMove(bookingIndex(el));}
function bookingPositionOptions(rows,selected){
 return rows.map((x,i)=>`<option value="${i}" ${i===selected?'selected':''}>Før ${esc(bookingLabel(x))}</option>`).join('')+`<option value="${rows.length}" ${rows.length===selected?'selected':''}>Nederst</option>`;
}

function bookingDateMarkup(row){
 const a=row[5],b=row[6];
 const valid=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
 const fmt=(d,year=true)=>new Date(d+'T12:00:00Z').toLocaleDateString('da-DK',{day:'numeric',month:'long',...(year?{year:'numeric'}:{}),timeZone:'UTC'});
 if(!valid(a)&&!valid(b))return '';
 let label=fmt(valid(a)?a:b), nights='';
 if(valid(a)&&valid(b)&&b>=a){
  if(a!==b)label=a.slice(0,7)===b.slice(0,7)?Number(a.slice(8)) + '.–' + fmt(b):fmt(a,a.slice(0,4)!==b.slice(0,4))+' – '+fmt(b);
  const n=Math.round((Date.parse(b)-Date.parse(a))/86400000);
  if(bookingCategory(row)==='hotel')nights=`<div class="booking-night-line">${n} ${n===1?'overnatning':'overnatninger'}</div>`;
 }
 return `<div class="booking-date-line"><span>${esc(label).replace(/ /g,'&nbsp;')}</span>${nights}</div>`;
}
function bookingRefreshPositions(){
 const c=bookingDialogState?.category, pair=c==='hotel'||c==='transport';
 $('bookingStartLabel').textContent=c==='hotel'?'Check-in':c==='transport'?'Afhentning':c==='fly'?'Afrejsedato':c==='train'?'Rejsedato':'Dato';
 $('bookingEndLabel').textContent=c==='hotel'?'Check-out':'Aflevering';$('bookingEndWrap').hidden=!pair;
 $('bookingNote').placeholder=({hotel:'Hotelnavn og opholdsoplysninger …',fly:'Flynummer og afgangsoplysninger …',train:'Rute og afgangsoplysninger …',transport:'Udlejningsfirma og lejeoplysninger …',other:'Bookingoplysninger …'})[c];
 const start=$('bookingStart').value,end=$('bookingEnd');end.min=start;if(start&&end.value&&end.value<start)end.value='';
 $('bookingNights').textContent=c==='hotel'&&start&&end.value?Math.round((Date.parse(end.value)-Date.parse(start))/86400000)+' overnatninger':'';
}
function openBookingAdd(category='hotel'){openBookingEditor(category,null)}
function openBookingEdit(i){const row=bookingRows()[i];if(row)openBookingEditor(bookingCategory(row),i)}
function openBookingMove(i){openBookingEdit(i)}
function openBookingEditor(category,i){
 const row=i===null?null:bookingRows()[i];bookingDialogState={index:i,category,base:JSON.stringify(bookingRows())};
 $('bookingDialogTitle').textContent=row?'Rediger booking':({hotel:'Tilføj hotel',fly:'Tilføj flybooking',train:'Tilføj togrejse',transport:'Tilføj booking',other:'Tilføj booking'})[category];
 $('bookingNote').value=row?bookingText(row):'';$('bookingNote').parentElement.dataset.replicatedValue=$('bookingNote').value;
 $('bookingStart').value=row?.[5]||'';$('bookingEnd').value=row?.[6]||'';bookingRefreshPositions();refreshSharedDates();$('bookingDialog').showModal();startLongEdit($('bookingNote'));
}
function submitBookingDialog(e){
 e.preventDefault();const st=bookingDialogState;if(!st||bookingDrag)return;
 if(JSON.stringify(bookingRows())!==st.base){alert('Listen er ændret. Luk vinduet og prøv igen.');return;}
 const category=st.category,note=compactBookingText($('bookingNote').value),start=$('bookingStart').value,end=$('bookingEndWrap').hidden?'':$('bookingEnd').value;
 if(!Object.hasOwn(bookingCategories,category)||!note.trim())return;
 if(start&&end&&end<start)return;
 ensureFlightBooking();const old=st.index===null?null:s.hotels[st.index];const row=old?[...old]:[];
 row[0]=note;row[1]='';row[2]='';row[3]=category;row[4]=old?.[4]||'';row[5]=start;row[6]=end;
 if(st.index===null)s.hotels.push(row);else s.hotels[st.index]=row;
 bookingOpen.add(category);$('bookingDialog').close();bookingDialogState=null;save();bookingRender();
}

const budgetListsOpen=new Set(),budgetDaysOpen=new Set();
let budgetDialogState=null;
const budgetMoney=value=>new Intl.NumberFormat('da-DK',{maximumFractionDigits:2}).format(Number(value)||0)+' kr.';
const budgetWon=value=>new Intl.NumberFormat('da-DK',{maximumFractionDigits:2}).format(Number(value)||0)+' KRW';
const budgetToday=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function budgetDate(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return '';const d=new Date(value+'T12:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===value?value:'';}
function budgetDateLabel(date){return date?new Date(date+'T12:00:00').toLocaleDateString('da-DK',{day:'numeric',month:'long',year:'numeric'}):'Uden dato';}
const budgetTotal=rows=>rows.reduce((sum,row)=>sum+(Number(row[1])||0),0);
function budgetDayGroups(rows){
 const groups=new Map();
 rows.forEach((row,i)=>{const date=budgetDate(row[2]);if(!groups.has(date))groups.set(date,[]);groups.get(date).push({row,i});});
 return [...groups.entries()].sort(([a],[b])=>a===b?0:!a?1:!b?-1:a.localeCompare(b));
}
function budgetExpenseRow(row,i,mine){
 return `<div class="budget-expense-row"><div class="budget-expense-text"><span>${esc(row[0])}</span>${row[4]==='KRW'&&Number.isFinite(Number(row[3]))?'<small>'+budgetWon(row[3])+'</small>':''}</div><span class="budget-row-amount">${budgetMoney(row[1])}</span>${mine?`<div class="budget-expense-actions"><button type="button" class="pencil-icon" aria-label="Rediger udgift" onclick="openBudgetExpense(${i})">${pencilIcon}</button><button type="button" class="delete-icon" aria-label="Slet udgift" onclick="deleteBudgetExpense(${i},event.currentTarget)"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button></div>`:''}</div>`;
}
function budgetAddButton(){return `<button type="button" class="section-add" onclick="openBudgetCalendar()">+ Tilføj udgift</button>`;}
function budgetDaysMarkup(w,rows,mine){
 return budgetDayGroups(rows).map(([date,items])=>{const id=w+':'+date;
 return `<details class="budget-day" data-day-key="${esc(id)}" ${budgetDaysOpen.has(id)?'open':''} ontoggle="budgetRememberDay(this)"><summary><span>${esc(budgetDateLabel(date))}</span><span class="budget-day-sum">${budgetMoney(budgetTotal(items.map(x=>x.row)))}</span></summary><div class="budget-day-content">${items.map(({row,i})=>budgetExpenseRow(row,i,mine)).join('')}</div></details>`;
 }).join('');
}
function budgetRememberDay(el){if(!el.isConnected)return;const key=el.dataset.dayKey;if(el.open){budgetDaysOpen.add(key);}else budgetDaysOpen.delete(key);}
function budgetPickDate(input){const date=budgetDate(input.value);input.value='';if(date)openBudgetExpense(-1,date);}
let budgetCalendarMonth;
let budgetCalendarEditing=false;
let calendarTarget=null;
function openSharedCalendar(id){const input=document.getElementById(id);openBudgetCalendar(false,input);}
function refreshSharedDate(input){const btn=document.getElementById(input.id+"Display");if(btn)btn.textContent=input.value?new Date(input.value+"T12:00:00").toLocaleDateString("da-DK",{day:"numeric",month:"short",year:"numeric"}):"Vælg dato";}
function refreshSharedDates(){document.querySelectorAll("input[data-shared-date]").forEach(refreshSharedDate);}

function openBudgetCalendar(editing=false,target=null){calendarTarget=target;budgetCalendarEditing=editing;let d=document.getElementById('budgetCalendar151');if(!d){d=document.createElement('dialog');d.id='budgetCalendar151';d.setAttribute('aria-label','Vælg dato');document.body.appendChild(d);}const now=target&&target.value?new Date(target.value+"T12:00:00"):editing&&budgetReadDate()?new Date(budgetReadDate()+'T12:00:00'):new Date();budgetCalendarMonth=new Date(now.getFullYear(),now.getMonth(),1,12);drawBudgetCalendar();d.showModal();}
function shiftBudgetCalendar(n){budgetCalendarMonth.setMonth(budgetCalendarMonth.getMonth()+n);drawBudgetCalendar();}
function drawBudgetCalendar(){const d=document.getElementById('budgetCalendar151'),y=budgetCalendarMonth.getFullYear(),m=budgetCalendarMonth.getMonth(),offset=(new Date(y,m,1).getDay()+6)%7,count=new Date(y,m+1,0).getDate();let cells='<span></span>'.repeat(offset);for(let i=1;i<=count;i++){const date=y+'-'+String(m+1).padStart(2,'0')+'-'+String(i).padStart(2,'0');cells+=`<button type="button" data-date="${date}" class="${date===(calendarTarget?.value||budgetToday())?'today':''}" ${calendarTarget&&((calendarTarget.min&&date<calendarTarget.min)||(calendarTarget.max&&date>calendarTarget.max))?'disabled':''} onclick="chooseBudgetCalendar('${date}')">${i}</button>`;}d.innerHTML=`<div class="bc-head"><button type="button" aria-label="Forrige måned" onclick="shiftBudgetCalendar(-1)">‹</button><strong>${budgetCalendarMonth.toLocaleDateString('da-DK',{month:'long',year:'numeric'})}</strong><button type="button" aria-label="Næste måned" onclick="shiftBudgetCalendar(1)">›</button></div><div class="bc-grid">${['Ma','Ti','On','To','Fr','Lø','Sø'].map(x=>'<small>'+x+'</small>').join('')}${cells}</div><button type="button" class="bc-cancel" onclick="document.getElementById('budgetCalendar151').close()">✕ Annuller</button>`;}
function chooseBudgetCalendar(date){if(!budgetDate(date))return;const target=calendarTarget;if(target&&((target.min&&date<target.min)||(target.max&&date>target.max)))return;document.getElementById('budgetCalendar151').close();calendarTarget=null;if(target){target.value=date;target.dispatchEvent(new Event('change',{bubbles:true}));refreshSharedDates();return;}if(budgetCalendarEditing){$('budgetExpenseDate').value=date;budgetEditDateChanged();}else openBudgetExpense(-1,date);}

function budgetDatePicker(){return `<label class="budget-date-picker"><span>+ Tilføj dato</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/></svg><button type="button" onclick="openBudgetCalendar()" aria-label="Tilføj dato">Vælg dato</button></label>`;}
function budgetRememberList(el){if(!el.isConnected)return;if(el.open)budgetListsOpen.add(el.dataset.person);else budgetListsOpen.delete(el.dataset.person);}

function budgetRender(){
 const total=budgetTotal(s.expenses),limit=Number(s.budget)||0,remaining=limit-total;
 const fraction=limit?Math.min(100,Math.max(0,100*total/limit)):0;
 return `<article class="budget-card"><div class="budget-fixed181"><div class="budget-overview-panel"><div class="budget-overview"><div class="budget-limit budget-card-heading" style="margin:0;align-items:flex-start"><div style="min-width:0"><small>Budget</small><strong>${budgetMoney(limit||0)}</strong></div><button type="button" class="pencil-icon" aria-label="Rediger budget" onclick="openBudgetLimit()">${pencilIcon}</button></div><div><small>Forbrugt</small><strong>${budgetMoney(total)}</strong></div><div><small>Tilbage</small><strong class="${limit&&remaining<0?'budget-negative':''}">${limit?budgetMoney(remaining):(total? '–':budgetMoney(0))}</strong></div></div>${limit?`<div class="budget-meter" role="progressbar" aria-label="Andel af budget brugt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(fraction)}"><span style="width:${fraction}%"></span></div>`:''}</div>${budgetAddButton()}</div><div class="budget-expenses-wrap"><div id="budget-days-demo">${budgetDaysMarkup('demo',s.expenses,true)}</div></div></article>`;
}
function budgetSnapshot(){return {key:'expenses',base:JSON.stringify(s.expenses)}}
function budgetDialogValid(st){return st&&JSON.stringify(s.expenses)===st.base}
function openBudgetLimit(){
 budgetDialogState={type:'limit',base:s.budget};
 $('budgetLimitInput').value=s.budget||'';
 $('budgetLimitDialog').showModal();
}
function submitBudgetLimit(e){
 e.preventDefault();const st=budgetDialogState;
 if(!st||st.type!=='limit'||st.base!==s.budget){alert('Budgettet er ændret. Luk vinduet og prøv igen.');return;}
 const value=$('budgetLimitInput').value.trim(),n=value===''?0:Number(value);
 if(!Number.isFinite(n)||n<0){alert('Skriv et gyldigt budget.');return;}
 s.budget=n;$('budgetLimitDialog').close();budgetDialogState=null;save();render();
}
const budgetRateCacheKey='my-korea-budget-ecb-rate-demo201';
function budgetReadCachedRate(){
 try{const x=JSON.parse(localStorage.getItem(budgetRateCacheKey)||'null');
 if(x&&Number.isFinite(x.rate)&&x.rate>0&&budgetDate(x.date)&&Number.isFinite(x.fetchedAt))return x;}catch{}
 return null;
}
function budgetApplyRate(st,rate,date,source){
 if(st!==budgetDialogState)return;
 st.rateSource=source;st.rateDate=date||'';
 $('budgetExpenseRate').value=String(rate);
 $('budgetRateStatus').textContent=source==='ecb'?'Automatisk kurs · ECB '+budgetDateLabel(date):source==='cache'?'Senest hentet · ECB '+budgetDateLabel(date):'Gemt kurs'+(date?' · '+budgetDateLabel(date):'');
 $('budgetRateRetry').hidden=true;budgetConversionPreview();
}
async function budgetFetchRate(force=false){
 const st=budgetDialogState;if(!st||$('budgetExpenseUnit').value!=='KRW'||st.rateLoading)return;
 if(!force&&st.rateSource)return;
 const cache=budgetReadCachedRate(),previousRate=$('budgetExpenseRate').value;
 if(cache&&navigator.onLine===false){budgetApplyRate(st,cache.rate,cache.date,'cache');$('budgetRateRetry').hidden=false;return;}
 if(cache){budgetApplyRate(st,cache.rate,cache.date,'cache');if(!force&&Date.now()-cache.fetchedAt<15*60*1000){budgetApplyRate(st,cache.rate,cache.date,'ecb');return;}}
 else {$('budgetExpenseRate').value='';$('budgetRateStatus').textContent='Henter seneste dagskurs…';}
 st.rateLoading=true;$('budgetExpenseSave').disabled=true;
 if(cache)$('budgetRateStatus').textContent='Opdaterer kurs · senest hentet '+budgetDateLabel(cache.date);
 const token=(st.rateToken||0)+1;st.rateToken=token;
 const active=()=>budgetDialogState===st&&st.rateToken===token&&$('budgetExpenseUnit').value==='KRW'&&$('budgetExpenseDialog').open;
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),7000);
 try{
  const res=await fetch('https://api.frankfurter.dev/v2/rate/dkk/krw?providers=ecb',{signal:ctrl.signal,cache:'no-store',credentials:'omit'});
  if(!res.ok)throw Error('Kurs ikke tilgængelig');
  const data=await res.json(),rate=Number(data.rate),date=budgetDate(data.date);
  if(!Number.isFinite(rate)||rate<=0||!date||(data.base&&String(data.base).toUpperCase()!=='DKK')||(data.quote&&String(data.quote).toUpperCase()!=='KRW'))throw Error('Ugyldig kurs');
  try{localStorage.setItem(budgetRateCacheKey,JSON.stringify({rate,date,fetchedAt:Date.now()}));}catch{}
  if(active())budgetApplyRate(st,rate,date,'ecb');
 }catch(e){
  if(active()){
   if(cache)budgetApplyRate(st,cache.rate,cache.date,'cache');
   else {if(Number(previousRate)>0&&st.rateSource==='manual')$('budgetExpenseRate').value=previousRate;$('budgetRateStatus').textContent='Kunne ikke hente kurs. Indtast den manuelt, eller prøv igen.';budgetConversionPreview();}
   $('budgetRateRetry').hidden=false;
  }
 }finally{clearTimeout(timer);st.rateLoading=false;if(budgetDialogState===st)$('budgetExpenseSave').disabled=false;}
}
function budgetManualRate(){
 const st=budgetDialogState;if(st){st.rateToken=(st.rateToken||0)+1;st.rateSource='manual';st.rateDate='';}
 $('budgetExpenseSave').disabled=false;$('budgetRateStatus').textContent='Manuel kurs';$('budgetRateRetry').hidden=false;budgetConversionPreview();
}
function budgetRateVisibility(){
 const krw=$('budgetExpenseUnit').value==='KRW';$('budgetExpenseAmount').inputMode=krw?'numeric':'decimal';$('budgetExpenseAmount').min=krw?'1':'0.000001';$('budgetExpenseAmount').step=krw?'1':'any';document.querySelectorAll('.budget-unit-choice button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.unit===$('budgetExpenseUnit').value)));$('budgetRateWrap').hidden=!krw;
 $('budgetExpenseRate').required=krw;$('budgetExpenseSave').disabled=Boolean(krw&&budgetDialogState?.rateLoading&&budgetDialogState?.rateSource!=='manual');budgetConversionPreview();
 if(krw)budgetFetchRate();
}
function budgetConversionPreview(){
 const a=Number($('budgetExpenseAmount').value),r=Number($('budgetExpenseRate').value);
 $('budgetConversion').textContent=$('budgetExpenseUnit').value==='KRW'?(a>0&&r>0&&Number.isFinite(a/r)?budgetMoney(a/r):''):budgetMoney(a||0);$('budgetRateWrap').classList.toggle('rate-ready',r>0);$('budgetRateWrap').hidden=$('budgetExpenseUnit').value!=='KRW'||r>0;if($('budgetExpenseUnit').value==='KRW'&&!(r>0))$('budgetRateWrap').querySelector('details').open=true;else $('budgetRateWrap').querySelector('details').open=false;
}
function budgetDateOptions(selected,allowEmpty){
 const input=$('budgetExpenseDate');input.value=budgetDate(selected)||'';input.required=!allowEmpty&&!budgetDialogState?.fixedDate;input.classList.toggle('has-date',!!input.value);
}
function budgetReadDate(){return budgetDialogState?.fixedDate||budgetDate($('budgetExpenseDate').value);}
function parkBudgetEditor(){const d=$('budgetExpenseDialog');document.body.classList.remove('budget-focus');if(d&&d.closest('#view')){if(d.open)d.removeAttribute('open');document.body.appendChild(d);d.classList.remove('budget-inline-editor');}document.querySelectorAll('.budget-focus-wrap,.budget-focus-person').forEach(el=>el.classList.remove('budget-focus-wrap','budget-focus-person'));}
function cancelBudgetExpense(){const d=$('budgetExpenseDialog');if(d.open)d.close();parkBudgetEditor();budgetDialogState=null;}
function budgetEditDateChanged(){const input=$('budgetExpenseDate');input.classList.toggle('has-date',!!input.value);$('budgetFixedDate').textContent=budgetDateLabel(budgetDate(input.value));if(budgetDialogState)budgetDialogState.fixedDate='';}
function budgetSelectUnit(unit){$('budgetExpenseUnit').value=unit;budgetRateVisibility();}
function openBudgetExpense(i,day){
 if(i<0&&!budgetDate(day)){openBudgetCalendar();return;}
 parkBudgetEditor();
 const snap=budgetSnapshot(),row=i>=0?s.expenses[i]:null;if(i>=0&&!row)return;
 const fixedDate='';
 budgetDialogState={...snap,type:'expense',index:i,fixedDate};
 $('budgetDateControls').hidden=false;$('budgetFixedDate').hidden=false;
 $('budgetExpenseName').value=row?.[0]??'';
 budgetDateOptions(row?budgetDate(row[2]):budgetDate(day),Boolean(row&&!budgetDate(row[2])));budgetEditDateChanged();
 const krw=row?.[4]==='KRW'&&Number(row[3])>0&&Number(row[5])>0;
 $('budgetExpenseUnit').value=row?(krw?'KRW':'DKK'):(localStorage.getItem('budget-last-unit-demo201')||'KRW');
 $('budgetExpenseAmount').value=row?(krw?row[3]:row[1]):'';
 $('budgetExpenseRate').value='';$('budgetRateStatus').textContent='';$('budgetRateRetry').hidden=true;
 if(krw)budgetApplyRate(budgetDialogState,Number(row[5]),budgetDate(row[7]),'saved');
 const dlg=$('budgetExpenseDialog');budgetRateVisibility();dlg.showModal();

}
function submitBudgetExpense(e){
 e.preventDefault();const st=budgetDialogState;if(!budgetDialogValid(st)||st.type!=='expense'){alert('Budgettet er ændret. Luk vinduet og prøv igen.');return;}
 if($('budgetExpenseUnit').value==='KRW'&&st.rateLoading&&st.rateSource!=='manual'){alert('Vent et øjeblik, mens dagskursen hentes.');return;}
 const name=$('budgetExpenseName').value.trim(),amount=Number($('budgetExpenseAmount').value),unit=$('budgetExpenseUnit').value,rate=unit==='KRW'?Number($('budgetExpenseRate').value):1,date=budgetReadDate();
 if(!name||!Number.isFinite(amount)||amount<=0||(unit==='KRW'&&!Number.isSafeInteger(amount))||!Number.isFinite(rate)||rate<=0||!['DKK','KRW'].includes(unit)||(!date&&($('budgetExpenseDate').value!==''||st.index<0||budgetDate(s.expenses[st.index]?.[2])))){alert('Udfyld dato, udgift, beløb og eventuel kurs.');return;}
 const dkk=unit==='KRW'?amount/rate:amount;if(!Number.isFinite(dkk)){alert('Kontrollér beløbet.');return;}
 const original=st.index>=0?s.expenses[st.index]:null;
 const rateSource=unit==='KRW'?(st.rateSource==='saved'?(original?.[6]||'manual'):(st.rateSource||'manual')):'';
 const row=[name,dkk,date,amount,unit,rate,rateSource,unit==='KRW'?st.rateDate||'':''],rows=s.expenses;
 if(st.index<0)rows.push(row);else rows[st.index]=row;localStorage.setItem('budget-last-unit-demo201',unit);
 const w=ownPerson();budgetListsOpen.add(w);budgetDaysOpen.add(w+':'+date);
 cancelBudgetExpense();save();render();
}
function deleteBudgetExpense(i,event){
 const rows=s.expenses;if(!rows[i])return;const base=JSON.stringify(rows);
 const row=rows[i];askDelete('Vil du slette '+row[0]+' – '+(row[4]==='KRW'?budgetWon(row[3]):budgetMoney(row[1]))+'?',()=>{if(JSON.stringify(s.expenses)!==base){render();return;}s.expenses.splice(i,1);save();render();});
}

function miscNoteText(n){return [String(n.title??''),String(n.text??'')].filter(x=>x!=='').join('\n')}
function noteSortCard(n,i){const t=miscNoteText(n);return sortRow(i,`<article class="misc-note note-sort-card"><strong class="misc-date194" ${budgetDate(n.date)?'':'hidden'}>${esc(miscDateLabel196(n.date))}</strong><input type="text" class="misc-date-edit196" aria-label="Dato" placeholder="Dato (valgfri)" value="${esc(miscDateLabel196(n.date))}" hidden><input type="hidden" id="miscDate194_${i}" value="${esc(budgetDate(n.date))}"><div class="misc-note-field" data-replicated-value="${esc(t)}"><textarea rows="1" aria-label="Note" placeholder="Skriv en note…" oninput="this.parentElement.dataset.replicatedValue=this.value" onchange="miscEditCombined(${i},this)">${esc(t)}</textarea></div><div class="misc-note-links">${miscLinks(t)}</div></article>`,`<button type="button" class="pencil-icon misc-calendar194" aria-label="Vælg dato" onclick="miscCalendar194(${i})"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/></svg></button><button type="button" class="pencil-icon focus-pencil" aria-label="Rediger note" onclick="focusCardField(this,'.note-sort-row')">${pencilIcon}</button><button type="button" class="delete-icon" aria-label="Slet note" onclick="miscDelete(${i})">${trashIcon}</button>`,'note-sort-row')}
function miscMarkup(){return '<div class="misc-add-row"><button type="button" class="list-add-trigger" onclick="miscAdd()"><span aria-hidden="true">+</span> Tilføj note</button></div>'+sortList('misc','misc',s.misc.map((n,i)=>({n,i})).sort((a,b)=>budgetDate(a.n.date).localeCompare(budgetDate(b.n.date))).map(({n,i})=>noteSortCard(n,i)).join(''))}
function miscAdd(){s.misc.push({title:'',text:''});save();render();$('view').querySelector('.note-sort-row[data-sort-row="'+(s.misc.length-1)+'"] .focus-pencil')?.click()}
function miscDelete(i){askDelete('Vil du slette denne note?',()=>{s.misc.splice(i,1);save();render()})}
function miscEditCombined(i,el){const n=s.misc[i];if(!n||miscNoteText(n)===el.value)return;n.title='';n.text=el.value;el.closest('.misc-note').querySelector('.misc-note-links').innerHTML=miscLinks(el.value);save()}
function legacyNotesMarkup(){return s.notes.length?`<details class="plan-city"><summary>Tidligere dagbogstekster</summary><div class="plan-city-content">${s.notes.map((r,i)=>`<article class="misc-note"><span class="misc-note-field" data-replicated-value="${esc(r.join('\n'))}"><textarea rows="1" aria-label="Dagbogstekst" oninput="this.parentElement.dataset.replicatedValue=this.value" onchange="s.notes[${i}]=[this.value,'',''];save()">${esc(r.join('\n'))}</textarea></span><div class="delete-line"><button type="button" class="pencil-icon focus-pencil" aria-label="Rediger dagbogstekst" onclick="focusCardField(this,'article')">${pencilIcon}</button><button class="delete-icon" aria-label="Slet dagbogstekst" onclick="askDelete('Vil du slette teksten?',()=>{s.notes.splice(${i},1);save();render()})">${trashIcon}</button></div></article>`).join('')}</div></details>`:''}
function miscLinks(t){return (String(t||'').match(/https?:\/\/[^\s<>"']+/g)||[]).map(u=>`<p><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u)}</a></p>`).join('')}
function suggestedGroups(){const groups={Seoul:[['Gyeongbokgung','Kongeligt palads fra Joseon-tiden.'],['Bukchon Hanok Village','Traditionelle hanok-huse og små gader.'],['Namsan Seoul Tower','Udsigt over byen, især efter mørkets frembrud.'],['Gwangjang Market','Streetfood og koreanske specialiteter.'],['Banpo Bridge – Moonlight Rainbow Fountain','Farverigt lys- og vandshow ved Han-floden om aftenen.']],Andong:[['Hahoe Folk Village','Traditionel landsby med historiske huse og maskedans.']],Busan:[['Haeundae Beach','Sandstrand og byliv.'],['Gwangalli Beach','Udsigt til den oplyste Gwangan-bro.'],['Haeundae Blueline Park','Sky Capsule langs kysten.'],['Haedong Yonggungsa','Buddhistisk tempel ved havet.'],['Gamcheon Culture Village','Farverige huse og små gyder.'],['Jagalchi Market','Fisk og skaldyr på det berømte marked.']],Gyeongju:[['Donggung Palace and Wolji Pond','Historisk paladsområde med smuk aftenbelysning.'],['Woljeonggyo Bridge','Historisk bro med flot aftenbelysning.'],['Bulguksa','Historisk buddhistisk tempel.']]};groups.Jeju=['Seongsan Ilchulbong','Seopjikoji','Seongeup Folk Village','O’sulloc Tea Museum','Cheonjiyeon Falls','Haenyeo ved Seongsan Ilchulbong','Haenyeo Museum'].map(n=>[n,roadDescriptions[n]||'']);return groups;}
const naverShareCodes={Seoul:['FPakf14J','5chuELwp','5cZs494P','G7V4Bx4O','58NGefAY'],Andong:['GoDsQIzn'],Busan:['5U1pZ2x4','5WOYqjbo','5ISPkZ8q','xP8ZbrBk','xHg4ZdPK','G1wfzCiS'],Gyeongju:['5FmSoI8P','FsRiD5io','G6fwElyB'],Jeju:['GEAuu260','GPFo3PKQ','GbrfcObX','FUzW9V9h','xfGhhkKR','GEXh9VM0','Fmp6fPPv']};

const jejuStops=[['14. september – Nordkysten',['Hamdeok Beach']],['15. september – Østkysten',['Haenyeo Museum','Seongsan Ilchulbong','Haenyeo ved Seongsan Ilchulbong','Seopjikoji']],['16. september – Sydkysten',['Seongeup Folk Village','Cheonjiyeon Falls','Jusangjeolli','Pyoseon Beach']],['17. september – Vestkysten',['Sanbangsan','O’sulloc Tea Museum','Hyeopjae Beach','Aewol']],['18. september – Nordvestkysten',['Rainbow Coastal Road']]];
const roadOpen=new Set();
function rememberRoad(el){if(!el.isConnected)return;el.open?roadOpen.add(el.dataset.road):roadOpen.delete(el.dataset.road)}
const koreanSearch={'Hamdeok Beach':'함덕해수욕장','Jusangjeolli':'대포주상절리','Sanbangsan':'산방산','Hyeopjae Beach':'협재해수욕장','Aewol':'제주 애월','Rainbow Coastal Road':'도두동 무지개해안도로','Hadong':'하동군','Jirisan':'지리산','Jeonju':'전주시','Namhae':'남해군'};
const mapKoreanNames={"Gyeongbokgung": "경복궁", "Bukchon Hanok Village": "북촌한옥마을", "Namsan Seoul Tower": "N서울타워", "Gwangjang Market": "광장시장", "Han River Park": "반포대교 달빛무지개분수", "Hahoe Folk Village": "안동 하회마을", "Haeundae Beach": "해운대해수욕장", "Gwangalli Beach": "광안리해수욕장", "Haeundae Blueline Park": "해운대 블루라인파크", "Haedong Yonggungsa": "해동용궁사", "Gamcheon Culture Village": "감천문화마을", "Jagalchi Market": "자갈치시장", "Donggung Palace and Wolji Pond": "경주 동궁과 월지", "Woljeonggyo Bridge": "월정교", "Bulguksa": "불국사", "Seongsan Ilchulbong": "성산일출봉", "Seopjikoji": "섭지코지", "Seongeup Folk Village": "성읍민속마을", "O’sulloc Tea Museum": "오설록 티뮤지엄", "Cheonjiyeon Falls": "천지연폭포", "Haenyeo ved Seongsan Ilchulbong": "성산일출봉 해녀 물질공연", "Haenyeo Museum": "제주 해녀박물관", "Hamdeok Beach": "함덕해수욕장", "Jusangjeolli": "대포주상절리", "Sanbangsan": "산방산", "Hyeopjae Beach": "협재해수욕장", "Aewol": "애월 한담해안산책로", "Rainbow Coastal Road": "도두동 무지개해안도로", "Hadong": "하동군", "Jirisan": "지리산", "Jeonju": "전주시", "Namhae": "남해군", "Pyoseon Beach": "표선해수욕장", "Gukje Market": "부산 국제시장", "Andong Old Market": "안동 구시장 찜닭골목", "Woryeonggyo Bridge": "안동 월영교", "Eoulim Guesthouse": "안동 중앙로 89"};
function sightMap(v,city=""){const name=String(v.name||"").trim();const explicit=String(v.url||"").trim();if(v.fixedMap?.url)return v.fixedMap;if(/^(Han River Park|Banpo Bridge.*)$/i.test(name))return {url:"https://map.naver.com/p/search/%EB%B0%98%ED%8F%AC%EB%8C%80%EA%B5%90%20%EB%8B%AC%EB%B9%9B%EB%AC%B4%EC%A7%80%EA%B0%9C%EB%B6%84%EC%88%98",label:"Naver Maps · Banpo"};const key=Object.keys(mapKoreanNames).find(k=>k.toLowerCase()===name.toLowerCase());const region=String(city).split(" · ")[0];const query=key?mapKoreanNames[key]:[name,region].filter(Boolean).join(" ");if(/^https:\/\/(?:naver\.me|map\.naver\.com|m\.map\.naver\.com)\//i.test(explicit)&&!explicit.includes("/search/"))return {url:explicit,label:"Naver Maps"};const norm=x=>String(x).trim().toLowerCase();const extra={'Pyoseon Beach':'GO6vspYf','Hamdeok Beach':'xBwJypFt','Hyeopjae Beach':'FmGsAYYc','Jusangjeolli':'FGoeo0d6','Aewol':'GPrFXXsn'};const ek=Object.keys(extra).find(x=>norm(x)===norm(name));if(ek)return {url:'https://naver.me/'+extra[ek],label:'Naver Maps'};for(const [group,items] of Object.entries(suggestedGroups())){const j=items.findIndex(x=>norm(x[0])===norm(name));if(j>=0&&naverShareCodes[group]?.[j])return {url:'https://naver.me/'+naverShareCodes[group][j],label:group==='Seoul'&&j===4?'Naver Maps · Yeouido':group==='Jeju'&&j===5?'Naver Maps · Umeokgae-kysten':'Naver Maps'};}return {url:"https://map.naver.com/p/search/"+encodeURIComponent(query),label:"Søg i Naver Maps"};}
function roadGroups(){const result={};for(const [label,names] of jejuStops)result['Jeju · '+label]=names.map(n=>[n,roadDescriptions[n]||'']);for(const [city,items] of Object.entries(suggestedGroups()))if(city!=='Jeju')result[city]=items;for(const n of [...new Set(['Hadong','Jirisan','Jeonju','Namhae',...s.places])])if(!Object.hasOwn(result,n)&&n!=='Jeju')result[n]=[[n,'']];return result}
function sightValue(group,i){const [name,description]=roadGroups()[group][i],v=s.sights[group]?.[i]||{};return {name:v.name??name,description:v.description??description,url:v.url??'',fixedMap:v.fixedMap,original:name}}
function sightCard(group,v,i,custom){const link=sightMap(v,group);return sortRow((custom?'c:':'s:')+i,`<article class="sight-card"><h3>${esc(v.name)}</h3>${roadPhoto(v.original||v.name)}${v.description?`<p>${esc(v.description)}</p>`:''}</article>`,`<div class="sight-footer"><a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)} ↗</a></div><button class="pencil-icon" data-group="${esc(group)}" onclick="inlineSightEdit(this,this.dataset.group,${i},${custom})" aria-label="Rediger sted">${pencilIcon}</button><button class="delete-icon" data-group="${esc(group)}" onclick="deleteSight(this.dataset.group,${i},${custom})" aria-label="Slet sted">${trashIcon}</button>`,'sight-sort-row')}
function roadGroup(group,items,inline=false){const cards=(s.sightCustom[group]||[]).map((v,i)=>({key:'c:'+i,html:sightCard(group,v,i,true)})).concat(items.flatMap((_,i)=>s.sightHidden[group]?.[i]?[]:[{key:'s:'+i,html:sightCard(group,sightValue(group,i),i,false)}]));return `${inline?`<section class="sight-city sight-inline"><h3 class="sight-section-title">${esc(group.replace(/^Jeju · /,''))}</h3>`:`<details class="sight-city" data-road="${esc(group)}" ${roadOpen.has(group)?'open':''} ontoggle="rememberRoad(this)"><summary>${esc(group)}</summary>`}<div class="sight-content">${photo(group)}${sortList('sight',group,orderedRecords(cards,s['sight_order_'+group]).map(x=>x.html).join(''))}<div class="section-add-row"><button class="section-add" data-group="${esc(group)}" onclick="openSightEditor(this.dataset.group,-1,true)">+ Tilføj sted</button></div></div>${inline?'</section>':'</details>'}`}
function roadMarkup(){const groups=roadGroups(),jeju=Object.entries(groups).filter(([k])=>k.startsWith('Jeju · ')),others=Object.entries(groups).filter(([k])=>!k.startsWith('Jeju · '));return `<details class="plan-city" data-road="jeju-main" ${roadOpen.has('jeju-main')?'open':''} ontoggle="rememberRoad(this)"><summary><span>Jeju roadtrip</span></summary><div class="plan-city-content">${photo('Jeju')}${jeju.map(([k,v])=>roadGroup(k,v,true)).join('')}</div></details>${others.map(([k,v])=>roadGroup(k,v)).join('')}`}
function soloSights(){return `<section class="integrated-road"><h3 class="sight-section-title">Seværdigheder &amp; roadtrip</h3><div class="integrated-road-content">${roadMarkup()}</div></section>`}
let sightEditState=null;
function openSightEditor(group,i,custom){const v=custom?(s.sightCustom[group]?.[i]||{}):sightValue(group,i);sightEditState={group,i,custom};$('sightEditTitle').textContent=i<0?'Tilføj sted':'Rediger sted';$('sightName').value=v.name||'';$('sightDescription').value=v.description||'';$('sightDescription').dataset.original=$('sightDescription').value;$('sightUrl').value=v.url||'';$('sightEditDialog').showModal();startLongEdit($('sightDescription'))}
function saveSightEditor(){if(!sightEditState)return;const {group,i,custom}=sightEditState,name=$('sightName').value.trim(),description=finishLongValue($('sightDescription'),$('sightDescription').dataset.original||''),url=$('sightUrl').value.trim();if(!name)return;if(url&&!/^https?:\/\//i.test(url)){alert('Indsæt et link der starter med https://');return}const v={name,description,url};if(custom){const list=s.sightCustom[group]??=[];if(i<0)list.push(v);else list[i]=v}else{(s.sights[group]??={})[i]=v}save();roadOpen.add(group);$('sightEditDialog').close();render()}
function deleteSight(group,i,custom){askDelete('Vil du slette dette sted?',()=>{if(custom){s.sightCustom[group].splice(i,1);adjustSightOrder(group,'c:',i)}else (s.sightHidden[group]??={})[i]=true;save();render()})}
// Independent photo records, stored locally in IndexedDB.
const photoDB=new Promise((resolve,reject)=>{let r=indexedDB.open('my-korea-photo-album-demo201',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
async function photoStore(mode,fn){let db=await photoDB;return new Promise((resolve,reject)=>{let t=db.transaction('photos',mode),r=fn(t.objectStore('photos'));t.oncomplete=()=>resolve(r.result);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error)})}
let album=[],photoBusy=false,photoMessage='';
async function loadAlbum(){album=await photoStore('readonly',o=>o.getAll());if(!localStorage.getItem('my-korea-demo201-album-initialized')){if(!album.length){const sample={id:'demo201-note',kind:'text',image:'',caption:'TEST – Eksempel på et dagbogsindlæg.',day:'2027-09-03',author:'Testperson',created:Date.UTC(2027,8,3),pending:false};await photoStore('readwrite',o=>o.put(sample));album=[sample];}localStorage.setItem('my-korea-demo201-album-initialized','1');}drawAlbum()}
const tripDays=days;
function localPhotoDay(t){let d=new Date(t);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function photoDay(p){return p.day||localPhotoDay(p.created)}
function dayLabel(day){return new Date(day+'T12:00:00').toLocaleDateString('da-DK',{weekday:'long',day:'numeric',month:'long'})}
let openDays=new Set([tripDays.includes(localPhotoDay(Date.now()))?localPhotoDay(Date.now()):tripDays[0]]);
function albumMarkup(){return `<article class="album-panel"><h2>Dagbog & fotoalbum</h2><div id="albumGrid"></div><p id="albumStatus" class="muted album-status" role="status"></p></article>`}
// All local album entries can be edited; authorship is retained.
function canEdit(p){return Boolean(p&&!p.deleted)}
function photoCard(p,sortable=true){
 const textOnly=p.kind==='text',id=esc(p.id),caption=p.caption||'';
 const actions=canEdit(p)?`<button type="button" class="pencil-icon album-calendar" data-photo-id="${id}" onclick="moveAlbumPhoto(this.dataset.photoId)" aria-label="Flyt til en anden dato"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></button><button type="button" class="pencil-icon" data-photo-id="${id}" onclick="inlineAlbumEdit(this)" aria-label="Rediger indlæg">${pencilIcon}</button><button type="button" class="delete-icon" data-photo-id="${id}" onclick="deleteAlbumPhoto(this.dataset.photoId)" aria-label="Slet indlæg">${trashIcon}</button>`:'';
 return sortRow(p.id,`<div class="album-card ${textOnly?'text-entry':''}">${textOnly?'':`<button type="button" class="photo" data-photo-id="${id}" onclick="openAlbumPhoto(this.dataset.photoId)" aria-label="Vis billede i fuld størrelse"><img src="${esc(p.image)}" alt="${esc(caption||'Rejsebillede')}" loading="lazy"></button>`}<div class="album-card-meta"><small>${esc(p.author)}</small></div>${caption?`<p class="album-card-caption">${esc(caption)}</p>`:''}${p.pending?'<small class="album-pending">Afventer synkronisering</small>':''}</div>`,actions,'album-sort-row');
}
let albumMenuId=null;
function openAlbumMenu(id){
 const p=album.find(x=>x.id===id&&!x.deleted);
 if(!p||!canEdit(p))return;
 albumMenuId=id;
 $('albumMenuEditLabel').textContent=p.kind==='text'?'Rediger tekst':'Rediger billedtekst';
 $('albumMenuDeleteLabel').textContent=p.kind==='text'?'Slet tekst':'Slet billede';
 $('albumMenuDialog').showModal();
}
function runAlbumMenu(action){
 const id=albumMenuId;
 $('albumMenuDialog').close();
 albumMenuId=null;
 const p=album.find(x=>x.id===id&&!x.deleted);
 if(!p||!canEdit(p))return;
 if(action==='edit')captionAlbumPhoto(id);
 else if(action==='move')moveAlbumPhoto(id);
 else if(action==='delete')deleteAlbumPhoto(id);
}
function writeDay(day){let dialog=$('entryDialog');$('entryDay').value=day;$('entryId').value='';$('entryText').value='';dialog.showModal();resizeDiaryEntry()}
async function saveDayEntry(){let day=$('entryDay').value,id=$('entryId').value,caption=$('entryText').value.trim();if(!caption&&(!id||album.find(p=>p.id===id)?.kind==='text'))return;try{if(id){await changeAlbum(id,{caption})}else{await photoStore('readwrite',o=>o.put({id:crypto.randomUUID(),kind:'text',image:'',caption,day,author:personName(ownPerson()),created:Date.now(),pending:false}));await loadAlbum();syncAlbum()}$('entryDialog').close()}catch(e){alert('Kunne ikke gemme teksten. Prøv igen.')}}
function albumIcon(kind){
 const paths={write:'<path d="M12 20h8M16 4l4 4L8 20H4v-4zM14 6l4 4"/>',camera:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M8 6l2-3h4l2 3"/><circle cx="12" cy="13" r="3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 17l5-5 5 5 3-3 5 5M16 6v6m-3-3h6"/>'};
 return `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[kind]}</svg>`;
}
function albumCounts(photos){const images=photos.filter(p=>p.kind!=='text').length,texts=photos.length-images;return [images?images+' '+(images===1?'billede':'billeder'):'',texts?texts+' '+(texts===1?'tekst':'tekster'):''].filter(Boolean).join(' · ')}
function rememberAlbumDay(el){if(!el.isConnected)return;if(el.open)openDays.add(el.dataset.day);else openDays.delete(el.dataset.day)}
function drawAlbum(){
 const grid=$('albumGrid');if(!grid||smoothDrag)return;
 const status=$('albumStatus');if(status)status.textContent=photoMessage==='Fotoalbum synkroniseret'?'✓ Synkroniseret':photoMessage;
 const photos=album.filter(p=>!p.deleted).sort((a,b)=>a.created-b.created);
 const groups=tripDays.map(day=>({day,photos:photos.filter(p=>photoDay(p)===day)}));
 const other=photos.filter(p=>!tripDays.includes(photoDay(p)));if(other.length)groups.push({day:'other',photos:other});
 grid.innerHTML=groups.map(({day,photos})=>{const counts=albumCounts(photos);return `<details class="album-day" data-day="${day}" ${openDays.has(day)?'open':''} ontoggle="rememberAlbumDay(this)"><summary><span class="album-day-title">${day==='other'?'Uden for rejsedagene':esc(dayLabel(day))}</span>${counts?`<small>${esc(counts)}</small>`:''}</summary><div class="album-day-content">${day==='other'?'':`<div class="album-day-actions"><button type="button" class="album-action" onclick="writeDay('${day}')" aria-label="Skriv dagbog">${albumIcon('write')}<span>Skriv</span></button><label class="album-action">${albumIcon('camera')}<span>Kamera</span><input aria-label="Tag billede" type="file" accept="image/*" capture="environment" onchange="addAlbumPhotos(this,'${day}')"></label><label class="album-action">${albumIcon('image')}<span>Billeder</span><input aria-label="Tilføj billeder" type="file" accept="image/*" multiple onchange="addAlbumPhotos(this,'${day}')"></label></div>`}${photos.length?`<div class="album-grid">${day==='other'?photos.map(p=>photoCard(p,false)).join(''):sortList('album',day,orderedRecords(photos.map(p=>({key:p.id,p})),s['album_order_'+day]).map(x=>photoCard(x.p)).join(''))}</div>`:''}</div></details>`}).join('');
}
let movePhotoId=null;
function moveAlbumPhoto(id){const p=album.find(x=>x.id===id);if(!canEdit(p))return;movePhotoId=id;$('albumMoveDate').min=tripDays[0];$('albumMoveDate').max=tripDays[tripDays.length-1];$('albumMoveDate').value=tripDays.includes(photoDay(p))?photoDay(p):tripDays[0];refreshSharedDates();$('albumMoveDialog').showModal()}
function submitAlbumMove(){const day=$('albumMoveDate').value;if(!tripDays.includes(day)||!movePhotoId)return;openDays.add(day);changeAlbum(movePhotoId,{day});$('albumMoveDialog').close();movePhotoId=null}
async function compressPhoto(file){let url=URL.createObjectURL(file);try{let img=new Image();img.src=url;await img.decode();let scale=Math.min(1,1400/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));let ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);let data=c.toDataURL('image/jpeg',.76);if(data.length>900000){c.width=Math.round(c.width*.65);c.height=Math.round(c.height*.65);c.getContext('2d').drawImage(img,0,0,c.width,c.height);data=c.toDataURL('image/jpeg',.65)}return data}finally{URL.revokeObjectURL(url)}}
async function addAlbumPhotos(input,day){let files=Array.from(input.files);input.value='';for(let f of files){try{let p={id:crypto.randomUUID(),image:await compressPhoto(f),caption:'',day,author:personName(ownPerson()),created:Date.now(),pending:false};await photoStore('readwrite',o=>o.put(p));await loadAlbum()}catch(e){alert('Kunne ikke gemme '+f.name+'. Prøv et JPG-billede eller frigør plads.')}}syncAlbum()}
function openAlbumPhoto(id){let p=album.find(x=>x.id===id&&!x.deleted&&x.kind!=='text');if(!p)return;$('albumFullImage').src=p.image;$('albumFullCaption').textContent=p.caption||'';$('albumFullCaption').hidden=!p.caption;$('albumFullAuthor').textContent=p.author;$('albumFullDialog').showModal()}
async function changeAlbum(id,change){let p=album.find(x=>x.id===id);if(!p||!canEdit(p))return;await photoStore('readwrite',o=>o.put({...p,...change,pending:false}));await loadAlbum();syncAlbum()}
function captionAlbumPhoto(id){let p=album.find(x=>x.id===id);if(!p||!canEdit(p))return;$('entryDay').value=photoDay(p);$('entryId').value=id;$('entryText').value=p.caption;$('entryDialog').showModal();startLongEdit($('entryText'));resizeDiaryEntry()}
function deleteAlbumPhoto(id){if(!canEdit(album.find(x=>x.id===id)))return;askDelete('Slet indlægget fra din dagbog?',()=>changeAlbum(id,{deleted:true,image:''}))}

function syncAlbum(){}
loadAlbum().catch(()=>{photoMessage='Fotolagring er ikke tilgængelig';drawAlbum()});

function adjustSightOrder(group,prefix,i){const k='sight_order_'+group;if(!Array.isArray(s[k]))return;s[k]=s[k].filter(x=>x!==prefix+i).map(x=>x.startsWith(prefix)&&Number(x.slice(prefix.length))>i?prefix+(Number(x.slice(prefix.length))-1):x)}

// Keep all nested accordion headers stationary when toggled.
document.addEventListener('click',function(e){
 const summary=e.target.closest?.('#view details > summary');
 if(!summary || e.defaultPrevented || e.target.closest('button,a,input,textarea,select,label'))return;
 const detail=summary.parentElement;
 const top=summary.getBoundingClientRect().top;
 e.preventDefault();
 detail.open=!detail.open;
 if(typeof toggleSightCity==='function' && detail.matches('.sight-city[data-city]'))toggleSightCity(detail);
 const delta=summary.getBoundingClientRect().top-top;
 if(Math.abs(delta)>1)$('view').scrollBy({top:delta,behavior:'instant'});
});

function inlineSightEdit(button,group,i,custom){
 const row=button.closest('.sight-sort-row'), card=row.querySelector('.sight-card');
 if(row.classList.contains('sight-editing'))return;
 const old=custom?s.sightCustom[group][i]:sightValue(group,i); if(!old)return;
 const link=row.querySelector('.sight-footer a');const fixedMap=link?{url:link.href,label:link.textContent.replace(/\s*↗\s*$/,'')}:old.fixedMap;
 const h=card.querySelector('h3'), existing=card.querySelector('p');
 const name=document.createElement('textarea'),desc=document.createElement('textarea');
 for(const [el,value,label] of [[name,old.name,'Navn'],[desc,old.description,'Beskrivelse']]){el.rows=1;el.value=value||'';el.setAttribute('aria-label',label);el.className='inline-sight-field';el.dataset.editInitial=el.value;el.addEventListener('input',()=>growListEdit(el));}
 name.classList.add('inline-sight-name');name.style.fontWeight='400';desc.placeholder='Skriv en beskrivelse…';h.replaceWith(name);if(existing)existing.replaceWith(desc);else card.append(desc);
 const actions=row.querySelector('.sort-actions'),original=actions.innerHTML;
 row.classList.add('sight-editing');button.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>';button.setAttribute('aria-label','Gem ændring');button.onclick=()=>{if(!name.value.trim())return;const next={...old,name:name.value.trim(),description:finishLongValue(desc,old.description||''),fixedMap};if(custom)s.sightCustom[group][i]=next;else (s.sights[group]??={})[i]=next;roadOpen.add(group);save();render();};
 const cancel=actions.querySelector('.delete-icon');cancel.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';cancel.setAttribute('aria-label','Annullér');cancel.onclick=()=>{name.replaceWith(h);if(existing)desc.replaceWith(existing);else desc.remove();actions.innerHTML=original;actions.classList.remove('budget-delete-pending');row.classList.remove('sight-editing');};
 growListEdit(name);growListEdit(desc);startLongEdit(desc);
}

function inlineAlbumEdit(btn){
 const id=btn.dataset.photoId,p=album.find(x=>x.id===id);if(!canEdit(p))return;
 const row=btn.closest('.album-sort-row'),card=row.querySelector('.album-card'),actions=btn.parentElement;
 if(row.dataset.editing)return;row.dataset.editing='1';
 const old=card.querySelector('.album-card-caption'),field=document.createElement('textarea');field.className='album-inline-caption';field.value=p.caption||'';if(field.value&&!field.value.endsWith('\n'))field.value+='\n';field.dataset.editInitial=field.value;field.placeholder='Skriv her…';field.setAttribute('aria-label','Rediger tekst');
 if(old)old.replaceWith(field);else card.append(field);
 const resize=()=>{field.style.height='0px';field.style.height=field.scrollHeight+'px'};field.oninput=resize;resize();
 const original=actions.innerHTML,calendar=actions.querySelector('.album-calendar')?.outerHTML||'';actions.innerHTML=`${calendar}<button type="button" class="pencil-icon" aria-label="Gem"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L19 7"/></svg></button><button type="button" class="pencil-icon cancel-edit" aria-label="Annullér"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button>`;
 const finish=actions.querySelector('[aria-label="Gem"]');finish.onclick=async()=>{if(p.kind==='text'&&!field.value.trim())return;try{await changeAlbum(id,{caption:field.value.trim()});return true}catch(e){alert('Kunne ikke gemme teksten. Prøv igen.');return false}};
 actions.querySelector('.cancel-edit').onclick=()=>{if(old)field.replaceWith(old);else field.remove();actions.innerHTML=original;actions.classList.remove('budget-delete-pending');delete row.dataset.editing};const cal=actions.querySelector('.album-calendar');if(cal)cal.onclick=async()=>{if(await finish.onclick())moveAlbumPhoto(id);};focusAtEnd(field);
}

// Release interrupted drag gestures before navigating; do not commit an unfinished move.
function recoverMenuDrag(){
 if(smoothDrag){const d=smoothDrag;smoothCleanup(d);try{if(d.handle.hasPointerCapture(d.id))d.handle.releasePointerCapture(d.id)}catch{}}
 if(bookingDrag){const d=bookingDrag;bookingDrag=null;cancelAnimationFrame(bookingFrame);d.list.inert=false;d.list.classList.remove('booking-moving','booking-settling');for(const r of d.rows){r.style.transform='';r.classList.remove('booking-dragging','booking-settle-active')}for(const [n,f] of [['pointermove',bookingPointerMove],['pointerup',bookingPointerEnd],['pointercancel',bookingPointerEnd],['lostpointercapture',bookingPointerEnd]])d.list.removeEventListener(n,f);try{if(d.list.hasPointerCapture(d.id))d.list.releasePointerCapture(d.id)}catch{}}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)recoverMenuDrag()});
window.addEventListener('pagehide',recoverMenuDrag);

function focusAtEnd(field){field.focus({preventScroll:true});try{field.setSelectionRange(field.value.length,field.value.length)}catch{}}
// Commit pending editors before leaving a menu, even if the keyboard is already closed.
let draftNavigation=false;
document.addEventListener('click',e=>{
 const target=e.target.closest?.('.menu-tile, #view details > summary');if(!target||draftNavigation)return;
 const scope=target.matches('.menu-tile')?$('view'):target.parentElement;
 if(!target.matches('.menu-tile')&&!scope.open)return;
 const groups=[...new Set([...scope.querySelectorAll('[data-edit-initial],.list-add-form:not([hidden]) textarea')].map(autoScope).filter(Boolean))];
 if(!groups.length)return;
 e.preventDefault();e.stopImmediatePropagation();
 const summaries=[...$('view').querySelectorAll('details > summary')],idx=summaries.indexOf(target);
 for(const g of groups)autoFinish(g);
 if(groups.some(g=>g.isConnected&&g.querySelector('[data-edit-initial]')))return;
 draftNavigation=true;try{if(target.matches('.menu-tile'))openPage(target.dataset.page);else if(target.isConnected)target.click();else $('view').querySelectorAll('details > summary')[idx]?.click();}finally{draftNavigation=false;}
},true);

function askDelete(message, action, title='Slet?'){
 const d=document.createElement('dialog');d.className='delete-confirm-dialog';d.innerHTML='<strong>Slet?</strong><p></p><div class="delete-confirm-actions"><button type="button" class="pencil-icon">× Annuller</button><button type="button" class="delete-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M5 6l1 14h12l1-14M10 10v6M14 10v6"/></svg> Slet</button></div>';d.querySelector('strong').textContent=title==='Slet?' && /(?:KRW|kr\.)\?$/.test(message)?'Slet udgift?':title;d.querySelector('p').textContent=message;document.body.appendChild(d);const close=()=>{d.close();d.remove()};d.querySelector('.delete-icon').onclick=()=>{close();action()};d.querySelector('.pencil-icon').onclick=close;d.addEventListener('cancel',e=>{e.preventDefault();close()});d.showModal();d.querySelector('.pencil-icon').focus();
}

$('budgetExpenseDialog').addEventListener('cancel',e=>{e.preventDefault();cancelBudgetExpense();});

function resizeDiaryEntry(){const f=document.getElementById("entryText");f.style.height="auto";f.style.height=Math.ceil(f.scrollHeight)+"px";}

// A single tap on an app save/cancel action must also dismiss the keyboard.
function editAction(target){
 const b=target?.closest?.('button');
 if(!b||b.disabled)return null;
 const label=b.getAttribute('aria-label')||b.textContent.trim();
 return /^(Gem|Annull)/i.test(label)||b.type==='submit'||b.classList.contains('cancel-edit')?b:null;
}
function activeTextField(){const f=document.activeElement;return f?.matches('textarea,input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=file])')&&!f.readOnly?f:null;}
// On touch devices handle a stationary tap before the native keyboard changes layout.
let editTap=null;
document.addEventListener('touchstart',e=>{const b=editAction(e.target),f=activeTextField(),t=e.changedTouches[0];editTap=b&&f&&e.touches.length===1?{b,f,id:t.identifier,x:t.clientX,y:t.clientY}:null;},{capture:true,passive:true});
document.addEventListener('touchmove',e=>{if(!editTap)return;const t=[...e.changedTouches].find(t=>t.identifier===editTap.id);if(t&&Math.hypot(t.clientX-editTap.x,t.clientY-editTap.y)>10)editTap=null;},{capture:true,passive:true});
document.addEventListener('touchcancel',()=>{editTap=null;},true);
document.addEventListener('touchend',e=>{const tap=editTap;editTap=null;if(!tap||!tap.b.isConnected||tap.b.disabled||!e.cancelable)return;const t=[...e.changedTouches].find(t=>t.identifier===tap.id);if(!t||Math.hypot(t.clientX-tap.x,t.clientY-tap.y)>10)return; e.preventDefault();tap.b.click();},{capture:true,passive:false});
document.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&editAction(e.target)&&activeTextField())e.preventDefault();},true);
document.addEventListener('click',e=>{if(editAction(e.target))activeTextField()?.blur();},true);
document.addEventListener('submit',()=>{activeTextField()?.blur();},true);

// Preserve the independent menu viewport during synchronous updates.
const render177=render;render=function(){const view=$('view'),y=view.scrollTop;try{return render177.apply(this,arguments)}finally{if(page)view.scrollTop=y;}};

// v184: commit text on leaving its editor, without a second save tap.
const autoScopes='.personal-item.editing,.list-add-form:not([hidden]),.sight-editing,.album-sort-row[data-editing]';
function autoScope(f){return f?.closest?.(autoScopes)|| (f?.hasAttribute('data-edit-initial')?(f.closest('.flat-plan-day')||f.closest('.note-sort-row,.route-info,.booking-card,.misc-note,.day-card')):null);}
let autoBusy=false,autoCancelPending=false;
function markAutoCancel(e){if(e.target.closest?.('.cancel-edit,[aria-label="Annullér"],.entry-cancel,[aria-label="Annuller"]')){autoCancelPending=true;setTimeout(()=>autoCancelPending=false,700);}}
document.addEventListener('pointerdown',markAutoCancel,true);document.addEventListener('touchstart',markAutoCancel,true);
function autoFinish(g){if(!g?.isConnected||autoBusy)return;autoBusy=true;try{
 if(g.matches('.list-add-form')){finishPersonalAdd();return;}
 const f=g.querySelector('textarea');const b=g.querySelector('.focus-pencil.is-editing,button[aria-label="Gem ændring"],button[aria-label="Gem"],button[aria-label="Gem nyt punkt"]');
 if(b?._finishEdit){b._finishEdit(true);return;}
 if(g.matches('.personal-item.editing')&&!f.value.trim()){render();return;}
 if(g.matches('.sight-editing')&&!f.value.trim()){g.querySelector('.cancel-edit,[aria-label="Annullér"]')?.click();return;}
 if(b?.type==='submit'){b.form.requestSubmit();return;}
 if(b?.onclick){Promise.resolve(b.onclick()).catch(console.error);}
 }finally{autoBusy=false;}}
function autoDialog(d){if(!d?.open||autoBusy||document.getElementById('budgetCalendar151')?.open)return;
 const id=d.id;let valid=false;
 if(id==='entryDialog'){valid=!!$('entryText').value.trim()||!!$('entryId').value; if(!valid){d.close();return;}autoBusy=true;Promise.resolve(saveDayEntry()).finally(()=>autoBusy=false);return;}
 if(id==='bookingDialog'){valid=!!$('bookingNote').value.trim()&&(! $('bookingStart').value||!$('bookingEnd').value||$('bookingEndWrap').hidden||$('bookingEnd').value>=$('bookingStart').value);}
 if(id==='budgetLimitDialog'){valid=$('budgetLimitInput').validity.valid;}
 if(id==='budgetExpenseDialog'){const st=budgetDialogState,u=$('budgetExpenseUnit').value,a=Number($('budgetExpenseAmount').value);valid=!!st&&!!$('budgetExpenseName').value.trim()&&a>0&&Number.isFinite(a)&&(u==='DKK'||(Number.isSafeInteger(a)&&Number($('budgetExpenseRate').value)>0&&(!st.rateLoading||st.rateSource==='manual')));}
 if(id==='sightEditDialog'){valid=!!$('sightName').value.trim()&&(!$('sightUrl').value||/^https?:\/\//i.test($('sightUrl').value));}
 if(valid){autoBusy=true;try{d.querySelector('form')?.requestSubmit();}finally{autoBusy=false;}}
}
const autoDialogs='#entryDialog,#bookingDialog,#budgetLimitDialog,#budgetExpenseDialog,#sightEditDialog';
document.addEventListener('focusout',e=>{const f=e.target,g=autoScope(f),d=f.closest?.(autoDialogs);if(!g&&!d)return;setTimeout(()=>{const a=document.activeElement;if(g&&!g.contains(a)&&!autoCancelPending&&!miscCalendarBusy194)autoFinish(g);else if(d?.open&&a===document.body&&!autoCancelPending)autoDialog(d);},0);});
// Save before navigation, rather than opening the old unsaved-draft prompt.
document.addEventListener('pointerdown',e=>{const f=activeTextField(),g=autoScope(f);if(g&&!g.contains(e.target)&&!autoCancelPending&&!miscCalendarBusy194){autoFinish(g);}},true);
document.addEventListener('click',e=>{const d=e.target.closest?.(autoDialogs);if(d&&e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)autoDialog(d);}},true);
// Multi-field forms stay open while switching fields; a textual finish action is available when the keyboard is hidden.
for(const d of document.querySelectorAll(autoDialogs)){const b=d.querySelector('button[type=submit],.entry-save');if(b){b.textContent='Færdig';b.setAttribute('aria-label','Færdig – gem automatisk');b.classList.add('auto-finish');b.style.setProperty('font-size','14px','important');b.style.setProperty('color','#304536','important');}}

// v188: retain the existing save handlers, with a consistent textual action.
function finishLabels188(){
 for(const b of document.querySelectorAll('#view button.is-editing,#view button[aria-label="Gem ændring"],#view button[aria-label="Gem nyt punkt"],#view button[aria-label="Gem"],dialog button.auto-finish')){
  if(b.textContent!=='Færdig')b.textContent='Færdig';
 }
}
const moveFinish=$('albumMoveDialog').querySelector('button[type=submit]');moveFinish.textContent='Færdig';moveFinish.classList.add('auto-finish');
new MutationObserver(finishLabels188).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-label','class']});finishLabels188();

// Keep the panel inside the actual visible viewport, including Safari toolbar changes.
function fitMenu191(){
 const v=window.visualViewport,p=$('menuPanel178');
 p.style.setProperty('--menu-top',Math.max(0,v?.offsetTop||0)+'px');
 p.style.setProperty('--menu-height',(v?.height||window.innerHeight)+'px');
}
window.visualViewport?.addEventListener('resize',fitMenu191);
window.visualViewport?.addEventListener('scroll',fitMenu191);
window.addEventListener('resize',fitMenu191);window.addEventListener('scroll',fitMenu191,{passive:true});
const openPage190=openPage;openPage=function(p){fitMenu191();openPage190(p);fitMenu191();};fitMenu191();

// v192: prevent scroll chaining and short-page rubber banding.
(()=>{
 const view=$('view'),panel=$('menuPanel178');
 function measure(){if(panel.hidden)return;const short=view.scrollHeight<=view.clientHeight+1;view.classList.toggle('no-scroll192',short);if(short&&view.scrollTop!==0)view.scrollTop=0;}
 let pending=false;function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;measure();});}
 new ResizeObserver(schedule).observe(view);
 new MutationObserver(schedule).observe(view,{subtree:true,childList:true,attributes:true,characterData:true});
 new MutationObserver(schedule).observe(panel,{attributes:true,attributeFilter:['hidden']});
 window.visualViewport?.addEventListener('resize',schedule);view.addEventListener('toggle',schedule,true);
 let lastY=null;
 panel.addEventListener('touchstart',e=>{lastY=e.touches.length===1?e.touches[0].clientY:null;},{passive:true});
 panel.addEventListener('touchmove',e=>{if(lastY===null||e.touches.length!==1)return;const y=e.touches[0].clientY,dy=y-lastY;lastY=y;if(!dy||!e.cancelable)return;
 if(e.target.closest('textarea,input,select,[contenteditable=true]'))return;
 let n=e.target;while(n&&n!==panel){if(n instanceof HTMLElement&&/auto|scroll/.test(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1){if((dy<0&&n.scrollTop<n.scrollHeight-n.clientHeight-1)||(dy>0&&n.scrollTop>1))return;}n=n.parentElement;}
 e.preventDefault();},{passive:false});
 schedule();
})();

// Optional note date, using the existing modal calendar.
var miscCalendarBusy194=false;
function miscDateLabel196(d){return budgetDate(d)?budgetDateLabel(d):'';}
function miscParseDate196(v){v=v.trim().toLowerCase();if(budgetDate(v))return v;const m=v.match(/^(\d{1,2})\.\s*(januar|februar|marts|april|maj|juni|juli|august|september|oktober|november|december)\s+(\d{4})$/);if(!m)return '';const months='januar februar marts april maj juni juli august september oktober november december'.split(' ');return budgetDate(m[3]+'-'+String(months.indexOf(m[2])+1).padStart(2,'0')+'-'+m[1].padStart(2,'0'));}
function miscRefreshDate195(row){
 const input=row.querySelector('input[id^="miscDate194_"]'),d=budgetDate(input.value),label=row.querySelector('.misc-date194'),field=row.querySelector('.misc-date-edit196'),editing=!!row.querySelector('.focus-pencil.is-editing');
 label.textContent=miscDateLabel196(d);label.hidden=editing||!d;field.hidden=!editing;field.value=miscDateLabel196(d);
}
function miscPrepareDate195(row,editor){
 const input=row.querySelector('input[id^="miscDate194_"]'),field=row.querySelector('.misc-date-edit196'),i=Number(input.id.split('_').pop()),n=s.misc[i],finish=editor._finishEdit;
 editor._finishEdit=commit=>{if(commit){const parsed=miscParseDate196(field.value);if(field.value.trim()&&!parsed){field.setCustomValidity('Skriv en gyldig dato eller slet hele datoen.');field.reportValidity();return;}n.date=parsed;input.value=parsed;}else input.value=budgetDate(n.date);finish(commit);miscRefreshDate195(row);save();render();};
 field.oninput=()=>{field.setCustomValidity('');input.value=miscParseDate196(field.value);};miscRefreshDate195(row);
}
function miscCalendar194(i){
 const input=$('miscDate194_'+i),row=input.closest('.note-sort-row'),n=s.misc[i];
 miscCalendarBusy194=true;
 input.onchange=()=>{if(row.querySelector('.focus-pencil.is-editing')){row.querySelector('.misc-date-edit196').setCustomValidity('');miscRefreshDate195(row);}else{n.date=budgetDate(input.value);save();render();}};
 openBudgetCalendar(false,input);const dialog=$('budgetCalendar151');
 dialog.addEventListener('close',()=>{setTimeout(()=>{miscCalendarBusy194=false;},100);},{once:true});
}
