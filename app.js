const APP_VERSION = '0.6.0-basketball.9';
const ART = {
  elevatorShell:`<svg viewBox="0 0 320 420" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="m" x1="0" x2="1"><stop offset="0" stop-color="#9ea8af"/><stop offset=".5" stop-color="#e9edef"/><stop offset="1" stop-color="#8f98a0"/></linearGradient></defs><rect x="22" y="20" width="276" height="380" rx="18" fill="#bfc7ce" stroke="#6d767d" stroke-width="10"/><rect x="60" y="68" width="180" height="250" fill="#6a737a" stroke="#4e565d" stroke-width="6"/><rect x="245" y="130" width="28" height="74" rx="8" fill="#2b2f33"/><circle cx="259" cy="147" r="8" fill="#7ee37e"/><polygon points="259,166 251,178 267,178" fill="#f7d049"/><polygon points="259,194 251,182 267,182" fill="#f7d049"/><rect x="126" y="30" width="66" height="24" rx="6" fill="#111"/><text x="159" y="48" text-anchor="middle" font-size="18" font-family="monospace" fill="#ff5e47">L</text><text x="159" y="362" text-anchor="middle" font-size="28" font-family="Arial" fill="#39454d" font-weight="700">ELEVATOR</text></svg>`,
  nickel:`<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g1" cx="35%" cy="30%"><stop offset="0%" stop-color="#fff"/><stop offset="55%" stop-color="#e1e6eb"/><stop offset="100%" stop-color="#aab3bc"/></radialGradient></defs><circle cx="80" cy="80" r="72" fill="url(#g1)" stroke="#85909a" stroke-width="5"/><circle cx="80" cy="80" r="58" fill="none" stroke="#f6f8fa" stroke-width="4"/><text x="80" y="88" text-anchor="middle" font-size="34" font-family="Arial" fill="#5d6770" font-weight="700">5¢</text></svg>`,
  dime:`<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g2" cx="35%" cy="30%"><stop offset="0%" stop-color="#fff"/><stop offset="55%" stop-color="#dfe5ea"/><stop offset="100%" stop-color="#a8b1b9"/></radialGradient></defs><circle cx="80" cy="80" r="70" fill="url(#g2)" stroke="#87929c" stroke-width="5"/><circle cx="80" cy="80" r="56" fill="none" stroke="#f4f7f9" stroke-width="4"/><text x="80" y="88" text-anchor="middle" font-size="34" font-family="Arial" fill="#5d6770" font-weight="700">10¢</text></svg>`,
  quarter:`<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g3" cx="35%" cy="30%"><stop offset="0%" stop-color="#fff"/><stop offset="55%" stop-color="#d8dde2"/><stop offset="100%" stop-color="#9fa8b0"/></radialGradient></defs><circle cx="80" cy="80" r="72" fill="url(#g3)" stroke="#7f8a94" stroke-width="6"/><circle cx="80" cy="80" r="58" fill="none" stroke="#eef2f5" stroke-width="4"/><text x="80" y="88" text-anchor="middle" font-size="34" font-family="Arial" fill="#5d6770" font-weight="700">25¢</text></svg>`,
  dollar:`<svg viewBox="0 0 280 140" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="268" height="128" rx="12" fill="#c8e6c9" stroke="#5f8f68" stroke-width="6"/><rect x="20" y="18" width="240" height="104" rx="8" fill="#d9f2da" stroke="#8eb68f" stroke-width="2"/><circle cx="54" cy="70" r="22" fill="#b8dcb8" stroke="#7ea47f" stroke-width="2"/><circle cx="226" cy="70" r="22" fill="#b8dcb8" stroke="#7ea47f" stroke-width="2"/><rect x="96" y="34" width="88" height="72" rx="8" fill="#bfe0c1" stroke="#7da07e" stroke-width="2"/><text x="140" y="83" text-anchor="middle" font-size="42" font-family="Georgia" fill="#456d49" font-weight="700">$1</text></svg>`,
  coke:`<svg viewBox="0 0 150 280" xmlns="http://www.w3.org/2000/svg"><rect x="62" y="12" width="26" height="30" rx="6" fill="#3c3c3c"/><rect x="56" y="6" width="38" height="12" rx="4" fill="#f1cf5a"/><path d="M58 40 C58 70,45 88,45 120 L45 226 C45 250,59 264,75 264 C91 264,105 250,105 226 L105 120 C105 88,92 70,92 40 Z" fill="#6b2f1d" stroke="#4a190f" stroke-width="6"/><rect x="37" y="112" width="76" height="52" rx="10" fill="#c83131" stroke="#8d1818" stroke-width="4"/><text x="75" y="146" text-anchor="middle" font-size="20" font-family="Arial" font-weight="700" fill="white">COKE</text></svg>`,
  cokezero:`<svg viewBox="0 0 150 280" xmlns="http://www.w3.org/2000/svg"><rect x="62" y="12" width="26" height="30" rx="6" fill="#2d2d2d"/><rect x="56" y="6" width="38" height="12" rx="4" fill="#f1cf5a"/><path d="M58 40 C58 70,45 88,45 120 L45 226 C45 250,59 264,75 264 C91 264,105 250,105 226 L105 120 C105 88,92 70,92 40 Z" fill="#3d3d3d" stroke="#171717" stroke-width="6"/><rect x="32" y="112" width="86" height="52" rx="10" fill="#111" stroke="#444" stroke-width="4"/><text x="75" y="144" text-anchor="middle" font-size="18" font-family="Arial" font-weight="700" fill="#f5f5f5">ZERO</text></svg>`,
  sprite:`<svg viewBox="0 0 150 280" xmlns="http://www.w3.org/2000/svg"><rect x="62" y="12" width="26" height="30" rx="6" fill="#3b3b3b"/><rect x="56" y="6" width="38" height="12" rx="4" fill="#f1cf5a"/><path d="M58 40 C58 70,45 88,45 120 L45 226 C45 250,59 264,75 264 C91 264,105 250,105 226 L105 120 C105 88,92 70,92 40 Z" fill="#dff6de" stroke="#87c47c" stroke-width="6"/><rect x="36" y="112" width="78" height="52" rx="10" fill="#17a74f" stroke="#0f7b39" stroke-width="4"/><text x="75" y="145" text-anchor="middle" font-size="18" font-family="Arial" font-weight="700" fill="white">SPRITE</text></svg>`,
  fanta:`<svg viewBox="0 0 150 280" xmlns="http://www.w3.org/2000/svg"><rect x="62" y="12" width="26" height="30" rx="6" fill="#3b3b3b"/><rect x="56" y="6" width="38" height="12" rx="4" fill="#f1cf5a"/><path d="M58 40 C58 70,45 88,45 120 L45 226 C45 250,59 264,75 264 C91 264,105 250,105 226 L105 120 C105 88,92 70,92 40 Z" fill="#ef8a1e" stroke="#bf6200" stroke-width="6"/><rect x="36" y="112" width="78" height="52" rx="10" fill="#0d4eb0" stroke="#073374" stroke-width="4"/><text x="75" y="145" text-anchor="middle" font-size="18" font-family="Arial" font-weight="700" fill="white">FANTA</text></svg>`,
  mellow:`<svg viewBox="0 0 150 280" xmlns="http://www.w3.org/2000/svg"><rect x="62" y="12" width="26" height="30" rx="6" fill="#3b3b3b"/><rect x="56" y="6" width="38" height="12" rx="4" fill="#f1cf5a"/><path d="M58 40 C58 70,45 88,45 120 L45 226 C45 250,59 264,75 264 C91 264,105 250,105 226 L105 120 C105 88,92 70,92 40 Z" fill="#d7ef60" stroke="#8fa21c" stroke-width="6"/><rect x="22" y="112" width="106" height="52" rx="10" fill="#f5ed4a" stroke="#c3b71f" stroke-width="4"/><text x="75" y="145" text-anchor="middle" font-size="14" font-family="Arial" font-weight="700" fill="#587100">MELLOW</text></svg>`,
  dasani:`<svg viewBox="0 0 150 280" xmlns="http://www.w3.org/2000/svg"><rect x="62" y="12" width="26" height="30" rx="6" fill="#4e7ed0"/><rect x="56" y="6" width="38" height="12" rx="4" fill="#2d5eb3"/><path d="M58 40 C58 70,45 88,45 120 L45 226 C45 250,59 264,75 264 C91 264,105 250,105 226 L105 120 C105 88,92 70,92 40 Z" fill="#cbeeff" stroke="#77b9dd" stroke-width="6"/><rect x="32" y="112" width="86" height="52" rx="10" fill="#0d7fc9" stroke="#0c5f96" stroke-width="4"/><text x="75" y="145" text-anchor="middle" font-size="18" font-family="Arial" font-weight="700" fill="white">DASANI</text></svg>`
};
const PRODUCT_MAP = {'A1':{name:'Coke',img:'assets/A1.png'},'A2':{name:'Coke',img:'assets/A2.png'},'A3':{name:'Coke',img:'assets/A3.png'},'A4':{name:'Coke Zero',img:'assets/A4.png'},'A5':{name:'Coke Zero',img:'assets/A5.png'},'A6':{name:'Coke Zero',img:'assets/A6.png'},'B1':{name:'Diet Coke',img:'assets/B1.png'},'B2':{name:'Diet Coke',img:'assets/B2.png'},'B3':{name:'Diet Coke',img:'assets/B3.png'},'B4':{name:'Sprite',img:'assets/B4.png'},'B5':{name:'Sprite',img:'assets/B5.png'},'B6':{name:'Sprite',img:'assets/B6.png'},'C1':{name:'Mellow Yellow',img:'assets/C1.png'},'C2':{name:'Mellow Yellow',img:'assets/C2.png'},'C3':{name:'Mellow Yellow',img:'assets/C3.png'},'C4':{name:'Dasani',img:'assets/C4.png'},'C5':{name:'Dasani',img:'assets/C5.png'},'C6':{name:'Dasani',img:'assets/C6.png'}};
const PEPSI_PRODUCT_MAP = {P1:{name:'Pepsi',img:'assets/P1.png'},P2:{name:'Pepsi Zero Sugar',img:'assets/P2.png'},P3:{name:'Diet Pepsi',img:'assets/P3.png'},P4:{name:'Dr Pepper',img:'assets/P4.png'},P5:{name:'Gatorade',img:'assets/P5.png'},P6:{name:'Brisk Iced Tea',img:'assets/P6.png'},P7:{name:'Mountain Dew',img:'assets/P7.png'},P8:{name:'Mountain Dew Zero Sugar',img:'assets/P8.png'},P9:{name:'Crush Orange',img:'assets/P9.png'},P10:{name:'7UP',img:'assets/P10.png'},P11:{name:'Aquafina',img:'assets/P11.png'},P12:{name:'Aquafina',img:'assets/P12.png'}};
const PRODUCT_POPUP_IMAGES = {
  'Coke':'assets/popup_coke.png',
  'Coke Zero':'assets/popup_coke_zero.png',
  'Diet Coke':'assets/popup_diet_coke.png',
  'Sprite':'assets/popup_sprite.png',
  'Mellow Yellow':'assets/popup_mellow_yellow.png',
  'Dasani':'assets/popup_dasani.png',
  'Pepsi':'assets/P1.png',
  'Pepsi Zero Sugar':'assets/P2.png',
  'Diet Pepsi':'assets/P3.png',
  'Dr Pepper':'assets/P4.png',
  'Gatorade':'assets/P5.png',
  'Brisk Iced Tea':'assets/P6.png',
  'Mountain Dew':'assets/P7.png',
  'Mountain Dew Zero Sugar':'assets/P8.png',
  'Crush Orange':'assets/P9.png',
  '7UP':'assets/P10.png',
  'Aquafina':'assets/P11.png'
};
const PRICE_CENTS = 125;
let credit = 0;
let currentCode = '';
let currentFloor = 'L';
let stopQueue = [];
let moving = false;
let interiorDoorsOpen = false;
let lobbyDoorOpen = false;
let openLobbyOnArrival = false;
let elevatorRunId = 0;
const activeOscillators = new Set();
let keypadReturnFocus = null;
let bottleReturnFocus = null;
let wheelResultReturnFocus = null;

function showScreen(id){
  const active=document.querySelector('.screen.active');
  const activeId=active?.id;
  const enteringNonElevatorMachine=['machineScreen','bowlingScreen','basketballScreen','wheelScreen','alarmScreen','bigWheelScreen','rocketScreen','plinkoScreen','cliffhangerScreen','raceScreen','pushoverScreen'].includes(id);
  if((activeId==='elevatorScreen' && id!=='elevatorScreen') || enteringNonElevatorMachine){
    abortElevator();
  }
  if(activeId==='wheelScreen' && id!=='wheelScreen') abortWheel();
  if(activeId==='bigWheelScreen' && id!=='bigWheelScreen') abortBigWheel();
  if(activeId==='rocketScreen' && id!=='rocketScreen') abortRocket();
  if(activeId==='plinkoScreen' && id!=='plinkoScreen') abortPlinko();
  if(activeId==='cliffhangerScreen' && id!=='cliffhangerScreen') abortCliffhanger();
  if(activeId==='raceScreen' && id!=='raceScreen') abortRace();
  if(activeId==='pushoverScreen' && id!=='pushoverScreen') abortPushover();
  if(activeId==='bowlingScreen' && id!=='bowlingScreen') abortBowling();
  if(activeId==='basketballScreen' && id!=='basketballScreen') abortBasketball();
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function audioCtx(){const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return null;if(!window._audioCtx)window._audioCtx=new Ctx();if(window._audioCtx.state==='suspended')window._audioCtx.resume().catch(()=>{});return window._audioCtx;}
function tone(freq=880,duration=.13,type='sine',volume=.12,delay=0){
  const ctx=audioCtx();if(!ctx)return;
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.value=freq;
  g.gain.setValueAtTime(0.0001,ctx.currentTime+delay);
  g.gain.exponentialRampToValueAtTime(volume,ctx.currentTime+delay+.01);
  g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+delay+duration);
  o.connect(g);g.connect(ctx.destination);
  activeOscillators.add(o);
  o.onended=()=>activeOscillators.delete(o);
  o.start(ctx.currentTime+delay);
  o.stop(ctx.currentTime+delay+duration+.03);
}
function ding(){tone(1046,.18,'sine',.12);tone(1318,.26,'sine',.10,.12)}
function clickBeep(){tone(680,.08,'square',.05)}
function motor(){tone(120,.55,'sawtooth',.025);tone(160,.55,'sawtooth',.015)}
function coinSound(){tone(1300,.05,'square',.06);tone(900,.08,'square',.05,.08)}
function errorSound(){tone(180,.16,'square',.05)}
let bowlingStrikeAudio=null;
let bowlingAudioUnlocked=false;
let bowlingAudioUnlocking=null;
function getBowlingStrikeAudio(){
  if(!bowlingStrikeAudio){
    bowlingStrikeAudio=new Audio('./assets/bowling-strike.wav');
    bowlingStrikeAudio.preload='auto';
    bowlingStrikeAudio.playsInline=true;
  }
  return bowlingStrikeAudio;
}
function primeBowlingAudio(){
  const sound=getBowlingStrikeAudio();
  if(bowlingAudioUnlocked||bowlingAudioUnlocking)return sound;
  const previousVolume=sound.volume;
  sound.volume=.001;
  const attempt=sound.play();
  if(attempt?.then){
    bowlingAudioUnlocking=attempt.then(()=>{
      sound.pause();sound.currentTime=0;sound.volume=previousVolume;
      bowlingAudioUnlocked=true;bowlingAudioUnlocking=null;
    }).catch(()=>{sound.volume=previousVolume;bowlingAudioUnlocking=null;});
  }else{
    sound.pause();sound.currentTime=0;sound.volume=previousVolume;
    bowlingAudioUnlocked=true;
  }
  return sound;
}
function playBowlingPinCrash(pinCount){
  if(pinCount<1)return;
  const sound=getBowlingStrikeAudio();
  sound.pause();sound.currentTime=0;
  sound.playbackRate=1;
  sound.volume=Math.min(1,.68+pinCount*.032);
  sound.play()?.catch?.(()=>{});
}
let preferredVoice=null;
function choosePreferredVoice(){
  try{
    const voices=window.speechSynthesis?.getVoices?.()||[];
    if(!voices.length) return null;
    const englishVoices=voices.filter(v=>/^en(?:[-_]|$)/i.test(v.lang||''));
    if(!englishVoices.length) return null;
    const usVoices=englishVoices.filter(v=>/^en[-_]US$/i.test(v.lang||''));
    const candidates=usVoices.length?usVoices:englishVoices;
    const prefs=['Natural','Aria','Jenny','Samantha','Ava','Allison','Nicky','Zira','David','Siri','Karen','Moira','Joanna'];
    for(const name of prefs){
      const v=candidates.find(x => x.name && x.name.toLowerCase().includes(name.toLowerCase()));
      if(v) return v;
    }
    return candidates.find(v=>v.default)||candidates[0];
  }catch(e){return null}
}
function speak(text){
  try{
    const synth=window.speechSynthesis;
    if(!synth) return;
    synth.cancel();
    if(!preferredVoice) preferredVoice=choosePreferredVoice();
    const u=new SpeechSynthesisUtterance(text);
    u.lang=preferredVoice?.lang||'en-US';
    u.rate=.88;
    u.pitch=1.0;
    u.volume=1;
    if(preferredVoice) u.voice=preferredVoice;
    synth.speak(u);
  }catch(e){}
}
function announceRaceStart(onComplete){
  let completed=false;
  let fallbackTimer=null;
  const complete=()=>{
    if(completed)return;
    completed=true;
    clearTimeout(fallbackTimer);
    onComplete();
  };
  try{
    const synth=window.speechSynthesis;
    if(!synth){complete();return;}
    synth.cancel();
    if(!preferredVoice)preferredVoice=choosePreferredVoice();
    const utterance=new SpeechSynthesisUtterance('On your marks. Get set. Go!');
    utterance.lang=preferredVoice?.lang||'en-US';
    utterance.rate=.84;
    utterance.pitch=.92;
    utterance.volume=1;
    if(preferredVoice)utterance.voice=preferredVoice;
    utterance.onend=complete;
    utterance.onerror=complete;
    fallbackTimer=setTimeout(complete,4200);
    raceTimers.push(fallbackTimer);
    synth.speak(utterance);
  }catch(e){complete();}
}
try{window.speechSynthesis?.addEventListener?.('voiceschanged',()=>{preferredVoice=choosePreferredVoice();});}catch(e){}
function stopAllSounds(){
  try{window.speechSynthesis.cancel()}catch(e){}
  activeOscillators.forEach(o=>{try{o.stop()}catch(e){}});
  activeOscillators.clear();
}
function formatCents(c){return (c/100).toFixed(2)}
function setCredit(c){credit=c; const cv=document.getElementById('creditValue'); if(cv) cv.textContent=formatCents(credit); const mc=document.getElementById('modalCredit'); if(mc) mc.textContent=formatCents(credit);}

function renderCoordLabels(){
  const grid=document.getElementById('coordGrid');
  if(!grid) return;
  grid.innerHTML='';
  const xs=[8.3,24.9,41.5,58.1,74.7,91.3];
  const ys=[28,58.5,89];
  ['A','B','C'].forEach((row,rIdx)=>{xs.forEach((x,cIdx)=>{const label=document.createElement('div');label.className='coord-label';label.style.left=x+'%';label.style.top=ys[rIdx]+'%';label.textContent=`${row}${cIdx+1}`;grid.appendChild(label);});});
}

function initThumbs(){document.getElementById('mainElevatorArt').innerHTML=ART.elevatorShell;}


function pointInsideElement(x,y,el){
  if(!el) return false;
  const r=el.getBoundingClientRect();
  return x>=r.left && x<=r.right && y>=r.top && y<=r.bottom;
}

function acceptMoney(button,targetId){
  setCredit(credit + parseInt(button.dataset.value,10));
  coinSound();
}

function attachMoneyPointerDrag(button){
  button.addEventListener('pointerdown', (ev)=>{
    if(ev.button !== undefined && ev.button !== 0) return;
    ev.preventDefault();

    const targets=(button.dataset.targets||button.dataset.target||'')
      .split(' ')
      .map(id=>document.getElementById(id))
      .filter(Boolean);
    if(!targets.length) return;

    const ghost=button.cloneNode(true);
    ghost.classList.add('money-drag-ghost');
    ghost.removeAttribute('id');
    ghost.removeAttribute('aria-label');
    document.body.appendChild(ghost);

    const sourceRect=button.getBoundingClientRect();
    ghost.style.width=sourceRect.width+'px';
    ghost.style.height=sourceRect.height+'px';

    const moveGhost=(x,y)=>{
      ghost.style.left=x+'px';
      ghost.style.top=y+'px';
      targets.forEach(target=>target.classList.toggle('money-target-active', pointInsideElement(x,y,target)));
    };

    moveGhost(ev.clientX,ev.clientY);
    button.setPointerCapture?.(ev.pointerId);

    const onMove=(e)=>{
      e.preventDefault();
      moveGhost(e.clientX,e.clientY);
    };

    const finish=(e)=>{
      button.removeEventListener('pointermove',onMove);
      button.removeEventListener('pointerup',finish);
      button.removeEventListener('pointercancel',cancel);
      targets.forEach(target=>target.classList.remove('money-target-active'));

      const acceptedTarget=targets.find(target=>pointInsideElement(e.clientX,e.clientY,target));
      ghost.remove();

      if(acceptedTarget){
        acceptMoney(button,acceptedTarget.id);
      }
    };

    const cancel=(e)=>{
      button.removeEventListener('pointermove',onMove);
      button.removeEventListener('pointerup',finish);
      button.removeEventListener('pointercancel',cancel);
      targets.forEach(target=>target.classList.remove('money-target-active'));
      ghost.remove();
    };

    button.addEventListener('pointermove',onMove,{passive:false});
    button.addEventListener('pointerup',finish,{once:true});
    button.addEventListener('pointercancel',cancel,{once:true});
  },{passive:false});
  button.addEventListener('keydown',ev=>{
    if(ev.key==='Enter'||ev.key===' '){
      ev.preventDefault();
      acceptMoney(button);
    }
  });
}

function renderMoneyBank(){
  const bank=document.getElementById('moneyBank');
  bank.innerHTML='';
  const items=[['nickel','coin',5],['dime','coin',10],['quarter','coin',25],['dollar','bill',100]];
  items.forEach(([art,type,val],i)=>{
    const b=document.createElement('button');
    b.className=`money ${type}`;
    b.type='button';
    b.draggable=false;
    b.dataset.type=type;
    b.dataset.value=val;
    b.dataset.targets='machineFace pepsiFace';
    b.setAttribute('aria-label', `${val===100?'One dollar':val+' cent coin'}; drag onto either vending machine or press to add`);
    b.innerHTML=ART[art];
    attachMoneyPointerDrag(b);
    bank.appendChild(b);
  });
}
function dragStart(ev){ev.dataTransfer.setData('text/plain',JSON.stringify({value:ev.currentTarget.dataset.value,moneyId:ev.currentTarget.dataset.moneyId}))}
function safeMoneyData(ev){try{return JSON.parse(ev.dataTransfer.getData('text/plain'))}catch(e){return null}}
function onMachineFaceOver(ev){ev.preventDefault();document.getElementById('machineFace').classList.add('drop-over');}
function onMachineFaceLeave(ev){document.getElementById('machineFace').classList.remove('drop-over');}
function onMachineFaceDrop(ev){ev.preventDefault();document.getElementById('machineFace').classList.remove('drop-over');const data=safeMoneyData(ev);if(!data){errorSound();return;}setCredit(credit + parseInt(data.value,10));coinSound();}
function resetMoney(){setCredit(0);currentCode='';updateKeypadDisplay();document.getElementById('popupNote').textContent='';}

function openMachine(){renderMoneyBank();resetMoney();renderPepsiHotspots();showScreen('machineScreen');}
function onMachineFaceClick(){if(credit<=0){errorSound();return;}openKeypad();}
function openKeypad(){keypadReturnFocus=document.activeElement===document.body?document.getElementById('machineFace'):document.activeElement;currentCode='';updateKeypadDisplay();document.getElementById('popupNote').textContent='';document.getElementById('keypadModal').classList.add('open');document.getElementById('modalCredit').textContent=formatCents(credit);requestAnimationFrame(()=>document.getElementById('keypadCloseButton')?.focus());}
function closeKeypad(restoreFocus=true){document.getElementById('keypadModal').classList.remove('open');if(restoreFocus) keypadReturnFocus?.focus?.();keypadReturnFocus=null;}
function closeBottlePopup(restoreFocus=true){document.getElementById('bottlePopup').classList.remove('open');document.getElementById('dispensedItem').classList.remove('drop');if(restoreFocus) bottleReturnFocus?.focus?.();bottleReturnFocus=null;}
function popupImageMarkup(product){const src=PRODUCT_POPUP_IMAGES[product.name]||product.img;const imageClass=/assets\/P\d+\.png$/.test(src)?' class="machine-window-product"':'';return `<img${imageClass} src="${src}" alt="${product.name}">`;}
function updateKeypadDisplay(){document.getElementById('keypadDisplay').textContent=currentCode || '--';}
function pressKey(key){if(key==='CLR'){currentCode='';updateKeypadDisplay();document.getElementById('popupNote').textContent='';return;}if(key==='OK'){attemptDispense();return;}if(currentCode.length===0 && /[ABC]/.test(key)){currentCode=key;clickBeep();} else if(currentCode.length===1 && /[1-6]/.test(key)){currentCode+=key;clickBeep();} else {errorSound();} updateKeypadDisplay();}
function attemptDispense(){const note=document.getElementById('popupNote');const product=PRODUCT_MAP[currentCode];if(!product){note.textContent='Enter a valid code like A1 or B3.';errorSound();return;}if(credit<=0){note.textContent='Add money first.';errorSound();return;}setCredit(Math.max(0, credit-PRICE_CENTS));dispenseProduct(product);note.textContent=`${product.name} dispensing...`;setTimeout(()=>closeKeypad(false),300);}
function dispenseProduct(product){bottleReturnFocus=keypadReturnFocus||document.activeElement;tone(150,.35,'sawtooth',.03);tone(110,.4,'sawtooth',.025,.18);const item=document.getElementById('dispensedItem');document.getElementById('bottlePopupTitle').textContent=product.name;item.innerHTML=popupImageMarkup(product);item.classList.remove('drop');document.getElementById('bottlePopup').classList.add('open');requestAnimationFrame(()=>document.getElementById('bottlePopupCloseButton')?.focus());void item.offsetWidth;setTimeout(()=>{item.classList.add('drop');tone(95,.12,'square',.08);setTimeout(()=>{ding();speak(product.name);},340);},250)}


function openPepsiMachine(){openMachine();}
function onPepsiFaceOver(ev){ev.preventDefault();document.getElementById('pepsiFace').classList.add('drop-over');}
function onPepsiFaceLeave(ev){document.getElementById('pepsiFace').classList.remove('drop-over');}
function onPepsiFaceDrop(ev){ev.preventDefault();document.getElementById('pepsiFace').classList.remove('drop-over');const data=safeMoneyData(ev);if(!data){errorSound();return;}setCredit(credit + parseInt(data.value,10));coinSound();}
function renderPepsiHotspots(){const host=document.getElementById('pepsiHotspots'); if(!host || host.dataset.ready==='1') return; host.dataset.ready='1'; const spots=[['P1',5.3,26.1,14.8,12.7],['P2',22.9,26.1,15.0,12.7],['P3',5.3,40.8,14.8,12.7],['P4',22.9,40.8,15.0,12.7],['P5',5.3,55.6,14.8,12.9],['P6',22.9,55.6,15.0,12.9],['P7',62.0,26.1,15.1,12.7],['P8',79.8,26.1,15.1,12.7],['P9',62.0,40.8,15.1,12.7],['P10',79.8,40.8,15.1,12.7],['P11',62.0,55.6,15.1,12.9],['P12',79.8,55.6,15.1,12.9]]; spots.forEach(([code,left,top,w,h])=>{const b=document.createElement('button'); b.className='pepsi-select'; b.style.left=left+'%'; b.style.top=top+'%'; b.style.width=w+'%'; b.style.height=h+'%'; b.title=PEPSI_PRODUCT_MAP[code]?.name||code; b.setAttribute('aria-label',PEPSI_PRODUCT_MAP[code]?.name||code); b.onclick=(e)=>{e.stopPropagation(); choosePepsiProduct(code)}; host.appendChild(b);});}
function choosePepsiProduct(code){if(credit<=0){errorSound(); return;} const product=PEPSI_PRODUCT_MAP[code]; setCredit(Math.max(0, credit-PRICE_CENTS)); dispensePepsiProduct(product);}
function dispensePepsiProduct(product){bottleReturnFocus=document.activeElement;const item=document.getElementById('dispensedItem');document.getElementById('bottlePopupTitle').textContent=product.name;item.innerHTML=popupImageMarkup(product);item.classList.remove('drop');document.getElementById('bottlePopup').classList.add('open');requestAnimationFrame(()=>document.getElementById('bottlePopupCloseButton')?.focus());void item.offsetWidth;setTimeout(()=>{item.classList.add('drop');tone(95,.12,'square',.08);setTimeout(()=>{ding();speak(product.name);},340);},250)}

// Elevator logic
const floors=['L',...Array.from({length:20},(_,i)=>String(i+1))];
function floorNum(f){return f==='L'?0:parseInt(f,10)}
function setLobbyDoors(open){lobbyDoorOpen=open;document.getElementById('mainPreview').classList.toggle('preview-open',open)}
function setInteriorDoors(open){interiorDoorsOpen=open;document.getElementById('doorFrame').classList.toggle('doors-open',open)}
function manualOpenDoors(){if(moving)return;setInteriorDoors(true);if(currentFloor==='L')setLobbyDoors(true);motor();}
function manualCloseDoors(){if(moving)return;setInteriorDoors(false);if(currentFloor==='L')setLobbyDoors(false);motor();}
function buildFloorButtons(){const host=document.getElementById('floorButtons');host.innerHTML='';floors.slice().reverse().forEach(f=>{const b=document.createElement('button');b.className='panel-btn';b.dataset.floor=f;b.textContent=f;b.onclick=()=>queueStop(f);host.appendChild(b)});updateQueueLights();}
function updateQueueLights(){document.querySelectorAll('#floorButtons .panel-btn').forEach(b=>b.classList.toggle('queued',stopQueue.includes(b.dataset.floor)))}
function queueStop(floor){if(floor===currentFloor&&!moving){ding();manualOpenDoors();return} if(!stopQueue.includes(floor)){stopQueue.push(floor);updateQueueLights();clickBeep();processQueue();}}
function hallCallFromMain(direction){clickBeep();openLobbyOnArrival=true;if(currentFloor==='L'&&!moving){setLobbyDoors(true);setInteriorDoors(true);speak('Elevator at Lobby.');return}queueStop('L')}
function enterElevatorFromLobby(){showScreen('elevatorScreen');if(currentFloor==='L'&&!moving){setInteriorDoors(true);setLobbyDoors(true);}document.getElementById('floorDisplay').textContent=currentFloor;}
function sleep(ms){return new Promise(r=>setTimeout(r,ms))}
function abortElevator(){
  elevatorRunId++;
  stopQueue=[];
  moving=false;
  openLobbyOnArrival=false;
  stopAllSounds();
  setInteriorDoors(false);
  setLobbyDoors(false);
  updateQueueLights();
}
async function processQueue(){
  if(moving||stopQueue.length===0)return;
  const runId=++elevatorRunId;
  moving=true;
  const alive=()=>runId===elevatorRunId;
  while(stopQueue.length && alive()){
    const target=stopQueue[0];
    if(target===currentFloor){
      stopQueue.shift();updateQueueLights();continue;
    }
    if(interiorDoorsOpen||lobbyDoorOpen){
      setInteriorDoors(false);setLobbyDoors(false);motor();
      await sleep(950);if(!alive())return;
    }
    let c=floorNum(currentFloor),d=floorNum(target),step=d>c?1:-1;
    while(c!==d && alive()){
      await sleep(620);if(!alive())return;
      c+=step;
      currentFloor=c===0?'L':String(c);
      document.getElementById('floorDisplay').textContent=currentFloor;
      tone(520,.07,'sine',.05);
    }
    if(!alive())return;
    await sleep(250);if(!alive())return;
    ding();setInteriorDoors(true);motor();
    if(currentFloor==='L'&&openLobbyOnArrival)setLobbyDoors(true);
    speak(currentFloor==='L'?'Lobby':`Floor ${currentFloor}`);
    stopQueue.shift();updateQueueLights();
    await sleep(1400);if(!alive())return;
    if(!(currentFloor==='L'&&openLobbyOnArrival)){
      setInteriorDoors(false);
      if(currentFloor==='L')setLobbyDoors(false);
      motor();
      await sleep(900);if(!alive())return;
    }else{
      openLobbyOnArrival=false;
    }
  }
  if(alive())moving=false;
}


// Wheel of Fortune
const WHEEL_SEGMENTS=[
  {label:'$2500',kind:'money',color:'#58bdf3',text:'#111'},
  {label:'WILD',kind:'special',color:'#57be7d',text:'#fff'},
  {label:'$900',kind:'money',color:'#f0db19',text:'#111'},
  {label:'$700',kind:'money',color:'#ec1f23',text:'#fff'},
  {label:'$600',kind:'money',color:'#57b7ef',text:'#111'},
  {label:'$650',kind:'money',color:'#f47a12',text:'#111'},
  {label:'GIFT',kind:'special',color:'#ad7fe3',text:'#111'},
  {label:'$700',kind:'money',color:'#f0da18',text:'#111'},
  {label:'ONE MILLION',kind:'special',color:'#111111',text:'#fff'},
  {label:'$600',kind:'money',color:'#e61f22',text:'#fff'},
  {label:'$650',kind:'money',color:'#52b6f0',text:'#111'},
  {label:'$500',kind:'money',color:'#4cbc79',text:'#111'},
  {label:'$600',kind:'money',color:'#efb4c3',text:'#111'},
  {label:'BANKRUPT',kind:'special',color:'#111111',text:'#fff'},
  {label:'$650',kind:'money',color:'#ad87df',text:'#111'},
  {label:'FREE PLAY',kind:'special',color:'#86e9ef',text:'#111'},
  {label:'$700',kind:'money',color:'#4ab3f0',text:'#111'},
  {label:'LOSE A TURN',kind:'special',color:'#f1f0eb',text:'#111'},
  {label:'$800',kind:'money',color:'#eb1515',text:'#fff'},
  {label:'PRIZE',kind:'special',color:'#52b7f0',text:'#111'},
  {label:'$650',kind:'money',color:'#efb4c3',text:'#111'},
  {label:'$500',kind:'money',color:'#50bd7b',text:'#111'},
  {label:'$900',kind:'money',color:'#f67b14',text:'#111'},
  {label:'BANKRUPT',kind:'special',color:'#111111',text:'#fff'}
];
const WHEEL_SLICE=360/WHEEL_SEGMENTS.length;
let wheelBuilt=false;
let wheelRotation=0;
let wheelDragging=false;
let wheelSpinning=false;
let wheelLastAngle=0;
let wheelLastTime=0;
let wheelVelocity=0;
let wheelDragDistance=0;
let wheelLastTickIndex=-1;
let wheelLastTickTime=0;
let wheelResultTimer=null;
let wheelRunId=0;

function mod(n,m){return((n%m)+m)%m}
function ensureWheelBuilt(){
  if(wheelBuilt)return;
  wheelBuilt=true;
  const wheel=document.getElementById('wheelSvg');
  wheel.addEventListener('pointerdown',wheelPointerDown,{passive:false});
  wheel.addEventListener('pointermove',wheelPointerMove,{passive:false});
  wheel.addEventListener('pointerup',wheelPointerUp,{passive:false});
  wheel.addEventListener('pointercancel',wheelPointerCancel,{passive:false});
  wheel.addEventListener('keydown',ev=>{
    if((ev.key==='Enter'||ev.key===' ')&&!wheelSpinning){
      ev.preventDefault();
      closeWheelResult(false);
      spinWheel((Math.random()<.5?-1:1)*(1.05+Math.random()*.45));
    }
  });
  applyWheelRotation();
}
function openWheel(){
  ensureWheelBuilt();
  closeWheelResult();
  showScreen('wheelScreen');
}
function wheelPointerAngle(ev){
  const svg=document.getElementById('wheelSvg');
  const r=svg.getBoundingClientRect();
  const cx=r.left+r.width/2,cy=r.top+r.height/2;
  return Math.atan2(ev.clientY-cy,ev.clientX-cx)*180/Math.PI;
}
function angleDelta(a,b){
  let d=a-b;
  while(d>180)d-=360;
  while(d<-180)d+=360;
  return d;
}
function applyWheelRotation(){
  const wheel=document.getElementById('wheelSvg');
  if(wheel) wheel.style.transform=`rotate(${wheelRotation}deg)`;
}
function wheelWinnerIndex(rotation=wheelRotation){
  return Math.floor(mod(-rotation+WHEEL_SLICE/2,360)/WHEEL_SLICE)%WHEEL_SEGMENTS.length;
}
function wheelTick(){
  const idx=wheelWinnerIndex();
  const now=performance.now();
  if(idx!==wheelLastTickIndex && now-wheelLastTickTime>32){
    wheelLastTickIndex=idx;
    wheelLastTickTime=now;
    tone(1250,.025,'square',.026);
  }
}
function wheelPointerDown(ev){
  if(wheelSpinning)return;
  ev.preventDefault();
  closeWheelResult();
  wheelDragging=true;
  wheelVelocity=0;
  wheelDragDistance=0;
  wheelLastAngle=wheelPointerAngle(ev);
  wheelLastTime=performance.now();
  wheelLastTickIndex=wheelWinnerIndex();
  document.getElementById('wheelSvg').classList.add('dragging');
  ev.currentTarget.setPointerCapture?.(ev.pointerId);
}
function wheelPointerMove(ev){
  if(!wheelDragging)return;
  ev.preventDefault();
  const now=performance.now();
  const a=wheelPointerAngle(ev);
  const d=angleDelta(a,wheelLastAngle);
  const dt=Math.max(8,now-wheelLastTime);
  wheelRotation+=d;
  wheelDragDistance+=Math.abs(d);
  const instant=d/dt;
  wheelVelocity=wheelVelocity*.55+instant*.45;
  wheelLastAngle=a;
  wheelLastTime=now;
  applyWheelRotation();
  wheelTick();
}
function wheelPointerUp(ev){
  if(!wheelDragging)return;
  ev.preventDefault();
  wheelDragging=false;
  document.getElementById('wheelSvg').classList.remove('dragging');
  if(wheelDragDistance<5){
    return;
  }
  let v=wheelVelocity;
  if(Math.abs(v)<.42)v=(v<0?-1:1)*.42;
  v=Math.max(-2.1,Math.min(2.1,v*1.35));
  spinWheel(v);
}
function wheelPointerCancel(){
  wheelDragging=false;
  document.getElementById('wheelSvg').classList.remove('dragging');
}
function abortWheel(){
  wheelRunId++;
  wheelDragging=false;
  wheelSpinning=false;
  document.getElementById('wheelSvg')?.classList.remove('dragging');
  closeWheelResult(false);
  stopAllSounds();
}
function spinWheel(initialVelocity){
  if(wheelSpinning)return;
  wheelSpinning=true;
  const run=++wheelRunId;
  let v=initialVelocity;
  let last=performance.now();

  function frame(now){
    if(run!==wheelRunId)return;
    const dt=Math.min(34,now-last);
    last=now;
    wheelRotation+=v*dt;
    v*=Math.pow(.985,dt/16.667);
    applyWheelRotation();
    wheelTick();
    if(Math.abs(v)>.012){
      requestAnimationFrame(frame);
    }else{
      settleWheel(run);
    }
  }
  requestAnimationFrame(frame);
}
function settleWheel(run){
  const idx=wheelWinnerIndex();
  const desiredBase=-idx*WHEEL_SLICE;
  const currentMod=mod(wheelRotation,360);
  let delta=mod(desiredBase-currentMod+180,360)-180;
  const start=wheelRotation;
  const target=start+delta;
  const duration=280;
  const t0=performance.now();
  function snap(now){
    if(run!==wheelRunId)return;
    const t=Math.min(1,(now-t0)/duration);
    const ease=1-Math.pow(1-t,3);
    wheelRotation=start+(target-start)*ease;
    applyWheelRotation();
    wheelTick();
    if(t<1)requestAnimationFrame(snap);
    else{
      wheelRotation=target;
      applyWheelRotation();
      wheelSpinning=false;
      showWheelResult(WHEEL_SEGMENTS[idx]);
    }
  }
  requestAnimationFrame(snap);
}
function wheelResultPhrase(label){
  if(label.startsWith('$'))return `${parseInt(label.slice(1),10)} dollars`;
  if(label==='BANKRUPT')return 'Bankrupt';
  if(label==='LOSE A TURN')return 'Lose a turn';
  if(label==='ONE MILLION')return 'One million dollars';
  if(label==='MYSTERY')return 'Mystery';
  if(label==='WILD')return 'Wild';
  if(label==='EXPRESS')return 'Express';
  if(label==='PARIS')return 'Paris';
  if(label==='HALF A CAR')return 'Half a car';
  if(label==='GIFT')return 'Gift';
  if(label==='BONUS')return 'Bonus';
  if(label==='FREE PLAY')return 'Free play';
  if(label==='PRIZE')return 'Prize';
  return label;
}

function playWheelResultSound(seg){
  if(seg.label==='BANKRUPT'){
    tone(260,.22,'sawtooth',.07);
    tone(190,.25,'sawtooth',.07,.18);
    tone(120,.32,'sawtooth',.07,.38);
    setTimeout(()=>speak('Bankrupt'),520);
  }else if(seg.label==='LOSE A TURN'){
    tone(210,.22,'square',.055);
    tone(160,.32,'square',.045,.20);
    setTimeout(()=>speak('Lose a turn'),420);
  }else if(seg.label==='FREE PLAY'){
    ding();
    tone(1568,.20,'sine',.08,.24);
    setTimeout(()=>speak('Free play'),420);
  }else{
    ding();
    tone(1568,.16,'sine',.07,.22);
    tone(1760,.20,'sine',.06,.36);
    setTimeout(()=>speak(wheelResultPhrase(seg.label)),520);
  }
}
function showWheelResult(seg){
  const popup=document.getElementById('wheelResultPopup');
  const cutout=document.getElementById('wheelResultCutout');
  const text=document.getElementById('wheelResultText');
  const idx=wheelWinnerIndex();

  // Trigger result audio independently of the image popup.
  playWheelResultSound(seg);

  if(cutout){
    cutout.src=`assets/wheel-wedges/wedge-${String(idx).padStart(2,'0')}.png`;
    cutout.alt=`${seg.label} wheel wedge`;
    cutout.style.transform='none';
  }
  if(text) text.textContent=seg.label;

  if(popup){
    wheelResultReturnFocus=document.getElementById('wheelSvg');
    popup.classList.remove('open');
    void popup.offsetWidth;
    popup.classList.add('open');
    requestAnimationFrame(()=>document.getElementById('wheelResultCloseButton')?.focus());
  }

  clearTimeout(wheelResultTimer);
  wheelResultTimer=setTimeout(closeWheelResult,3000);
}
function closeWheelResult(restoreFocus=true){
  clearTimeout(wheelResultTimer);
  wheelResultTimer=null;
  document.getElementById('wheelResultPopup')?.classList.remove('open');
  const cutout=document.getElementById('wheelResultCutout');
  if(cutout) cutout.style.transform='none';
  if(restoreFocus) wheelResultReturnFocus?.focus?.();
  wheelResultReturnFocus=null;
}




// Price Is Right-style Big Wheel
// Clockwise around the wheel from 1.00 at the pointer; 15 sits above it and 5 below it.
const BIG_WHEEL_VALUES=[100,5,90,25,70,45,10,65,30,85,50,95,55,75,40,20,60,35,80,15];
const BIG_WHEEL_SLICE=360/BIG_WHEEL_VALUES.length;
let bigWheelBuilt=false;
let bigWheelRotation=0;
let bigWheelDragging=false;
let bigWheelSpinning=false;
let bigWheelLastY=0;
let bigWheelLastTime=0;
let bigWheelVelocity=0;
let bigWheelDragDistance=0;
let bigWheelLastTick=-1;
let bigWheelLastTickTime=0;
let bigWheelRunId=0;
let bigWheelResultTimer=null;

function bigWheelValueClass(value){
  if(value===100)return 'special-red';
  if(value===5||value===15)return 'special-green';
  return '';
}
function buildBigWheelPanels(){
  const rotor=document.getElementById('bigWheelRotor');
  if(!rotor)return;
  rotor.innerHTML=BIG_WHEEL_VALUES.map((value,i)=>
    `<div class="big-wheel-edge-panel ${bigWheelValueClass(value)}" data-index="${i}">${value}</div>`
  ).join('');
}
function renderBigWheelCardPreview(){
  const card=document.getElementById('bigWheelCardPreview');
  if(!card)return;
  const preview=[15,100,5,90,25];
  const ys=[-72,-35,6,49,82];
  const sys=[.42,.77,1,.74,.40];
  const sxs=[.88,.96,1,.96,.88];
  card.innerHTML=preview.map((value,i)=>
    `<div class="big-wheel-card-mini-panel ${bigWheelValueClass(value)}" style="--y:${ys[i]}px;--sy:${sys[i]};--sx:${sxs[i]}">${value}</div>`
  ).join('');
}
function ensureBigWheelBuilt(){
  if(bigWheelBuilt)return;
  bigWheelBuilt=true;
  buildBigWheelPanels();
  renderBigWheelCardPreview();
  const rotor=document.getElementById('bigWheelRotor');
  if(rotor){
    rotor.addEventListener('pointerdown',bigWheelPointerDown,{passive:false});
    rotor.addEventListener('pointermove',bigWheelPointerMove,{passive:false});
    rotor.addEventListener('pointerup',bigWheelPointerUp,{passive:false});
    rotor.addEventListener('pointercancel',bigWheelPointerCancel,{passive:false});
    rotor.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();spinBigWheelButton();}});
  }
  renderBigWheelEdge();
}
function openBigWheel(){
  ensureBigWheelBuilt();
  const d=document.getElementById('bigWheelDisplay');
  if(d){d.textContent='0.00';d.classList.remove('hit','jackpot');}
  showScreen('bigWheelScreen');
  requestAnimationFrame(renderBigWheelEdge);
}
function abortBigWheel(){
  bigWheelRunId++;
  bigWheelDragging=false;
  bigWheelSpinning=false;
  document.getElementById('bigWheelRotor')?.classList.remove('dragging');
  clearTimeout(bigWheelResultTimer);
}
function bigWheelNormalizeAngle(deg){return mod(deg+180,360)-180;}
function renderBigWheelEdge(){
  const rotor=document.getElementById('bigWheelRotor');
  if(!rotor)return;
  const height=Math.max(360,rotor.clientHeight||560);
  const radius=height*.445;
  const panels=rotor.querySelectorAll('.big-wheel-edge-panel');
  panels.forEach((panel,i)=>{
    const rel=bigWheelNormalizeAngle(i*BIG_WHEEL_SLICE+bigWheelRotation);
    const abs=Math.abs(rel);
    if(abs>92){panel.style.display='none';return;}
    panel.style.display='grid';
    const rad=rel*Math.PI/180;
    const depth=Math.max(0,Math.cos(rad));
    const y=Math.sin(rad)*radius;
    const sy=.18+.82*Math.pow(depth,.72);
    const sx=.83+.17*Math.pow(depth,.58);
    const op=.35+.65*Math.pow(depth,.65);
    panel.style.setProperty('--y',`${y.toFixed(2)}px`);
    panel.style.setProperty('--sy',sy.toFixed(4));
    panel.style.setProperty('--sx',sx.toFixed(4));
    panel.style.setProperty('--op',op.toFixed(4));
    panel.style.setProperty('--z',String(20+Math.round(depth*100)));
  });
}
function applyBigWheelRotation(){renderBigWheelEdge();}
function bigWheelWinnerIndex(rotation=bigWheelRotation){
  return Math.floor(mod(-rotation+BIG_WHEEL_SLICE/2,360)/BIG_WHEEL_SLICE)%BIG_WHEEL_VALUES.length;
}
function bigWheelTick(){
  const idx=bigWheelWinnerIndex(),now=performance.now();
  if(idx!==bigWheelLastTick && now-bigWheelLastTickTime>30){
    bigWheelLastTick=idx;bigWheelLastTickTime=now;
    tone(980,.025,'square',.027);
  }
}
function bigWheelPointerDown(ev){
  if(bigWheelSpinning)return;
  ev.preventDefault();
  clearTimeout(bigWheelResultTimer);
  document.getElementById('bigWheelDisplay')?.classList.remove('hit','jackpot');
  bigWheelDragging=true;bigWheelVelocity=0;bigWheelDragDistance=0;
  bigWheelLastY=ev.clientY;bigWheelLastTime=performance.now();bigWheelLastTick=bigWheelWinnerIndex();
  ev.currentTarget.classList.add('dragging');
  ev.currentTarget.setPointerCapture?.(ev.pointerId);
}
function bigWheelPointerMove(ev){
  if(!bigWheelDragging)return;
  ev.preventDefault();
  const now=performance.now(),dy=ev.clientY-bigWheelLastY,dt=Math.max(8,now-bigWheelLastTime);
  const d=dy*.26;
  bigWheelRotation+=d;bigWheelDragDistance+=Math.abs(dy);
  bigWheelVelocity=bigWheelVelocity*.56+(d/dt)*.44;
  bigWheelLastY=ev.clientY;bigWheelLastTime=now;
  applyBigWheelRotation();bigWheelTick();
}
function bigWheelPointerUp(ev){
  if(!bigWheelDragging)return;
  ev.preventDefault();
  bigWheelDragging=false;ev.currentTarget.classList.remove('dragging');
  if(bigWheelDragDistance<12){spinBigWheelButton();return;}
  let v=bigWheelVelocity;
  if(Math.abs(v)<.5)v=(v<0?-1:1)*.5;
  v=Math.max(-2.25,Math.min(2.25,v*1.65));
  spinBigWheel(v);
}
function bigWheelPointerCancel(){bigWheelDragging=false;document.getElementById('bigWheelRotor')?.classList.remove('dragging');}
function spinBigWheelButton(){
  ensureBigWheelBuilt();
  if(bigWheelSpinning)return;
  // Positive velocity makes the visible number panels travel downward.
  spinBigWheel(1.45+Math.random()*.72);
}
function spinBigWheel(initialVelocity){
  if(bigWheelSpinning)return;
  bigWheelSpinning=true;
  const run=++bigWheelRunId;
  const display=document.getElementById('bigWheelDisplay');
  display?.classList.remove('hit','jackpot');
  let v=initialVelocity,last=performance.now();
  function frame(now){
    if(run!==bigWheelRunId)return;
    const dt=Math.min(34,now-last);last=now;
    bigWheelRotation+=v*dt;
    v*=Math.pow(.9863,dt/16.667);
    applyBigWheelRotation();bigWheelTick();
    if(Math.abs(v)>.045){requestAnimationFrame(frame);return;}
    settleBigWheel(run);
  }
  requestAnimationFrame(frame);
}
function settleBigWheel(run){
  if(run!==bigWheelRunId)return;
  const idx=bigWheelWinnerIndex();
  const current=mod(bigWheelRotation,360);
  const desired=mod(-idx*BIG_WHEEL_SLICE,360);
  let delta=mod(desired-current+180,360)-180;
  const start=bigWheelRotation,target=start+delta,duration=330,t0=performance.now();
  function snap(now){
    if(run!==bigWheelRunId)return;
    const t=Math.min(1,(now-t0)/duration),ease=1-Math.pow(1-t,3);
    bigWheelRotation=start+(target-start)*ease;applyBigWheelRotation();bigWheelTick();
    if(t<1){requestAnimationFrame(snap);return;}
    bigWheelRotation=target;applyBigWheelRotation();bigWheelSpinning=false;
    finishBigWheel(BIG_WHEEL_VALUES[idx]);
  }
  requestAnimationFrame(snap);
}
function formatBigWheelValue(value){return value===100?'1.00':`0.${String(value).padStart(2,'0')}`;}
function updateBigWheelDisplay(value,animate=true){
  const d=document.getElementById('bigWheelDisplay');if(!d)return;
  d.textContent=formatBigWheelValue(value);
  d.classList.remove('hit','jackpot');
  if(animate){void d.offsetWidth;d.classList.add('hit');if(value===100)d.classList.add('jackpot');}
}
function finishBigWheel(value){
  updateBigWheelDisplay(value,true);
  if(value===100){
    tone(880,.15,'sine',.08);tone(1175,.18,'sine',.08,.14);tone(1568,.28,'sine',.08,.30);
    setTimeout(()=>speak('One dollar!'),420);
  }else{
    ding();setTimeout(()=>speak(`${value} cents`),360);
  }
  clearTimeout(bigWheelResultTimer);
  bigWheelResultTimer=setTimeout(()=>document.getElementById('bigWheelDisplay')?.classList.remove('hit','jackpot'),2100);
}

// Rocket Ship
let rocketRunId=0;
let rocketCounting=false;
let rocketCountdownSeconds=10;

function renderRocketCountdownOptions(){
  document.querySelectorAll('[data-rocket-countdown]').forEach(button=>{
    const selected=Number(button.dataset.rocketCountdown)===rocketCountdownSeconds;
    button.classList.toggle('active',selected);
    button.setAttribute('aria-pressed',String(selected));
    button.disabled=rocketCounting;
  });
}
function selectRocketCountdown(seconds){
  if(rocketCounting||![10,20,30].includes(seconds))return;
  rocketCountdownSeconds=seconds;
  renderRocketCountdownOptions();
}

function resetRocket(){
  rocketRunId++;
  rocketCounting=false;
  document.getElementById('rocketShip')?.classList.remove('launched');
  const display=document.getElementById('rocketCountdown');
  if(display){display.textContent='READY';display.classList.remove('liftoff','message');}
  const button=document.getElementById('rocketStartButton');
  if(button){button.disabled=false;button.textContent='Start Count Down';}
  renderRocketCountdownOptions();
}
function abortRocket(){
  resetRocket();
  stopAllSounds();
}
function openRocket(){
  resetRocket();
  showScreen('rocketScreen');
}
async function startRocketCountdown(){
  if(rocketCounting)return;
  rocketCounting=true;
  renderRocketCountdownOptions();
  const run=++rocketRunId;
  const alive=()=>run===rocketRunId;
  const display=document.getElementById('rocketCountdown');
  const button=document.getElementById('rocketStartButton');
  const rocket=document.getElementById('rocketShip');
  const countdownSeconds=rocketCountdownSeconds;
  if(button){button.disabled=true;button.textContent='Counting Down…';}
  if(display)display.classList.remove('liftoff','message');
  rocket?.classList.remove('launched');
  if(rocket)void rocket.offsetWidth;

  for(let number=countdownSeconds;number>=1;number--){
    if(!alive())return;
    if(display)display.textContent=String(number);
    tone(number<=3?980:680,.12,'square',number<=3?.075:.045);
    speak(String(number));
    await sleep(1000);
  }
  if(!alive())return;
  if(display){display.textContent='BLAST OFF!';display.classList.add('liftoff','message');}
  rocket?.classList.add('launched');
  tone(120,1.1,'sawtooth',.055);
  tone(185,1.35,'sawtooth',.04,.08);
  ding();
  speak('Blast off!');

  await sleep(3600);
  if(!alive())return;
  rocketCounting=false;
  renderRocketCountdownOptions();
  if(display){display.textContent='LAUNCHED!';display.classList.remove('liftoff');display.classList.add('message');}
  if(button){button.disabled=false;button.textContent='Launch Again';}
}

// Plinko
const PLINKO_VALUES=[100,500,1000,0,10000,0,1000,500,100];
let plinkoBuilt=false;
let plinkoRunId=0;
let plinkoDropping=false;
let plinkoChipsRemaining=5;
let plinkoTotal=0;

function formatPlinkoValue(value){return `$${value.toLocaleString('en-US')}`;}
function ensurePlinkoBuilt(){
  if(plinkoBuilt)return;
  plinkoBuilt=true;
  const pegs=document.getElementById('plinkoPegs');
  const slots=document.getElementById('plinkoSlots');
  const dropZones=document.getElementById('plinkoDropZones');
  if(dropZones){
    for(let column=0;column<PLINKO_VALUES.length;column++){
      const zone=document.createElement('i');
      zone.textContent='▼';
      dropZones.appendChild(zone);
    }
  }
  if(pegs){
    for(let row=0;row<8;row++){
      const count=row%2===0?8:9;
      for(let column=0;column<count;column++){
        const peg=document.createElement('i');
        peg.className='plinko-peg';
        peg.style.left=row%2===0
          ?`${(column+1)*(100/PLINKO_VALUES.length)}%`
          :`${(column+.5)*(100/PLINKO_VALUES.length)}%`;
        peg.style.top=`${19+row*8.2}%`;
        pegs.appendChild(peg);
      }
    }
  }
  if(slots){
    PLINKO_VALUES.forEach((value,index)=>{
      const slot=document.createElement('div');
      slot.className='plinko-slot';
      slot.dataset.index=String(index);
      slot.textContent=formatPlinkoValue(value);
      slots.appendChild(slot);
    });
  }
}
function renderPlinkoChipRack(){
  const rack=document.getElementById('plinkoChipRack');
  if(!rack)return;
  rack.innerHTML='';
  for(let index=0;index<5;index++){
    const chip=document.createElement('button');
    chip.className='plinko-rack-chip chip-red';
    chip.type='button';
    chip.dataset.chip=String(index+1);
    chip.setAttribute('aria-label',`Plinko chip ${index+1}. Drag to choose a starting column, or press to start in the center.`);
    attachPlinkoChipDrag(chip);
    rack.appendChild(chip);
  }
}
function plinkoDropColumn(x,y){
  const board=document.getElementById('plinkoBoard');
  if(!board)return null;
  const rect=board.getBoundingClientRect();
  if(x<rect.left||x>rect.right||y<rect.top||y>rect.top+rect.height*.145)return null;
  return Math.max(0,Math.min(PLINKO_VALUES.length-1,Math.floor(((x-rect.left)/rect.width)*PLINKO_VALUES.length)));
}
function attachPlinkoChipDrag(button){
  button.addEventListener('pointerdown',ev=>{
    if(plinkoDropping||button.classList.contains('used'))return;
    if(ev.button!==undefined&&ev.button!==0)return;
    ev.preventDefault();
    const board=document.getElementById('plinkoBoard');
    const ghost=button.cloneNode(true);
    ghost.classList.add('plinko-chip-ghost');
    ghost.removeAttribute('aria-label');
    document.body.appendChild(ghost);
    board?.classList.add('drag-ready');
    const move=(x,y)=>{
      ghost.style.left=`${x}px`;
      ghost.style.top=`${y}px`;
      const column=plinkoDropColumn(x,y);
      board?.classList.toggle('drop-active',column!==null);
      document.querySelectorAll('#plinkoDropZones i').forEach((zone,index)=>zone.classList.toggle('active',index===column));
    };
    move(ev.clientX,ev.clientY);
    const onMove=e=>{e.preventDefault();move(e.clientX,e.clientY);};
    const cleanup=()=>{
      document.removeEventListener('pointermove',onMove);
      document.removeEventListener('pointerup',finish);
      document.removeEventListener('pointercancel',cancel);
      ghost.remove();
      board?.classList.remove('drag-ready','drop-active');
      document.querySelectorAll('#plinkoDropZones i.active').forEach(zone=>zone.classList.remove('active'));
    };
    const finish=e=>{
      const column=plinkoDropColumn(e.clientX,e.clientY);
      cleanup();
      if(column!==null)dropPlinkoChip(column,button);
    };
    const cancel=()=>cleanup();
    document.addEventListener('pointermove',onMove,{passive:false});
    document.addEventListener('pointerup',finish,{once:true});
    document.addEventListener('pointercancel',cancel,{once:true});
  },{passive:false});
  button.addEventListener('keydown',ev=>{
    if((ev.key==='Enter'||ev.key===' ')&&!plinkoDropping&&!button.classList.contains('used')){
      ev.preventDefault();
      dropPlinkoChip(4,button);
    }
  });
}
function resetPlinko(){
  plinkoRunId++;
  plinkoDropping=false;
  plinkoChipsRemaining=5;
  plinkoTotal=0;
  closePlinkoGameOver();
  const chip=document.getElementById('plinkoChip');
  if(chip){
    chip.hidden=true;
    chip.classList.remove('dropping');
    chip.removeAttribute('style');
  }
  document.querySelectorAll('.plinko-slot.winner').forEach(slot=>slot.classList.remove('winner'));
  const total=document.getElementById('plinkoTotal');
  if(total)total.textContent='TOTAL $0';
  renderPlinkoChipRack();
}
function abortPlinko(){
  resetPlinko();
  stopAllSounds();
}
function openPlinko(){
  ensurePlinkoBuilt();
  resetPlinko();
  showScreen('plinkoScreen');
}
function closePlinkoGameOver(){
  document.getElementById('plinkoGameOver')?.classList.remove('open');
}
function showPlinkoGameOver(){
  const popup=document.getElementById('plinkoGameOver');
  const total=document.getElementById('plinkoFinalTotal');
  if(total)total.textContent=`Total: ${formatPlinkoValue(plinkoTotal)}`;
  popup?.classList.add('open');
  requestAnimationFrame(()=>document.getElementById('plinkoPlayAgainButton')?.focus());
}
function playPlinkoAgain(){
  resetPlinko();
  requestAnimationFrame(()=>document.querySelector('.plinko-rack-chip')?.focus());
}
async function dropPlinkoChip(startColumn,sourceChip){
  if(plinkoDropping||plinkoChipsRemaining<=0)return;
  ensurePlinkoBuilt();
  plinkoDropping=true;
  const run=++plinkoRunId;
  const alive=()=>run===plinkoRunId;
  const chip=document.getElementById('plinkoChip');
  document.querySelectorAll('.plinko-slot.winner').forEach(slot=>slot.classList.remove('winner'));
  sourceChip?.classList.add('used');
  if(sourceChip)sourceChip.disabled=true;
  plinkoChipsRemaining--;
  if(!chip)return;
  chip.hidden=false;
  chip.classList.remove('dropping');
  chip.classList.add('chip-red');
  let lane=Math.max(0,Math.min(PLINKO_VALUES.length-1,startColumn))+.5;
  chip.style.left=`${lane*(100/PLINKO_VALUES.length)}%`;
  chip.style.top='7%';
  chip.style.transform='translate(-50%,-50%) rotate(0deg)';
  void chip.offsetWidth;
  chip.classList.add('dropping');

  for(let row=0;row<8;row++){
    if(!alive())return;
    const rowDelay=300+Math.floor(Math.random()*481);
    if(row>0){
      let direction=Math.random()>=.5?.5:-.5;
      const min=row%2===1?1:.5;
      const max=row%2===1?8:8.5;
      if(lane+direction<min)direction=.5;
      else if(lane+direction>max)direction=-.5;
      lane+=direction;
    }
    chip.style.setProperty('--plinko-drop-duration',`${Math.max(220,rowDelay-45)}ms`);
    chip.style.left=`${lane*(100/PLINKO_VALUES.length)}%`;
    chip.style.top=`${19+row*8.2}%`;
    chip.style.transform=`translate(-50%,-50%) rotate(${row%2===0?-16:16}deg)`;
    await sleep(rowDelay);
    if(!alive())return;
    tone(1050,.055,'square',.035);
  }

  let landingDirection=Math.random()>=.5?.5:-.5;
  if(lane+landingDirection<.5)landingDirection=.5;
  else if(lane+landingDirection>8.5)landingDirection=-.5;
  lane+=landingDirection;
  const column=Math.round(lane-.5);
  chip.style.left=`${(column+.5)*(100/PLINKO_VALUES.length)}%`;
  chip.style.top='87%';
  chip.style.transform='translate(-50%,-50%) rotate(0deg)';
  await sleep(520);
  if(!alive())return;

  const value=PLINKO_VALUES[column];
  plinkoTotal+=value;
  document.querySelector(`.plinko-slot[data-index="${column}"]`)?.classList.add('winner');
  const total=document.getElementById('plinkoTotal');
  if(total)total.textContent=`TOTAL ${formatPlinkoValue(plinkoTotal)}`;
  plinkoDropping=false;
  if(value===0){
    tone(220,.2,'square',.05);tone(150,.28,'square',.045,.18);
  }else{
    ding();tone(1568,.18,'sine',.07,.22);
    if(value===10000)setTimeout(()=>{if(alive())speak('Ten thousand dollars');},380);
  }
  if(plinkoChipsRemaining===0){
    await sleep(850);
    if(alive())showPlinkoGameOver();
  }else{
    document.querySelector('.plinko-rack-chip:not(.used)')?.focus();
  }
}

// Cliffhanger
const CLIFFHANGER_CLIMB_MS=14500;
const CLIFFHANGER_PATH=[
  [8,83],[12,80],[24,73],[36,64],[48,58],
  [58,48],[69,41],[78,31],[87,24]
];
let cliffhangerProgress=0;
let cliffhangerClimbing=false;
let cliffhangerFalling=false;
let cliffhangerFrameId=0;
let cliffhangerLastTime=0;
let cliffhangerResetTimer=null;
let cliffhangerMusicPlaying=false;

function updateCliffhangerPosition(){
  const hiker=document.getElementById('cliffhangerHiker');
  if(!hiker)return;
  const x=8+cliffhangerProgress*79;
  let segment=CLIFFHANGER_PATH.length-2;
  for(let i=0;i<CLIFFHANGER_PATH.length-1;i++){
    if(x<=CLIFFHANGER_PATH[i+1][0]){segment=i;break;}
  }
  const [x1,y1]=CLIFFHANGER_PATH[segment];
  const [x2,y2]=CLIFFHANGER_PATH[segment+1];
  const segmentProgress=Math.max(0,Math.min(1,(x-x1)/(x2-x1)));
  const y=y1+(y2-y1)*segmentProgress;
  hiker.style.left=`${x}%`;
  hiker.style.top=`${y}%`;
  hiker.style.transform=`translate(-50%,-88%) rotate(${-8+Math.sin(cliffhangerProgress*Math.PI*8)*4}deg)`;
}
function setCliffhangerButton(label,pressed=false,disabled=false){
  const button=document.getElementById('cliffhangerStartButton');
  if(!button)return;
  button.textContent=label;
  button.setAttribute('aria-pressed',String(pressed));
  button.disabled=disabled;
}
function setCliffhangerLabel(text){
  document.getElementById('cliffhangerStage')?.setAttribute('aria-label',text);
}
function startCliffhangerMusic(){
  const audio=document.getElementById('cliffhangerAudio');
  if(!audio)return;
  cliffhangerMusicPlaying=true;
  audio.play().catch(()=>{cliffhangerMusicPlaying=false;});
}
function pauseCliffhangerMusic(){
  cliffhangerMusicPlaying=false;
  document.getElementById('cliffhangerAudio')?.pause();
  stopAllSounds();
}
function stopCliffhangerMusic(){
  cliffhangerMusicPlaying=false;
  const audio=document.getElementById('cliffhangerAudio');
  if(audio){audio.pause();audio.currentTime=0;}
  stopAllSounds();
}
function resetCliffhanger(){
  cliffhangerClimbing=false;
  cliffhangerFalling=false;
  cliffhangerProgress=0;
  cancelAnimationFrame(cliffhangerFrameId);
  clearTimeout(cliffhangerResetTimer);
  cliffhangerResetTimer=null;
  stopCliffhangerMusic();
  const stage=document.getElementById('cliffhangerStage');
  const hiker=document.getElementById('cliffhangerHiker');
  stage?.classList.remove('climbing');
  hiker?.classList.remove('falling');
  updateCliffhangerPosition();
  setCliffhangerButton('Start Climbing');
  setCliffhangerLabel('A hiker waiting at the bottom of a mountain incline');
}
function abortCliffhanger(){resetCliffhanger();}
function openCliffhanger(){
  resetCliffhanger();
  showScreen('cliffhangerScreen');
}
function pauseCliffhanger(){
  cliffhangerClimbing=false;
  cancelAnimationFrame(cliffhangerFrameId);
  document.getElementById('cliffhangerStage')?.classList.remove('climbing');
  pauseCliffhangerMusic();
  setCliffhangerButton('Start Climbing');
  setCliffhangerLabel(`The hiker is paused ${Math.round(cliffhangerProgress*100)} percent up the incline`);
}
function startCliffhanger(){
  if(cliffhangerFalling)return;
  cliffhangerClimbing=true;
  cliffhangerLastTime=performance.now();
  document.getElementById('cliffhangerStage')?.classList.add('climbing');
  setCliffhangerButton('Stop Climbing',true);
  setCliffhangerLabel('The hiker is climbing the mountain incline');
  startCliffhangerMusic();
  cliffhangerFrameId=requestAnimationFrame(cliffhangerStep);
}
function toggleCliffhanger(){
  if(cliffhangerFalling)return;
  if(cliffhangerClimbing)pauseCliffhanger();
  else startCliffhanger();
}
function cliffhangerStep(now){
  if(!cliffhangerClimbing)return;
  const elapsed=Math.min(80,Math.max(0,now-cliffhangerLastTime));
  cliffhangerLastTime=now;
  cliffhangerProgress=Math.min(1,cliffhangerProgress+elapsed/CLIFFHANGER_CLIMB_MS);
  updateCliffhangerPosition();
  if(cliffhangerProgress>=1){
    fallCliffhanger();
    return;
  }
  cliffhangerFrameId=requestAnimationFrame(cliffhangerStep);
}
function fallCliffhanger(){
  cliffhangerClimbing=false;
  cliffhangerFalling=true;
  cancelAnimationFrame(cliffhangerFrameId);
  stopCliffhangerMusic();
  const stage=document.getElementById('cliffhangerStage');
  const hiker=document.getElementById('cliffhangerHiker');
  stage?.classList.remove('climbing');
  if(hiker){void hiker.offsetWidth;hiker.classList.add('falling');}
  setCliffhangerButton('Oh no!',false,true);
  setCliffhangerLabel('The hiker is falling off the cliff');
  cliffhangerResetTimer=setTimeout(resetCliffhanger,1450);
}

// Race
const RACE_CATEGORIES={
  horses:{
    label:'Horses',
    competitors:[
      {name:'Midnight',image:'assets/race/horse-black.jpg',kind:'animal'},
      {name:'Snowball',image:'assets/race/horse-white.jpg',kind:'animal'},
      {name:'Goldie',image:'assets/race/horse-gold.jpg',kind:'animal',flip:true},
      {name:'Chestnut',image:'assets/race/horse-chestnut.jpg',kind:'animal',flip:true},
      {name:'Patches',image:'assets/race/horse-paint.jpg',kind:'animal'}
    ]
  },
  butterflies:{
    label:'Butterflies',
    competitors:[
      {name:'Monarch',image:'assets/race/butterfly-monarch.jpg',kind:'animal'},
      {name:'Karner Blue',image:'assets/race/butterfly-karner-blue.jpg',kind:'animal'},
      {name:'Swallowtail',image:'assets/race/butterfly-swallowtail.jpg',kind:'animal'},
      {name:'Painted Lady',image:'assets/race/butterfly-painted-lady.jpg',kind:'animal'},
      {name:'Cabbage White',image:'assets/race/butterfly-white.jpg',kind:'animal'}
    ]
  },
  popMachines:{
    label:'Pop Machines',
    competitors:[
      {name:'Coke',image:'assets/race/machine-coke.jpg',kind:'machine'},
      {name:'Pepsi',image:'assets/race/machine-pepsi.jpg',kind:'machine'},
      {name:'7UP',image:'assets/race/machine-7up.jpg',kind:'machine'},
      {name:'Aquafina',image:'assets/race/machine-aquafina.jpg',kind:'machine'},
      {name:'Dr Pepper',image:'assets/race/machine-drpepper.jpg',kind:'machine'}
    ]
  },
  pawPatrol:{
    label:'Paw Patrol',
    competitors:[
      {name:'Chase',image:'assets/race/paw-chase.jpg',kind:'character'},
      {name:'Marshall',image:'assets/race/paw-marshall.jpg',kind:'character'},
      {name:'Zuma',image:'assets/race/paw-zuma.jpg',kind:'character'},
      {name:'Skye',image:'assets/race/paw-skye.jpg',kind:'character'},
      {name:'Ryder',image:'assets/race/paw-ryder.jpg',kind:'character'}
    ]
  },
  gameShowHosts:{
    label:'Game Show Hosts',
    competitors:[
      {name:'Drew Carey',image:'assets/race/host-drew-close.jpg',kind:'portrait'},
      {name:'Pat Sajak',image:'assets/race/host-pat-close.jpg',kind:'portrait'},
      {name:'Vanna White',image:'assets/race/host-vanna-close.jpg',kind:'portrait'},
      {name:'Ryan Seacrest',image:'assets/race/host-ryan-close.jpg',kind:'portrait'},
      {name:'Ellen DeGeneres',image:'assets/race/host-ellen-close.jpg',kind:'portrait'}
    ]
  }
};
let raceCategory='horses';
let raceRunning=false;
let raceTimers=[];
let raceWinnerReturnFocus=null;

function clearRaceTimers(){
  raceTimers.forEach(clearTimeout);
  raceTimers=[];
}
function raceStatusText(text){
  const status=document.getElementById('raceStatus');
  if(status)status.textContent=text;
}
function closeRaceWinner(restoreFocus=true){
  document.getElementById('raceWinnerPopup')?.classList.remove('open');
  if(restoreFocus)raceWinnerReturnFocus?.focus?.();
  raceWinnerReturnFocus=null;
}
function showRaceWinner(competitor){
  const popup=document.getElementById('raceWinnerPopup');
  const image=document.getElementById('raceWinnerImage');
  const name=document.getElementById('raceWinnerName');
  if(!popup||!image||!name)return;
  raceWinnerReturnFocus=document.getElementById('raceStartButton');
  image.src=competitor.image;
  image.alt=`${competitor.name}, race winner`;
  image.classList.toggle('flipped',Boolean(competitor.flip));
  name.textContent=`${competitor.name} wins!`;
  popup.classList.add('open');
  requestAnimationFrame(()=>document.getElementById('raceWinnerCloseButton')?.focus());
}
function renderRaceCompetitors(){
  const track=document.getElementById('raceTrack');
  const category=RACE_CATEGORIES[raceCategory];
  if(!track||!category)return;
  track.classList.remove('running','finished');
  track.innerHTML=category.competitors.map((competitor,index)=>`
    <div class="race-lane" data-lane="${index+1}">
      <span class="race-lane-number" aria-hidden="true">${index+1}</span>
      <div class="race-runner" data-race-runner="${index}" style="--lane-color:${['#ef4444','#3b82f6','#22a65a','#f59e0b','#8b5cf6'][index]}">
        <span class="race-runner-picture ${competitor.kind}${competitor.flip?' flipped':''}"><img src="${competitor.image}" alt=""></span>
        <span class="race-runner-name">${competitor.name}</span>
        <span class="race-place-badge"></span>
      </div>
      <span class="race-finish-line" aria-hidden="true"></span>
    </div>`).join('');
  track.setAttribute('aria-label',`Five-lane ${category.label.toLowerCase()} race track`);
}
function selectRaceCategory(category,force=false){
  if(!RACE_CATEGORIES[category])return;
  closeRaceWinner(false);
  if(raceRunning&&!force){
    clearRaceTimers();
    raceRunning=false;
    try{window.speechSynthesis?.cancel();}catch(e){}
  }
  raceCategory=category;
  document.querySelectorAll('.race-category-btn').forEach(button=>{
    const active=button.dataset.raceCategory===category;
    button.disabled=false;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',String(active));
  });
  renderRaceCompetitors();
  raceStatusText(`${RACE_CATEGORIES[category].label} are ready!`);
  const start=document.getElementById('raceStartButton');
  if(start){start.textContent='Start Race';start.disabled=false;}
}
function abortRace(){
  clearRaceTimers();
  raceRunning=false;
  closeRaceWinner(false);
  document.querySelectorAll('.race-category-btn').forEach(button=>button.disabled=false);
  selectRaceCategory(raceCategory,true);
}
function openRace(){
  abortRace();
  showScreen('raceScreen');
}
function startRace(){
  if(raceRunning)return;
  closeRaceWinner(false);
  const category=RACE_CATEGORIES[raceCategory];
  const track=document.getElementById('raceTrack');
  const runners=[...document.querySelectorAll('[data-race-runner]')];
  const start=document.getElementById('raceStartButton');
  if(!category||!track||runners.length!==5||!start)return;

  const replaying=track.classList.contains('running')||start.textContent==='Race Again';
  clearRaceTimers();
  raceRunning=true;
  start.disabled=true;
  start.textContent=replaying?'Resetting…':'Get Ready…';
  track.classList.add('resetting');
  track.classList.remove('running','finished');
  runners.forEach(runner=>{
    runner.classList.remove('winner','place-1','place-2','place-3');
    const badge=runner.querySelector('.race-place-badge');
    if(badge){badge.textContent='';badge.removeAttribute('aria-label');}
  });
  if(replaying)raceStatusText('Back to the starting line…');
  void track.offsetWidth;

  const beginRace=()=>{
    if(!raceRunning)return;
    const winnerIndex=Math.floor(Math.random()*runners.length);
    const winnerDuration=5200+Math.random()*400;
    const trailingOrder=runners
      .map((_,index)=>index)
      .filter(index=>index!==winnerIndex)
      .sort(()=>Math.random()-.5);
    const trailingDurations=new Map(trailingOrder.map((index,place)=>[
      index,
      winnerDuration+(place+1)*1000+Math.random()*220
    ]));
    const durations=runners.map((runner,index)=>{
      const duration=index===winnerIndex?winnerDuration:trailingDurations.get(index);
      runner.style.setProperty('--race-duration',`${Math.round(duration)}ms`);
      return duration;
    });
    const podium=durations
      .map((duration,index)=>({duration,index}))
      .sort((a,b)=>a.duration-b.duration)
      .slice(0,3);
    start.textContent='Get Ready…';
    raceStatusText('On your marks… Get set…');

    announceRaceStart(()=>{
      if(!raceRunning)return;
      track.classList.remove('resetting');
      void track.offsetWidth;
      start.textContent='Racing…';
      raceStatusText('GO!');
      tone(880,.18,'square',.05);
      requestAnimationFrame(()=>requestAnimationFrame(()=>track.classList.add('running')));

      podium.forEach((result,place)=>{
        raceTimers.push(setTimeout(()=>{
          const competitor=category.competitors[result.index];
          const ordinal=['1st','2nd','3rd'][place];
          const runner=runners[result.index];
          runner?.classList.add(`place-${place+1}`);
          const badge=runner?.querySelector('.race-place-badge');
          if(badge){badge.textContent=ordinal;badge.setAttribute('aria-label',`${competitor.name} finished ${ordinal}`);}
          if(place===0){
            runner?.classList.add('winner');
            track.classList.add('finished');
            tone(1046,.16,'sine',.08);tone(1318,.2,'sine',.08,.14);tone(1568,.3,'sine',.08,.31);
          }else{
            tone(place===1?784:659,.2,'sine',.055);
          }
        },result.duration));
      });

      raceTimers.push(setTimeout(()=>{
        raceRunning=false;
        start.disabled=false;
        start.textContent='Race Again';
        raceStatusText('Race complete!');
        document.querySelectorAll('.race-category-btn').forEach(button=>button.disabled=false);
        showRaceWinner(category.competitors[winnerIndex]);
      },Math.max(...durations)+180));
    });
  };

  beginRace();
}

// Pushover
const PUSHOVER_PRIZES = [
  {name:'Hot Tub',emoji:'🛁',price:7199},
  {name:'Trip to Hawaii',emoji:'🌴',price:8436},
  {name:'Grand Piano',emoji:'🎹',price:5795},
  {name:'Home Gym',emoji:'🏋️',price:6298},
  {name:'Patio Set',emoji:'☀️',price:4850},
  {name:'Arcade Game',emoji:'🕹️',price:3999}
];
const PUSHOVER_BLOCK_COUNT=10;
const PUSHOVER_WINDOW_SIZE=4;
const PUSHOVER_MAX_PUSHES=PUSHOVER_BLOCK_COUNT-PUSHOVER_WINDOW_SIZE;
const PUSHOVER_PILE_POSITIONS=[
  {left:88,row:0,rotate:9},{left:79,row:0,rotate:-8},{left:70,row:0,rotate:6},
  {left:86,row:1,rotate:-5},{left:77,row:1,rotate:8},{left:68,row:1,rotate:-3}
];
let pushoverPrize=null;
let pushoverDigits=[];
let pushoverCorrectStart=0;
let pushoverPushCount=0;
let pushoverFinished=false;
let pushoverAnimating=false;
let pushoverTimers=[];
let pushoverDragPointer=null;
let pushoverDragStartX=0;
let pushoverDragDistance=0;

function clearPushoverTimers(){
  pushoverTimers.forEach(clearTimeout);
  pushoverTimers=[];
}
function makePushoverDigits(price,start){
  const priceDigits=String(price).split('');
  let digits;
  do{
    digits=Array.from({length:PUSHOVER_BLOCK_COUNT},()=>String(Math.floor(Math.random()*10)));
    priceDigits.forEach((digit,index)=>{digits[start+index]=digit;});
  }while(Array.from({length:PUSHOVER_MAX_PUSHES+1},(_,index)=>index).some(index=>
    index!==start && digits.slice(index,index+PUSHOVER_WINDOW_SIZE).join('')===String(price)
  ));
  return digits;
}
function pushoverWindowStart(){return PUSHOVER_MAX_PUSHES-pushoverPushCount;}
function pushoverWindowDigits(){return pushoverDigits.slice(pushoverWindowStart(),pushoverWindowStart()+PUSHOVER_WINDOW_SIZE).join('');}
function updatePushoverBoardLabel(){
  const board=document.getElementById('pushoverBoard');
  const shelf=document.getElementById('pushoverShelf');
  if(board)board.setAttribute('aria-label',`The price window shows ${pushoverWindowDigits().split('').join(' ')}. ${pushoverPushCount} of ${PUSHOVER_MAX_PUSHES} blocks pushed.`);
  if(shelf){
    const disabled=pushoverFinished||pushoverAnimating||pushoverPushCount>=PUSHOVER_MAX_PUSHES;
    shelf.setAttribute('aria-disabled',String(disabled));
    shelf.setAttribute('aria-label',disabled
      ? `The price window shows ${pushoverWindowDigits().split('').join(' ')}. No more blocks can be moved.`
      : `Drag the block row to the right, or press the Right Arrow key. The window shows ${pushoverWindowDigits().split('').join(' ')}.`
    );
  }
}
function renderPushoverBlocks(){
  const row=document.getElementById('pushoverBlockRow');
  const pileLayer=document.getElementById('pushoverPileLayer');
  if(!row)return;
  if(pileLayer)pileLayer.replaceChildren();
  row.innerHTML=pushoverDigits.map((digit,index)=>
    `<span class="pushover-block color-${index%5}" data-pushover-block="${index}" aria-hidden="true" style="--block-left:${index*(100/PUSHOVER_BLOCK_COUNT)}%">${digit}</span>`
  ).join('');
  updatePushoverBoardLabel();
}
function abortPushover(){
  clearPushoverTimers();
  pushoverAnimating=false;
  pushoverDragPointer=null;
  pushoverDragDistance=0;
  const row=document.getElementById('pushoverBlockRow');
  const shelf=document.getElementById('pushoverShelf');
  row?.classList.remove('dragging');
  row?.style.setProperty('--drag-x','0px');
  shelf?.classList.remove('dragging');
  try{window.speechSynthesis?.cancel();}catch(e){}
}
function newPushoverRound(){
  abortPushover();
  pushoverPrize=PUSHOVER_PRIZES[Math.floor(Math.random()*PUSHOVER_PRIZES.length)];
  pushoverCorrectStart=Math.floor(Math.random()*(PUSHOVER_MAX_PUSHES+1));
  pushoverDigits=makePushoverDigits(pushoverPrize.price,pushoverCorrectStart);
  pushoverPushCount=0;
  pushoverFinished=false;

  const prizeName=document.getElementById('pushoverPrizeName');
  const prizeEmoji=document.getElementById('pushoverPrizeEmoji');
  const actualPrice=document.getElementById('pushoverActualPrice');
  const doneButton=document.getElementById('pushoverDoneButton');
  const board=document.getElementById('pushoverBoard');
  if(prizeName)prizeName.textContent=pushoverPrize.name;
  if(prizeEmoji)prizeEmoji.textContent=pushoverPrize.emoji;
  if(actualPrice)actualPrice.textContent='$ ? ? ? ?';
  if(doneButton)doneButton.disabled=false;
  board?.classList.remove('won','lost');
  renderPushoverBlocks();
}
function openPushover(){
  showScreen('pushoverScreen');
  newPushoverRound();
}
function spawnPushoverFallingBlock(block,pileIndex,fromDrag){
  const board=document.getElementById('pushoverBoard');
  const shelf=document.getElementById('pushoverShelf');
  const layer=document.getElementById('pushoverPileLayer');
  const pile=PUSHOVER_PILE_POSITIONS[pileIndex];
  if(!board||!shelf||!layer||!block||!pile)return;
  const boardRect=board.getBoundingClientRect();
  const shelfRect=shelf.getBoundingClientRect();
  const blockRect=block.getBoundingClientRect();
  const colorClass=[...block.classList].find(name=>name.startsWith('color-'))||'color-0';
  const falling=document.createElement('span');
  const startLeft=(fromDrag?blockRect.left:shelfRect.right)-boardRect.left;
  const startTop=blockRect.top-boardRect.top;
  const targetLeft=board.clientWidth*(pile.left/100);
  const targetTop=board.clientHeight-(pile.row===0?98:145);
  falling.className=`pushover-falling-block ${colorClass}`;
  falling.textContent=block.textContent;
  falling.style.setProperty('--fall-start-left',`${startLeft}px`);
  falling.style.setProperty('--fall-start-top',`${startTop}px`);
  falling.style.setProperty('--fall-target-left',`${targetLeft}px`);
  falling.style.setProperty('--fall-target-top',`${targetTop}px`);
  falling.style.setProperty('--fall-rotate',`${pile.rotate}deg`);
  falling.style.setProperty('--fall-width',`${blockRect.width}px`);
  falling.style.setProperty('--fall-height',`${blockRect.height}px`);
  layer.appendChild(falling);
  requestAnimationFrame(()=>requestAnimationFrame(()=>falling.classList.add('settled')));
}
function commitPushoverBlock(fromDrag=false){
  if(pushoverFinished||pushoverPushCount>=PUSHOVER_MAX_PUSHES)return false;
  const row=document.getElementById('pushoverBlockRow');
  const droppedIndex=PUSHOVER_BLOCK_COUNT-1-pushoverPushCount;
  const dropped=document.querySelector(`[data-pushover-block="${droppedIndex}"]`);
  if(!row||!dropped)return false;
  spawnPushoverFallingBlock(dropped,pushoverPushCount,fromDrag);
  dropped.hidden=true;
  pushoverPushCount+=1;
  row.classList.toggle('committing',fromDrag);
  document.querySelectorAll('[data-pushover-block]').forEach(block=>{
    const index=Number(block.dataset.pushoverBlock);
    if(index<droppedIndex)block.style.setProperty('--block-left',`${(index+pushoverPushCount)*(100/PUSHOVER_BLOCK_COUNT)}%`);
  });
  if(fromDrag)requestAnimationFrame(()=>row.classList.remove('committing'));
  updatePushoverBoardLabel();
  tone(150+pushoverPushCount*18,.18,'square',.045);
  return true;
}
function pushPushoverBlocks(){
  if(pushoverFinished||pushoverAnimating||pushoverPushCount>=PUSHOVER_MAX_PUSHES)return;
  const doneButton=document.getElementById('pushoverDoneButton');
  pushoverAnimating=true;
  if(doneButton)doneButton.disabled=true;
  motor();
  commitPushoverBlock(false);
  pushoverTimers.push(setTimeout(()=>{
    pushoverAnimating=false;
    if(doneButton)doneButton.disabled=false;
    updatePushoverBoardLabel();
  },760));
}
function startPushoverDrag(event){
  if(pushoverFinished||pushoverAnimating||pushoverPushCount>=PUSHOVER_MAX_PUSHES||event.button>0)return;
  const shelf=event.currentTarget;
  const row=document.getElementById('pushoverBlockRow');
  const doneButton=document.getElementById('pushoverDoneButton');
  event.preventDefault();
  pushoverDragPointer=event.pointerId;
  pushoverDragStartX=event.clientX;
  pushoverDragDistance=0;
  shelf.setPointerCapture?.(event.pointerId);
  shelf.classList.add('dragging');
  row?.classList.add('dragging');
  row?.style.setProperty('--drag-x','0px');
  if(doneButton)doneButton.disabled=true;
}
function movePushoverDrag(event){
  if(event.pointerId!==pushoverDragPointer)return;
  event.preventDefault();
  const shelf=event.currentTarget;
  const row=document.getElementById('pushoverBlockRow');
  const slotWidth=shelf.getBoundingClientRect().width/PUSHOVER_BLOCK_COUNT;
  let distance=Math.max(0,event.clientX-pushoverDragStartX);
  while(distance>=slotWidth&&pushoverPushCount<PUSHOVER_MAX_PUSHES){
    row?.style.setProperty('--drag-x',`${slotWidth}px`);
    if(!commitPushoverBlock(true))break;
    pushoverDragStartX+=slotWidth;
    distance=Math.max(0,event.clientX-pushoverDragStartX);
  }
  pushoverDragDistance=pushoverPushCount>=PUSHOVER_MAX_PUSHES?0:Math.min(distance,slotWidth);
  row?.style.setProperty('--drag-x',`${pushoverDragDistance}px`);
}
function finishPushoverDrag(event){
  if(event.pointerId!==pushoverDragPointer)return;
  const shelf=event.currentTarget;
  const row=document.getElementById('pushoverBlockRow');
  const doneButton=document.getElementById('pushoverDoneButton');
  try{shelf.releasePointerCapture?.(event.pointerId);}catch(e){}
  pushoverDragPointer=null;
  pushoverDragDistance=0;
  shelf.classList.remove('dragging');
  row?.classList.remove('dragging');
  row?.style.setProperty('--drag-x','0px');
  if(doneButton)doneButton.disabled=false;
}
function endPushoverDrag(event){finishPushoverDrag(event);}
function cancelPushoverDrag(event){finishPushoverDrag(event);}
function pushoverShelfKey(event){
  if(!['ArrowRight',' ','Enter'].includes(event.key))return;
  event.preventDefault();
  pushPushoverBlocks();
}
function stopPushover(){
  if(pushoverFinished||pushoverAnimating||!pushoverPrize)return;
  pushoverFinished=true;
  const won=pushoverWindowStart()===pushoverCorrectStart;
  const actualPrice=document.getElementById('pushoverActualPrice');
  const doneButton=document.getElementById('pushoverDoneButton');
  const board=document.getElementById('pushoverBoard');
  if(actualPrice)actualPrice.textContent=`$${pushoverPrize.price.toLocaleString('en-US')}`;
  if(doneButton)doneButton.disabled=true;
  updatePushoverBoardLabel();
  board?.classList.add(won?'won':'lost');
  if(won){
    ding();
    speak(`You win the ${pushoverPrize.name}!`);
  }else{
    errorSound();
  }
}

// Bowling
const BOWLING_PIN_LAYOUT=[
  {left:50,top:85,scale:1},
  {left:39,top:64,scale:.92},{left:61,top:64,scale:.92},
  {left:29,top:43,scale:.84},{left:50,top:43,scale:.84},{left:71,top:43,scale:.84},
  {left:18,top:21,scale:.76},{left:39,top:21,scale:.76},{left:61,top:21,scale:.76},{left:82,top:21,scale:.76}
];
let bowlingFrames=Array.from({length:10},()=>[]);
let bowlingFrameIndex=0;
let bowlingStandingPins=new Set(BOWLING_PIN_LAYOUT.map((_,index)=>index));
let bowlingBusy=false;
let bowlingFinished=false;
let bowlingDragPointer=null;
let bowlingDragStartX=0;
let bowlingDragStartY=0;
let bowlingDragX=0;
let bowlingDragY=0;
let bowlingTimers=[];

function clearBowlingTimers(){bowlingTimers.forEach(clearTimeout);bowlingTimers=[];}
function bowlingLater(fn,delay){const timer=setTimeout(()=>{bowlingTimers=bowlingTimers.filter(item=>item!==timer);fn();},delay);bowlingTimers.push(timer);return timer;}
function abortBowling(){
  clearBowlingTimers();
  bowlingBusy=false;
  bowlingDragPointer=null;
  const lane=document.getElementById('bowlingLane');
  const ball=document.getElementById('bowlingBall');
  lane?.classList.remove('busy');
  ball?.classList.remove('dragging');
  if(ball){ball.style.transition='none';ball.style.transform='translate(0px, 0px) rotate(0deg)';}
  if(bowlingStrikeAudio){bowlingStrikeAudio.pause();bowlingStrikeAudio.currentTime=0;}
}
function openBowling(){showScreen('bowlingScreen');newBowlingGame();primeBowlingAudio();}
function newBowlingGame(){
  abortBowling();
  const restartButton=document.getElementById('bowlingRestartButton');
  if(restartButton)restartButton.hidden=true;
  bowlingFrames=Array.from({length:10},()=>[]);
  bowlingFrameIndex=0;
  bowlingStandingPins=new Set(BOWLING_PIN_LAYOUT.map((_,index)=>index));
  bowlingFinished=false;
  document.getElementById('bowlingLane')?.classList.remove('finished');
  renderBowlingPins();
  resetBowlingBall(false);
  renderBowlingScorecard();
}
function bowlingFrameIsComplete(frame,index){
  if(index<9)return frame[0]===10||frame.length>=2;
  if(frame.length<2)return false;
  if(frame[0]===10||frame[0]+frame[1]===10)return frame.length>=3;
  return true;
}
function followingBowlingRolls(frames,index,count){
  const rolls=[];
  for(let next=index+1;next<frames.length&&rolls.length<count;next++){
    for(const roll of frames[next]){rolls.push(roll);if(rolls.length===count)break;}
  }
  return rolls;
}
function calculateBowlingGameScores(frames){
  const scores=Array(10).fill(null);
  let cumulative=0;
  for(let index=0;index<10;index++){
    const frame=frames[index]||[];
    let frameScore=null;
    if(index===9){
      if(bowlingFrameIsComplete(frame,index))frameScore=frame.reduce((sum,roll)=>sum+roll,0);
    }else if(frame[0]===10){
      const bonus=followingBowlingRolls(frames,index,2);
      if(bonus.length===2)frameScore=10+bonus[0]+bonus[1];
    }else if(frame.length>=2&&frame[0]+frame[1]===10){
      const bonus=followingBowlingRolls(frames,index,1);
      if(bonus.length===1)frameScore=10+bonus[0];
    }else if(frame.length>=2){
      frameScore=frame[0]+frame[1];
    }
    if(frameScore===null)break;
    cumulative+=frameScore;
    scores[index]=cumulative;
  }
  return scores;
}
function bowlingRollMark(roll){return roll===0?'-':String(roll);}
function bowlingFrameMarks(frame,index){
  if(index<9){
    if(frame[0]===10)return ['','X'];
    return [frame[0]===undefined?'':bowlingRollMark(frame[0]),frame[1]===undefined?'':(frame[0]+frame[1]===10?'/':bowlingRollMark(frame[1]))];
  }
  const marks=['','',''];
  if(frame[0]!==undefined)marks[0]=frame[0]===10?'X':bowlingRollMark(frame[0]);
  if(frame[1]!==undefined){
    if(frame[0]===10)marks[1]=frame[1]===10?'X':bowlingRollMark(frame[1]);
    else marks[1]=frame[0]+frame[1]===10?'/':bowlingRollMark(frame[1]);
  }
  if(frame[2]!==undefined){
    if(frame[0]===10&&frame[1]!==10&&frame[1]+frame[2]===10)marks[2]='/';
    else marks[2]=frame[2]===10?'X':bowlingRollMark(frame[2]);
  }
  return marks;
}
function renderBowlingScorecard(){
  const host=document.getElementById('bowlingScorecard');
  if(!host)return;
  const scores=calculateBowlingGameScores(bowlingFrames);
  host.innerHTML=bowlingFrames.map((frame,index)=>{
    const marks=bowlingFrameMarks(frame,index);
    const current=!bowlingFinished&&index===bowlingFrameIndex;
    const complete=bowlingFrameIsComplete(frame,index);
    const score=scores[index]??'';
    const rollText=marks.filter(Boolean).join(', ')||'none';
    return `<div class="bowling-frame${index===9?' tenth':''}${current?' current':''}${complete?' complete':''}" aria-label="Frame ${index+1}, rolls ${rollText}, cumulative score ${score||'pending'}"><div class="bowling-frame-number">${index+1}</div><div class="bowling-frame-rolls">${marks.map(mark=>`<span>${mark}</span>`).join('')}</div><div class="bowling-frame-score">${score}</div></div>`;
  }).join('');
  const latest=scores.filter(score=>score!==null).at(-1)||0;
  const total=document.getElementById('bowlingTotal');
  if(total)total.textContent=`Total: ${latest}`;
}
function renderBowlingPins(){
  const host=document.getElementById('bowlingPins');
  if(!host)return;
  host.innerHTML=BOWLING_PIN_LAYOUT.map((pin,index)=>`<span class="bowling-pin${bowlingStandingPins.has(index)?'':' gone'}" data-bowling-pin="${index}" style="left:${pin.left}%;top:${pin.top}%;--pin-scale:${pin.scale};--fall-angle:${index%2?-78:78}deg"></span>`).join('');
}
function resetBowlingBall(animate=true){
  const ball=document.getElementById('bowlingBall');
  if(!ball)return;
  ball.classList.remove('dragging');
  ball.style.transition=animate?'transform .24s ease-out':'none';
  ball.style.transform='translate(0px, 0px) rotate(0deg)';
  bowlingDragX=0;bowlingDragY=0;
}
function startBowlingDrag(event){
  if(bowlingBusy||bowlingFinished||event.button>0)return;
  event.preventDefault();
  primeBowlingAudio();
  const ball=event.currentTarget;
  bowlingDragPointer=event.pointerId;
  bowlingDragStartX=event.clientX;bowlingDragStartY=event.clientY;
  bowlingDragX=0;bowlingDragY=0;
  ball.setPointerCapture?.(event.pointerId);
  ball.style.transition='none';
  ball.classList.add('dragging');
}
function moveBowlingDrag(event){
  if(event.pointerId!==bowlingDragPointer)return;
  event.preventDefault();
  const lane=document.getElementById('bowlingLane');
  const ball=document.getElementById('bowlingBall');
  if(!lane||!ball)return;
  bowlingDragX=Math.max(-lane.clientWidth*.28,Math.min(lane.clientWidth*.28,event.clientX-bowlingDragStartX));
  bowlingDragY=Math.max(-lane.clientHeight*.43,Math.min(0,event.clientY-bowlingDragStartY));
  ball.style.transform=`translate(${bowlingDragX}px, ${bowlingDragY}px) rotate(${bowlingDragX*.22}deg)`;
}
function finishBowlingDrag(event,cancelled=false){
  if(event.pointerId!==bowlingDragPointer)return;
  const ball=document.getElementById('bowlingBall');
  bowlingDragPointer=null;
  try{ball?.releasePointerCapture?.(event.pointerId);}catch(e){}
  ball?.classList.remove('dragging');
  if(cancelled||bowlingDragY>-58){resetBowlingBall(true);return;}
  const lane=document.getElementById('bowlingLane');
  const aim=lane?Math.max(-1.25,Math.min(1.25,bowlingDragX/(lane.clientWidth*.22))):0;
  const power=lane?Math.max(.35,Math.min(1,-bowlingDragY/(lane.clientHeight*.36))):.75;
  launchBowlingBall(aim,power);
}
function endBowlingDrag(event){finishBowlingDrag(event,false);}
function cancelBowlingDrag(event){finishBowlingDrag(event,true);}
function lostBowlingDrag(event){if(event.pointerId===bowlingDragPointer)finishBowlingDrag(event,false);}
function bowlingBallKey(event){if(!['Enter',' '].includes(event.key))return;event.preventDefault();primeBowlingAudio();if(!bowlingBusy&&!bowlingFinished)launchBowlingBall(0,.9);}
function chooseBowlingPinCount(aim,power){
  const available=bowlingStandingPins.size;
  if(!available||Math.abs(aim)>1.12)return 0;
  const nearestPinDistance=Math.min(...[...bowlingStandingPins].map(index=>Math.abs((BOWLING_PIN_LAYOUT[index].left-50)/32-aim)));
  const accuracy=available===10?Math.max(0,1-Math.abs(aim)*.72):Math.max(0,1-nearestPinDistance*.9);
  if(available===10&&power>.76&&Math.abs(aim)<.16&&Math.random()<.58)return 10;
  const quality=Math.max(.08,power*accuracy);
  const expected=available*(.18+.78*quality)+(Math.random()-.5)*2.6;
  let knocked=Math.max(0,Math.min(available,Math.round(expected)));
  if(available<10&&power>=.35&&nearestPinDistance<=.2)knocked=Math.max(1,knocked);
  return knocked;
}
function knockBowlingPins(count,aim){
  const candidates=[...bowlingStandingPins].sort((a,b)=>{
    const ax=(BOWLING_PIN_LAYOUT[a].left-50)/32;
    const bx=(BOWLING_PIN_LAYOUT[b].left-50)/32;
    return Math.abs(ax-aim)+Math.random()*.2-(Math.abs(bx-aim)+Math.random()*.2);
  });
  const knocked=candidates.slice(0,count);
  knocked.forEach(index=>{
    bowlingStandingPins.delete(index);
    const pin=document.querySelector(`[data-bowling-pin="${index}"]`);
    pin?.classList.add('knocked');
  });
  return knocked;
}
function launchBowlingBall(aim,power){
  if(bowlingBusy||bowlingFinished)return;
  const lane=document.getElementById('bowlingLane');
  const ball=document.getElementById('bowlingBall');
  if(!lane||!ball)return;
  bowlingBusy=true;
  primeBowlingAudio();
  lane.classList.add('busy');
  const duration=Math.round(900-power*330);
  const pinDeck=document.querySelector('.bowling-pin-deck');
  const pinSpread=(pinDeck?.clientWidth||lane.clientWidth*.38)*.32;
  const targetX=Math.max(-pinSpread*1.25,Math.min(pinSpread*1.25,aim*pinSpread));
  const targetY=-(lane.clientHeight-95);
  ball.classList.remove('dragging');
  ball.style.transition=`transform ${duration}ms cubic-bezier(.18,.65,.3,1)`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ball.style.transform=`translate(${targetX}px, ${targetY}px) rotate(${720+power*540}deg) scale(.46)`;}));
  let knockedCount=0;
  bowlingLater(()=>{
    knockedCount=chooseBowlingPinCount(aim,power);
    knockBowlingPins(knockedCount,aim);
    if(knockedCount)playBowlingPinCrash(knockedCount);
  },Math.max(250,duration-45));
  bowlingLater(()=>recordBowlingRoll(knockedCount),duration+480);
}
function recordBowlingRoll(pins){
  if(bowlingFinished)return;
  const frame=bowlingFrames[bowlingFrameIndex];
  frame.push(pins);
  let resetRack=false;
  let completedGame=false;
  if(bowlingFrameIndex<9){
    if(frame[0]===10||frame.length===2){
      bowlingFrameIndex+=1;
      resetRack=true;
    }
  }else if(frame.length===1){
    if(frame[0]===10)resetRack=true;
  }else if(frame.length===2){
    if(frame[0]===10){
      if(frame[1]===10)resetRack=true;
    }else if(frame[0]+frame[1]===10)resetRack=true;
    else completedGame=true;
  }else completedGame=true;
  renderBowlingScorecard();
  if(completedGame){
    bowlingFinished=true;bowlingBusy=false;
    document.getElementById('bowlingLane')?.classList.add('finished');
    const restartButton=document.getElementById('bowlingRestartButton');
    if(restartButton)restartButton.hidden=false;
    renderBowlingScorecard();
    return;
  }
  bowlingLater(()=>{
    if(resetRack)bowlingStandingPins=new Set(BOWLING_PIN_LAYOUT.map((_,index)=>index));
    renderBowlingPins();
    resetBowlingBall(false);
    bowlingBusy=false;
    document.getElementById('bowlingLane')?.classList.remove('busy');
  },720);
}

// Basketball
const BASKETBALL_HIGH_SCORE_KEY='funMachinesBasketballHighScore';
const BASKETBALL_GAME_DURATION_MS=60000;
function loadBasketballHighScore(){
  try{return Math.max(0,Number.parseInt(localStorage.getItem(BASKETBALL_HIGH_SCORE_KEY)||'0',10)||0);}catch(e){return 0;}
}
let basketballScore=0;
let basketballHighScore=loadBasketballHighScore();
let basketballTimeRemaining=60;
let basketballClockTimer=null;
let basketballClockEnd=0;
let basketballClockRunning=false;
let basketballExpired=false;
let basketballBusy=false;
let basketballDragPointer=null;
let basketballDragStartX=0;
let basketballDragStartY=0;
let basketballDragX=0;
let basketballDragY=0;
let basketballTimers=[];
let basketballAnimation=null;
let basketballRunId=0;
let basketballCountdownBuffer=null;
let basketballCountdownLoading=null;
let basketballCountdownSource=null;
let basketballCountdownPlaybackStarted=false;

function clearBasketballTimers(){basketballTimers.forEach(clearTimeout);basketballTimers=[];}
function basketballLater(fn,delay){const runId=basketballRunId;const timer=setTimeout(()=>{basketballTimers=basketballTimers.filter(item=>item!==timer);if(runId===basketballRunId)fn();},delay);basketballTimers.push(timer);return timer;}
function renderBasketballScore(){
  const score=document.getElementById('basketballScore');
  const highScore=document.getElementById('basketballHighScore');
  const time=document.getElementById('basketballTime');
  if(score)score.textContent=String(basketballScore);
  if(highScore)highScore.textContent=String(basketballHighScore);
  if(time)time.textContent=String(basketballTimeRemaining);
  time?.closest('.basketball-clock')?.classList.toggle('urgent',basketballClockRunning&&basketballTimeRemaining<=10);
}
function saveBasketballHighScore(){
  if(basketballScore<=basketballHighScore)return;
  basketballHighScore=basketballScore;
  try{localStorage.setItem(BASKETBALL_HIGH_SCORE_KEY,String(basketballHighScore));}catch(e){}
  renderBasketballScore();
}
function loadBasketballCountdownAudio(){
  if(basketballCountdownBuffer)return Promise.resolve(basketballCountdownBuffer);
  if(basketballCountdownLoading)return basketballCountdownLoading;
  const ctx=audioCtx();
  if(!ctx)return Promise.resolve(null);
  basketballCountdownLoading=fetch('./assets/basketball-crowd-countdown.mp3')
    .then(response=>{if(!response.ok)throw new Error('Crowd countdown failed to load');return response.arrayBuffer();})
    .then(bytes=>new Promise((resolve,reject)=>ctx.decodeAudioData(bytes,resolve,reject)))
    .then(buffer=>{basketballCountdownBuffer=buffer;return buffer;})
    .catch(()=>null);
  return basketballCountdownLoading;
}
function basketballCountdownElement(){return document.getElementById('basketballCountdownAudio');}
function primeBasketballCountdownAudio(){
  const media=basketballCountdownElement();
  if(media&&!media.dataset.unlocked&&!media.dataset.unlocking){
    media.dataset.unlocking='true';
    media.muted=true;
    const unlock=media.play();
    if(unlock?.then)unlock.then(()=>{
      media.pause();
      media.currentTime=5.45;
      media.muted=false;
      media.dataset.unlocked='true';
      delete media.dataset.unlocking;
    }).catch(()=>{
      media.muted=false;
      delete media.dataset.unlocking;
    });
  }
  audioCtx();
  loadBasketballCountdownAudio();
}
async function playBasketballCrowdCountdown(){
  basketballCountdownPlaybackStarted=true;
  const media=basketballCountdownElement();
  if(media){
    try{
      media.pause();
      media.currentTime=5.45;
      media.muted=false;
      media.volume=1;
      await media.play();
      if(!basketballCountdownPlaybackStarted){media.pause();return;}
      document.getElementById('basketballCourt')?.classList.add('countdown-playing');
      media.onended=()=>document.getElementById('basketballCourt')?.classList.remove('countdown-playing');
      return;
    }catch(e){}
  }
  const ctx=audioCtx();
  const buffer=await loadBasketballCountdownAudio();
  if(!ctx||!buffer||!basketballCountdownPlaybackStarted)return;
  if(ctx.state==='suspended'){
    try{await ctx.resume();}catch(e){}
  }
  try{basketballCountdownSource?.stop();}catch(e){}
  const source=ctx.createBufferSource();
  const gain=ctx.createGain();
  source.buffer=buffer;gain.gain.value=.88;
  source.connect(gain);gain.connect(ctx.destination);
  basketballCountdownSource=source;
  document.getElementById('basketballCourt')?.classList.add('countdown-playing');
  source.onended=()=>{
    if(basketballCountdownSource===source)basketballCountdownSource=null;
    document.getElementById('basketballCourt')?.classList.remove('countdown-playing');
  };
  source.start(ctx.currentTime,5.45);
}
function hideBasketballGameOver(){
  document.getElementById('basketballGameOver')?.classList.remove('open');
}
function showBasketballGameOver(){
  saveBasketballHighScore();
  const popup=document.getElementById('basketballGameOver');
  const finalScore=document.getElementById('basketballFinalScore');
  const finalHigh=document.getElementById('basketballFinalHighScore');
  if(finalScore)finalScore.textContent=String(basketballScore);
  if(finalHigh)finalHigh.textContent=String(basketballHighScore);
  popup?.classList.add('open');
  requestAnimationFrame(()=>document.getElementById('basketballGameOverOk')?.focus());
}
function closeBasketballGameOver(){
  hideBasketballGameOver();
  resetBasketball();
  requestAnimationFrame(()=>document.getElementById('basketballBall')?.focus());
}
function stopBasketballClock(){
  clearInterval(basketballClockTimer);
  basketballClockTimer=null;
  basketballClockRunning=false;
}
function expireBasketballClock(){
  stopBasketballClock();
  basketballTimeRemaining=0;
  basketballExpired=true;
  basketballDragPointer=null;
  document.getElementById('basketballCourt')?.classList.add('expired');
  renderBasketballScore();
  if(!basketballBusy)resetBasketballBall(true);
  showBasketballGameOver();
}
function updateBasketballClock(){
  if(!basketballClockRunning)return;
  const remaining=Math.max(0,Math.ceil((basketballClockEnd-Date.now())/1000));
  if(remaining!==basketballTimeRemaining){
    basketballTimeRemaining=remaining;
    renderBasketballScore();
    if(remaining===5)playBasketballCrowdCountdown();
  }
  if(remaining<=0)expireBasketballClock();
}
function startBasketballClock(){
  if(basketballClockRunning||basketballExpired)return;
  basketballClockRunning=true;
  basketballClockEnd=Date.now()+BASKETBALL_GAME_DURATION_MS;
  basketballTimeRemaining=60;
  renderBasketballScore();
  basketballClockTimer=setInterval(updateBasketballClock,200);
}
function resetBasketballBall(animate=true){
  const ball=document.getElementById('basketballBall');
  if(!ball)return;
  basketballAnimation?.cancel();basketballAnimation=null;
  ball.classList.remove('dragging','shooting');
  ball.style.transition=animate?'transform .24s ease-out, opacity .18s':'none';
  ball.style.transform='translate(0px, 0px) rotate(0deg) scale(1)';
  ball.style.opacity='1';
  basketballDragX=0;basketballDragY=0;
}
function abortBasketball(){
  basketballRunId+=1;
  clearBasketballTimers();
  stopBasketballClock();
  basketballAnimation?.cancel();basketballAnimation=null;
  basketballBusy=false;
  basketballDragPointer=null;
  hideBasketballGameOver();
  basketballCountdownPlaybackStarted=false;
  const countdownMedia=basketballCountdownElement();
  if(countdownMedia){
    countdownMedia.pause();
    countdownMedia.currentTime=5.45;
    countdownMedia.onended=null;
  }
  try{basketballCountdownSource?.stop();}catch(e){}
  basketballCountdownSource=null;
  document.getElementById('basketballCourt')?.classList.remove('countdown-playing');
  document.getElementById('basketballCourt')?.classList.remove('expired');
  document.getElementById('basketballHoop')?.classList.remove('scored');
  resetBasketballBall(false);
}
function openBasketball(){showScreen('basketballScreen');resetBasketball();}
function resetBasketball(){
  abortBasketball();
  basketballScore=0;
  basketballTimeRemaining=60;
  basketballExpired=false;
  renderBasketballScore();
}
function startBasketballDrag(event){
  if(basketballBusy||basketballExpired||event.button>0)return;
  event.preventDefault();
  audioCtx();
  primeBasketballCountdownAudio();
  const ball=event.currentTarget;
  basketballDragPointer=event.pointerId;
  basketballDragStartX=event.clientX;basketballDragStartY=event.clientY;
  basketballDragX=0;basketballDragY=0;
  ball.setPointerCapture?.(event.pointerId);
  ball.style.transition='none';
  ball.classList.add('dragging');
}
function moveBasketballDrag(event){
  if(event.pointerId!==basketballDragPointer)return;
  event.preventDefault();
  const court=document.getElementById('basketballCourt');
  const ball=document.getElementById('basketballBall');
  if(!court||!ball)return;
  basketballDragX=Math.max(-court.clientWidth*.36,Math.min(court.clientWidth*.36,event.clientX-basketballDragStartX));
  basketballDragY=Math.max(-court.clientHeight*.46,Math.min(24,event.clientY-basketballDragStartY));
  ball.style.transform=`translate(${basketballDragX}px, ${basketballDragY}px) rotate(${basketballDragX*.5}deg) scale(.96)`;
}
function finishBasketballDrag(event,cancelled=false){
  if(event.pointerId!==basketballDragPointer)return;
  const ball=document.getElementById('basketballBall');
  basketballDragPointer=null;
  try{ball?.releasePointerCapture?.(event.pointerId);}catch(e){}
  ball?.classList.remove('dragging');
  if(cancelled||basketballDragY>-48){resetBasketballBall(true);return;}
  const court=document.getElementById('basketballCourt');
  const aim=court?Math.max(-1.25,Math.min(1.25,basketballDragX/(court.clientWidth*.24))):0;
  const power=court?Math.max(.38,Math.min(1,-basketballDragY/(court.clientHeight*.34))):.8;
  launchBasketball(aim,power);
}
function endBasketballDrag(event){finishBasketballDrag(event,false);}
function cancelBasketballDrag(event){finishBasketballDrag(event,true);}
function lostBasketballDrag(event){if(event.pointerId===basketballDragPointer)finishBasketballDrag(event,false);}
function basketballBallKey(event){if(!['Enter',' '].includes(event.key))return;event.preventDefault();audioCtx();primeBasketballCountdownAudio();if(!basketballBusy&&!basketballExpired)launchBasketball(0,.82);}
function playBasketballSwish(){
  const ctx=audioCtx();
  if(!ctx)return;
  const duration=.42;
  const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate);
  const samples=buffer.getChannelData(0);
  for(let index=0;index<samples.length;index++){
    const progress=index/samples.length;
    const envelope=Math.sin(Math.PI*progress)**1.35;
    samples[index]=(Math.random()*2-1)*envelope;
  }
  const source=ctx.createBufferSource();
  const filter=ctx.createBiquadFilter();
  const gain=ctx.createGain();
  const now=ctx.currentTime;
  source.buffer=buffer;
  filter.type='bandpass';
  filter.Q.value=.7;
  filter.frequency.setValueAtTime(2600,now);
  filter.frequency.exponentialRampToValueAtTime(850,now+duration);
  gain.gain.setValueAtTime(.0001,now);
  gain.gain.exponentialRampToValueAtTime(.2,now+.035);
  gain.gain.exponentialRampToValueAtTime(.055,now+.22);
  gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
  source.connect(filter);filter.connect(gain);gain.connect(ctx.destination);
  source.start(now);source.stop(now+duration);
}
function playBasketballMiss(){tone(150,.09,'triangle',.055);tone(105,.12,'triangle',.045,.08);}
function launchBasketball(aim,power){
  if(basketballBusy||basketballExpired)return;
  const court=document.getElementById('basketballCourt');
  const ball=document.getElementById('basketballBall');
  const rim=document.querySelector('#basketballHoop .basketball-rim');
  if(!court||!ball||!rim)return;
  basketballBusy=true;
  startBasketballClock();
  tone(120,.055,'triangle',.035);

  const ballRect=ball.getBoundingClientRect();
  const rimRect=rim.getBoundingClientRect();
  const baseX=ballRect.left+ballRect.width/2-basketballDragX;
  const baseY=ballRect.top+ballRect.height/2-basketballDragY;
  const made=Math.abs(aim)<=.33;
  const rimOffset=made?aim*rimRect.width*.2:aim*rimRect.width*1.05;
  const targetX=rimRect.left+rimRect.width/2-baseX+rimOffset;
  const targetY=rimRect.top+rimRect.height/2-baseY;
  const apexY=targetY-court.clientHeight*(.11+.08*power);
  const duration=Math.round(940-power*170);
  const spin=aim*260+620;
  const startTransform=`translate(${basketballDragX}px, ${basketballDragY}px) rotate(${basketballDragX*.5}deg) scale(.96)`;
  let frames;
  if(made){
    frames=[
      {offset:0,transform:startTransform,opacity:1},
      {offset:.48,transform:`translate(${targetX*.52}px, ${apexY}px) rotate(${spin*.52}deg) scale(.72)`,opacity:1},
      {offset:.72,transform:`translate(${targetX}px, ${targetY}px) rotate(${spin}deg) scale(.58)`,opacity:1},
      {offset:.84,transform:`translate(${targetX}px, ${targetY+88}px) rotate(${spin+170}deg) scale(.53)`,opacity:1},
      {offset:1,transform:`translate(${targetX+aim*28}px, ${targetY+court.clientHeight*.58}px) rotate(${spin+500}deg) scale(.72)`,opacity:0}
    ];
  }else{
    const direction=aim<0?-1:1;
    frames=[
      {offset:0,transform:startTransform,opacity:1},
      {offset:.5,transform:`translate(${targetX*.54}px, ${apexY}px) rotate(${spin*.55}deg) scale(.73)`,opacity:1},
      {offset:.72,transform:`translate(${targetX}px, ${targetY}px) rotate(${spin}deg) scale(.6)`,opacity:1},
      {offset:1,transform:`translate(${targetX+direction*150}px, ${targetY+court.clientHeight*.62}px) rotate(${spin+540}deg) scale(.82)`,opacity:0}
    ];
  }
  ball.classList.remove('dragging');
  ball.classList.add('shooting');
  ball.style.transition='none';
  basketballAnimation=ball.animate(frames,{duration,easing:'cubic-bezier(.22,.55,.3,1)',fill:'forwards'});
  basketballLater(()=>{
    if(made&&!basketballExpired){
      basketballScore+=2;
      saveBasketballHighScore();
      renderBasketballScore();
      const hoop=document.getElementById('basketballHoop');
      hoop?.classList.remove('scored');
      void hoop?.offsetWidth;
      hoop?.classList.add('scored');
      playBasketballSwish();
    }else playBasketballMiss();
  },duration*.72);
  basketballLater(()=>{
    basketballBusy=false;
    document.getElementById('basketballHoop')?.classList.remove('scored');
    resetBasketballBall(false);
  },duration+130);
}

// Security alarm keypad
let alarmDigits='';
let alarmAcceptTimer=null;
function openAlarmPanel(){
  clearTimeout(alarmAcceptTimer);
  const display=document.getElementById('alarmDisplay');
  const armed=document.getElementById('alarmArmedIndicator');
  display?.classList.remove('accepted');
  armed?.classList.remove('on');
  updateAlarmDisplay();
  showScreen('alarmScreen');
}
function updateAlarmDisplay(){
  const display=document.getElementById('alarmDisplay');
  if(!display)return;
  display.textContent=alarmDigits || '0';
  requestAnimationFrame(()=>{display.scrollLeft=display.scrollWidth;});
}
function alarmPress(key){
  const display=document.getElementById('alarmDisplay');
  const armed=document.getElementById('alarmArmedIndicator');
  clearTimeout(alarmAcceptTimer);
  display?.classList.remove('accepted');
  armed?.classList.remove('on');

  if(/^\d$/.test(key)){
    if(alarmDigits.length<24) alarmDigits+=key;
    tone(920,.065,'sine',.05);
    updateAlarmDisplay();
    return;
  }
  if(key==='CLR'){
    alarmDigits='';
    tone(390,.09,'square',.045);
    updateAlarmDisplay();
    return;
  }
  if(key==='OK'){
    if(!alarmDigits){
      errorSound();
      return;
    }
    tone(880,.11,'sine',.065);
    tone(1320,.16,'sine',.065,.12);
    display?.classList.add('accepted');
    armed?.classList.add('on');
    alarmAcceptTimer=setTimeout(()=>{
      display?.classList.remove('accepted');
      armed?.classList.remove('on');
    },1100);
  }
}
document.addEventListener('keydown',(ev)=>{
  if(!document.getElementById('alarmScreen')?.classList.contains('active'))return;
  if(/^\d$/.test(ev.key)){
    ev.preventDefault();
    alarmPress(ev.key);
  }else if(ev.key==='Enter'){
    ev.preventDefault();
    alarmPress('OK');
  }else if(ev.key==='Backspace'||ev.key==='Delete'){
    ev.preventDefault();
    alarmPress('CLR');
  }
});

function trapDialogFocus(ev,dialog){
  const controls=[...dialog.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')]
    .filter(el=>!el.disabled&&el.offsetParent!==null);
  if(!controls.length)return;
  const first=controls[0],last=controls[controls.length-1];
  if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus();}
  else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus();}
}
document.addEventListener('keydown',ev=>{
  const bottle=document.getElementById('bottlePopup');
  const keypad=document.getElementById('keypadModal');
  const wheelResult=document.getElementById('wheelResultPopup');
  const plinkoGameOver=document.getElementById('plinkoGameOver');
  const raceWinner=document.getElementById('raceWinnerPopup');
  const basketballGameOver=document.getElementById('basketballGameOver');
  const dialog=[bottle,keypad,wheelResult,plinkoGameOver,raceWinner,basketballGameOver].find(el=>el?.classList.contains('open'));
  if(!dialog)return;
  if(ev.key==='Escape'){
    ev.preventDefault();
    if(dialog===bottle)closeBottlePopup();
    else if(dialog===keypad)closeKeypad();
    else if(dialog===wheelResult)closeWheelResult();
    else if(dialog===raceWinner)closeRaceWinner();
    else if(dialog===basketballGameOver)closeBasketballGameOver();
    else playPlinkoAgain();
  }else if(ev.key==='Tab'){
    trapDialogFocus(ev,dialog);
  }
});

document.getElementById('machineFace')?.addEventListener('keydown',ev=>{
  if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();onMachineFaceClick();}
});

initThumbs();renderCoordLabels();buildFloorButtons();updateKeypadDisplay();setCredit(0);
renderBigWheelCardPreview();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

