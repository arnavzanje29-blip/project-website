const PASSWORD='221010';
const gate=document.getElementById('gate'),site=document.getElementById('site'),form=document.getElementById('password-form'),input=document.getElementById('password'),feedback=document.getElementById('password-message');
let soundsOn=false,audioContext=null;
function playTone(kind='tap'){
 if(!soundsOn)return;
 try{
  const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;
  audioContext=audioContext||new Ctx();if(audioContext.state==='suspended')audioContext.resume();
  const notes={tap:[660,880],page:[523,659],reveal:[587,784,988],photo:[740,988]}[kind]||[660,880];
  const now=audioContext.currentTime,osc=audioContext.createOscillator(),gain=audioContext.createGain();
  osc.type='sine';osc.frequency.setValueAtTime(notes[0],now);
  if(notes[1])osc.frequency.exponentialRampToValueAtTime(notes[1],now+.12);
  gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.035,now+.02);gain.gain.exponentialRampToValueAtTime(.0001,now+.28);
  osc.connect(gain);gain.connect(audioContext.destination);osc.start(now);osc.stop(now+.3);
 }catch(e){}
}
form.addEventListener('submit',e=>{
 e.preventDefault();
 if(input.value===PASSWORD){feedback.textContent='A little door is opening… ♡';gate.classList.add('hidden');site.classList.remove('hidden');document.body.classList.add('unlocked');window.scrollTo(0,0);playTone('reveal');}
 else{feedback.textContent='Not quite, try that little secret again ♡';input.value='';input.focus();}
});
function showPage(name){
 const target=document.getElementById('page-'+name);if(!target)return;
 document.querySelectorAll('.page').forEach(p=>{const active=p===target;p.classList.toggle('active-page',active);p.hidden=!active;});
 document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===name));
 document.getElementById('mobile-nav').classList.add('hidden');
 document.getElementById('menu-toggle').setAttribute('aria-expanded','false');
 window.scrollTo({top:0,behavior:'smooth'});playTone('page');
}
document.querySelectorAll('[data-page]').forEach(el=>el.addEventListener('click',()=>showPage(el.dataset.page)));
document.getElementById('menu-toggle').addEventListener('click',()=>{
 const nav=document.getElementById('mobile-nav');nav.classList.toggle('hidden');
 document.getElementById('menu-toggle').setAttribute('aria-expanded',String(!nav.classList.contains('hidden')));
});
const soundButton=document.getElementById('sound-toggle');
soundButton.addEventListener('click',()=>{
 soundsOn=!soundsOn;soundButton.setAttribute('aria-pressed',String(soundsOn));
 soundButton.textContent=soundsOn?'♫ Sounds on':'♫ Sounds off';
 soundButton.setAttribute('aria-label',soundsOn?'Turn gentle sound effects off':'Turn gentle sound effects on');
 if(soundsOn)playTone('tap');
});
const lightbox=document.getElementById('lightbox'),lbImg=document.getElementById('lightbox-image'),lbCaption=document.getElementById('lightbox-caption');
document.querySelectorAll('.polaroid img').forEach(img=>img.addEventListener('click',()=>{
 lbImg.src=img.src;lbImg.alt=img.alt;lbCaption.textContent=img.parentElement.querySelector('figcaption')?.textContent||'';
 lightbox.classList.remove('hidden');playTone('photo');
}));
function closeLightbox(){lightbox.classList.add('hidden');lbImg.src='';}
document.getElementById('lightbox-close').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
document.getElementById('reveal-shared').addEventListener('click',()=>{
 document.getElementById('shared-teaser').classList.add('hidden');
 document.getElementById('shared-photos').classList.remove('hidden');playTone('reveal');
});
document.querySelectorAll('.page').forEach(p=>{const home=p.id==='page-home';p.hidden=!home;p.classList.toggle('active-page',home);});
