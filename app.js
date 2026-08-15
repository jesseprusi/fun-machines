const APP_VERSION = '0.1.0-rc1';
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
const PRICE_CENTS = 125;
let credit = 0;
let currentCode = '';
let currentFloor = 'L';
let stopQueue = [];
let moving = false;
let interiorDoorsOpen = false;
let lobbyDoorOpen = false;
let openLobbyOnArrival = false;

function showScreen(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));document.getElementById(id).classList.add('active');}
function audioCtx(){const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return null;if(!window._audioCtx)window._audioCtx=new Ctx();if(window._audioCtx.state==='suspended')window._audioCtx.resume();return window._audioCtx;}
function tone(freq=880,duration=.13,type='sine',volume=.12,delay=0){const ctx=audioCtx();if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(0.0001,ctx.currentTime+delay);g.gain.exponentialRampToValueAtTime(volume,ctx.currentTime+delay+.01);g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+delay+duration);o.connect(g);g.connect(ctx.destination);o.start(ctx.currentTime+delay);o.stop(ctx.currentTime+delay+duration+.03)}
function ding(){tone(1046,.18,'sine',.12);tone(1318,.26,'sine',.10,.12)}
function clickBeep(){tone(680,.08,'square',.05)}
function motor(){tone(120,.55,'sawtooth',.025);tone(160,.55,'sawtooth',.015)}
function coinSound(){tone(1300,.05,'square',.06);tone(900,.08,'square',.05,.08)}
function errorSound(){tone(180,.16,'square',.05)}
function speak(text){try{window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=.95;window.speechSynthesis.speak(u)}catch(e){}}
function formatCents(c){return (c/100).toFixed(2)}
function setCredit(c){credit=c; const cv=document.getElementById('creditValue'); if(cv) cv.textContent=formatCents(credit); const mc=document.getElementById('modalCredit'); if(mc) mc.textContent=formatCents(credit); const pc=document.getElementById('pepsiCreditValue'); if(pc) pc.textContent=formatCents(credit);}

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

function attachMoneyPointerDrag(button){
  button.addEventListener('pointerdown', (ev)=>{
    if(ev.button !== undefined && ev.button !== 0) return;
    ev.preventDefault();

    const target=document.getElementById(button.dataset.target);
    if(!target) return;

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
      target.classList.toggle('money-target-active', pointInsideElement(x,y,target));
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
      target.classList.remove('money-target-active');

      const accepted=pointInsideElement(e.clientX,e.clientY,target);
      ghost.remove();

      if(accepted){
        setCredit(credit + parseInt(button.dataset.value,10));
        coinSound();
        if(button.dataset.target==='pepsiFace'){
          const note=document.getElementById('pepsiNote');
          if(note) note.textContent='Now tap a drink directly on the machine.';
        }else{
          const note=document.querySelector('.coke-note');
          if(note) note.textContent='Tap the machine to choose a drink.';
        }
      }
    };

    const cancel=(e)=>{
      button.removeEventListener('pointermove',onMove);
      button.removeEventListener('pointerup',finish);
      button.removeEventListener('pointercancel',cancel);
      target.classList.remove('money-target-active');
      ghost.remove();
    };

    button.addEventListener('pointermove',onMove,{passive:false});
    button.addEventListener('pointerup',finish,{once:true});
    button.addEventListener('pointercancel',cancel,{once:true});
  },{passive:false});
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
    b.dataset.target='machineFace';
    b.setAttribute('aria-label', `${val===100?'One dollar':val+' cent coin'}; drag onto Coke machine`);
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

function openMachine(id){renderMoneyBank();resetMoney();showScreen('machineScreen');}
function onMachineFaceClick(){if(credit<=0){document.querySelector('.coke-note').textContent='Add any amount of money onto the machine first.';errorSound();return;}openKeypad();}
function openKeypad(){currentCode='';updateKeypadDisplay();document.getElementById('popupNote').textContent='';document.getElementById('keypadModal').classList.add('open');document.getElementById('modalCredit').textContent=formatCents(credit);}
function closeKeypad(){document.getElementById('keypadModal').classList.remove('open');}
function closeBottlePopup(){document.getElementById('bottlePopup').classList.remove('open');document.getElementById('dispensedItem').classList.remove('drop');}
function updateKeypadDisplay(){document.getElementById('keypadDisplay').textContent=currentCode || '--';}
function pressKey(key){if(key==='CLR'){currentCode='';updateKeypadDisplay();document.getElementById('popupNote').textContent='';return;}if(key==='OK'){attemptDispense();return;}if(currentCode.length===0 && /[ABC]/.test(key)){currentCode=key;clickBeep();} else if(currentCode.length===1 && /[1-6]/.test(key)){currentCode+=key;clickBeep();} else {errorSound();} updateKeypadDisplay();}
function attemptDispense(){const note=document.getElementById('popupNote');const product=PRODUCT_MAP[currentCode];if(!product){note.textContent='Enter a valid code like A1 or B3.';errorSound();return;}if(credit<=0){note.textContent='Add money first.';errorSound();return;}setCredit(Math.max(0, credit-PRICE_CENTS));dispenseProduct(product);note.textContent=`${product.name} dispensing...`;setTimeout(closeKeypad,300);}
function dispenseProduct(product){tone(150,.35,'sawtooth',.03);tone(110,.4,'sawtooth',.025,.18);const item=document.getElementById('dispensedItem');document.getElementById('bottlePopupTitle').textContent=product.name;item.innerHTML=`<img src="${product.img}" alt="${product.name}">`;item.classList.remove('drop');document.getElementById('bottlePopup').classList.add('open');void item.offsetWidth;setTimeout(()=>{item.classList.add('drop');tone(95,.12,'square',.08);setTimeout(()=>{ding();speak(product.name);document.querySelector('.coke-note').textContent=`Purchased: ${product.name}`;},340);},250)}


function openPepsiMachine(){renderPepsiMoneyBank();resetMoney();renderPepsiHotspots();showScreen('pepsiScreen');}
function renderPepsiMoneyBank(){
  const bank=document.getElementById('pepsiMoneyBank');
  bank.innerHTML='';
  const items=[['nickel','coin',5],['dime','coin',10],['quarter','coin',25],['dollar','bill',100]];
  items.forEach(([art,type,val],i)=>{
    const b=document.createElement('button');
    b.className=`money ${type}`;
    b.type='button';
    b.draggable=false;
    b.dataset.type=type;
    b.dataset.value=val;
    b.dataset.target='pepsiFace';
    b.setAttribute('aria-label', `${val===100?'One dollar':val+' cent coin'}; drag onto Pepsi machine`);
    b.innerHTML=ART[art];
    attachMoneyPointerDrag(b);
    bank.appendChild(b);
  });
}
function onPepsiFaceOver(ev){ev.preventDefault();document.getElementById('pepsiFace').classList.add('drop-over');}
function onPepsiFaceLeave(ev){document.getElementById('pepsiFace').classList.remove('drop-over');}
function onPepsiFaceDrop(ev){ev.preventDefault();document.getElementById('pepsiFace').classList.remove('drop-over');const data=safeMoneyData(ev);if(!data){errorSound();return;}setCredit(credit + parseInt(data.value,10));coinSound();document.getElementById('pepsiNote').textContent='Now tap a drink directly on the machine.';}
function renderPepsiHotspots(){const host=document.getElementById('pepsiHotspots'); if(!host || host.dataset.ready==='1') return; host.dataset.ready='1'; const spots=[['P1',5.3,26.1,14.8,12.7],['P2',22.9,26.1,15.0,12.7],['P3',5.3,40.8,14.8,12.7],['P4',22.9,40.8,15.0,12.7],['P5',5.3,55.6,14.8,12.9],['P6',22.9,55.6,15.0,12.9],['P7',62.0,26.1,15.1,12.7],['P8',79.8,26.1,15.1,12.7],['P9',62.0,40.8,15.1,12.7],['P10',79.8,40.8,15.1,12.7],['P11',62.0,55.6,15.1,12.9],['P12',79.8,55.6,15.1,12.9]]; spots.forEach(([code,left,top,w,h])=>{const b=document.createElement('button'); b.className='pepsi-select'; b.style.left=left+'%'; b.style.top=top+'%'; b.style.width=w+'%'; b.style.height=h+'%'; b.title=PEPSI_PRODUCT_MAP[code]?.name||code; b.setAttribute('aria-label',PEPSI_PRODUCT_MAP[code]?.name||code); b.onclick=(e)=>{e.stopPropagation(); choosePepsiProduct(code)}; host.appendChild(b);});}
function choosePepsiProduct(code){if(credit<=0){document.getElementById('pepsiNote').textContent='Add money first.'; errorSound(); return;} const product=PEPSI_PRODUCT_MAP[code]; setCredit(Math.max(0, credit-PRICE_CENTS)); dispensePepsiProduct(product);} 
function dispensePepsiProduct(product){const item=document.getElementById('dispensedItem');document.getElementById('bottlePopupTitle').textContent=product.name;item.innerHTML=`<img src="${product.img}" alt="${product.name}">`;item.classList.remove('drop');document.getElementById('bottlePopup').classList.add('open');void item.offsetWidth;setTimeout(()=>{item.classList.add('drop');tone(95,.12,'square',.08);setTimeout(()=>{ding();speak(product.name);document.getElementById('pepsiNote').textContent=`Purchased: ${product.name}`;},340);},250)}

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
async function processQueue(){if(moving||stopQueue.length===0)return;moving=true;while(stopQueue.length){const target=stopQueue[0];if(target===currentFloor){stopQueue.shift();updateQueueLights();continue}if(interiorDoorsOpen||lobbyDoorOpen){setInteriorDoors(false);setLobbyDoors(false);motor();await sleep(950)}let c=floorNum(currentFloor),d=floorNum(target),step=d>c?1:-1;while(c!==d){await sleep(620);c+=step;currentFloor=c===0?'L':String(c);document.getElementById('floorDisplay').textContent=currentFloor;tone(520,.07,'sine',.05)}await sleep(250);ding();setInteriorDoors(true);motor();if(currentFloor==='L'&&openLobbyOnArrival){setLobbyDoors(true)}speak(currentFloor==='L'?'Lobby':`Floor ${currentFloor}`);stopQueue.shift();updateQueueLights();await sleep(1400);if(!(currentFloor==='L'&&openLobbyOnArrival)){setInteriorDoors(false);if(currentFloor==='L')setLobbyDoors(false);motor();await sleep(900)}else{openLobbyOnArrival=false}}moving=false}

initThumbs();renderCoordLabels();buildFloorButtons();updateKeypadDisplay();setCredit(0);

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

