const $=s=>document.querySelector(s);
let lang="fr", rarity="all", give=[], get=[];
const words={
 fr:{navFruits:"Fruits",navValues:"Valeurs",navCalc:"Calculateur",navWiki:"Wiki",heroTag:"FAN DATABASE • FR / EN",heroTitleA:"EXPLORE.",heroTitleB:"TRADE SMART.",heroText:"Ton guide communautaire Blox Fruits : fruits, informations, valeurs et comparateur d'échanges.",exploreBtn:"Explorer les fruits ↗",calcBtn:"Calculer un trade",disclaimer:"Site de fans indépendant, non affilié à Roblox ou aux développeurs de Blox Fruits.",statFruits:"Fruits de départ",statLang:"Deux langues",statFree:"Prototype gratuit",fruitsTitle:"Explorer les fruits",fruitsSub:"Recherche et filtre les fruits de la base de départ.",all:"Tous",valuesTitle:"Valeurs des échanges",valuesSub:"Les valeurs doivent être vérifiées et datées avant publication.",communityEstimate:"Estimations communautaires",valueNotice:"Aucune valeur chiffrée n'est inventée dans cette version. Ajoute une valeur vérifiée dans data.js, avec sa source et sa date.",fruit:"Fruit",rarity:"Rareté",regularValue:"Valeur normale",permValue:"Valeur perm.",demand:"Demande",updated:"Mise à jour",calcTitle:"Calculateur de trade",calcSub:"Ajoute les fruits de chaque côté pour comparer les offres.",youGive:"TU DONNES",youGet:"TU REÇOIS",addFruit:"+ Ajouter le fruit",total:"TOTAL",tradeResultTitle:"Résultat du trade",tradeEmpty:"Ajoute des fruits pour commencer. Le résultat sera disponible quand les valeurs auront été renseignées.",reset:"Réinitialiser le trade",wikiTitle:"Encyclopédie",wikiSub:"Les catégories à développer pour créer un guide complet.",wikiNote:"Cette version est une base de départ : elle ne reproduit pas l'intégralité du Wiki. Consulte les sources et rédige des fiches originales, en respectant leurs licences et crédits.",footer:"Projet de fans indépendant. Roblox et Blox Fruits appartiennent à leurs propriétaires respectifs.",search:"Rechercher un fruit…",noValue:"À vérifier",noDemand:"—",added:"Ajouté",remove:"Retirer",incomplete:"Valeurs incomplètes : renseigne les valeurs des fruits dans data.js pour obtenir un résultat fiable.",missing:"Valeur non renseignée",win:"WIN",fair:"FAIR",loss:"LOSS",source:"Source",type:"Type"},
 en:{navFruits:"Fruits",navValues:"Values",navCalc:"Calculator",navWiki:"Wiki",heroTag:"FAN DATABASE • FR / EN",heroTitleA:"EXPLORE.",heroTitleB:"TRADE SMART.",heroText:"Your Blox Fruits community guide: fruits, information, values and trade comparison.",exploreBtn:"Explore fruits ↗",calcBtn:"Calculate a trade",disclaimer:"Independent fan site, not affiliated with Roblox or the Blox Fruits developers.",statFruits:"Starter fruits",statLang:"Two languages",statFree:"Free prototype",fruitsTitle:"Explore fruits",fruitsSub:"Search and filter the starter fruit database.",all:"All",valuesTitle:"Trading values",valuesSub:"Values must be checked and dated before publication.",communityEstimate:"Community estimates",valueNotice:"No numerical values are invented in this version. Add a verified value in data.js with its source and date.",fruit:"Fruit",rarity:"Rarity",regularValue:"Regular value",permValue:"Perm value",demand:"Demand",updated:"Updated",calcTitle:"Trade calculator",calcSub:"Add fruits to each side to compare offers.",youGive:"YOU GIVE",youGet:"YOU GET",addFruit:"+ Add fruit",total:"TOTAL",tradeResultTitle:"Trade result",tradeEmpty:"Add fruits to begin. A result will be available once values have been entered.",reset:"Reset trade",wikiTitle:"Encyclopedia",wikiSub:"Categories to develop into a complete guide.",wikiNote:"This is a starter version: it does not reproduce the entire Wiki. Consult sources and write original entries while respecting licenses and credits.",footer:"Independent fan project. Roblox and Blox Fruits belong to their respective owners.",search:"Search for a fruit…",noValue:"To verify",noDemand:"—",added:"Added",remove:"Remove",incomplete:"Incomplete values: enter fruit values in data.js to get a reliable result.",missing:"Value not entered",win:"WIN",fair:"FAIR",loss:"LOSS",source:"Source",type:"Type"}
};
const t=k=>words[lang][k]||k;
// Les donnees exportees depuis l'espace admin peuvent remplacer la base initiale.
let savedOverrides = [];
try { savedOverrides = JSON.parse(localStorage.getItem("bfi_fruit_data") || "[]"); } catch(e) {}
const fruits = Array.isArray(savedOverrides) && savedOverrides.length ? savedOverrides : window.FRUIT_DATA;
function money(v){if(v==null)return t("noValue");return Number(v).toLocaleString(lang==="fr"?"fr-FR":"en-US")}
function renderFruits(){
 const q=$("#fruitSearch").value.toLowerCase();
 const arr=fruits.filter(f=>(rarity==="all"||f.rarity===rarity)&&(f.name.toLowerCase().includes(q)||f.type.toLowerCase().includes(q)));
 $("#fruitGrid").innerHTML=arr.map(f=>`<article class="fruit-card"><div class="fruit-top"><span class="fruit-icon">${f.icon}</span><span class="rarity">${f.rarity}</span></div><h3>${f.name}</h3><p>${lang==="fr"?f.descFr:f.descEn}</p><span class="type-tag">${f.type}</span></article>`).join("")||`<p>${lang==="fr"?"Aucun fruit trouvé.":"No fruit found."}</p>`;
 $("#fruitCount").textContent=fruits.length;
}
function renderValues(){
 $("#valueRows").innerHTML=fruits.map(f=>`<tr><td>${f.icon} <b>${f.name}</b></td><td><span class="rarity-dot"></span>${f.rarity}</td><td>${money(f.regularValue)}</td><td>${money(f.permValue)}</td><td>${f.demand==null?t("noDemand"):f.demand+"/10"}</td><td class="muted-cell">${f.updated||t("noValue")}</td></tr>`).join("");
}
function fillSelects(){const opts=fruits.map(f=>`<option value="${f.id}">${f.icon} ${f.name}</option>`).join("");$("#giveFruit").innerHTML=opts;$("#getFruit").innerHTML=opts;}
function renderSide(side){
 const arr=side==="give"?give:get, target=side==="give"?"#giveList":"#getList";
 $(target).innerHTML=arr.map((id,i)=>{const f=fruits.find(x=>x.id===id);return `<li><span>${f.icon} ${f.name} <small>(${money(f.regularValue)})</small></span><button class="remove" data-side="${side}" data-index="${i}" aria-label="${t("remove")}">×</button></li>`}).join("");
}
function totals(){
 const sum=arr=>arr.reduce((s,id)=>{const f=fruits.find(x=>x.id===id);return s+(f.regularValue==null?0:Number(f.regularValue))},0);
 const known=arr=>arr.every(id=>fruits.find(x=>x.id===id).regularValue!=null);
 const a=sum(give),b=sum(get);
 $("#giveTotal").textContent=give.length&&known(give)?money(a):"—";
 $("#getTotal").textContent=get.length&&known(get)?money(b):"—";
 const result=$("#tradeResult");
 if(!give.length&&!get.length){result.innerHTML=`<b>${t("tradeResultTitle")}</b><p>${t("tradeEmpty")}</p>`;return}
 if(!give.length||!get.length||!known(give)||!known(get)){result.innerHTML=`<b>${t("tradeResultTitle")}</b><p>${t("incomplete")}</p>`;return}
 const delta=b-a, ratio=a===0?0:Math.abs(delta)/a;
 const label=ratio<.05?t("fair"):delta>0?t("win"):t("loss");
 result.innerHTML=`<b>${t("tradeResultTitle")} : <span style="color:${label===t("win")?"#57dfa5":label===t("loss")?"#fa7fbb":"#ffd45e"}">${label}</span></b><p>${t("youGive")} : ${money(a)} · ${t("youGet")} : ${money(b)} · ${delta>0?"+":""}${money(delta)}</p>`;
}
function renderWiki(){$("#wikiGrid").innerHTML=window.WIKI_CATEGORIES.map(c=>`<article class="wiki-card"><span>${c.icon}</span><h3>${lang==="fr"?c.fr:c.en}</h3><p>${lang==="fr"?c.descFr:c.descEn}</p></article>`).join("")}
function translate(){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(words[lang][key])el.textContent=words[lang][key]});
 $("#fruitSearch").placeholder=t("search");$("#langBtn").textContent=lang==="fr"?"EN":"FR";
 renderFruits();renderValues();renderWiki();renderSide("give");renderSide("get");totals();
}
$("#langBtn").addEventListener("click",()=>{lang=lang==="fr"?"en":"fr";translate()});
$("#fruitSearch").addEventListener("input",renderFruits);
$("#rarityFilters").addEventListener("click",e=>{const b=e.target.closest("button[data-rarity]");if(!b)return;rarity=b.dataset.rarity;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderFruits()});
$("#addGive").addEventListener("click",()=>{give.push($("#giveFruit").value);renderSide("give");totals()});
$("#addGet").addEventListener("click",()=>{get.push($("#getFruit").value);renderSide("get");totals()});
document.addEventListener("click",e=>{const b=e.target.closest(".remove");if(!b)return;const arr=b.dataset.side==="give"?give:get;arr.splice(Number(b.dataset.index),1);renderSide(b.dataset.side);totals()});
$("#resetTrade").addEventListener("click",()=>{give=[];get=[];renderSide("give");renderSide("get");totals()});
$("#year").textContent=new Date().getFullYear();
fillSelects();translate();