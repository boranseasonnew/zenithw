'use strict';
const themeNames = {
  mist:['Lavanta grisi','Lavender mist','Лавандовый туман','Lavendelgrau','Brume lavande','ラベンダーミスト','Sương oải hương','薰衣草雾','Bruma lavanda','Lavanda dumanı','लैवेंडर धुंध','Névoa lavanda'],
  pumpkin:Array(12).fill('Pumpkin'),
  christmas:Array(12).fill('Christmas'),
  aurora:['Kuzey ışıkları','Northern lights','Северное сияние','Nordlicht','Aurore boréale','オーロラ','Bắc cực quang','北极光','Aurora boreal','Şimal şəfəqi','उत्तरी रोशनी','Aurora boreal'],
  ocean:['Gece okyanusu','Midnight ocean','Ночной океан','Nachtozean','Océan de minuit','夜の海','Đại dương đêm','午夜海洋','Océano nocturno','Gecə okeanı','मध्यरात्रि का सागर','Oceano noturno'],
  sakura:Array(12).fill('Sakura'),
  witcher:Array(12).fill('Witcher'),
  cat:['Kedi','Cat','Кошка','Katze','Chat','猫','Mèo','猫咪','Gato','Pişik','बिल्ली','Gato'],
  dog:['Köpek','Dog','Собака','Hund','Chien','犬','Chó','小狗','Perro','İt','कुत्ता','Cachorro'],
  sunset:['Gün batımı','Sunset','Закат','Sonnenuntergang','Crépuscule','夕焼け','Hoàng hôn','日落','Atardecer','Gün batımı','सूर्यास्त','Pôr do sol']
};
function prepareThemes(){
  const select=$('#theme');
  const palette=document.createElement('div');
  palette.className='theme-palette';
  select.closest('.setting').classList.add('theme-setting');
  select.closest('.setting').append(palette);
  $('#language').closest('.setting').after(select.closest('.setting'));
  palette.setAttribute('role','group');
  palette.setAttribute('aria-labelledby','palette-title');
  select.closest('.setting').querySelector('b').id='palette-title';
  for(const [key,names] of Object.entries(themeNames)){
    uiCopy.set(names[0],names);
    Object.values(translations).forEach((dict,index)=>dict[names[1]]=names[index+4]);
    select.add(new Option(names[0],key));
    const button=document.createElement('button');
    button.type='button';
    button.dataset.palette=key;
    button.innerHTML='<i aria-hidden="true"></i>';
    button.onclick=()=>{select.value=key;select.dispatchEvent(new Event('change',{bubbles:true}));};
    palette.append(button);
  }
  $('.brand').insertAdjacentHTML('beforeend',`
    <svg class="holiday hat" viewBox="0 0 48 36" aria-hidden="true">
      <defs>
        <linearGradient id="velvet" x2="0.9" y2="0.5">
          <stop stop-color="#ff6771"/><stop offset=".55" stop-color="#d32143"/><stop offset="1" stop-color="#861833"/>
        </linearGradient>
        <linearGradient id="fur" x2="0" y2="1">
          <stop stop-color="#fffefa"/><stop offset=".65" stop-color="#fff4ec"/><stop offset="1" stop-color="#c5aecf"/>
        </linearGradient>
      </defs>
      <path fill="url(#velvet)" d="M6 27Q9 11 20 4Q30-3 42 17L34 14Q29 13 32 27Z"/>
      <path fill="#982241" d="M22 19Q26 6 38 14L32 14L33 26Z"/>
      <path fill="#291a4980" d="M4 29Q21 20 37 30Q36 37 27 33Q16 30 6 35Z"/>
      <path fill="url(#fur)" d="M5 22Q20 15 34 22C41 25 38 35 32 32Q20 26 7 32C0 35 -1 25 5 22Z"/>
      <circle fill="url(#fur)" cx="41" cy="18" r="5.5"/>
    </svg>
    <svg class="holiday pumpkin" viewBox="0 0 60 52" aria-hidden="true">
      <path fill="#90b26d" d="M26 15Q30 5 23 3L34 2L32 15Z"/>
      <ellipse fill="#e7681c" cx="18" cy="29" rx="16" ry="19"/>
      <ellipse fill="#e7681c" cx="42" cy="29" rx="16" ry="19"/>
      <ellipse fill="#ff9a39" cx="30" cy="29" rx="16" ry="21"/>
      <path fill="#371421" d="M11 19L25 26L13 28ZM49 19L35 26L47 28ZM11 32L21 36L24 34L29 39L34 34L38 36L49 32Q31 54 11 32Z"/>
    </svg>`);
}
function syncPalette(){
  document.documentElement.classList.toggle('special-theme',Object.hasOwn(themeNames,settings.theme));
  const art=$('#library-scene');
  if(art.dataset.name!==settings.theme){
    art.dataset.name=settings.theme;
    const drawing=landscape(settings.theme);
    art.innerHTML=drawing;
    art.hidden=!drawing;
  }
  for(const button of $$('.theme-palette button')){
    const key=button.dataset.palette;
    button.title=t(...themeNames[key].slice(0,2));
    button.setAttribute('aria-label',button.title);
    button.setAttribute('aria-pressed',String(settings.theme===key));
  }
}
