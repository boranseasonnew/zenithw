let currentCue;
function stopCue(){
  currentCue?.pause();
  currentCue=null;
}

function playCue(url){
  stopCue();
  currentCue=new Audio(url);
  currentCue.volume=.65;
  // Browser autoplay restrictions must never interrupt a download.
  currentCue.play().catch(()=>{});
}

function followCaret(field,hero,input){
  const pen=document.createElement('canvas').getContext('2d');
  let x=0,target=0,frame=0,measure=false,last=0;
  function place(value){
    if(x===value)return;
    x=value;
    field.style.setProperty('--rz-x',x+'px');
  }
  function tick(now){
    frame=0;
    if(measure){
      measure=false;
      if(!input.value || !input.clientWidth)target=0;
      else{
        const font=getComputedStyle(input);
        pen.font=font.fontWeight+' '+font.fontSize+' '+font.fontFamily;
        pen.letterSpacing=font.letterSpacing;
        const end=input.selectionDirection==='backward'?input.selectionStart:input.selectionEnd;
        const width=pen.measureText(input.value.slice(0,end??input.value.length)).width;
        const start=input.getBoundingClientRect().left-field.getBoundingClientRect().left-field.clientLeft;
        const caret=Math.min(input.clientWidth,Math.max(0,parseFloat(font.paddingLeft)+width-input.scrollLeft));
        target=start+caret-hero.offsetLeft-hero.offsetWidth/2;
      }
    }
    const delta=target-x;
    const step=Math.min(40,now-last)*Math.min(.65,.125+Math.abs(delta)*.0014);
    last=now;
    if(Math.abs(delta)<=Math.max(step,.5)){
      place(target);
      field.classList.remove('rz-follow','rz-left');
      return;
    }
    const theme=document.body.classList;
    idleStrip(hero,theme.contains('theme-rem')?'rem':theme.contains('theme-echidna')?'echidna':'walk');
    field.classList.add('rz-follow');
    field.classList.toggle('rz-left',delta<0);
    place(x+Math.sign(delta)*step);
    frame=requestAnimationFrame(tick);
  }
  function update(){
    if(!document.body.classList.contains('rezero') || !hero.offsetWidth || field.querySelector('.rz-reset')){
      cancelAnimationFrame(frame);
      frame=0;
      field.classList.remove('rz-follow','rz-left');
      place(0);
      return;
    }
    measure=true;
    if(!frame){
      last=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  for(const type of ['input','selectionchange','keyup','click','scroll','focus','blur']){
    input.addEventListener(type,update);
  }
  new ResizeObserver(update).observe(input);
  document.fonts.ready.then(update);
  return ()=>{
    if(field.classList.contains('rz-idle') && document.body.classList.contains('theme-subaru')){
      const left=hero.getBoundingClientRect().left-field.getBoundingClientRect().left;
      place(left-field.clientLeft-hero.offsetLeft);
    }
    update();
  };
}

export function initReZero(setAccent){
  const grid=document.getElementById('stAccentChips');
  if(grid && !document.getElementById('rz-special')){
    const section=document.createElement('details');
    section.id='rz-special';
    const heading=document.createElement('summary');
    const labels={tr:'Özel temalar',en:'Special themes',de:'Spezielle Designs',fr:'Thèmes spéciaux',es:'Temas especiales',ja:'特別テーマ',ru:'Особые темы',vi:'Chủ đề đặc biệt',zh:'特别主题',id:'Tema spesial',az:'Xüsusi mövzular',hi:'विशेष थीम',pt:'Temas especiais'};
    const updateLabel=()=>{
      heading.textContent=labels[document.documentElement.lang.split('-')[0]]||labels.en;
    };
    updateLabel();
    new MutationObserver(updateLabel).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    heading.id='rz-label';
    section.append(heading);
    const group=document.createElement('div');
    group.className='rz-cards';
    group.setAttribute('role','group');
    group.setAttribute('aria-labelledby',heading.id);
    for(const name of ['Rem','Subaru','Echidna']){
      const button=document.createElement('button');
      button.type='button';
      button.className='accent-option rz-cover';
      button.dataset.v=name.toLowerCase();
      button.innerHTML='<small>Re:Zero</small><strong>'+name+'</strong><i aria-hidden="true">✓</i>';
      button.addEventListener('click',()=>setAccent(button.dataset.v));
      group.append(button);
    }
    section.append(group);
    (document.getElementById('stNoteAccent')||grid).after(section);
  }
  const field=document.querySelector('.home-page .url-field');
  if(field && !field.querySelector('.rz-hero')){
    const hero=document.createElement('span');
    hero.className='rz-hero';
    hero.setAttribute('aria-hidden','true');
    const prepareIdle=()=>{
      const classes=document.body.classList;
      const walking=classes.contains('theme-subaru');
      idleStrip(hero,walking?'walk':classes.contains('theme-rem')?'sweep':'');
      if(walking){
        const step=hero.offsetHeight*32/52;
        if(!step)return;
        const cycles=Math.max(1,Math.floor((field.clientWidth*.8-hero.offsetWidth)/step));
        hero.style.setProperty('--distance',cycles*step+'px');
        hero.style.setProperty('--duration',cycles*.84+'s');
      }
    };
    field.addEventListener('rz-preview-idle',prepareIdle);
    new ResizeObserver(()=>{if(field.classList.contains('rz-idle'))prepareIdle()}).observe(field);
    field.prepend(hero);
    const input=field.querySelector('#urlInput');
    const follow=followCaret(field,hero,input);
    let timer;
    const restart=e=>{
      clearTimeout(timer);
      if(e?.type==='input' && input.value && field.querySelector('.rz-fx')){
        field.querySelector('.rz-fx').remove();
        stopCue();
      }
      follow();
      field.classList.remove('rz-idle');
      if(document.hidden || document.documentElement.classList.contains("zw-reduce-motion") || !document.body.classList.contains('rezero'))return;
      const delay=document.body.classList.contains('theme-echidna')?20000:
        document.body.classList.contains('theme-rem')?9000:4500;
      timer=setTimeout(()=>{
        if(input.value)return;
        prepareIdle();
        field.classList.add('rz-idle');
      },delay);
    };
    for(const type of ['pointerdown','keydown','input','visibilitychange']){
      document.addEventListener(type,restart,{passive:true});
    }
    field.addEventListener('rz-activity',restart);
    field.addEventListener('rz-silence',stopCue);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCue()});
    restart();
  }
}

export function playThemeEvent(event){
  if(!document.body.classList.contains('rezero'))return false;
  const field=document.querySelector('.home-page .url-field');
  if(!field)return false;
  field.dispatchEvent(new Event('rz-activity'));
  field.querySelector('.rz-fx')?.remove();
  const celebrate=event==='victory' && document.body.classList.contains('theme-subaru');
  if(document.documentElement.classList.contains('zw-reduce-motion'))return true;
  const surprised=event==='reset' && document.body.classList.contains('theme-echidna');
  const returning=event==='reset' && document.body.classList.contains('theme-subaru');
  const fx=document.createElement('span');
  fx.className='rz-fx rz-'+event;
  fx.setAttribute('aria-hidden','true');
  if(surprised){
    // Replace the body and expression together so repeated clears restart one jump.
    const reaction=document.createElement('span');
    reaction.className='rz-reaction';
    reaction.innerHTML='<svg class="rz-gasp" viewBox="0 0 96 96" shape-rendering="crispEdges">'+
      '<path fill="#ffe8da" d="M34 27h6v4h9v-4h8v9h-4v2H39v-2h-5Z"/>'+
      '<path fill="#231b2d" d="M34 27h3v1h3v1h2v2h-4v1h-4v-2h4v-1h-4ZM57 27h-3v1h-3v1h-2v2h4v1h4v-2h-4v-1h4Z"/>'+
      '<path fill="#ffadad" d="M35 33h5v2h-5ZM51 33h5v2h-5Z"/>'+
      '<g class="rz-mouth"><path fill="#542134" d="M41 34h2v-1h5v1h2v6h-9Z"/><path fill="#ff8893" d="M42 38h2v-1h4v1h1v2h-7Z"/></g>'+
      '<path fill="#ffde94" d="M70 13h4v10h-4Zm0 12h4v4h-4Zm8-15h9v3h3v6h-3v2h-3v3h-4v-5h3v-2h3v-4h-6v3h-4v-4h2Zm2 16h4v4h-4Z"/></svg>';
    fx.append(reaction);
  }
  if(celebrate){
    const bubble=document.createElement('b');
    bubble.className='rz-bubble';
    bubble.textContent='Victory!';
    fx.append(bubble);
  }
  if(returning){
    const mark=document.createElement('b');
    mark.className='rz-checkpoint';
    mark.textContent='死に戻り';
    fx.append(mark);
  }
  for(let n=0;n<(returning?5:9);n++){
    const spark=document.createElement('i');
    spark.style.setProperty('--n',n);
    fx.append(spark);
  }
  field.append(fx);
  if(event==='reset'){
    const origin=parseFloat(field.style.getPropertyValue('--rz-x'));
    if(origin>0)field.style.setProperty('--return-distance',origin+'px');
    else field.style.removeProperty('--return-distance');
    field.dispatchEvent(new Event('rz-activity'));
  }
  if(!document.hidden){
    if(returning)playCue('/rezero/return.mp3');
    else if(surprised)playCue('/rezero/ehhhh.mp3');
    else stopCue();
  }
  setTimeout(()=>fx.remove(),celebrate?2600:returning?2200:1650);
  return true;
}
/* The stance foot travels four grid units per frame. The other foot lifts
   at the heel, passes the knee and reaches forward for the next contact. */
const stride=[
  // knee x/y, ankle x/y, toe lift
  [26,42,29,49,1], [25,43,25,49,0], [23,42,21,49,0], [21,42,17,49,0],
  [19,42,13,49,0], [21,43,13,46,-2], [26,42,19,45,-1], [28,41,26,47,1]
];
function trouser(frame,near){
  const [k,h,x,y,lift]=stride[frame];
  const seam='M'+(near?20:24)+' 35L'+k+' '+h+' '+x+' '+y;
  return `<path d="${seam}" stroke="#fac69d" stroke-width="7"/>
    <path d="${seam}" stroke="#100f13" stroke-width="6"/>
    <path d="${seam}" stroke="${near?'#39373b':'#222126'}" stroke-width="3"/>
    <g transform="translate(${x-3} ${y-2})">
      <path fill="#141317" stroke="#f5bf92" d="M0 0h6v1l3 ${1-lift}v2H0Z"/>
      <path stroke="#ff9826" d="M2 2h2m2 0h2"/>
    </g>`;
}

function sweep(frame){
  // Both wrists follow the same handle, with the bristles on the baseline.
  const t=[0,1,3,5,7,5,3,1][frame];
  const grip=29+t, end=39+2*t;
  return `<path fill="white" stroke="#241c29" d="M19 30h14v8l-7 3-7-3Z"/>
    <path stroke="#382031" stroke-width="3" d="M${grip-4} 25L${end} 45"/>
    <path stroke="#ffc987" d="M${grip-4} 25L${end} 45"/>
    <path fill="#eeba77" stroke="#583343" d="M${end-3} 43h6l4 8h-13Z"/>
    <path stroke="#976136" d="M${end-3} 46h7m-5 2-1 3m4-3 2 3"/>
    ${[[31,grip,30],[20,grip+4,36]].map(([shoulder,x,y])=>`
      <path stroke="#151322" stroke-width="5" d="M${shoulder} 29L${shoulder+1} ${y}H${x}"/>
      <path fill="white" stroke="#191523" d="M${x-5} ${y-2}h3v5h-3Z"/>
      <path fill="#ffdec8" stroke="#39272b" d="M${x-2} ${y-2}h4v4h-4Z"/>`).join('')}`;
}

// The two skirts hide different amounts of the stride.
function dressStep(n,kind){
  const shoe=(frame,front)=>{
    const offset=[5,3,0,-3,-5,-3,0,4][frame];
    const lift=[0,0,0,0,0,2,3,1][frame];
    const x=26+offset, y=49-lift;
    const leg='M'+(front?24:28)+' 42L'+x+' '+y;
    const fill=kind==='rem'?'#fff5ed':'#433d50';
    return `<path d="${leg}" stroke="#18151f" stroke-width="5"/>
      <path d="${leg}" stroke="${fill}" stroke-width="3"/>
      <path fill="#201d27" stroke="#110d16" d="M${x-2} ${y-1}h4v1h2v2h-6Z"/>
      <path stroke="#f8e9e1" d="M${x-1} ${y}h2"/>`;
  };
  return shoe((n+4)%8,false)+shoe(n,true);
}

function idleStrip(hero,kind){
  if(hero.dataset.strip===kind)return;
  hero.dataset.strip=kind;
  hero.replaceChildren();
  if(!kind)return;
  const width=kind==='walk'?40:(kind==='sweep'||kind==='clean')?64:52;
  const frames=stride.map((_,n)=>{
    const pose=kind==='walk'?trouser((n+4)%8,false)+trouser(n,true):
      kind==='clean'?dressStep(n,'rem')+sweep(n):kind==='sweep'?sweep(n):dressStep(n,kind);
    return `<g transform="translate(${n*width} 0)">${pose}</g>`;
  });
  const strip=document.createElement('span');
  strip.className='rz-strip';
  strip.innerHTML=`<svg viewBox="0 0 ${8*width} 52" preserveAspectRatio="none" shape-rendering="crispEdges" fill="none" stroke-linejoin="round" stroke-linecap="square">${frames.join('')}</svg>`;
  hero.append(strip);
}

export function syncDownloadCompanion(journey){
  const theme=document.body.classList;
  if(!theme.contains('rezero'))return;
  let actor=journey.querySelector('.dl-actor');
  if(!actor){
    actor=document.createElement('span');
    actor.className='dl-actor';
    journey.append(actor);
  }
  idleStrip(actor,theme.contains('theme-rem')?'clean':theme.contains('theme-subaru')?'walk':'echidna');
}
