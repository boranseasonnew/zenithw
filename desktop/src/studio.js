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
  const label=(tr,en)=>document.documentElement.lang==='tr'?tr:en;
  let autoMask,maskEnabled=false, worker, active, restore=false, strokes=[], redo=[], paintFrame;
  function clearMask(){
    worker?.terminate();worker=null;
    cancelAnimationFrame(paintFrame);
    if(autoMask)autoMask.width=autoMask.height=0;
    autoMask=null;maskEnabled=false;active=null;strokes=[];redo=[];restore=false;
  }
  function reset() {
    clearMask();
    generation++;
    bitmap?.close();
    bitmap = null;
  }
  dialog.oncancel = e => { if (busy) e.preventDefault(); };
  dialog.onclose = reset;
  function draw(output) {
    const w = $('#image-width').valueAsNumber, h = $('#image-height').valueAsNumber;
    if (!Number.isInteger(w) || !Number.isInteger(h) || Math.min(w,h)<1 || Math.max(w,h)>8192 || w*h>24000000) throw Error(copy()[13]+' · 1–8192 px');
    const scale = output ? 1 : Math.min(720/w,Math.max(140,Math.min(340,innerHeight*.36))/h,4);
    const canvas = output ? document.createElement('canvas') : $('#image-preview');
    canvas.width = Math.max(1,Math.round(w*scale));
    canvas.height = Math.max(1,Math.round(h*scale));
    const ctx = canvas.getContext('2d');
    ctx.scale(canvas.width/w,canvas.height/h);
    ctx.imageSmoothingQuality='high';
    const fit = $('#image-fit').selectedIndex;
    const ratio = (fit===0?Math.min:Math.max)(w/bitmap.width,h/bitmap.height);
    const dw = fit===2?w:bitmap.width*ratio, dh = fit===2?h:bitmap.height*ratio;
    const left=(w-dw)/2,top=(h-dh)/2;
    if(!output)canvas.mapping={left,top,dw,dh,w,h};
    ctx.save();
    ctx.translate(left,top);ctx.scale(dw/bitmap.width,dh/bitmap.height);
    if(maskEnabled&&autoMask)ctx.drawImage(autoMask,0,0,bitmap.width,bitmap.height);
    else ctx.fillRect(0,0,bitmap.width,bitmap.height);
    ctx.lineJoin=ctx.lineCap='round';
    for(const stroke of strokes){
      ctx.globalCompositeOperation=stroke.restore?'source-over':'destination-out';
      ctx.lineWidth=stroke.width;
      ctx.beginPath();
      const [first,...rest]=stroke.points;
      ctx.moveTo(...first);
      if(!rest.length)ctx.lineTo(first[0]+.001,first[1]);
      for(const point of rest)ctx.lineTo(...point);
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalCompositeOperation='source-in';
    ctx.drawImage(bitmap,left,top,dw,dh);
    if($('#studio-format').value==='jpg'){
      ctx.globalCompositeOperation='destination-over';
      ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);
    }
    return canvas;
  }
  function show(mode) {
    reset();
    const l=copy(), image=mode==='image';
    dialog.innerHTML=`
      <div class="dialog-heading"><h2 id="studio-title">${l[0]}</h2><button class="icon-button" id="studio-close" aria-label="${esc(t('Kapat','Close'))}">${icon('close')}</button></div>
      <div class="studio-modes">${Object.keys(formats).map((key,i)=>`<button data-mode="${key}" aria-pressed="${key===mode}">${icon(['link','retry','grid'][i])}${['Remux',l[2],l[1]][i]}</button>`).join('')}</div>
      ${image?`<div class="studio-canvas"><canvas hidden id="image-preview"></canvas><button class="soft" id="image-pick">${l[3]}</button><input hidden type="file" id="image-source" accept="image/png,image/jpeg,image/webp,image/avif"></div>
        <div hidden id="image-tools">
          <button id="image-auto">${label('Arka planı kaldır','Remove background')}</button>
          <label>${label('Tolerans','Tolerance')} <input type="range" min="3" max="150" value="42" id="image-tolerance"></label>
          <button id="image-erase" aria-pressed="true">${label('Silgi','Erase')}</button>
          <button id="image-restore" aria-pressed="false">${label('Geri boya','Restore')}</button>
          <label>${label('Fırça','Brush')} <input type="range" min="2" max="96" value="24" id="image-brush"></label>
          <button id="image-undo">${label('Geri al','Undo')}</button>
          <button id="image-redo">${label('Yinele','Redo')}</button>
          <button id="image-reset">${label('Sıfırla','Reset')}</button>
          <small>${label('Otomatik silme, kenarlara bağlı benzer renkleri temizler. Şeffaflık için PNG veya WebP seç. JPEG beyaz zemin kullanır.','Auto removes similar colors connected to edges. PNG and WebP preserve transparency. JPEG uses white.')}</small>
        </div>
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
    dialog.onkeydown=null;dialog.syncTools=null;
    dialog.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>show(b.dataset.mode));
    const run=$('#studio-run'), status=$('#studio-status');
    if(image){
      run.disabled=true;
      const input=$('#image-source');
      $('#image-pick').onclick=()=>input.click();
      function preview(){
        if(!bitmap||busy||worker)return;
        try { draw(false).hidden=false; status.textContent=''; run.disabled=false; }
        catch(e){ status.textContent=e.message; run.disabled=true; }
      }
      const canvas=$('#image-preview'), auto=$('#image-auto');
      function syncTools(){
        $('#image-undo').disabled=!strokes.length&&!maskEnabled;
        $('#image-redo').disabled=!redo.length&&(!autoMask||maskEnabled);
        $('#image-erase').setAttribute('aria-pressed',String(!restore));
        $('#image-restore').setAttribute('aria-pressed',String(restore));
        auto.disabled=!!worker;
      }
      dialog.syncTools=syncTools;
      function transparent(){
        if($('#studio-format').value==='jpg')$('#studio-format').value='png';
      }
      $('#image-reset').onclick=()=>{clearMask();syncTools();preview();};
      $('#image-erase').onclick=()=>{restore=false;syncTools();};
      $('#image-restore').onclick=()=>{restore=true;syncTools();};
      function moveStroke(from,to){
        if(busy||active||worker)return;
        if(!from.length&&autoMask&&((from===strokes&&maskEnabled)||(from===redo&&!maskEnabled))){
          maskEnabled=!maskEnabled;syncTools();preview();return;
        }
        if(!from.length)return;
        to.push(from.pop());syncTools();preview();
      }
      $('#image-undo').onclick=()=>moveStroke(strokes,redo);
      $('#image-redo').onclick=()=>moveStroke(redo,strokes);
      dialog.onkeydown=e=>{
        if(!(e.ctrlKey||e.metaKey)||e.target.type==='number')return;
        const k=e.key.toLowerCase();
        if(k==='z'||k==='y'){e.preventDefault();$('#image-'+(k==='y'||e.shiftKey?'redo':'undo')).click();}
      };
      const getPoint=e=>{
        const r=canvas.getBoundingClientRect(),m=canvas.mapping;
        return [((e.clientX-r.left)/r.width*m.w-m.left)*bitmap.width/m.dw,
          ((e.clientY-r.top)/r.height*m.h-m.top)*bitmap.height/m.dh];
      };
      canvas.onpointerdown=e=>{
        if(!e.isPrimary||busy||worker||!bitmap||run.disabled||e.button!==0)return;
        if(!maskEnabled)autoMask=null;
        const m=canvas.mapping;
        transparent();canvas.setPointerCapture(e.pointerId);
        active={restore,width:$('#image-brush').valueAsNumber*bitmap.width*m.w/(canvas.getBoundingClientRect().width*m.dw),points:[getPoint(e)]};
        strokes.push(active);redo=[];syncTools();preview();
      };
      canvas.onpointermove=e=>{
        if(!active||!canvas.hasPointerCapture(e.pointerId))return;
        active.points.push(getPoint(e));
        cancelAnimationFrame(paintFrame);paintFrame=requestAnimationFrame(preview);
      };
      canvas.onlostpointercapture=()=>{active=null;};
      auto.onclick=()=>{
        if(!bitmap||worker||busy)return;
        const sample=document.createElement('canvas');
        const scale=Math.min(1,2048/Math.max(bitmap.width,bitmap.height));
        const width=sample.width=Math.max(1,Math.round(bitmap.width*scale));
        const height=sample.height=Math.max(1,Math.round(bitmap.height*scale));
        const ctx=sample.getContext('2d');
        ctx.drawImage(bitmap,0,0,width,height);
        const pixels=ctx.getImageData(0,0,width,height).data;
        const task=worker=new Worker('image-mask.js');
        syncTools();run.disabled=true;status.textContent=tr('preparing')+'…';
        function finish(){
          task.terminate();worker=null;syncTools();preview();
        }
        task.onerror=()=>{if(worker===task){finish();status.textContent=label('Otomatik silme başarısız.','Auto removal failed.');}};
        task.onmessage=({data})=>{
          if(worker!==task)return;
          if(data.removed){
            ctx.putImageData(new ImageData(data.pixels,width,height),0,0);
            autoMask=sample;maskEnabled=true;redo=[];transparent();
          }
          finish();
          if(!data.removed)status.textContent=label('Düz bir arka plan bulunamadı. Silgiyi kullanabilirsin.','No uniform background found. Use the eraser.');
        };
        task.postMessage({pixels,width,height,tolerance:$('#image-tolerance').valueAsNumber},[pixels.buffer]);
      };
      input.onchange=async()=>{
        const file=input.files[0];
        if(!file)return;
        reset();input.value='';
        $('#image-tools').hidden=true;
        run.disabled=true;
        $('#image-preview').hidden=true;
        const token=generation;
        try {
          const img=await createImageBitmap(file);
          if(token!==generation){img.close();return;}
          bitmap=img;
          $('#image-tools').hidden=false;syncTools();
          $('#image-width').value=img.width;
          $('#image-height').value=img.height;
          preview();
        }catch(e){status.textContent=e.message;}
      };
      $('#square').onclick=()=>{ $('#image-width').value=$('#image-height').value=3000; preview(); };
      dialog.oninput=e=>{
        if(e.target.closest('#image-tools')||worker||busy)return;
        preview();
      };
    } else dialog.oninput=null;
    run.onclick=async()=>{
      if(worker||busy)return;
      const format=$('#studio-format').value;
      busy=true;
      dialog.querySelectorAll('input,select,button').forEach(n=>n.disabled=true);
      status.textContent=tr('preparing')+'…';
      try {
        requireNative();
        let data;
        if(image){
          const mime='image/'+(format==='jpg'?'jpeg':format);
          const out=draw(true);
          const uri=out.toDataURL(mime,0.94);
          out.width=out.height=0;
          if(!uri.startsWith('data:'+mime+';base64,'))throw Error('Unsupported format');
          data=uri.split(',')[1];
        }
        const path=await api.exportMedia(mode,format,data||'');
        status.textContent=path?tr('saved')+' · '+path:'';
      }catch(e){status.textContent=errorText(e);}
      finally{busy=false;dialog.querySelectorAll('input,select,button').forEach(n=>n.disabled=false);dialog.syncTools?.();}
    };
  }
  $('#studio-open').onclick=()=>{ show('remux'); dialog.showModal(); };
})();
