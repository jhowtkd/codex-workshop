/* V6: editorial teaching examples. These panels are not product screenshots. */
(() => {
  'use strict';
  const head = (label, title) => `<span class="overline">${label}</span><h2>${title}</h2>`;
  const tabs = labels => `<nav class="av4-tabs" aria-label="Etapas da cena">${labels.map((label, i) => `<button type="button" data-build="${i}" aria-pressed="${i === 0}">${label}</button>`).join('')}</nav>`;
  const nav = labels => `<nav class="av6-tabs" aria-label="Etapas da cena">${labels.map((label, i) => `<button type="button" data-build="${i}" aria-pressed="${i === 0}"><span>${String(i + 1).padStart(2, '0')}</span>${label}</button>`).join('')}</nav>`;
  const orbital = '<img src="assets/orbital-token.png" alt="" class="av4-orb">';
  const appIcon = (key, extra = '') => {
    const paths = {
      drive:'<path fill="#2684fc" d="M23 42h34L46 61H12z"/><path fill="#00ac47" d="m29 5 11 19-17 30H1z"/><path fill="#ffba00" d="M29 5h22l17 30H46z"/><path fill="#00832d" d="m23 42-11 19L1 42l11-19z"/><path fill="#0066da" d="M46 42h22L57 61H35z"/><path fill="#ea4335" d="m40 24 11-19 17 30H46z"/>',
      browser:'<circle cx="34" cy="34" r="31" fill="#ea4335"/><path d="M34 34h31a31 31 0 0 1-46.5 26.8z" fill="#fbbc05"/><path d="m34 34-15.5 26.8A31 31 0 0 1 7.2 18.5z" fill="#34a853"/><circle cx="34" cy="34" r="15" fill="#4285f4" stroke="#e9f2ff" stroke-width="4"/>',
      canva:'<circle cx="34" cy="34" r="31" fill="#00bfc8"/><path d="M62 21a31 31 0 0 1-47 38c18 4 39-14 47-38" fill="#7c4dff" opacity=".8"/><text x="33" y="46" text-anchor="middle" fill="white" font-family="Georgia,serif" font-size="43" font-style="italic">C</text>',
      notes:'<rect x="7" y="5" width="54" height="59" rx="11" fill="#faf8e7"/><path d="M18 5h32a11 11 0 0 1 11 11v8H7v-8A11 11 0 0 1 18 5" fill="#f6ca4e"/><path d="M18 35h32M18 44h32M18 53h23" stroke="#b8b5a9" stroke-width="2"/>'
    };
    return `<span class="av7-app-icon ${extra}" aria-hidden="true"><svg viewBox="0 0 68 68" focusable="false">${paths[key] || paths.notes}</svg></span>`;
  };
  const appStates = [
    {title:'Uma ideia.<br>Uma peça.', request:'“Canva, crie um convite<br>para este workshop.”', detail:'Descreva o que precisa.<br>Depois, confira a peça no app.'},
    {title:'O briefing já<br>está no Drive.', request:'“Encontre o briefing<br>e traga o que importa.”', detail:'Com o app conectado e acesso ao arquivo,<br>a fonte entra na conversa.'},
    {title:'Não está<br>no catálogo?', request:'O serviço oferece<br>um servidor MCP oficial?', detail:'Procure o servidor oficial na internet.<br>Peça ao Codex para configurar a conexão.'}
  ];
  const apps = {
    key:'apps', class:'av6-feature av6-apps', count:3,
    captions:['Do pedido à peça','Do arquivo ao contexto','Procure um MCP oficial'],
    html:head('SEUS APLICATIVOS, NA CONVERSA', 'Apps.') + `
      <div class="av6-layout">
        <div class="av6-story"><h3 data-av6-title>${appStates[0].title}</h3><p class="av6-request" data-av6-request>${appStates[0].request}</p><p class="av6-detail" data-av6-detail>${appStates[0].detail}</p>${nav(['Canva','Drive','MCP'])}</div>
        <div class="av6-output">
          <section class="av6-app-case av6-poster" data-case="0" aria-label="Convite ilustrativo para o workshop">
            <div class="av6-poster-top"><span>CANVA / IDEIA DE CONVITE</span><span>01</span></div><h3>Da ideia<br>à entrega.</h3><p>Workshop de agentes<br>Uma tarefa. Um resultado para conferir.</p><img src="assets/orbital-token.png" alt="" class="av6-poster-orb"><div class="av6-poster-bottom"><span>Data a definir</span><strong>Vamos fazer.</strong></div>
          </section>
          <section class="av6-app-case av6-brief" data-case="1" hidden aria-label="Briefing ilustrativo do workshop">
            <div class="av6-document-label"><span>GOOGLE DRIVE</span><span>briefing do workshop</span></div><h3>O que esta<br>aula precisa ser.</h3><dl><div><dt>Público</dt><dd>Quem está começando.</dd></div><div><dt>Objetivo</dt><dd>Entender e usar agentes.</dd></div><div><dt>Formato</dt><dd>60 minutos. Uma demo por vez.</dd></div></dl><p>A fonte acompanha o contexto.</p>
          </section>
          <section class="av6-app-case av6-mcp" data-case="2" hidden aria-label="Como procurar um servidor MCP">
            <span class="av6-panel-label">UM CAMINHO PARA PROCURAR</span><ol><li><span>01</span><div><h4>Site do próprio serviço</h4><p>Existe um servidor MCP documentado?</p></div></li><li><span>02</span><div><h4>Registro oficial do MCP</h4><p>Localize o servidor e confira quem publica.</p></div></li><li><span>03</span><div><h4>Configurar a conexão</h4><p>Com suporte e acesso, peça a configuração ao Codex.</p></div></li></ol><a href="https://registry.modelcontextprotocol.io/" target="_blank" rel="noopener noreferrer">Registro MCP</a>
          </section>
        </div>
      </div><p class="av6-footnote">Exemplos ilustrativos. As conexões dependem do suporte do app e do acesso à conta.</p>`
  };
  const historyStates = [
    {title:'Onde eu<br>parei?', request:'“Qual chamada eu tinha<br>escolhido para o convite?”', detail:'Você lembra do assunto.<br>O histórico ajuda a encontrar a pista.', label:'O ASSUNTO', heading:'Uma campanha.<br>Vários lugares.', body:'Briefing no Drive. Referências no navegador. Convite no Canva. Roteiro nas notas.', bottom:'O trabalho deixa um caminho.'},
    {title:'Era<br>esta aqui.', request:'“A chamada estava<br>no convite do workshop.”', detail:'O registro liga o assunto<br>à atividade e à fonte.', label:'A PISTA / 11:20', heading:'Da ideia<br>à entrega.', body:'Chamada escolhida no convite. A atividade aponta para o trabalho no Canva.', bottom:'Volte à fonte para conferir.'},
    {title:'Agora,<br>continue.', request:'“Retome a campanha<br>a partir dessas decisões.”', detail:'Traga a fonte de volta.<br>Veja o que continua atual.', label:'O PRÓXIMO PASSO', heading:'O contexto<br>volta junto.', body:'<ul><li>Público iniciante.</li><li>Chamada escolhida.</li><li>Data ainda a definir.</li></ul>', bottom:'Falta fechar a data e ensaiar o teaser.'}
  ];
  const activities = [
    ['09:10','Drive','Briefing da aula','Público iniciante. 60 minutos.','drive'],
    ['10:05','Navegador','Referências para a campanha','Contraste, espaço e uma ideia por tela.','browser'],
    ['11:20','Canva','Convite do workshop','Chamada escolhida. Data em aberto.','canva'],
    ['14:40','Notas','Roteiro do teaser','Abrir com uma pergunta. Mostrar uma ação.','notes']
  ];
  const history = {
    key:'history', class:'av6-feature av6-history', count:3,
    captions:['Lembre o assunto','Encontre a pista','Retome com contexto'],
    html:head('UM FIO ENTRE OS PEDAÇOS DO DIA', 'Computer History.') + `
      <div class="av6-history-layout"><div class="av6-story"><h3 data-av6-title>${historyStates[0].title}</h3><p class="av6-request" data-av6-request>${historyStates[0].request}</p><p class="av6-detail" data-av6-detail>${historyStates[0].detail}</p>${nav(['Assunto','Pista','Continuar'])}</div>
        <div class="av6-history-board"><ol class="av6-timeline" aria-label="Linha do tempo ilustrativa da campanha do workshop">${activities.map((a,i)=>`<li data-history-entry="${i}"><time>${a[0]}</time><div><span class="av7-timeline-app">${appIcon(a[4])}<b>${a[1]}</b></span><h4>${a[2]}</h4><p>${a[3]}</p></div></li>`).join('')}</ol><section class="av6-history-detail" aria-live="polite"><span data-av6-history-label>${historyStates[0].label}</span><h3 data-av6-history-heading>${historyStates[0].heading}</h3><div data-av6-history-body>${historyStates[0].body}</div><p data-av6-history-bottom>${historyStates[0].bottom}</p></section></div>
      </div><p class="av6-footnote">Campanha e horários ilustrativos. History registra atividade a partir da ativação, nas fontes escolhidas.</p>`
  };
  const historyQuestions = [
    {label:'Encontrar', question:'Cadê aquela referência<br>que eu abri hoje?', heading:'Uma pista para voltar à fonte', answer:'Às 10:05, você reuniu referências visuais no navegador. O registro ajuda a localizar a página.', apps:['browser'], source:'10:05 / Referências para a campanha', next:'A fonte original confirma o que continua atual.'},
    {label:'Retomar', question:'Antes do intervalo,<br>onde eu tinha parado?', heading:'Continuar de onde parou', answer:'Você estava no convite, no Canva. A chamada já estava escolhida; a data ficou em aberto.', apps:['canva'], source:'11:20 / Convite do workshop', next:'Próximo passo: fechar a data do convite.'},
    {label:'Resumir', question:'O que eu fiz hoje<br>e o que ficou pendente?', heading:'O dia, com as pontas soltas', answer:'Briefing alinhado, referências reunidas, chamada escolhida e teaser escrito. Faltam a data e o ensaio.', apps:['drive','browser','canva','notes'], source:'09:10 a 14:40 / Atividades do dia', next:'Um resumo do trabalho registrado nas fontes escolhidas.'},
    {label:'Reaproveitar', question:'Faço isso toda semana.<br>Dá para criar uma rotina?', heading:'Um fluxo que pode se repetir', answer:'Reunir referências, montar o convite e revisar a peça. Esse fluxo pode virar uma skill ou automação.', apps:['browser','canva','notes'], source:'Fluxo recorrente / Sugestão a revisar', next:'Você confere a sugestão e pede ao Codex para criar.'}
  ];
  const history_questions = {
    key:'history_questions', class:'av6-feature av7-history-questions', count:4,
    captions:historyQuestions.map(item=>item.label),
    html:head('COMPUTER HISTORY / PERGUNTAS DO DIA A DIA', 'Pode perguntar assim') + `
      <div class="av7-questions-layout">
        <nav class="av7-question-list" aria-label="Perguntas para o Computer History">${historyQuestions.map((item,i)=>`<button type="button" data-build="${i}" aria-pressed="${i===0}"><span>${item.label}</span><strong>${item.question}</strong><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>`).join('')}</nav>
        <section class="av7-history-answer" aria-live="polite" aria-label="Resposta ilustrativa do Codex">
          <span class="av7-answer-label">O HISTÓRICO AJUDA A RESPONDER</span>
          <h3 data-history-question-heading>${historyQuestions[0].heading}</h3>
          <p data-history-question-answer>${historyQuestions[0].answer}</p>
          <div class="av7-question-source"><div data-history-question-apps>${historyQuestions[0].apps.map(key=>appIcon(key)).join('')}</div><span data-history-question-source>${historyQuestions[0].source}</span></div>
          <p class="av7-question-next" data-history-question-next>${historyQuestions[0].next}</p>
        </section>
      </div><p class="av6-footnote">Perguntas e respostas ilustrativas. Com History ativo, as atividades das fontes escolhidas ajudam a recuperar contexto.</p>`
  };
  const computerStates = [
    {title:'Da gravação<br>ao teaser.', request:'“Transforme esta gravação<br>num convite para o workshop.”', detail:'Dê o objetivo, os arquivos<br>e os limites da edição.'},
    {title:'Uma ação.<br>Uma conferência.', request:'Organizar trechos.<br>Ajustar cortes. Rever o ritmo.', detail:'Olhar a tela. Agir.<br>Observar o que mudou.'},
    {title:'Assista.<br>Até o fim.', request:'Os cortes fazem sentido?<br>Texto e áudio estão certos?', detail:'O arquivo exportado precisa<br>passar pela sua revisão.'}
  ];
  const computer = {
    key:'computer', class:'av6-feature av6-computer', count:3,
    captions:['Conte o corte','Acompanhe a edição','Confira a entrega'],
    html:head('TRABALHAR TAMBÉM PELA TELA', 'Computer Use.') + `
      <div class="av6-computer-layout"><div class="av6-story"><h3 data-av6-title>${computerStates[0].title}</h3><p class="av6-request" data-av6-request>${computerStates[0].request}</p><p class="av6-detail" data-av6-detail>${computerStates[0].detail}</p>${nav(['Pedido','Edição','Revisão'])}</div>
        <div class="av6-media-shell" data-av6-media-shell>
          <div class="av6-media-cover" data-av6-cover><div class="av6-film-orbit" aria-hidden="true"><i></i><i></i><i></i></div><span>DAVINCI RESOLVE</span><h3>Um vídeo.<br>Uma história.</h3><p>Pedido → edição → revisão</p><div class="av6-filmstrip" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><b></b></div><small>Exemplo de fluxo de edição</small></div>
          <video class="av6-video" controls playsinline preload="metadata" aria-label="Vídeo local da edição no DaVinci Resolve" hidden></video>
          <div class="av6-media-presenter"><button type="button" data-av6-import title="Importar vídeo local, sem upload" aria-label="Importar vídeo local, sem upload"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6"/></svg></button><button type="button" data-av6-clear title="Remover vídeo desta sessão" aria-label="Remover vídeo desta sessão" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button></div><input type="file" data-av6-file accept="video/*,.mp4,.webm,.mov,.m4v" hidden><p class="av6-media-message" data-av6-media-message role="status" hidden></p>
        </div>
      </div><p class="av6-footnote">O uso pela tela depende do aplicativo, do ambiente e das permissões disponíveis.</p>`
  };
  const sites={key:'sites',class:'v4-feature av4-sites',count:3,captions:['Descreva a ideia','Teste a página','Veja um pequeno app'],html:head('DA CONVERSA A UMA PÁGINA QUE FUNCIONA','Sites.')+`<div class="av4-layout"><div class="av4-story"><h3 id="av4-site-title">Esta apresentação<br>também é um Site.</h3><p class="av4-spoken" id="av4-site-request">“Crie uma página<br>para este workshop.”</p><p class="av4-short" id="av4-site-detail">Descreva. Ajuste. Teste.<br>Depois, escolha com quem compartilhar.</p>${tabs(['O pedido','A página','Um pequeno app'])}</div><div class="av4-output"><span class="av4-label" id="av4-site-label">O PEDIDO VIRA UM PRODUTO</span><div class="av4-site-case" data-case="0"><div class="av4-request-paper"><span>UMA IDEIA PARA COMEÇAR</span><h3>“Quero uma página<br>para o workshop.<br>Com um botão<br>que abra a inscrição.”</h3><div><span>conteúdo</span><span>aparência</span><span>comportamento</span></div></div>${orbital}</div><div class="av4-site-case" data-case="1" hidden><div class="av4-web-page av4-site-page"><span>WORKSHOP / AGENTES</span><h3>Da ideia<br>à entrega.</h3><p>Data a definir</p><button type="button" class="av4-solid" data-av4-site-open aria-expanded="false">Inscrever-se</button><div class="av4-site-form" hidden><label>Nome<input type="text" placeholder="Seu nome" autocomplete="off"></label><label>E-mail<input type="email" placeholder="voce@exemplo.com" autocomplete="off"></label><p>Nesta prévia, nenhum dado é enviado.</p></div>${orbital}</div></div><div class="av4-site-case" data-case="2" hidden><div class="av4-checklist"><div><span>WORKSHOP / CHECKLIST</span><strong class="av4-check-count" aria-live="polite">1 de 3</strong></div><h3>O que falta<br>para começar?</h3><label><input type="checkbox" checked><span>Definir o objetivo</span></label><label><input type="checkbox"><span>Separar os arquivos</span></label><label><input type="checkbox"><span>Testar a demonstração</span></label><p>Marque um item. O aplicativo responde.</p></div></div></div></div><p class="av4-caption">Página, checklist, painel ou app. Estes exemplos funcionam localmente e não enviam dados.</p>`};
  const initialized = new WeakSet();
  const mediaStates = new WeakMap();
  function mediaState(el) {
    let state = mediaStates.get(el);
    if (state) return state;
    const video = el.querySelector('.av6-video');
    if (!video) return null;
    state = {video, input:el.querySelector('[data-av6-file]'), cover:el.querySelector('[data-av6-cover]'), clear:el.querySelector('[data-av6-clear]'), message:el.querySelector('[data-av6-media-message]'), url:null};
    state.pauseWhenHidden = () => {if (document.hidden || !el.classList.contains('active')) video.pause();};
    state.observer = new MutationObserver(state.pauseWhenHidden);
    state.observer.observe(el, {attributes:true, attributeFilter:['class']});
    document.addEventListener('visibilitychange', state.pauseWhenHidden);
    video.addEventListener('keydown', event => event.stopPropagation());
    video.addEventListener('error', () => {
      if (!state.url) return;
      video.hidden = true; state.cover.hidden = false;
      state.message.textContent = 'Este navegador não reproduziu o arquivo. Tente um MP4 ou WebM compatível.';
      state.message.hidden = false;
    });
    mediaStates.set(el, state);
    return state;
  }
  function clearVideo(el) {
    const state = mediaStates.get(el);
    if (!state) return false;
    state.video.pause(); state.video.removeAttribute('src'); state.video.load();
    if (state.url) URL.revokeObjectURL(state.url);
    state.url = null; state.input.value = ''; state.video.hidden = true; state.cover.hidden = false;
    state.clear.hidden = true; state.message.hidden = true;
    return true;
  }
  function setVideoFile(file, el) {
    el = el || document.querySelector('.av6-computer');
    if (!el || !file) return false;
    const state = mediaState(el);
    if (!state) return false;
    if (!(file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(file.name))) {
      state.message.textContent = 'Escolha um arquivo de vídeo.'; state.message.hidden = false; return false;
    }
    clearVideo(el);
    state.url = URL.createObjectURL(file);
    state.video.src = state.url; state.video.hidden = false; state.cover.hidden = true;
    state.clear.hidden = false; state.message.hidden = true;
    state.video.load();
    return true;
  }
  function openMediaPicker(el) {
    el = el || document.querySelector('.av6-computer.active') || document.querySelector('.av6-computer');
    if (!el) return false;
    wire(el); const input = el.querySelector('[data-av6-file]');
    if (!input) return false;
    input.click(); return true;
  }
  function wire(el) {
    if (initialized.has(el)) return;
    initialized.add(el);
    if (el.querySelector('.av6-video')) mediaState(el);
    el.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-av4-site-open')) {
        const form = el.querySelector('.av4-site-form');
        form.hidden = !form.hidden; button.setAttribute('aria-expanded', String(!form.hidden));
        button.textContent = form.hidden ? 'Inscrever-se' : 'Fechar formulário';
      }
      if (button.hasAttribute('data-av6-import')) openMediaPicker(el);
      if (button.hasAttribute('data-av6-clear')) clearVideo(el);
    });
    el.addEventListener('change', event => {
      if (event.target.matches('.av4-checklist input')) el.querySelector('.av4-check-count').textContent = el.querySelectorAll('.av4-checklist input:checked').length + ' de 3';
      if (event.target.matches('[data-av6-file]') && event.target.files[0]) setVideoFile(event.target.files[0], el);
    });
  }
  function render(slide, step, el) {
    if (!el || !Number.isInteger(step) || step < 0 || step >= (slide.count || 3)) return;
    wire(el);
    const q = selector => el.querySelector(selector);
    const qa = selector => Array.from(el.querySelectorAll(selector));
    el.dataset.featureStep = String(step);
    qa('.av6-tabs button,.av4-tabs button,.av7-question-list button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === step)));
    const states = {apps:appStates, history:historyStates, computer:computerStates}[slide.key];
    if (states) {
      const state = states[step];
      q('[data-av6-title]').innerHTML = state.title;
      q('[data-av6-request]').innerHTML = state.request;
      q('[data-av6-detail]').innerHTML = state.detail;
    }
    if (slide.key === 'apps') qa('.av6-app-case').forEach((item, i) => item.hidden = i !== step);
    if (slide.key === 'history') {
      const state = historyStates[step];
      q('[data-av6-history-label]').textContent = state.label;
      q('[data-av6-history-heading]').innerHTML = state.heading;
      q('[data-av6-history-body]').innerHTML = state.body;
      q('[data-av6-history-bottom]').textContent = state.bottom;
      qa('[data-history-entry]').forEach((entry,i) => entry.classList.toggle('is-focused', step > 0 && i === 2));
    }
    if (slide.key === 'history_questions') {
      const state = historyQuestions[step];
      q('[data-history-question-heading]').innerHTML = state.heading;
      q('[data-history-question-answer]').textContent = state.answer;
      q('[data-history-question-apps]').innerHTML = state.apps.map(key=>appIcon(key)).join('');
      q('[data-history-question-source]').textContent = state.source;
      q('[data-history-question-next]').textContent = state.next;
    }
    if (slide.key === 'sites') {
      q('#av4-site-title').innerHTML = ['Esta apresentação<br>também é um Site.','A ideia virou<br>uma página.','E se fosse<br>um pequeno app?'][step];
      q('#av4-site-request').innerHTML = ['“Crie uma página<br>para este workshop.”','Clique no botão.<br>Veja o formulário abrir.','“Crie uma checklist<br>para organizar a prática.”'][step];
      q('#av4-site-detail').innerHTML = ['Descreva. Ajuste. Teste.<br>Depois, escolha com quem compartilhar.','Você testa a prévia<br>e pede os ajustes na conversa.','Uma interface que você usa.<br>Com ações e respostas.'][step];
      q('#av4-site-label').textContent = ['O PEDIDO VIRA UM PRODUTO','PRÉVIA INTERATIVA / TESTE AQUI','EXEMPLO DE APP / MARQUE UM ITEM'][step];
      qa('.av4-site-case').forEach((item, i) => item.hidden = i !== step);
    }
  }
  function destroy(el) {
    const state = mediaStates.get(el);
    if (!state) return;
    clearVideo(el); state.observer.disconnect();
    document.removeEventListener('visibilitychange', state.pauseWhenHidden);
    mediaStates.delete(el);
  }
  window.ApplicationScenesV4 = {slides:() => ({apps, history, history_questions, computer, sites}), render, openMediaPicker, setVideoFile, clearVideo, destroy};
})();
