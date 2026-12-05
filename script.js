// Banda sonora del álbum: cada página sugiere una canción y el usuario conserva el control.
const tracks={
  dark_red:{title:'Dark Red',artist:'Steve Lacy',file:'steve-lacy-dark-red.mp3'},
  ari_moonlight:{title:'Moonlight',artist:'Ariana Grande',file:'ariana-grande-moonlight.mp3'},
  ari_pov:{title:'pov',artist:'Ariana Grande',file:'ariana-grande-pov.mp3'},
  ari_imperfect:{title:'imperfect for you',artist:'Ariana Grande',file:'ariana-grande-imperfect-for-you.mp3'},
  pp_attracted:{title:'Attracted to You',artist:'PinkPantheress',file:'pinkpantheress-attracted-to-you.mp3'},
  pp_complete:{title:'Feel Complete',artist:'PinkPantheress',file:'pinkpantheress-feel-complete.mp3'},
  pp_nice:{title:'Nice to Meet You',artist:'PinkPantheress',file:'pinkpantheress-nice-to-meet-you.mp3'}
};
const currentPage=location.pathname.split('/').pop()||'index.html';
const pageTrack={ 'index.html':'dark_red','galeria.html':'ari_pov','favoritas.html':'ari_moonlight','momentos.html':'pp_attracted','cartitas.html':'ari_imperfect','deseos.html':'pp_complete','rinconcito.html':'pp_nice' };
function musicGet(key){try{return localStorage.getItem(key)}catch{return null}}
function musicSet(key,value){try{localStorage.setItem(key,value)}catch{}}
const loveSong=document.querySelector('.love-song');
const musicToggle=document.querySelector('.music-toggle');
const musicIcon=document.querySelector('.music-icon');
const musicStatus=document.querySelector('.music-status');
const musicVolume=document.querySelector('.music-volume');
const musicPicker=document.querySelector('.music-picker');
const musicTitle=document.querySelector('.music-title');
const musicArtist=document.querySelector('.music-artist');
const musicPlayerLabel=document.querySelector('.music-meta span');
let activeTrack=pageTrack[currentPage]||'dark_red';
function updateMusicUI(){if(!loveSong||!musicToggle)return;const playing=!loveSong.paused;musicToggle.setAttribute('aria-pressed',String(playing));musicToggle.setAttribute('aria-label',playing?'Pausar música':'Reproducir música');if(musicIcon)musicIcon.textContent=playing?'Ⅱ':'▶';if(musicStatus)musicStatus.textContent=playing?'sonando para ti ♡':'toca para escuchar ♡'}
function setTrack(key){const track=tracks[key];if(!track||!loveSong)return false;activeTrack=key;loveSong.src=`assets/audio/${track.file}`;loveSong.load();if(musicPicker)musicPicker.value=key;if(musicTitle)musicTitle.textContent=track.title;if(musicArtist)musicArtist.textContent=track.artist;if(musicPlayerLabel)musicPlayerLabel.textContent=key==='dark_red'?'nuestra canción que nos une ♡':'una canción para Amor';musicSet('amorMusicTrack',key);return true}
async function playTrack(key=activeTrack){if(!loveSong||!setTrack(key))return;try{await loveSong.play();musicSet('amorMusicPlaying','true');updateMusicUI()}catch{if(musicStatus)musicStatus.textContent='toca otra vez para escuchar ♡';updateMusicUI()}}
if(loveSong&&musicToggle){
  const savedVolume=musicGet('amorMusicVolume');loveSong.volume=savedVolume===null?0.24:Number(savedVolume);if(musicVolume)musicVolume.value=String(loveSong.volume);
  setTrack(pageTrack[currentPage]||'dark_red');
  musicToggle.addEventListener('click',()=>{if(loveSong.paused)playTrack(activeTrack);else{loveSong.pause();musicSet('amorMusicPlaying','false');updateMusicUI()}});
  musicPicker?.addEventListener('change',()=>playTrack(musicPicker.value));
  musicVolume?.addEventListener('input',()=>{loveSong.volume=Number(musicVolume.value);musicSet('amorMusicVolume',musicVolume.value)});
  loveSong.addEventListener('play',updateMusicUI);loveSong.addEventListener('pause',updateMusicUI);
  loveSong.addEventListener('error',()=>{if(musicStatus)musicStatus.textContent='no pude abrir esta pista ♡'});
  if(musicGet('amorMusicPlaying')==='true')playTrack(activeTrack);
  updateMusicUI();
}
const start = new Date(2025, 7, 8, 0, 0, 0); // 8 de agosto; cambia el año si comenzaron en otro.
const parts = {days: document.querySelector('[data-unit="days"]'), hours: document.querySelector('[data-unit="hours"]'), minutes: document.querySelector('[data-unit="minutes"]')};
function updateCounter(){if(!parts.days)return;const elapsed=Math.max(0,Date.now()-start.getTime());const totalMinutes=Math.floor(elapsed/60000);parts.days.textContent=Math.floor(totalMinutes/1440).toLocaleString('es-CO');parts.hours.textContent=String(Math.floor(totalMinutes/60)%24).padStart(2,'0');parts.minutes.textContent=String(totalMinutes%60).padStart(2,'0')}
updateCounter();setInterval(updateCounter,30000);
const progressBar=document.getElementById('scrollProgress');
function updateScrollProgress(){if(!progressBar)return;const distance=document.documentElement.scrollHeight-innerHeight;progressBar.style.width=`${distance>0?scrollY/distance*100:0}%`}
addEventListener('scroll',updateScrollProgress,{passive:true});addEventListener('resize',updateScrollProgress);updateScrollProgress();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Cortina breve al abrir una página; las secciones usan el revelado ligero de .reveal.
const motionReduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!motionReduced){
  const entrance=document.createElement('div');
  entrance.className='page-entrance';
  entrance.setAttribute('aria-hidden','true');
  entrance.innerHTML='<span class="entrance-panel entrance-panel-left"></span><span class="entrance-panel entrance-panel-right"></span><span class="entrance-mark">♡</span>';
  document.body.append(entrance);
  setTimeout(()=>entrance.remove(),800);
}
// Carga las fotos sin reemplazar sus pies de foto ni su marco.
document.querySelectorAll('[data-photo]').forEach(frame=>{
  const img=document.createElement('img');
  img.src=frame.dataset.photo;
  img.alt='Foto de mi amor';
  img.className='loaded-photo';
  img.decoding='async';
  img.onload=()=>frame.classList.add('photo-ready');
  img.onerror=()=>img.remove();
  frame.prepend(img);
  frame.querySelectorAll('.placeholder-mark').forEach(mark=>mark.remove());
});

// Muestra seis fotos por página para que el álbum se disfrute con calma.
const galleryItems=[...document.querySelectorAll('.gallery-item')];
const galleryPage=document.getElementById('galleryPage');
const galleryPrev=document.getElementById('galleryPrev');
const galleryNext=document.getElementById('galleryNext');
const pageSize=6;
const pageCount=Math.ceil(galleryItems.length/pageSize);
let galleryIndex=0;
function renderGallery(){
  galleryItems.forEach((item,index)=>{
    const visible=Math.floor(index/pageSize)===galleryIndex;
    item.hidden=!visible;
    item.classList.toggle('visible',visible);
  });
  if(galleryPage) galleryPage.textContent=`${galleryIndex+1} / ${pageCount}`;
  if(galleryPrev) galleryPrev.disabled=galleryIndex===0;
  if(galleryNext) galleryNext.disabled=galleryIndex>=pageCount-1;
}
galleryPrev?.addEventListener('click',()=>{if(galleryIndex>0){galleryIndex--;renderGallery()}});
galleryNext?.addEventListener('click',()=>{if(galleryIndex<pageCount-1){galleryIndex++;renderGallery()}});
renderGallery();

// Tres cartitas para elegir según el momento.
const notes=[
  {label:'01 · lo que me encanta de ti',text:'Amor, ojalá pudieras verte un ratito con mis ojos. Te veo y pienso: qué suerte la mía de tenerte en mi vida. Así de fácil, así de mucho te amo.',sign:'Tu enamorado, siempre.'},
  {label:'02 · para tus veinte, amor',text:'Quiero que tus veinte vengan llenitos de cosas bonitas, risas, sueños cumplidos y muchas razones para sentirte orgullosa de ti. Te mereces todo lo lindo, mi amor.',sign:'Feliz cumple, te amo.'},
  {label:'03 · cuando me extrañes, amor',text:'Ven acá, amor: aunque hoy sean por pantalla, aquí van todos mis besitos y un abrazo enorme. Te pienso, te extraño y te amo. Ya llegará nuestro día, sin apuro.',sign:'Siempre tuyo.'}
];
const letterNote=document.getElementById('letterNote');
document.querySelectorAll('.letter-tab').forEach(tab=>tab.addEventListener('click',()=>{
  const note=notes[Number(tab.dataset.note)];
  if(!note||!letterNote)return;
  document.querySelectorAll('.letter-tab').forEach(button=>{const active=button===tab;button.classList.toggle('active',active);button.setAttribute('aria-selected',String(active))});
  letterNote.classList.remove('note-enter');
  void letterNote.offsetWidth;
  letterNote.innerHTML=`<p class="note-label">${note.label}</p><p class="letter-copy">${note.text}</p><p class="letter-sign">${note.sign} <span>♡</span></p>`;
  letterNote.classList.add('note-enter');
}));



// Una razón diferente en cada toque, dedicada a celebrar quién eres.
const reasonText=document.getElementById('reasonText');
const reasonCount=document.getElementById('reasonCount');
const reasonButton=document.getElementById('reasonButton');
const reasons=[
  'Porque no hay nadie como tú, amor, y eso me tiene loquito por ti.',
  'Porque tu sonrisa, mi corazón, es de mis cosas favoritas en el mundo.',
  'Porque eres tú, amor. Así de fácil: te amo tal y como eres.',
  'Porque esos ojitos tuyos me dejan enamorado cada vez que te veo.',
  'Porque ni los kilómetros pueden con todo este amor que te tengo.',
  'Porque tus sueños son importantes para mí, amor, y siempre voy a apoyarte.',
  'Porque ojalá pudieras verte con mis ojos, mi amor: eres demasiado especial.',
  'Porque escucharte contarme cualquier cosita ya me alegra el día.',
  'Porque una partida contigo, amor, se me convierte en mi plan favorito.',
  'Porque Roblox contigo tiene otro sabor, mi corazón.',
  'Porque en Minecraft todavía nos esperan mil aventuras, amor.',
  'Porque tu manera de ser me enamora más cada día.',
  'Porque cada cosa que logras merece que yo te presuma y celebre, amor.',
  'Porque todavía no me creo la suerte de que una chica tan hermosa sea mi novia.',
  'Porque aunque estés lejos, siempre encuentro cómo mandarte un te amo, amor.',
  'Porque tus veinte se merecen todos mis besos, mi corazón.',
  'Porque me ilusiona todo lo que nos falta vivir y ese abrazo que te debo.',
  'Porque eres tú, amor. Mi chica hermosa, mi corazón y la persona que más adoro.',
  'Porque todos los días encuentro una razón nueva para adorarte.',
  'Porque te amo hoy, mañana y en todas las versiones de nuestro futuro.'
];
let previousReason=-1;
reasonButton?.addEventListener('click',()=>{
  if(!reasonText)return;
  let next=Math.floor(Math.random()*reasons.length);
  if(reasons.length>1)while(next===previousReason)next=Math.floor(Math.random()*reasons.length);
  previousReason=next;
  reasonText.classList.remove('reason-pop');void reasonText.offsetWidth;
  reasonText.textContent=reasons[next];reasonText.classList.add('reason-pop');
  if(reasonCount)reasonCount.textContent=`razón ${next+1} de 20, amor · y podría seguir toda la vida ♡`;
});

// Pequeños destellos al tocar controles; el botón de besitos deja una lluvia más grande.
function sprinkle(x,y,count=4,motif=null){
  const symbols=motif||['♡','✧','·','♥'];
  for(let i=0;i<count;i++){
    const spark=document.createElement('span');spark.className='floating-heart';spark.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    spark.style.left=`${x+(Math.random()-.5)*68}px`;spark.style.top=`${y+(Math.random()-.5)*22}px`;
    spark.style.setProperty('--drift',`${(Math.random()-.5)*82}px`);spark.style.setProperty('--spin',`${(Math.random()-.5)*55}deg`);
    document.body.append(spark);setTimeout(()=>spark.remove(),1450);
  }
}
document.addEventListener('click',event=>{
  const target=event.target.closest('button, .chapter-card, .favorite-promo-card');
  if(!target)return;
  const rect=target.getBoundingClientRect();
  const topic=target.matches('.chapter-card, .favorite-promo-card')?target.querySelector('.chapter-icon')?.textContent?.trim():null;
  const motif=topic==='✉'?['✉','♡','✧']:topic==='▧'?['▧','♡','✧']:topic==='✧'?['✧','♥','·']:null;
  sprinkle(event.clientX||rect.left+rect.width/2,event.clientY||rect.top+rect.height/2,target.matches('.love-burst')?16:5,motif);
});

// Las fotos del álbum se abren grandes al tocarlas; las capturas ya tienen su visor propio.
const portraitViewer=document.createElement('dialog');
portraitViewer.className='memory-lightbox portrait-lightbox';
portraitViewer.setAttribute('aria-label','Foto de Amor ampliada');
portraitViewer.innerHTML='<form method="dialog"><button class="lightbox-close" aria-label="Cerrar">×</button></form><img alt=""><p></p>';
document.body.append(portraitViewer);
const portraitViewerImage=portraitViewer.querySelector('img');
const portraitViewerCaption=portraitViewer.querySelector('p');
document.addEventListener('click',event=>{
  const image=event.target.closest('.gallery-item img, .favorite-slide img, .hero-portrait img');
  if(!image||!portraitViewer.showModal)return;
  event.preventDefault();
  portraitViewerImage.src=image.currentSrc||image.src;
  portraitViewerImage.alt=image.alt||'Foto de Amor';
  portraitViewerCaption.textContent=image.closest('figure')?.querySelector('figcaption')?.textContent||'Mi amor, te adoro ♡';
  portraitViewer.showModal();
});
portraitViewer.addEventListener('click',event=>{if(event.target===portraitViewer)portraitViewer.close()});

// Un abrazo escrito y sobres pequeños para abrir cuando Amor quiera.
const comfortTitle=document.getElementById('comfortTitle');
const comfortMessage=document.getElementById('comfortMessage');
const comfortButton=document.getElementById('comfortButton');
const comfortNotes=[
  ['Amor, te tengo aquí.','Respira un poquito, mi corazón. No tienes que poder con todo tú sola. Te amo, confío en ti y aquí me tienes, para escucharte y acompañarte como pueda.'],
  ['Ven acá, mi vida.','Te mando un abrazo apretadito, de esos que dicen “aquí estoy” sin tener que explicar nada. Te adoro, amor, y puedes contar conmigo.'],
  ['Estoy orgulloso de ti, amor.','Mira todo lo que has podido con tu corazón tan lindo. Si hoy estás cansada, descansa; yo sigo aquí, queriéndote y creyendo en ti.'],
  ['Te amo muchísimo, mi corazón.','Ojalá pudiera aparecer con algo rico y darte un besito. Mientras llega ese día, te mando todo mi cariño por aquí. No estás sola, amor.'],
  ['Tú también mereces apapacho.','No tienes que ganarte mi amor ni estar siempre de buenas. Te amo siendo tú, en cualquier día y con cualquier ánimo.']
];
let comfortIndex=0;
comfortButton?.addEventListener('click',()=>{
  comfortIndex=(comfortIndex+1)%comfortNotes.length;
  if(comfortTitle)comfortTitle.textContent=comfortNotes[comfortIndex][0];
  if(comfortMessage){comfortMessage.textContent=comfortNotes[comfortIndex][1];comfortMessage.classList.remove('reason-pop');void comfortMessage.offsetWidth;comfortMessage.classList.add('reason-pop')}
});
document.querySelectorAll('.envelope-button').forEach(button=>button.addEventListener('click',()=>{
  const message=document.getElementById('envelopeMessage');if(!message)return;
  message.textContent=button.dataset.note||'';message.classList.remove('note-enter');void message.offsetWidth;message.classList.add('note-enter');
}));

// Cada página propone una pista local; se puede cambiar desde el reproductor.
const songContextData={
  'galeria.html':['Ariana Grande','pov','Para que recuerdes que ojalá pudieras verte un ratito con mis ojos.','ari_pov'],
  'favoritas.html':['Ariana Grande','Moonlight','Una canción suave para mirarte con calma, amor.','ari_moonlight'],
  'momentos.html':['PinkPantheress','Attracted to You','Porque cada partida contigo me vuelve a enamorar un poquito.','pp_attracted'],
  'cartitas.html':['Ariana Grande','imperfect for you','Para decirte que te amo con todo eso que te hace ser tú.','ari_imperfect'],
  'deseos.html':['PinkPantheress','Feel Complete','Para acompañar ese sueño de por fin darte un abrazo.','pp_complete'],
  'rinconcito.html':['PinkPantheress','Nice to Meet You','Una canción coqueta para sacarte una sonrisita, mi corazón.','pp_nice']
};
const songContext=document.querySelector('.song-context');
const songPick=songContextData[currentPage];
if(songContext&&songPick){songContext.innerHTML=`<span>una canción para este rinconcito ♡</span><strong>${songPick[0]} · ${songPick[1]}</strong><p>${songPick[2]}</p><button class="context-play" type="button" data-play-track="${songPick[3]}">poner esta canción ♡</button><a class="all-songs-link" href="index.html#canciones">ver mis seis dedicatorias</a>`}
document.querySelectorAll('[data-play-track]').forEach(button=>button.addEventListener('click',()=>playTrack(button.dataset.playTrack)));

document.querySelectorAll('.song-tab').forEach(tab=>tab.addEventListener('click',()=>{
  const artist=tab.dataset.songFilter;
  document.querySelectorAll('.song-tab').forEach(button=>{const active=button===tab;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});
  document.querySelectorAll('.song-card').forEach(card=>{card.hidden=card.dataset.songArtist!==artist;card.classList.toggle('visible',!card.hidden)});
}));

document.querySelectorAll('.topbar nav a').forEach(link=>{const target=(link.getAttribute('href')||'').split('#')[0];if(target===currentPage)link.setAttribute('aria-current','page')});


// Pase de fotos de la mini colección dedicada a Amor.
const favoriteSlides=[...document.querySelectorAll('.favorite-slide')];
const favoritePage=document.getElementById('favoritePage');
const favoritePrev=document.getElementById('favoritePrev');
const favoriteNext=document.getElementById('favoriteNext');
let favoriteIndex=0;
function renderFavorites(){
  favoriteSlides.forEach((slide,index)=>{slide.hidden=index!==favoriteIndex;slide.classList.toggle('favorite-enter',index===favoriteIndex)});
  if(favoritePage)favoritePage.textContent=`${favoriteIndex+1} / ${favoriteSlides.length}`;
  if(favoritePrev)favoritePrev.disabled=favoriteIndex===0;
  if(favoriteNext)favoriteNext.disabled=favoriteIndex===favoriteSlides.length-1;
}
favoritePrev?.addEventListener('click',()=>{if(favoriteIndex>0){favoriteIndex--;renderFavorites()}});
favoriteNext?.addEventListener('click',()=>{if(favoriteIndex<favoriteSlides.length-1){favoriteIndex++;renderFavorites()}});
renderFavorites();


// Filtros para que las capturas sean fáciles de recorrer.
const memoryCards=[...document.querySelectorAll('.memory-card')];
document.querySelectorAll('.memory-filter').forEach(filter=>filter.addEventListener('click',()=>{
  const category=filter.dataset.filter;
  document.querySelectorAll('.memory-filter').forEach(button=>{const active=button===filter;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});
  memoryCards.forEach(card=>{card.hidden=category!=='all'&&card.dataset.category!==category});
}));

// Ampliar cada captura conserva la imagen completa y su pie de foto.
const memoryLightbox=document.getElementById('memoryLightbox');
const lightboxImage=document.getElementById('lightboxImage');
const lightboxCaption=document.getElementById('lightboxCaption');
let lastMemoryOpener=null;
document.querySelectorAll('.shot-open').forEach(button=>button.addEventListener('click',()=>{
  if(!memoryLightbox||!lightboxImage)return;
  lastMemoryOpener=button;
  lightboxImage.src=button.dataset.src;
  lightboxImage.alt=button.querySelector('img')?.alt||'Captura de un juego';
  if(lightboxCaption)lightboxCaption.textContent=button.dataset.caption||'';
  memoryLightbox.showModal();
}));
if(memoryLightbox){
  memoryLightbox.addEventListener('click',event=>{if(event.target===memoryLightbox)memoryLightbox.close()});
  memoryLightbox.addEventListener('close',()=>lastMemoryOpener?.focus());
}
