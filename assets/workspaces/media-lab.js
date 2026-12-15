// Only page-local, user-initiated operations. Never persist media or send it to an API.
(() => {
  const messages = {
    en:'Media details|Estimated size|channels|Open in|Batch conversion & video compression|Add files|Target per video (MB, optional)|Start queue|Unsupported file or codec|Check size or target|Favorites|Delete|Favorite|Clear queue|Primary audio and video only. Extra tracks are not supported.|Queue full|Target exceeded',
    tr:'Medya bilgileri|Tahmini boyut|kanal|Şurada aç|Toplu dönüşüm ve video sıkıştırma|Dosya ekle|Video başına hedef (MB, isteğe bağlı)|Sırayı başlat|Dosya veya codec desteklenmiyor|Boyutu veya hedefi kontrol et|Favoriler|Sil|Favori|Sırayı temizle|Yalnızca ana ses ve görüntü. Ek akışlar desteklenmez.|Sıra dolu|Hedef boyut aşıldı',
    de:'Mediendetails|Geschätzte Größe|Kanäle|Öffnen mit|Stapelkonvertierung und Videokomprimierung|Dateien hinzufügen|Ziel pro Video (MB, optional)|Warteschlange starten|Datei oder Codec nicht unterstützt|Größe oder Ziel prüfen|Favoriten|Löschen|Favorit|Liste leeren|Nur Hauptton und Bild. Zusätzliche Spuren werden nicht unterstützt.|Liste voll|Ziel überschritten',
    fr:'Détails du média|Taille estimée|canaux|Ouvrir dans|Conversion par lot et compression vidéo|Ajouter des fichiers|Cible par vidéo (Mo, facultatif)|Lancer la file|Fichier ou codec non pris en charge|Vérifier la taille ou la cible|Favoris|Supprimer|Favori|Vider la file|Audio et vidéo principaux uniquement. Pistes supplémentaires non prises en charge.|File pleine|Taille dépassée',
    es:'Detalles del archivo|Tamaño estimado|canales|Abrir en|Conversión por lotes y compresión de vídeo|Añadir archivos|Objetivo por vídeo (MB, opcional)|Iniciar cola|Archivo o códec no compatible|Revisa el tamaño o el objetivo|Favoritos|Eliminar|Favorito|Vaciar cola|Solo audio y vídeo principales. No se admiten pistas adicionales.|Cola llena|Se superó el objetivo',
    az:'Media məlumatları|Təxmini ölçü|kanal|Burada aç|Toplu çevirmə və video sıxma|Fayl əlavə et|Hər video üçün hədəf (MB, istəyə bağlı)|Növbəni başlat|Fayl və ya kodek dəstəklənmir|Ölçünü və ya hədəfi yoxla|Sevimlilər|Sil|Sevimli|Növbəni təmizlə|Yalnız əsas səs və video. Əlavə axınlar dəstəklənmir.|Növbə doludur|Hədəf aşıldı',
    'pt-BR':'Detalhes da mídia|Tamanho estimado|canais|Abrir em|Conversão em lote e compactação de vídeo|Adicionar arquivos|Meta por vídeo (MB, opcional)|Iniciar fila|Arquivo ou codec incompatível|Verifique o tamanho ou a meta|Favoritos|Excluir|Favorito|Limpar fila|Somente áudio e vídeo principais. Faixas adicionais não são compatíveis.|Fila cheia|Meta excedida',
    ru:'Сведения о файле|Оценка размера|кан.|Открыть в|Пакетная конвертация и сжатие видео|Добавить файлы|Цель на видео (МБ, необязательно)|Запустить очередь|Файл или кодек не поддерживается|Проверьте размер или цель|Избранное|Удалить|В избранное|Очистить очередь|Только основное аудио и видео. Дополнительные дорожки не поддерживаются.|Очередь заполнена|Цель превышена',
    vi:'Thông tin tệp|Dung lượng ước tính|kênh|Mở bằng|Chuyển đổi hàng loạt và nén video|Thêm tệp|Mục tiêu mỗi video (MB, tùy chọn)|Bắt đầu|Tệp hoặc codec không được hỗ trợ|Kiểm tra kích thước hoặc mục tiêu|Yêu thích|Xóa|Yêu thích|Xóa hàng đợi|Chỉ hỗ trợ âm thanh và video chính, không hỗ trợ các luồng bổ sung.|Hàng đợi đầy|Vượt mục tiêu',
    zh:'媒体信息|预计大小|声道|打开方式|批量转换与视频压缩|添加文件|每个视频的目标大小（MB，可选）|开始处理|不支持此文件或编解码器|请检查文件大小或目标值|收藏夹|删除|收藏|清空队列|仅支持主音频和视频，不支持额外轨道。|队列已满|超过目标大小',
    ja:'メディア情報|推定サイズ|チャンネル|開くツール|一括変換と動画圧縮|ファイルを追加|動画ごとの目標サイズ（MB、任意）|処理を開始|非対応のファイルまたはコーデックです|サイズまたは目標値を確認してください|お気に入り|削除|お気に入り|キューを空にする|主音声と映像のみ。追加トラックは非対応です。|キューがいっぱいです|目標サイズを超えました',
    hi:'मीडिया जानकारी|अनुमानित आकार|चैनल|इसमें खोलें|एक साथ कई फ़ाइलें बदलें और वीडियो संपीड़ित करें|फ़ाइलें जोड़ें|हर वीडियो का लक्ष्य (MB, वैकल्पिक)|कतार शुरू करें|फ़ाइल या कोडेक समर्थित नहीं है|आकार या लक्ष्य जाँचें|पसंदीदा|हटाएँ|पसंदीदा|कतार साफ़ करें|केवल मुख्य ऑडियो और वीडियो। अतिरिक्त ट्रैक समर्थित नहीं हैं।|कतार भर गई है|लक्ष्य पार हो गया'
  };
  const lang = document.documentElement.lang.replace('zh-CN','zh');
  const words = (messages[lang] || messages.en).split('|');
  const t = key => window.ZWLanguage?.translate(key) || key;
  const small = navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)) || navigator.deviceMemory < 4;
  const limit = (small ? 24 : 64) * 1024 ** 2;
  const mb = bytes => (bytes / 1e6).toLocaleString(lang,{maximumFractionDigits:3}) + ' MB';
  function node(tag, text, cls) {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    if (cls) el.className = cls;
    if (tag === 'button') el.type = 'button';
    return el;
  }

  function processFile(data, signal, progress) {
    return new Promise((resolve, reject) => {
      const worker = new Worker('/vendor/local-media-worker.js?v=2', {type:'module'});
      const timer = setTimeout(() => finish('timeout'), data.task === 'inspect' ? 20000 : 600000);
      function stop() { finish('cancel'); }
      function finish(error, result) {
        clearTimeout(timer);
        worker.terminate();
        signal.removeEventListener('abort', stop);
        if (error) reject(new Error(error));
        else resolve(result);
      }
      signal.addEventListener('abort', stop, {once:true});
      worker.onerror = () => finish('unsupported');
      worker.onmessage = ({data:message}) => {
        if (message.type === 'progress') progress?.(message.value);
        else finish(message.code, message);
      };
      worker.postMessage({...data, limit});
    });
  }

  // The sender lives only until the new tab acknowledges receipt or the nonce expires.
  function send(file, route) {
    const id = crypto.randomUUID();
    const bus = new BroadcastChannel('zenith-file-' + id);
    const expiry = setTimeout(() => bus.close(), 30000);
    bus.onmessage = ({data}) => {
      if (data !== 'ready') return;
      bus.postMessage(file);
      clearTimeout(expiry);
      bus.close();
    };
    window.open(window.ZWLanguage.path('/' + route) + '#file=' + id, '_blank', 'noopener,noreferrer');
  }
  function receive() {
    const id = /^#file=([a-f0-9-]{36})$/.exec(location.hash)?.[1];
    if (!id || !window.BroadcastChannel) return;
    const input = document.querySelector('#convFileInput,#remuxFileInput,#lilith-file');
    if (!input) return;
    history.replaceState(history.state,'',location.pathname + location.search);
    const bus = new BroadcastChannel('zenith-file-' + id);
    const expiry = setTimeout(() => bus.close(), 30000);
    bus.onmessage = ({data}) => {
      if (!(data instanceof File)) return;
      clearTimeout(expiry);
      bus.close();
      const transfer = new DataTransfer();
      transfer.items.add(data);
      input.files = transfer.files;
      input.dispatchEvent(new Event('change',{bubbles:true}));
    };
    bus.postMessage('ready');
  }

  function inspect(drop, queue) {
    const format = document.querySelector('#convFormat,#remuxFormat');
    const mode = document.querySelector('#localMediaMode');
    const panel = node('section',null,'media-info');
    panel.hidden = true;
    drop.parentElement.append(panel);
    let controller, selected, metadata;
    function paint() {
      if (!metadata) return;
      const {duration, streams, bitrate} = metadata;
      const title = node('strong',words[0]);
      const audio = streams.find(s=>s.kind==='audio');
      const video = streams.find(s=>s.kind==='video');
      const stats = node('div',null,'media-specs');
      stats.append(node('span',mb(selected.size)),node('span',duration.toFixed(2)+' s'),node('span',Math.round(bitrate/1000)+' kb/s'));
      for (const s of streams) {
        const codec = (s.codec || '—').toUpperCase();
        stats.append(node('span',s.kind==='video' ?
          codec+' · '+s.width+' × '+s.height+' · ≈ '+s.fps.toFixed(2)+' FPS' :
          codec+' · '+s.channels+' '+words[2]+' · '+s.hz+' Hz'));
      }
      const dest = format.value || selected.name.split('.').pop().toLowerCase();
      const audioOnly = ['wav','aiff','mp3','ogg','aac','m4a','opus','flac','wma'].includes(dest);
      const copy = !queue || mode.value === 'only';
      const kbps = {mp3:190,aac:192,m4a:192,opus:128,ogg:160,wma:192,wav:audio?.hz*audio?.channels*.016,aiff:audio?.hz*audio?.channels*.016};
      // Server video encoders use variable quality. Estimate a range using pixels per
      // second rather than promising that an output will match the source size.
      const targetRate = audioOnly && audio && kbps[dest];
      const estimate = copy ? (audioOnly && video ? null : selected.size) : targetRate && duration*targetRate*125;
      const videoCodecs = {mp4:'AVC',webm:'VP9',mkv:'AVC',avi:'AVC',mov:'AVC',m4v:'AVC','3gp':'AVC',ts:'AVC',wmv:'WMV2'};
      const soundCodecs = {wav:'PCM 16-bit',aiff:'PCM 16-bit',m4a:'AAC',ogg:'Vorbis'};
      const codec = copy ? streams.filter(s=>!audioOnly || s.kind==='audio').map(s=>s.codec).join(' + ') :
        audioOnly ? soundCodecs[dest] : videoCodecs[dest];
      let size = estimate ? '≈ '+mb(estimate) : '—';
      if (!copy && video && !audioOnly && video.fps > 0) {
        const pixels = video.width*video.height*video.fps;
        const bytes = bpp => duration*(pixels*bpp + (audio ? 128000 : 0))/8;
        size = '≈ '+mb(bytes(.045))+' – '+mb(bytes(.16));
      }
      const target = node('p',selected.name+' → '+dest.toUpperCase()+(codec ? ' · '+codec : '')+' · '+words[1]+' '+size);
      const links = node('div',null,'media-actions');
      if (queue) {
        const add = node('button',words[4]);
        add.onclick = () => queue(selected);
        links.append(add);
      }
      if (window.BroadcastChannel && crypto.randomUUID) {
        for (const route of [queue?'remux':'convert', ...(audio && !video ? ['audio-separator'] : [])]) {
          const button = node('button',words[3]+' · '+({remux:'Remux',convert:'Convert','audio-separator':'AI Audio Separator'})[route]);
          button.onclick = () => send(selected,route);
          links.append(button);
        }
      }
      panel.replaceChildren(title,stats,target,links);
    }
    async function choose(file) {
      controller?.abort();
      controller = new AbortController();
      const {signal} = controller;
      selected = file;
      metadata = null;
      panel.hidden = !file;
      if (!file) return;
      panel.textContent = words[0]+' …';
      try {
        metadata = await processFile({file,task:'inspect'},signal);
        paint();
      } catch (error) {
        if (!signal.aborted) panel.textContent = words[0]+' · '+(error.message==='size' ? limit / 1048576+' MiB max' : words[8]);
      }
    }
    drop.addEventListener('change', e=>choose(e.target.files[0]));
    drop.addEventListener('drop', e=>choose(e.dataTransfer.files[0]));
    format.addEventListener('change',paint);
    mode.addEventListener('change',paint);
    if (drop.querySelector('input').files.length) choose(drop.querySelector('input').files[0]);
  }
  function batch(group) {
    const box = node('details',null,'media-queue');
    const controls = node('div',null,'media-actions');
    const summary = node('summary',words[4]);
    const info = node('p',t('Only this device')+' · '+limit / 1048576+' MiB max · 30 min · '+words[14]);
    const files = node('input');
    files.type = 'file';
    files.accept = 'audio/*,video/*';
    files.hidden = files.multiple = true;
    const add = node('button',words[5]);
    const format = node('select');
    format.setAttribute('aria-label',words[4]);
    for (const [name,value] of [['WebM · VP9 / Opus','webm'],['MP4 · AVC / AAC','mp4'],['WAV · PCM','wav']]) {
      format.add(new Option(name,value));
    }
    const label = node('label',words[6]);
    const target = node('input');
    target.type = 'number';
    target.placeholder = 'MB';
    target.step = 'any';
    target.min = '0.01';
    label.append(target);
    const run = node('button',words[7]);
    const clear = node('button',words[13]);
    const list = node('ol');
    const status = node('output');
    const jobs = [];
    let operation;
    function update() {
      const locked = !!operation;
      run.textContent = locked ? t('Cancel') : words[7];
      format.disabled = add.disabled = clear.disabled = target.disabled = locked;
      label.hidden = format.value==='wav';
      run.disabled = !jobs.length;
      clear.hidden = !jobs.length;
      for (const job of jobs) job.remove.disabled = locked;
    }
    function remove(job) {
      if (job.url) URL.revokeObjectURL(job.url);
      jobs.splice(jobs.indexOf(job),1);
      job.row.remove();
      update();
    }
    function enqueue(file) {
      if (operation) return;
      if (jobs.length >= 20) { status.textContent = words[15]; return; }
      const row = node('li');
      const result = node('span',mb(file.size));
      const del = node('button','×');
      del.setAttribute('aria-label',words[11]+' '+file.name);
      const job = {file,row,result,remove:del};
      del.onclick = () => remove(job);
      row.append(node('span',file.name),result,del);
      jobs.push(job);
      list.append(row);
      update();
    }
    format.onchange = update;
    add.onclick = () => files.click();
    files.onchange = () => {
      status.textContent = '';
      Array.from(files.files).forEach(enqueue);
      files.value = '';
    };
    clear.onclick = () => { jobs.slice().forEach(remove); status.textContent = ''; };
    run.onclick = async () => {
      if (operation) { operation.abort(); return; }
      if (!label.hidden && !target.reportValidity()) return;
      const targetBytes = label.hidden || !target.value ? null : Math.floor(target.valueAsNumber*1e6);
      const ext = format.value;
      operation = new AbortController();
      update();
      let retained = 0;
      for (const job of jobs) {
        if (job.url) URL.revokeObjectURL(job.url);
        job.url = null;
        job.result.textContent = '…';
      }
      try {
        for (const [index,job] of jobs.entries()) {
          if (operation.signal.aborted) { job.result.textContent = '—'; continue; }
          status.textContent = (index+1)+' / '+jobs.length;
          const {file,result} = job;
          try {
            let blob;
            // One lower-rate retry for encoders that overshoot the size budget.
            for (let attempt=0;attempt<2;attempt++) {
              try {
                const response = await processFile({task:'encode',file,format:ext,targetBytes,retry:attempt===1},operation.signal,
                  fraction=>{ result.textContent = Math.round(fraction*100)+'%'; });
                blob = response.blob;
                break;
              } catch (e) {
                if (attempt || e.message!=='oversize') throw e;
              }
            }
            if (retained+blob.size > limit*3) throw Error('full');
            retained += blob.size;
            job.url = URL.createObjectURL(blob);
            const save = node('a',t('Download')+' · '+ext.toUpperCase()+' · '+mb(blob.size));
            save.href = job.url;
            save.download = file.name.replace(/\.[^.]+$/,'')+'-zenithw.'+ext;
            result.replaceChildren(save);
            if (window.BroadcastChannel && crypto.randomUUID) {
              const route = ext==='wav' ? 'audio-separator' : 'remux';
              const next = node('button',ext==='wav' ? 'AI Audio Separator →' : 'Remux →');
              next.onclick = () => send(new File([blob],save.download,{type:blob.type}),route);
              result.append(next);
            }
          } catch (e) {
            result.textContent = e.message==='full' ? words[15] : e.message==='cancel' ? '—' : e.message==='size' ? words[9] :
              e.message==='oversize' ? words[16] : words[8];
          }
        }
      } finally {
        operation = null;
        update();
      }
    };
    controls.append(add,files,format,label,run,clear,status);
    box.append(summary,info,controls,list);
    group.after(box);
    update();
    return file => { box.open=true; enqueue(file); box.scrollIntoView({block:'nearest'}); };
  }

  function archive(list) {
    const bar = document.querySelector('.archive-actions');
    if (!bar || typeof window.getLocalHistory !== 'function') return;
    const search = bar.querySelector('input');
    const favorites = node('button','☆ '+words[10]);
    favorites.setAttribute('aria-pressed','false');
    search.after(favorites);
    let favoritesOnly = false;
    function render() {
      const entries = window.getLocalHistory();
      const rows = Array.from(list.children).filter(el=>el.querySelector('[data-hidx]'));
      let lastDay = '', count = 0;
      for (const [index,row] of rows.entries()) {
        const entry = entries[index];
        if (!entry) continue;
        const date = new Date(entry.timestamp);
        const day = Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString(lang,{dateStyle:'long'});
        if (!row.querySelector('.mark-entry')) {
          const star = node('button',entry.favorite?'★':'☆','mark-entry');
          star.setAttribute('aria-label',words[12]+' '+entry.title);
          star.setAttribute('aria-pressed',String(!!entry.favorite));
          const del = node('button',words[11]);
          function change(deleting) {
            const current = window.getLocalHistory();
            const item = current[index];
            if (item && item.id===entry.id && item.timestamp===entry.timestamp && item.url===entry.url) {
              if (deleting) current.splice(index,1);
              else item.favorite = !item.favorite;
              window.saveLocalHistory(current);
            }
            window.loadHistory();
          }
          star.onclick = () => change(false);
          del.onclick = () => change(true);
          row.lastElementChild.append(star,del);
        }
        if (favoritesOnly && !entry.favorite) row.hidden = true;
        if (!row.hidden) {
          count++;
          if (day!==lastDay) row.dataset.day = day;
          else delete row.dataset.day;
          lastDay = day;
        }
      }
      if (favoritesOnly) bar.querySelector('output').textContent = count+' / '+entries.length;
    }
    favorites.onclick = () => {
      favoritesOnly = !favoritesOnly;
      favorites.setAttribute('aria-pressed',String(favoritesOnly));
      search.dispatchEvent(new Event('input'));
    };
    search.addEventListener('input', render);
    new MutationObserver(render).observe(list,{childList:true});
    window.addEventListener('zw-language-ready',render);
    window.addEventListener('storage',e=>{if(e.key==='zw_history')window.loadHistory();});
    render();
  }

  window.addEventListener('load', async () => {
    await window.ZWLanguage?.ready;
    const drop = document.querySelector('#convDrop,#remuxDrop');
    if (drop) inspect(drop,drop.id==='convDrop' ? batch(drop.closest('.tool-page-panel')) : null);
    const list = document.querySelector('#historyList');
    if (list) archive(list);
    receive();
  });
})();
