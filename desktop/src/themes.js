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
}
function syncPalette(){
  document.documentElement.classList.toggle('special-theme',Object.hasOwn(themeNames,settings.theme));
  for(const button of $$('.theme-palette button')){
    const key=button.dataset.palette;
    button.title=t(...themeNames[key].slice(0,2));
    button.setAttribute('aria-label',button.title);
    button.setAttribute('aria-pressed',String(settings.theme===key));
  }
}
