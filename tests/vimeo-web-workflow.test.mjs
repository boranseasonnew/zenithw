import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {isVimeo,isYT} from '../shared/web-app/input.mjs';
import {moduleSource} from './helpers/web-app-source.mjs';

test('Vimeo detection accepts Vimeo hosts and rejects lookalikes',()=>{
  assert.equal(isVimeo('https://vimeo.com/123456789'),true);
  assert.equal(isVimeo('https://www.vimeo.com/123456789'),true);
  assert.equal(isVimeo('https://player.vimeo.com/video/123456789'),true);
  assert.equal(isVimeo('https://notvimeo.com/123456789'),false);
  assert.equal(isVimeo('https://vimeo.com.example.test/123456789'),false);
  assert.equal(isVimeo('not a URL'),false);
});

test('URL input shows the hint only for Vimeo and hides it for other platforms',()=>{
  const hint={hidden:true,textContent:''};
  const input={value:'',closest:()=>null,describedBy:'',setAttribute(name,value){if(name==='aria-describedby')this.describedBy=value;},removeAttribute(name){if(name==='aria-describedby')this.describedBy='';}};
  const emptyElement={classList:{toggle(){},remove(){},add(){}},innerHTML:'',offsetWidth:0};
  const state={infoController:null,infoSequence:0,videoInfo:{},lastRadarUrl:'',BULK_MODE:false};
  let language='en';
  const translations={
    tr:'Kimlik doğrulama gerektirdiği için bazı Vimeo videoları indirilemeyebilir.',
    en:'Some Vimeo videos may not be downloadable because they require authentication.',
    de:'Einige Vimeo-Videos lassen sich möglicherweise nicht herunterladen, weil sie eine Anmeldung erfordern.',
    fr:'Certaines vidéos Vimeo ne peuvent pas être téléchargées, car elles nécessitent une authentification.',
    ru:'Некоторые видео Vimeo может не получиться скачать, поскольку для этого требуется авторизация.',
    vi:'Một số video trên Vimeo có thể không tải xuống được vì cần xác thực.',
    zh:'部分 Vimeo 视频可能需要身份验证，因此无法下载。',
    ja:'認証が必要なため、ダウンロードできない Vimeo 動画もあります。',
  };
  const context={
    ...state,tryDribble:()=>false,URL,window:{matchMedia:()=>({matches:false})},document:{
      getElementById:id=>id==='urlInput'?input:id==='vimeoAuthHint'?hint:id==='radarRing'?emptyElement:emptyElement,
      body:{classList:{toggle(){}}},activeElement:null,
    },
    hideQR(){},fireRadar(){},isValidUrl:url=>/^https?:\/\//.test(url),t:key=>translations[language],
  };
  vm.createContext(context);
  vm.runInContext(moduleSource('input'),context);
  for(const [url,expected] of [
    ['https://vimeo.com/123',false],
    ['https://player.vimeo.com/video/123',false],
    ['https://notvimeo.com/123',true],
    ['https://youtube.com/watch?v=123',true],
    ['',true],
  ]){
    input.value=url;
    language='en';
    context.onInput();
    assert.equal(hint.hidden,expected,url||'empty URL');
    assert.equal(input.describedBy,expected?'':'vimeoAuthHint');
  }
  input.value='https://vimeo.com/123';
  language='tr';
  context.onInput();
  assert.equal(hint.textContent,translations.tr,'the hint follows the selected language');
});

test('YouTube host detection remains unchanged',()=>{
  assert.equal(isYT('https://www.youtube.com/watch?v=123'),true);
  assert.equal(isYT('https://youtu.be/123'),true);
  assert.equal(isYT('https://notyoutube.com/watch?v=123'),false);
});

test('language switching refreshes an already visible Vimeo hint in all eight languages',()=>{
  const expected={
    tr:'Kimlik doğrulama gerektirdiği için bazı Vimeo videoları indirilemeyebilir.',
    en:'Some Vimeo videos may not be downloadable because they require authentication.',
    de:'Einige Vimeo-Videos lassen sich möglicherweise nicht herunterladen, weil sie eine Anmeldung erfordern.',
    fr:'Certaines vidéos Vimeo ne peuvent pas être téléchargées, car elles nécessitent une authentification.',
    ru:'Некоторые видео Vimeo может не получиться скачать, поскольку для этого требуется авторизация.',
    vi:'Một số video trên Vimeo có thể không tải xuống được vì cần xác thực.',
    zh:'部分 Vimeo 视频可能需要身份验证，因此无法下载。',
    ja:'認証が必要なため、ダウンロードできない Vimeo 動画もあります。',
  };
  const hint={hidden:false,textContent:'English placeholder',tagName:'P'};
  const context={
    LANG:'en',window:{},document:{
      documentElement:{lang:'en'},body:{classList:{contains:()=>false}},title:'',
      getElementById:id=>id==='vimeoAuthHint'?hint:null,querySelectorAll:()=>[],
    },
    _updateConvBtn(){},renderRemuxSignal(){},renderConvPreflight(){},renderDownloadPlan(){},
    toolErrorCode:null,
  };
  vm.createContext(context);
  vm.runInContext(moduleSource('language'),context);
  for(const [language,translation] of Object.entries(expected)){
    context.LANG=language;
    context.applyLang();
    assert.equal(hint.textContent,translation,language);
  }
});

test('metadata flow sends Vimeo and normal platform URLs to the backend',async()=>{
  const calls=[];
  const input={value:''};
  const state={videoInfo:{},infoController:null,infoSequence:0};
  const element=()=>({innerHTML:'',classList:{remove(){}}});
  const context={
    videoInfo:{},infoController:null,infoSequence:0,BULK_MODE:false,tryDribble:()=>false,playThemeEvent(){},API:'/api',AbortController,URL,console,
    document:{getElementById:id=>id==='urlInput'?input:element()},
    fetch:async(url,options)=>{
      calls.push({url,body:JSON.parse(options.body)});
      return {ok:true,json:async()=>({title:'Fixture video',thumbnail:'',uploader:'Fixture',duration:10})};
    },
    isValidUrl:url=>{try{return ['http:','https:'].includes(new URL(url).protocol);}catch{return false;}},
    shouldRouteYoutubeToApps:()=>false,handleYoutubeAppRequired:()=>false,
    hideQR(){},showQR(){},openDlModal(){},toast(){},t:value=>value,
    showPublicError(){},renderPlaylist(){},
  };
  vm.createContext(context);
  vm.runInContext(moduleSource('metadata'),context);
  for(const url of ['https://vimeo.com/123456789','https://youtube.com/watch?v=abc','https://example.test/video']){
    input.value=url;
    assert.equal(await context.fetchVideo(),true);
  }
  assert.deepEqual(calls.map(call=>call.url),['/api/info','/api/info','/api/info']);
  assert.deepEqual(calls.map(call=>call.body.url),['https://vimeo.com/123456789','https://youtube.com/watch?v=abc','https://example.test/video']);
});

test('download flow sends a Vimeo URL to the backend download endpoint',async()=>{
  const url='https://vimeo.com/123456789';
  const calls=[];
  const element={disabled:false,classList:{add(){},remove(){}},setAttribute(){},removeAttribute(){},innerHTML:''};
  const state={
    videoInfo:{url,title:'Fixture video'},DL_MODE:'video',socketId:'socket-id',
    activeProgressJobId:null,dlId:null,dlAbort:null,DOWNLOAD_POLICY_READY:Promise.resolve({retryDelay:()=>0}),
  };
  const plan={quality:'1080',codec:'h264',vfmt:'mp4',afmt:'mp3',audioQ:'192',metadata:false,subtitles:false,sponsorblock:false};
  const context={
    ...state,API:'/api',MEDIA_JOB_TIMEOUT_MS:5000,S:plan,crypto:globalThis.crypto,
    setTimeout,clearTimeout,AbortController,console,
    document:{getElementById:()=>element},
    fetch:async(endpoint,options)=>{
      calls.push({endpoint,body:JSON.parse(options.body)});
      return {ok:false,status:400,json:async()=>({error_code:'request_failed'}),headers:{get:()=>null}};
    },
    ensureSocket:async()=>{},shouldRouteYoutubeToApps:()=>false,handleYoutubeAppRequired:()=>false,
    showPublicError(){},resetProgress(){},setProgress(){},
    scheduleSocketDisconnect(){},buildFilename:()=> 'fixture.mp4',
    getPlatformName:()=> 'vimeo',t:value=>value,
  };
  vm.createContext(context);
  vm.runInContext(moduleSource('download'),context);
  const result=await context.startDownload();
  assert.equal(result.error_code,'request_failed');
  assert.equal(calls.length,1);
  assert.equal(calls[0].endpoint,'/api/download');
  assert.equal(calls[0].body.url,url);
});
