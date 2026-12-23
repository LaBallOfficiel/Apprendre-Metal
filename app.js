const $=s=>document.querySelector(s), page=$('#page');
const lire=k=>{try{return localStorage.getItem(k)}catch{return null}};
const garder=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=lire('lang')||'fr', filtre='';
document.body.classList.toggle('clair',lire('theme')==='clair');

const UI={
fr:{origines:'Les origines',genres:'Les genres',ecoute:'Écouter',accroche:'D’où vient le Metal, ce qui le compose, et comment il sonne.',debut:'Commencer par les origines',frise:'Les grandes étapes',video:'Comprendre en vidéo',tous:'Tous',riche:'Un genre très riche',suite:'Question suivante',voir:'Voir mon résultat',rejouer:'Recommencer',score:'Ton score',as:'Bravo, tu es un as du Metal !',encore:'Relis les pages et retente ta chance.',bon:'Bonne réponse.',faux:'Raté.',manque:'Ajoute le fichier',pied:'Apprendre le Metal, un site pour découvrir le genre.',clair:'Thème clair',sombre:'Thème sombre'},
en:{origines:'Origins',genres:'Genres',ecoute:'Listen',accroche:'Where Metal comes from, what it is made of, and how it sounds.',debut:'Start with the origins',frise:'Key milestones',video:'Understand in video',tous:'All',riche:'A very rich genre',suite:'Next question',voir:'See my result',rejouer:'Start again',score:'Your score',as:'Well done, you are a Metal ace!',encore:'Read the pages again and have another go.',bon:'Correct.',faux:'Wrong.',manque:'Add the file',pied:'Learn Metal, a website to discover the genre.',clair:'Light theme',sombre:'Dark theme'}};

const FRISE=[['1968–1970','Black Sabbath pose les fondations.','Black Sabbath lays the foundations.'],
['1975–1979','Judas Priest durcit et « métallise » le son.','Judas Priest makes the sound harder and more metallic.'],
['1979–1983','NWOBHM : Iron Maiden, Saxon.','NWOBHM: Iron Maiden, Saxon.'],
['1983–1990','Thrash, puis death metal.','Thrash, then death metal.'],
['1990–2000','Black metal norvégien, metal symphonique, nu metal.','Norwegian black metal, symphonic metal, nu metal.'],
['2000+','Essor du metalcore.','Rise of metalcore.']];

// [groupe, genre, image, son, titre] : même ordre que les textes
const G=[['Black Sabbath','Heavy','BlackSabbath','BlackSabbathParanoid','Paranoid'],
['Deep Purple','Hard rock','DeepPurple','SmokeOnTheWater','Smoke on the Water'],
['Judas Priest','Heavy','JudasPriest','BreakingTheLaw','Breaking the Law'],
['Iron Maiden','Heavy','IronMaiden','TheNumberOfTheBeast','The Number of the Beast'],
['Linkin Park','Nu metal','LinkinPark','TwoFaced','Two Faced'],
['Slipknot','Nu metal','Slipknot','Duality','Duality'],
['Bullet for My Valentine','Metalcore','BFMV','TearsDontFall','Tears Don’t Fall'],
['Metallica','Thrash','Metallica','MasterOfPuppets','Master of Puppets'],
['Death','Death','Death','Symbolic','Symbolic'],
['Mayhem','Black','Mayhem','FreezingMoon','Freezing Moon'],
['Nightwish','Symphonique','Nightwish','Nemo','Nemo']];

// [question fr, question en, réponses, index de la bonne]
const Q=[['Quel groupe est le père fondateur du Metal ?','Which band founded Metal?',['Deep Purple','Black Sabbath','Judas Priest','Iron Maiden'],1],
['Quand sort le premier album de Black Sabbath ?','When was Black Sabbath’s first album released?',['1965','1970','1976','1981'],1],
['Qui est le guitariste de Black Sabbath ?','Who is Black Sabbath’s guitarist?',['Tony Iommi','Ritchie Blackmore','Kirk Hammett','Dave Murray'],0],
['Que signifie le B de NWOBHM ?','What does the B in NWOBHM stand for?',['Black','Brutal','British','Blues'],2],
['Quel groupe joue « Master of Puppets » ?','Who plays “Master of Puppets”?',['Slipknot','Megadeth','Metallica','Mayhem'],2],
['Quel genre mélange metal et hardcore punk ?','Which genre blends metal and hardcore punk?',['Metalcore','Power metal','Black metal','Doom metal'],0],
['Les voix gutturales sont typiques du…','Guttural vocals are typical of…',['Power metal','Death metal','Heavy metal','Glam metal'],1],
['Quel groupe représente le metal symphonique ?','Which band represents symphonic metal?',['Nightwish','Death','Saxon','Linkin Park'],0]];

const paras=a=>a.map(p=>`<p>${p}</p>`).join('');
const vues={
accueil:(t,u)=>`<section class="hero"><h1>${lang==='fr'?'Apprendre le Metal':'Learn Metal'}</h1><p>${u.accroche}</p><a class="btn" href="#origines">${u.debut}</a></section>`,
origines:(t,u)=>`<h2>${u.origines}</h2><div class="texte">${paras(t.origins)}</div>
<h2>${u.frise}</h2><ol class="frise">${FRISE.map(f=>`<li><b>${f[0]}</b>${f[lang==='fr'?1:2]}</li>`).join('')}</ol>
<h2>${u.video}</h2><p class="texte">${t.video}</p><iframe class="video" src="https://www.youtube.com/embed/-TbIr8R-oRE" title="${u.video}" allow="encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
<p><a class="btn" href="#genres">${u.genres}</a></p>`,
genres:(t,u)=>`<h2>${u.riche}</h2><div class="texte">${paras(t.genres)}</div><a class="btn" href="#ecoute">${u.ecoute}</a>`,
ecoute:(t,u)=>`<h2>${u.ecoute}</h2><div class="filtres">${['',...new Set(G.map(g=>g[1]))].map(f=>`<button data-f="${f}" class="${f===filtre?'actif':''}">${f||u.tous}</button>`).join('')}</div>
<div>${G.map((g,i)=>[g,i]).filter(([g])=>!filtre||g[1]===filtre).map(([g,i])=>`<article class="groupe"><div class="photo"><img src="img/${g[2]}.jpg" alt="${g[0]}" loading="lazy"></div><div><h3>${g[0]}</h3><strong>${g[1]}</strong><p>${t.bands[i]}</p><p>${g[4]}</p><audio controls preload="none" src="Son/${g[3]}.mp3"></audio></div></article>`).join('')}</div>
<p><a class="btn" href="#quiz">Quiz</a></p>`,
quiz:()=>'<h2>Quiz</h2><div id="zone"></div>'};

function quiz(){
 let n=0,score=0; const u=UI[lang], z=$('#zone');
 (function poser(){
  if(n===Q.length){z.innerHTML=`<h3>${u.score} : ${score}/${Q.length}</h3><p>${score>=7?u.as:u.encore}</p><button id="re">${u.rejouer}</button>`;$('#re').onclick=quiz;return}
  const q=Q[n];
  z.innerHTML=`<p>${n+1} / ${Q.length}</p><h3>${q[lang==='fr'?0:1]}</h3><div class="choix">${q[2].map(r=>`<button>${r}</button>`).join('')}</div><p id="retour" aria-live="polite"></p>`;
  const b=[...z.querySelectorAll('.choix button')];
  b.forEach((x,i)=>x.onclick=()=>{
   b.forEach(y=>y.disabled=true); b[q[3]].classList.add('bon');
   if(i===q[3])score++; else x.classList.add('faux');
   $('#retour').textContent=i===q[3]?u.bon:u.faux;
   const s=document.createElement('button'); s.textContent=++n===Q.length?u.voir:u.suite; s.onclick=poser; z.append(s);
  });
 })();
}

function afficher(){
 const nom=location.hash.slice(1), v=vues[nom]?nom:'accueil', u=UI[lang];
 document.documentElement.lang=lang;
 page.innerHTML=vues[v](TEXTES[lang],u);
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=u[e.dataset.i]);
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('actif',a.hash==='#'+v));
 $('#lang').textContent=lang==='fr'?'English':'Français';
 $('#theme').textContent=document.body.classList.contains('clair')?u.sombre:u.clair;
 page.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filtre=b.dataset.f;afficher()});
 page.querySelectorAll('.photo img').forEach(i=>i.onerror=()=>i.replaceWith(`${u.manque} ${i.getAttribute('src')}`));
 if(v==='quiz')quiz();
}
$('#lang').onclick=()=>{lang=lang==='fr'?'en':'fr';garder('lang',lang);afficher()};
$('#theme').onclick=()=>{garder('theme',document.body.classList.toggle('clair')?'clair':'sombre');afficher()};
// un seul morceau à la fois
document.addEventListener('play',e=>document.querySelectorAll('audio').forEach(a=>a!==e.target&&a.pause()),true);
addEventListener('hashchange',()=>{afficher();scrollTo(0,0)});
afficher();
