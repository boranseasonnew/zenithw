import {initReZero} from './rezero.mjs';
// ZenithW bootstrap; built into the existing classic-script entry point.
import {renderHomeActivity} from './history.mjs';
import {applyLang, detectLang} from './language.mjs';
import {S, applyStUI, loadSt, setAccent, setTheme, showMobileSettingsHome} from './settings.mjs';
import {state} from './state.mjs';


// ── INIT ──────────────────────────────────────────────
export function initializeApplication(){
(function init(){
  loadSt();
  try{const sl=localStorage.getItem('zw_lang');if(sl)state.LANG=sl;else state.LANG=detectLang();}catch(e){state.LANG=detectLang();}
  initReZero(setAccent);
  applyStUI();
  setTheme();
  setAccent(S.accent||'default');
  // bindLanguageChanges renders both once when the shared language runtime is present.
  if (!window.ZWLanguage) {
    applyLang();
    renderHomeActivity();
  }
  if(document.body.classList.contains('settings-page')){
    const openLinkedSettingsTab=()=>{
      let tab;
      try { tab=decodeURIComponent(location.hash.slice(1)).toLowerCase(); }
      catch { return; }
      if(tab==='acc')tab='accessibility';
      const button=Array.from(document.querySelectorAll('.st-nav-btn')).find(candidate=>candidate.dataset.page===tab);
      if(button)button.click();
    };
    const hasTab=!!location.hash;
    if(!hasTab&&window.matchMedia('(max-width:900px)').matches)showMobileSettingsHome();
    openLinkedSettingsTab();
    window.addEventListener('hashchange',openLinkedSettingsTab);
  }
  if(typeof resetCatTimer==='function')resetCatTimer();
  // Bazı mobil tarayıcılar (özellikle iOS Safari) sayfayı geri/ileri
  // gezinmede bfcache'den eski DOM durumuyla geri getirebiliyor. Bu durumda
  // ayarlar sayfası en son açık kalan alt sekmeyle (ör. görünüm) geri gelip
  // kategori menüsünü atlıyordu. Sayfa bfcache'den geri geldiğinde mobilde
  // menüyü yeniden göster.
  window.addEventListener('pageshow',function(e){
    if(e.persisted&&document.body.classList.contains('settings-page')&&window.matchMedia('(max-width:900px)').matches){
      showMobileSettingsHome();
    }
  });
})();
}


// App links remain available from the Downloads page; no timed promo interrupts the home page.
