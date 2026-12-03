/* Real PNGs, with optional reading crops. Original pixels remain untouched. */
(function(global){
  'use strict';
  var modes={anatomy:['overview','composer','files','model-picker','model-effort'],brief:['context','request','plan'],execution:['tool-call','file-diff','review-pending'],verification:['observed-error','fix-diff','verified-preview']};
  var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
  function getCapture(id){
    var manifest=global.CAPTURE_MANIFEST||{},captures=manifest.captures||[];
    var entry=Array.isArray(captures)?captures.find(function(c){return c.id===id;}):captures[id];
    return Object.assign({id:id,status:'pending',origin:'real_ui',label:'Interface',translation:'Interface real',goal:'Observe o que a tela mostra.',points:[],liveCue:'Abra a interface disponível para demonstrar.',expected_surface:'Interface real',focuses:[]},entry||{});
  }
  function mount(container,options){
    if(!container||!container.appendChild)throw new Error('CaptureStage.mount requires a DOM container.');
    options=options||{};
    var configured=global.CAPTURE_MANIFEST&&global.CAPTURE_MANIFEST.modes;
    var items=Array.isArray(options.items)&&options.items.length?options.items.slice():((configured&&configured[options.mode])||modes[options.mode]||modes.anatomy).slice();
    var step=0,sequence=0,destroyed=false,pendingImage=null,focus=0,currentEntry=null;
    var root=document.createElement('div');root.className='cs-stage cs-no-capture'+(items.length===1?' cs-only-one':'');
    root.innerHTML='<div class="cs-media"><div class="cs-image-area"><div class="cs-live"></div><img class="cs-image" hidden alt=""></div><div class="cs-tools" aria-label="Enquadramento da captura" hidden></div><div class="cs-caption"><strong></strong><span></span></div></div><aside class="cs-side"></aside>';
    container.appendChild(root);
    var live=root.querySelector('.cs-live'),img=root.querySelector('.cs-image'),area=root.querySelector('.cs-image-area'),tools=root.querySelector('.cs-tools'),side=root.querySelector('.cs-side'),caption=root.querySelector('.cs-caption strong'),surface=root.querySelector('.cs-caption span');
    function frameImage(){
      if(img.hidden||!img.naturalWidth||!currentEntry)return;
      var f=focus?currentEntry.focuses[focus-1]:null;
      var box=f||{x:0,y:0,w:100,h:100};
      var w=area.clientWidth,h=area.clientHeight,nw=img.naturalWidth,nh=img.naturalHeight;
      if(!w||!h)return;
      var scale=Math.min(w/(nw*box.w/100),h/(nh*box.h/100));
      var left=(w-nw*box.w/100*scale)/2-nw*box.x/100*scale;
      var top=(h-nh*box.h/100*scale)/2-nh*box.y/100*scale;
      img.style.width=(nw*scale)+'px';img.style.height=(nh*scale)+'px';img.style.left=left+'px';img.style.top=top+'px';
      img.style.clipPath=focus?'inset('+box.y+'% '+Math.max(0,100-box.x-box.w)+'% '+Math.max(0,100-box.y-box.h)+'% '+box.x+'%)':'none';
      root.dataset.focus=String(focus);
      caption.textContent=focus?'Captura real · detalhe':'Captura real · inteira';
      tools.querySelectorAll('[data-capture-focus]').forEach(function(b){b.setAttribute('aria-pressed',String(Number(b.dataset.captureFocus)===focus));});
    }
    function fallback(entry,failed){
      img.hidden=true;img.removeAttribute('src');live.hidden=false;tools.hidden=true;root.classList.add('cs-no-capture');
      var missing=entry.status!=='captured'&&entry.status!=='pending';root.classList.toggle('cs-unavailable',missing);
      var deliveryState=entry.id==='verified-preview';var tag=failed?'Imagem não carregada':deliveryState?'ESTADO DA ENTREGA':entry.liveTag||(missing?'Demonstração do workshop':'Demonstração ao vivo');
      live.innerHTML='<div class="cs-live-tag">'+esc(tag)+'</div><h3>'+esc(entry.translation)+'</h3><p>'+esc(entry.liveCue)+'</p>';
      caption.textContent=deliveryState?'Revisão do exercício':missing?'Demonstração do workshop':'Demonstração ao vivo';caption.classList.remove('cs-captured');
      surface.textContent=failed?'A imagem não carregou.':deliveryState?'Resultado e próximos critérios':entry.expected_surface;
    }
    function showImage(entry,ticket){
      if(entry.status!=='captured'||entry.origin!=='real_ui'||!entry.src)return;
      pendingImage=new Image();
      pendingImage.onload=function(){
        if(destroyed||ticket!==sequence)return;
        img.onload=function(){if(!destroyed&&ticket===sequence)frameImage();};
        img.alt='Captura real: '+entry.label+'. '+entry.goal;img.src=entry.src;img.hidden=false;live.hidden=true;
        root.classList.remove('cs-no-capture','cs-unavailable');caption.classList.add('cs-captured');
        var date=entry.captured_at?new Date(entry.captured_at):null;
        surface.textContent='Codex · '+(date&&!Number.isNaN(date.getTime())?date.toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}):'Coleta do workshop')+(entry.app_version?' · '+entry.app_version:'');
        tools.hidden=false;
        tools.innerHTML='<button type="button" data-capture-focus="0" aria-pressed="'+(focus===0)+'">Visão inteira</button>'+(entry.focuses||[]).map(function(f,i){return '<button type="button" data-capture-focus="'+(i+1)+'" aria-pressed="'+(focus===i+1)+'">'+esc(f.label)+'</button>';}).join('')+'<a class="cs-original" href="'+esc(entry.src)+'" target="_blank" rel="noopener" aria-label="Abrir PNG original de '+esc(entry.label)+'">PNG original</a>';
        tools.querySelectorAll('[data-capture-focus]').forEach(function(button){button.addEventListener('click',function(event){event.preventDefault();event.stopPropagation();focus=Number(button.dataset.captureFocus);frameImage();});});
        frameImage();
      };
      pendingImage.onerror=function(){if(!destroyed&&ticket===sequence)fallback(entry,true);};
      pendingImage.src=entry.src;
    }
    function render(){
      var restoreFocus=side.contains(document.activeElement),ticket=++sequence,entry=getCapture(items[step]);currentEntry=entry;focus=Math.max(0,Math.min((entry.focuses||[]).length,entry.default_focus||0));
      if(pendingImage){pendingImage.onload=null;pendingImage.onerror=null;pendingImage=null;}
      fallback(entry,false);
      side.innerHTML='<div class="cs-kicker">'+(entry.status==='captured'?'O que observar':'Estado da entrega')+'</div><h3>'+esc(entry.label)+'</h3><p class="cs-translation">'+esc(entry.translation)+'</p><p class="cs-goal">'+esc(entry.goal)+'</p><ul class="cs-points">'+(entry.points||[]).slice(0,2).map(function(point){return '<li>'+esc(point)+'</li>';}).join('')+'</ul><ol class="cs-step-list">'+items.map(function(id,i){var item=getCapture(id);return '<li><button type="button" class="cs-step'+(i===step?' cs-current':'')+'" data-capture-step="'+i+'"'+(i===step?' aria-current="step"':'')+'>'+esc(item.label)+'</button></li>';}).join('')+'</ol>';
      side.querySelectorAll('.cs-step').forEach(function(button){button.addEventListener('click',function(event){event.preventDefault();event.stopPropagation();setStep(Number(button.dataset.captureStep),true);});});
      if(restoreFocus){var activeButton=side.querySelector('.cs-current');if(activeButton)activeButton.focus({preventScroll:true});}
      root.setAttribute('data-capture-id',entry.id);root.setAttribute('data-step',String(step));
      showImage(entry,ticket);
    }
    function setStep(n,notify){if(destroyed)return;var next=Math.max(0,Math.min(items.length-1,Math.round(Number(n)||0)));if(next!==step||!currentEntry){step=next;render();}if(notify)container.dispatchEvent(new CustomEvent('component:step',{bubbles:true,detail:{step:step,total:items.length}}));}
    var observer=typeof ResizeObserver==='function'?new ResizeObserver(frameImage):null;if(observer)observer.observe(area);
    setStep(0,false);
    return{stepCount:items.length,setStep:function(n){setStep(n,false);},destroy:function(){destroyed=true;sequence++;if(observer)observer.disconnect();if(pendingImage){pendingImage.onload=null;pendingImage.onerror=null;pendingImage=null;}root.remove();}};
  }
  global.CaptureStage={mount:mount};
})(window);
