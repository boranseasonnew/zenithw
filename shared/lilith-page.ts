import {mountStudio,ENGLISH} from './lilith-studio.js';
type LanguageApi={ready:Promise<unknown>;translate:(text:string)=>string;onChange:(callback:()=>void)=>()=>void};
const api=(window as Window & {ZWLanguage?:LanguageApi}).ZWLanguage;
if(api)await api.ready;
const root=document.getElementById('studio')!;
const strings=Object.fromEntries(Object.entries(ENGLISH).map(([key,text])=>[key,api?.translate(text)??text]));
const repeatLabels:Record<string,string>={
  tr: "Döngüde oynat",
  en: "Repeat playback",
  de: "Wiedergabe wiederholen",
  fr: "Répéter la lecture",
  ru: "Повторять воспроизведение",
  vi: "Phát lặp lại",
  zh: "循环播放",
  ja: "リピート再生",
  es: "Repetir", id: "Ulangi", az: "Təkrarla", hi: "दोहराएँ", "pt-BR": "Repetir"
};
const audioLocale=document.documentElement.dataset.staticLanguage||document.documentElement.lang?.slice(0,2)||'en';
strings.repeat=repeatLabels[audioLocale]??ENGLISH.repeat;


if(audioLocale==='tr'){
  Object.assign(strings,{
    upload:'Vokali müzikten ayır',browse:'Ses dosyası seç',drop:'veya dosyanı buraya sürükle',
    formats:'Mono veya stereo · 96 MiB · 4 dakikaya kadar',
    replaceFile:'Yeni dosya',zip:'İkisini indir',local:'Dosyan cihazında kalır',
    firstRun:'İlk kullanımda model indirilir. İşlem bitene kadar sekmeyi açık tut.',
    instrumental:'Müzik',vocals:'Vokal',inference:'Kanallar ayrılıyor'
  });
}
mountStudio(root,strings,{workerUrl:'__WORKER_URL__',exportWorkerUrl:'__EXPORT_WORKER_URL__'});

const guide=document.querySelector('.zw-guide');
if(guide){
  const details=document.createElement('details');
  details.className='studio-info';
  const summary=document.createElement('summary');
  summary.textContent=audioLocale==='tr'?'Nasıl çalışır?':guide.querySelector('h2')?.textContent || strings.automatic;
  details.append(summary);
  guide.before(details);
  for(const item of document.querySelectorAll('#studio > .cache-bar,#studio > .credits,main > .engine-info,main > .separator-future,main > .credits')){
    details.append(item);
  }
  root.append(details);
}
