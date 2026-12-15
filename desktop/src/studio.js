'use strict';
(() => {
  const labels = {
    tr: ['Medya araçları','Görsel','Dönüştür','Dosya seç','Genişlik','Yükseklik','Sığdır','Kırp','Esnet','Dışa aktar','Video ve ses • Yeniden kodlama yok','Video veya ses • Yeni kodlama','Yeni dosya adı seç.','En fazla 24 MP'],
    en: ['Media tools','Image','Convert','Choose file','Width','Height','Fit','Crop','Stretch','Export','Video and audio • No re-encoding','Video or audio • Re-encode','Choose a new filename.','Up to 24 MP'],
    ru: ['Медиаинструменты','Изображение','Конвертировать','Выбрать файл','Ширина','Высота','Вписать','Обрезать','Растянуть','Экспорт','Видео и аудио • Без перекодирования','Видео или аудио • Перекодирование','Выберите новое имя файла.','До 24 Мп'],
    de: ['Medienwerkzeuge','Bild','Konvertieren','Datei wählen','Breite','Höhe','Einpassen','Zuschneiden','Strecken','Exportieren','Video und Audio • Ohne Neukodierung','Video oder Audio • Neukodierung','Neuen Dateinamen wählen.','Bis 24 MP'],
    fr: ['Outils multimédias','Image','Convertir','Choisir un fichier','Largeur','Hauteur','Ajuster','Recadrer','Étirer','Exporter','Vidéo et audio • Sans réencodage','Vidéo ou audio • Réencodage','Choisir un nouveau nom de fichier.','24 MP maximum'],
    ja: ['メディアツール','画像','変換','ファイルを選択','幅','高さ','収める','切り抜き','引き伸ばす','書き出す','映像と音声 • 再エンコードなし','映像または音声 • 再エンコード','新しいファイル名を選択してください。','最大24 MP'],
    vi: ['Công cụ đa phương tiện','Ảnh','Chuyển đổi','Chọn tệp','Chiều rộng','Chiều cao','Vừa khung','Cắt','Kéo giãn','Xuất','Video và âm thanh • Không mã hóa lại','Video hoặc âm thanh • Mã hóa lại','Chọn tên tệp mới.','Tối đa 24 MP'],
    zh: ['媒体工具','图片','转换','选择文件','宽度','高度','适应','裁剪','拉伸','导出','视频和音频 • 无需重新编码','视频或音频 • 重新编码','请选择新文件名。','最多 2400 万像素'],
    es: ['Herramientas multimedia','Imagen','Convertir','Elegir archivo','Ancho','Alto','Ajustar','Recortar','Estirar','Exportar','Vídeo y audio • Sin recodificar','Vídeo o audio • Recodificar','Elige un nombre nuevo.','Hasta 24 MP'],
    az: ['Media alətləri','Şəkil','Çevir','Fayl seç','En','Hündürlük','Sığdır','Kəs','Dart','İxrac et','Video və səs • Yenidən kodlanmır','Video və ya səs • Yenidən kodlanır','Yeni fayl adı seç.','Ən çox 24 MP'],
    hi: ['मीडिया टूल','चित्र','बदलें','फ़ाइल चुनें','चौड़ाई','ऊँचाई','फ़िट','काटें','खींचें','निर्यात करें','वीडियो और ऑडियो • बिना दोबारा एन्कोड किए','वीडियो या ऑडियो • दोबारा एन्कोड करें','नया फ़ाइल नाम चुनें।','अधिकतम 24 MP'],
    'pt-BR': ['Ferramentas de mídia','Imagem','Converter','Escolher arquivo','Largura','Altura','Ajustar','Recortar','Esticar','Exportar','Vídeo e áudio • Sem recodificar','Vídeo ou áudio • Recodificar','Escolha um novo nome de arquivo.','Até 24 MP']
  };
  const formats = {remux:['mkv','mp4','mov','webm'], convert:['mp4','webm','mp3','m4a','flac','wav'], image:['png','jpg','webp']};
  const dialog = document.createElement('dialog');
  dialog.id = 'studio';
  dialog.setAttribute('aria-labelledby','studio-title');
  document.body.append(dialog);
  const copy = () => labels[document.documentElement.lang] || labels.en;
  const rename = () => $('#studio-open').textContent = copy()[0];
  new MutationObserver(rename).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  rename();
  let bitmap, busy = false, generation = 0;
  function reset() {
    generation++;
    bitmap?.close();
    bitmap = null;
  }
  dialog.oncancel = e => { if (busy) e.preventDefault(); };
  dialog.onclose = reset;
  function draw(output) {
    const w = $('#image-width').valueAsNumber, h = $('#image-height').valueAsNumber;
    if (!Number.isInteger(w) || !Number.isInteger(h) || Math.min(w,h)<1 || Math.max(w,h)>8192 || w*h>24000000) throw Error(copy()[13]+' · 1–8192 px');
    const scale = output ? 1 : Math.min(560/w,220/h,1);
    const canvas = output ? document.createElement('canvas') : $('#image-preview');
    canvas.width = Math.max(1,Math.round(w*scale));
    canvas.height = Math.max(1,Math.round(h*scale));
    const ctx = canvas.getContext('2d');
    ctx.scale(canvas.width/w,canvas.height/h);
    if ($('#studio-format').value==='jpg') { ctx.fillStyle='#fff'; ctx.fillRect(0,0,w,h); }
    const fit = $('#image-fit').selectedIndex;
    const ratio = (fit===0?Math.min:Math.max)(w/bitmap.width,h/bitmap.height);
    const dw = fit===2?w:bitmap.width*ratio, dh = fit===2?h:bitmap.height*ratio;
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(bitmap,(w-dw)/2,(h-dh)/2,dw,dh);
    return canvas;
  }
  function show(mode) {
    reset();
    const l=copy(), image=mode==='image';
    dialog.innerHTML=`
      <div class="dialog-heading"><h2 id="studio-title">${l[0]}</h2><button class="icon-button" id="studio-close" aria-label="${esc(t('Kapat','Close'))}">${icon('close')}</button></div>
      <div class="studio-modes">${Object.keys(formats).map((key,i)=>`<button data-mode="${key}" aria-pressed="${key===mode}">${icon(['link','retry','grid'][i])}${['Remux',l[2],l[1]][i]}</button>`).join('')}</div>
      ${image?`<div class="studio-canvas"><canvas hidden id="image-preview"></canvas><button class="soft" id="image-pick">${l[3]}</button><input hidden type="file" id="image-source" accept="image/png,image/jpeg,image/webp,image/avif"></div>
        <div class="studio-size"><label>${l[4]} <input type="number" min="1" max="8192" id="image-width"></label> ×
        <label>${l[5]} <input type="number" min="1" max="8192" id="image-height"></label>
        <button class="soft" id="square">3000 × 3000</button>
        <select id="image-fit" aria-label="${l[6]}">${l.slice(6,9).map(s=>'<option>'+s+'</option>').join('')}</select></div>`:
        `<div class="studio-flow">${icon('folder')}<span>${l[mode==='remux'?10:11]}</span>${icon('arrow')}</div>`}
      <p>${l[12]} ${image?l[13]:''}</p>
      <div class="media-bottom"><select id="studio-format" aria-label="Format">${formats[mode].map(f=>'<option value="'+f+'">'+f.toUpperCase()+'</option>').join('')}</select>
      <button id="studio-run" class="primary">${image?l[9]:l[3]+' →'}</button></div>
      <output role="status" id="studio-status"></output>`;
    $('#studio-close').onclick=()=>dialog.close();
    dialog.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>show(b.dataset.mode));
    const run=$('#studio-run'), status=$('#studio-status');
    if(image){
      run.disabled=true;
      const input=$('#image-source');
      $('#image-pick').onclick=()=>input.click();
      function preview(){
        if(!bitmap)return;
        try { draw(false).hidden=false; status.textContent=''; run.disabled=false; }
        catch(e){ status.textContent=e.message; run.disabled=true; }
      }
      input.onchange=async()=>{
        const file=input.files[0];
        if(!file)return;
        reset();
        run.disabled=true;
        $('#image-preview').hidden=true;
        const token=generation;
        try {
          const img=await createImageBitmap(file);
          if(token!==generation){img.close();return;}
          bitmap=img;
          $('#image-width').value=img.width;
          $('#image-height').value=img.height;
          preview();
        }catch(e){status.textContent=e.message;}
      };
      $('#square').onclick=()=>{ $('#image-width').value=$('#image-height').value=3000; preview(); };
      dialog.oninput=preview;
    } else dialog.oninput=null;
    run.onclick=async()=>{
      const format=$('#studio-format').value;
      busy=true;
      dialog.querySelectorAll('input,select,button').forEach(n=>n.disabled=true);
      status.textContent=tr('preparing')+'…';
      try {
        requireNative();
        let data;
        if(image){
          const mime='image/'+(format==='jpg'?'jpeg':format);
          const uri=draw(true).toDataURL(mime,0.94);
          if(!uri.startsWith('data:'+mime+';base64,'))throw Error('Unsupported format');
          data=uri.split(',')[1];
        }
        const path=await api.exportMedia(mode,format,data||'');
        status.textContent=path?tr('saved')+' · '+path:'';
      }catch(e){status.textContent=errorText(e);}
      finally{busy=false;dialog.querySelectorAll('input,select,button').forEach(n=>n.disabled=false);}
    };
  }
  $('#studio-open').onclick=()=>{ show('remux'); dialog.showModal(); };
})();
