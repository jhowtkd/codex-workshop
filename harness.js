/* Conceptual harness anatomy, execution loop and deterministic failure model.
   This is a teaching diagram, not a reconstruction of OpenAI product internals. */
(function (global) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var nextId = 0;
  var esc = function (v) { return String(v).replace(/[&<>"']/g, function(c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); };
  function svgEl(tag, attrs, text) { var e = document.createElementNS(NS, tag); Object.keys(attrs || {}).forEach(function(k) { e.setAttribute(k, attrs[k]); }); if (text !== undefined) e.textContent = text; return e; }
  function add(parent, tag, attrs, text) { var e = svgEl(tag, attrs, text); parent.appendChild(e); return e; }
  function txt(parent, x, y, text, cls, attrs) { return add(parent, 'text', Object.assign({ x:x, y:y, 'class':cls || 'hx-label' }, attrs || {}), text); }
  function lines(parent, x, y, list, cls, spacing, attrs) { var t = txt(parent, x, y, '', cls, attrs); list.forEach(function(s,i) { add(t,'tspan',{x:x,dy:i ? (spacing || 25) : 0},s); }); return t; }
  function setClass(el, name, on) { el.classList.toggle(name, Boolean(on)); }
  var componentData = [
  {
    "name": "Instruções",
    "short": "O que precisa acontecer",
    "input": "Preparar o convite do workshop.",
    "action": "Define a entrega e seus limites.",
    "output": "Convite pronto para revisão.",
    "artifact": "Objetivo: explicar o workshop\nEntrega: página de convite\nLimite: revisar antes de publicar"
  },
  {
    "name": "Contexto",
    "short": "O que se sabe",
    "input": "Briefing, referências e decisões.",
    "action": "Seleciona as informações relevantes.",
    "output": "Título e programação têm uma fonte.",
    "artifact": "Tema e público\nProgramação confirmada\nDecisões mais recentes"
  },
  {
    "name": "Orquestração",
    "short": "Qual passo vem agora",
    "input": "O pedido e o resultado anterior.",
    "action": "Conduz a sequência do trabalho.",
    "output": "Próxima ação: ler o briefing.",
    "artifact": "Ler o briefing\nPreparar a página\nConferir a inscrição"
  },
  {
    "name": "Ferramentas",
    "short": "Como agir",
    "input": "Uma ação escolhida pelo modelo.",
    "action": "Permite ler, criar, editar ou buscar.",
    "output": "O conteúdo vira uma peça.",
    "artifact": "Abrir o documento\nCriar a página\nConferir no navegador"
  },
  {
    "name": "Ambiente de execução",
    "short": "Onde a ação acontece",
    "input": "Os arquivos e aplicativos da tarefa.",
    "action": "Executa a operação disponível.",
    "output": "A página aparece no ambiente.",
    "artifact": "preview"
  },
  {
    "name": "Permissões",
    "short": "Até onde pode ir",
    "input": "Uma tentativa de ação.",
    "action": "Aplica os limites combinados.",
    "output": "Preparar está autorizado. Publicar, não.",
    "artifact": "Preparar o convite: pode\nRevisar o texto: pode\nPublicar: depende de autorização"
  },
  {
    "name": "Verificação",
    "short": "Como saber se funcionou",
    "input": "A entrega e o critério combinado.",
    "action": "Compara o resultado com o pedido.",
    "output": "Informações e inscrição conferidas.",
    "artifact": "checked"
  }
];
  var icons = [
    'M0 2H20M0 9H20M0 16H13',
    'M3 0H16L21 5V22H3ZM15 0V6H21M7 10H17M7 15H15',
    'M0 5H8V0L15 8L8 16V11H0M15 8H22V21',
    'M1 6L7 0L12 5L8 9L13 14L19 9L24 14L18 20L13 16L7 22L2 17L7 12Z',
    'M0 0H24V19H0ZM0 5H24M6 23H18M12 19V23',
    'M4 9V5A7 7 0 0 1 18 5V9M1 9H21V23H1ZM11 14V19',
    'M0 12L8 20L25 2'
  ];
  function mount(container, options) {
    if (!container || !container.appendChild) throw new Error('HarnessLab.mount requires a DOM container.');
    var mode = options && options.mode || 'anatomy';
    if (['anatomy','loop','failure'].indexOf(mode)<0) mode = 'anatomy';
    var id = 'hx-' + (++nextId), current = 0, destroyed = false, raf = 0, motionTimer = 0;
    var reduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var root = document.createElement('div'); root.className = 'hx-lab hx-'+mode+(reduced?'':' hx-has-motion');
    root.innerHTML = '<div class="hx-shell"><div class="hx-visual"></div><aside class="hx-side" aria-live="polite"></aside><div class="hx-footer"><span>Esquema didático do harness.</span><strong></strong></div></div>';
    container.appendChild(root);
    var visual=root.querySelector('.hx-visual'), side=root.querySelector('.hx-side'), foot=root.querySelector('.hx-footer strong');
    var svg=add(visual,'svg',{viewBox:'0 0 960 520','class':'hx-svg',role:'group','aria-label':mode==='anatomy'?'Anatomia conceitual de um harness':mode==='loop'?'Ciclo de execução de um agente':'Efeito de remover capacidades do harness'});
    var defs=add(svg,'defs');
    var marker=add(defs,'marker',{id:id+'-arrow',viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:6,markerHeight:6,orient:'auto-start-reverse'});add(marker,'path',{d:'M0 1L8 5L0 9',fill:'none',stroke:'#7b8b98','stroke-width':1.5});
    var markerLime=add(defs,'marker',{id:id+'-lime',viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:6,markerHeight:6,orient:'auto-start-reverse'});add(markerLime,'path',{d:'M0 1L8 5L0 9',fill:'none',stroke:'#d7ff63','stroke-width':1.5});
    var gradients=add(defs,'radialGradient',{id:id+'-glow'});add(gradients,'stop',{offset:'0%','stop-color':'#b5c8f1','stop-opacity':'.13'});add(gradients,'stop',{offset:'100%','stop-color':'#b5c8f1','stop-opacity':'0'});
    function interactive(el, stepFn, label) {
      el.setAttribute('role','button');el.setAttribute('tabindex','0');el.setAttribute('aria-label',label);
      function activate(e) { if(e.type==='keydown' && e.key!=='Enter' && e.key!==' ') return; e.preventDefault();e.stopPropagation(); setStep(typeof stepFn==='function'?stepFn():stepFn, true); }
      el.addEventListener('click',activate);el.addEventListener('keydown',activate);
    }
    function animatePath(path, duration) {
      cancelAnimationFrame(raf); raf=0; clearTimeout(motionTimer); svg.querySelectorAll('.hx-traveller').forEach(function(n){n.remove();});
      if(!path || destroyed) return;
      var token=add(svg,'circle',{r:5,'class':'hx-dot hx-traveller'}), length;
      try {length=path.getTotalLength();} catch(e) { token.remove();return; }
      var start = null, motionQuery=global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)');
      function motionDisabled() { return Boolean(document.body && document.body.classList.contains('motion-paused')) || Boolean(motionQuery && motionQuery.matches); }
      function place(progress) { var v=path.getPointAtLength(length*progress);token.setAttribute('cx',v.x);token.setAttribute('cy',v.y); }
      function frame(now) {
        if(destroyed||!root.isConnected){raf=0;return;}
        // Finish at the destination when motion is disabled, without a live RAF loop.
        if(motionDisabled()){place(1);raf=0;return;}
        if(start===null)start=now;
        var p=Math.min((now-start)/(duration||1050),1);place(p);
        if(p<1)raf=requestAnimationFrame(frame);
        else {raf=0;motionTimer=setTimeout(function(){if(!motionDisabled())token.remove();},400);}
      }
      if(motionDisabled()){place(1);return;}
      raf=requestAnimationFrame(frame);
    }
    function browserArtifact(opts) { opts=opts||{};return '<div class="hx-inset-label">'+esc(opts.label||'Exemplo didático')+'</div><div class="hx-demo-card'+(opts.missing?' is-missing':'')+(opts.broken?' is-unchecked':'')+'"><span>CONVITE DO WORKSHOP</span><h4>'+(opts.missing?'Tema a confirmar':'Da conversa à ação')+'</h4><p>'+(opts.missing?'Programação não informada':'Agentes na prática')+'</p><b>'+(opts.broken?'Saiba mais':'Inscrever-se')+'</b></div>'; }
    function trace(title,desc,rows,artifact,kicker) { side.innerHTML='<div class="hx-side-kicker"><span>'+esc(kicker||'Missão: convite do workshop')+'</span><strong>'+String(current).padStart(2,'0')+'</strong></div><h3>'+esc(title)+'</h3><p class="hx-description">'+esc(desc)+'</p><dl class="hx-trace">'+rows.map(function(r){return '<div class="hx-trace-row"><dt>'+esc(r[0])+'</dt><dd>'+r[1]+'</dd></div>';}).join('')+'</dl><div class="hx-inset">'+artifact+'</div>'; }
    function code(text) {return '<div class="hx-inset-label">Na prática</div><div class="hx-code-artifact">'+esc(text)+'</div>';}
    var render, count;
    if(mode==='anatomy') {
      count=10;
      txt(svg,25,25,'QUEM DEFINE', 'hx-tag');txt(svg,328,25,'HARNESS / FERRAMENTAS E CONTROLES','hx-tag');
      var wires=add(svg,'g'), layers=add(svg,'g'), extras=add(svg,'g');
      var human=add(extras,'g',{'class':'hx-node hx-human'});add(human,'rect',{x:12,y:40,width:230,height:92,rx:3,'class':'hx-hit'});add(human,'circle',{cx:35,cy:68,r:6});add(human,'line',{x1:35,y1:78,x2:35,y2:99});add(human,'line',{x1:23,y1:86,x2:47,y2:86});txt(human,59,76,'Você','hx-label');txt(human,59,101,'Define o objetivo','hx-small');interactive(human,2,'Destacar instruções e objetivo humano');
      var model=add(extras,'g',{'class':'hx-node'});add(model,'circle',{cx:164,cy:253,r:122,fill:'url(#'+id+'-glow)'});add(model,'circle',{cx:164,cy:253,r:91,'class':'hx-model-orbit'});add(model,'circle',{cx:164,cy:253,r:69,'class':'hx-model-ring'});add(model,'circle',{cx:164,cy:253,r:57,'class':'hx-model-core'});txt(model,164,240,'MODELO','hx-model-kicker',{'text-anchor':'middle'});txt(model,164,271,'LLM','hx-model-label',{'text-anchor':'middle'});add(model,'circle',{cx:164,cy:253,r:94,'class':'hx-hit'});interactive(model,4,'Destacar a relação entre modelo e orquestração');txt(extras,164,368,'Propõe a próxima ação','hx-small',{'text-anchor':'middle'});
      var memory=add(extras,'g',{'class':'hx-node hx-memory'});add(memory,'rect',{x:12,y:419,width:241,height:75,rx:3,'class':'hx-hit'});add(memory,'path',{d:'M26 441H44L49 446V471H26ZM43 441V447H49M31 453H43M31 460H43'});txt(memory,65,453,'Memória','hx-label');txt(memory,65,480,'Alimenta o contexto','hx-small');interactive(memory,3,'Destacar memória e contexto');
      var objectivePath=add(wires,'path',{'class':'hx-wire',d:''}), memoryPath=add(wires,'path',{'class':'hx-wire hx-dashed',d:''}), modelPath=add(wires,'path',{'class':'hx-wire',d:''}), returnPath=add(wires,'path',{'class':'hx-wire hx-dashed',d:''});
      var bus=add(wires,'path',{'class':'hx-wire',d:''});
      var plateNodes=componentData.map(function(d,i){var g=add(layers,'g',{'class':'hx-node','data-component':i});var mover=add(g,'g');add(mover,'path',{d:'M0 9L354 9L380 0L380 40L354 51L0 51Z','class':'hx-layer-side'});add(mover,'path',{d:'M0 0H354L380 -10V30L354 40H0Z','class':'hx-layer-face'});txt(mover,17,26,String(i+1).padStart(2,'0'),'hx-number');add(mover,'path',{d:icons[i],transform:'translate(49 8) scale(.78)','class':'hx-layer-icon'});txt(mover,84,27,d.name,'hx-label',i===4?{'font-size':22}:{});add(mover,'rect',{x:-9,y:-13,width:398,height:68,rx:4,'class':'hx-hit'});interactive(g,i+2,'Destacar '+d.name);return {g:g,mover:mover};});
      var output=add(extras,'g',{'class':'hx-node'});add(output,'path',{d:'M849 407H924V477H849ZM849 423H924','class':'hx-line'});add(output,'path',{d:'M860 440H907M860 449H899M860 458H891','class':'hx-line'});txt(output,887,502,'ENTREGA','hx-tag',{'text-anchor':'middle'});
      var layerPositions=[];
      render=function(n){var exploded=n>0&&n<9,focus=n>=2&&n<=8?n-2:-1;var ys=exploded?[57,119,181,243,305,367,429]:[76,120,164,208,252,296,340];var xs=exploded?[328,352,328,352,328,352,328]:[345,349,353,357,361,365,369];layerPositions=[];plateNodes.forEach(function(p,i){var x=xs[i],y=ys[i];p.g.style.transition=reduced?'none':'opacity .35s';p.g.style.transform='translate('+x+'px,'+y+'px)';p.g.setAttribute('aria-pressed',String(focus===i));setClass(p.g,'hx-active',focus===i||n===9);setClass(p.g,'hx-dim',focus>=0&&focus!==i);layerPositions.push([x,y]);});
        objectivePath.setAttribute('d','M238 83H282V'+(ys[0]+18)+'H'+xs[0]);memoryPath.setAttribute('d','M247 451H287V'+(ys[1]+22)+'H'+xs[1]);modelPath.setAttribute('d','M233 242H285V'+(ys[2]+13)+'H'+xs[2]);returnPath.setAttribute('d','M'+xs[2]+' '+(ys[2]+32)+'H299V270H233');bus.setAttribute('d','M'+(xs[0]+382)+' '+(ys[0]+15)+'H810V440H848');
        [objectivePath,memoryPath,modelPath,returnPath,bus].forEach(function(p){setClass(p,'hx-lit',n===9);setClass(p,'hx-muted-wire',focus>=0);});
        [[human,focus!==0],[memory,focus!==1],[model,focus!==2],[output,focus!==4&&focus!==6]].forEach(function(a){setClass(a[0],'hx-dim',focus>=0&&a[1]);});setClass(model,'hx-active',focus===2);
        var path=null;if(focus===0)path=objectivePath;if(focus===1)path=memoryPath;if(focus===2)path=modelPath;if(focus>=3)path=bus;if(path){setClass(path,'hx-lit',true);setClass(path,'hx-muted-wire',false);}if(focus===2){setClass(returnPath,'hx-lit',true);setClass(returnPath,'hx-muted-wire',false);}
        if(n===0)trace('O agente é o conjunto.','O modelo propõe. O harness oferece ferramentas e organiza a execução.',[['Recebe','Objetivo e materiais.'],['Conduz','Modelo, ferramentas e estado.'],['Deixa','Uma entrega que podemos conferir.']],code('Um pedido claro.\nFerramentas para agir.\nUma entrega para conferir.'),'Visão do conjunto');
        else if(n===1)trace('Sete funções, separadas.','Cada camada resolve uma parte diferente do trabalho.',[['Entrada','O que deve ser feito e com quais fontes.'],['Ação','Como agir e dentro de quais limites.'],['Confere','Como reconhecer o resultado.']],'<div class="hx-paper-log"><span>Modelo ≠ harness</span><span class="hx-active-line">Agente = conjunto em execução</span></div>','Anatomia conceitual');
        else if(n===9)trace('A estrutura volta a operar.','As partes se conectam. Uma resposta passa a produzir ações e evidências.',[['Missão','Convidar para o workshop.'],['Estado','Página criada e inscrição conferida.'],['Saída','Entrega pronta para revisão.']],browserArtifact({label:'Resultado ilustrativo do ciclo'}),'Conjunto em movimento');
        else {var d=componentData[focus],artifact=d.artifact==='preview'?browserArtifact({label:'Resultado no ambiente'}):d.artifact==='checked'?browserArtifact({label:'Conferência ilustrativa',field:true}):code(d.artifact);trace(d.name,d.short+'.',[['Recebe',esc(d.input)],['Faz',esc(d.action)],['Deixa',esc(d.output)]],artifact,'Camada '+String(focus+1).padStart(2,'0')+' / 07');}
        foot.textContent=n===0?'01 conjunto':n===1?'07 funções isoladas':n===9?'01 ciclo completo':componentData[focus].name;
        if(path)animatePath(path,1000);else if(n===9)animatePath(bus,1300);else animatePath(null);
      };
    } else if(mode==='loop') {
      count=9;txt(svg,28,25,'ESTADO / AÇÃO / OBSERVAÇÃO','hx-tag');
      var positions=[[126,105],[450,72],[805,161],[807,369],[455,432],[121,372]];
      var routes=['M170 105C260 105 320 72 405 72','M494 72C630 72 730 80 783 122','M847 161H935V369H850','M763 369C650 369 600 432 500 432','M410 432C300 432 230 392 165 372','M79 372H20V105H83'];
      var routeNodes=routes.map(function(d){return add(svg,'path',{d:d,'class':'hx-wire','marker-end':'url(#'+id+'-arrow)'});});
      var repeat=add(svg,'path',{d:'M399 418C320 375 306 300 316 217C324 147 350 111 409 85','class':'hx-wire hx-dashed','marker-end':'url(#'+id+'-arrow)'});
      var finish=add(svg,'path',{d:'M501 432H624V493H778','class':'hx-wire','marker-end':'url(#'+id+'-arrow)'});
      var center=add(svg,'g');add(center,'circle',{cx:470,cy:253,r:115,fill:'url(#'+id+'-glow)'});add(center,'circle',{cx:470,cy:253,r:74,'class':'hx-model-orbit'});add(center,'circle',{cx:470,cy:253,r:61,'class':'hx-model-ring'});txt(center,470,246,'MODELO','hx-model-kicker',{'text-anchor':'middle'});txt(center,470,275,'decide','hx-model-label',{'text-anchor':'middle'});
      var labels=[['Observar','ler estado e fontes'],['Decidir','escolher a próxima ação'],['Chamar ferramenta','executar a operação'],['Ler resultado','receber evidência'],['Verificar','comparar com o pedido'],['Continuar','atualizar o estado']];
      var nodes=positions.map(function(pos,i){var g=add(svg,'g',{'class':'hx-node hx-loop-item'});add(g,'circle',{cx:pos[0],cy:pos[1],r:42,'class':'hx-loop-node'});txt(g,pos[0],pos[1]+7,String(i+1).padStart(2,'0'),'hx-loop-number',{'text-anchor':'middle'});var tx=pos[0],ty=pos[1]+76;if(i===1){ty=pos[1]+76;}if(i===4){ty=pos[1]-86;}if(i===5){ty=pos[1]+78;}txt(g,tx,ty,labels[i][0],'hx-loop-name',{'text-anchor':'middle'});txt(g,tx,ty+26,labels[i][1],'hx-loop-note',{'text-anchor':'middle'});add(g,'rect',{x:pos[0]-120,y:pos[1]-(i===4?103:48),width:240,height:i===4?150:170,rx:8,'class':'hx-hit'});interactive(g,i===5?7:i+1,'Mostrar etapa '+labels[i][0]);return g;});
      var doneNode=add(svg,'g',{'class':'hx-node'});add(doneNode,'path',{d:'M798 491L806 499L822 483',fill:'none',stroke:'#d7ff63','stroke-width':2});txt(doneNode,839,499,'Concluir','hx-small');interactive(doneNode,8,'Mostrar conclusão após conferência');
      var loopFacts=[
  [
    "Uma volta no loop.",
    "O resultado de uma ação ajuda a decidir a próxima.",
    "Pedido",
    "Preparar o convite do workshop.",
    "Estado",
    "A página ainda não existe.",
    "Próximo",
    "Ler o briefing.",
    "Uma missão concreta:\npreparar o convite e\nconferir a inscrição."
  ],
  [
    "O agente observa.",
    "Ele começa pelo material disponível.",
    "Lê",
    "O briefing do workshop.",
    "Encontra",
    "Tema, público e programação.",
    "Estado",
    "Já sabe o que precisa comunicar.",
    "Tema: agentes na prática\nPúblico: iniciantes\nAção: inscrever-se"
  ],
  [
    "O modelo propõe a ação.",
    "O pedido começa a virar um plano concreto.",
    "Recebe",
    "Objetivo e informações do evento.",
    "Propõe",
    "Montar a página de convite.",
    "Estado",
    "A ação foi escolhida.",
    "Próxima ação:\ncriar uma página com\ntema, programação e inscrição."
  ],
  [
    "A ferramenta entra em ação.",
    "O harness encaminha a operação autorizada.",
    "Confere",
    "Pode preparar a página.",
    "Executa",
    "Cria o convite no ambiente.",
    "Estado",
    "O trabalho está acontecendo.",
    "O conteúdo sai da conversa\ne começa a aparecer\nna página."
  ],
  [
    "O resultado aparece.",
    "Agora existe algo para olhar e conferir.",
    "Retorno",
    "Página de convite criada.",
    "Observa",
    "O botão diz “Saiba mais”.",
    "Estado",
    "A revisão ainda está pendente.",
    "preview-broken"
  ],
  [
    "A revisão encontra a diferença.",
    "O pedido e a entrega precisam combinar.",
    "Pedido",
    "Um botão “Inscrever-se”.",
    "Entrega",
    "O botão diz “Saiba mais”.",
    "Estado",
    "Falta corrigir essa diferença.",
    "preview-broken"
  ],
  [
    "A diferença vira contexto.",
    "O resultado da revisão orienta o ajuste.",
    "Registra",
    "A ação principal está diferente.",
    "Retorna",
    "A observação chega ao modelo.",
    "Estado",
    "Há um ajuste específico a fazer.",
    "O botão precisa dizer\n“Inscrever-se”.\nDepois, conferir novamente."
  ],
  [
    "O agente ajusta e confere.",
    "Mais uma passagem pelo ciclo, com foco no problema.",
    "Corrige",
    "Troca o texto do botão.",
    "Confere",
    "Observa a página atualizada.",
    "Estado",
    "O convite corresponde ao pedido.",
    "preview-correct"
  ],
  [
    "A entrega pode ser avaliada.",
    "Resultado, limites e pendências ficam claros.",
    "Entrega",
    "Página de convite revisada.",
    "Confere",
    "Tema, programação e inscrição.",
    "Limite",
    "Publicação ainda não autorizada.",
    "preview-final"
  ]
];
      render=function(n){var active=n===0?-1:n<=5?n-1:n===6?4:n===7?5:4;nodes.forEach(function(g,i){setClass(g,'hx-active',i===active);setClass(g,'hx-done',n>0&&i<active);g.setAttribute('aria-pressed',String(i===active));});routeNodes.forEach(function(p,i){setClass(p,'hx-lit',n>i+1);setClass(p,'hx-muted-wire',n===0);});setClass(repeat,'hx-lit',n===6||n===7);setClass(finish,'hx-lit',n===8);doneNode.style.opacity=n===8?'1':'.28';
        var d=loopFacts[n],artifact=d[8];if(artifact.indexOf('preview-')===0)artifact=browserArtifact({label:n===8?'Entrega ilustrativa':'Exemplo didático',broken:n===4||n===5});else artifact=code(artifact);trace(d[0],d[1],[[d[2],esc(d[3])],[d[4],esc(d[5])],[d[6],esc(d[7])]],artifact,'Missão: convite do workshop');foot.textContent=n===0?'Simulação didática':n===8?'Resultado conferido':'Etapa '+String(n).padStart(2,'0');var path=n===0?null:n===1?routeNodes[5]:n<=5?routeNodes[n-2]:n===6?repeat:n===7?routeNodes[1]:finish;animatePath(path,n===6?1400:1150);
      };
    } else {
      count=4;var masks=[0,1,2,4];txt(svg,28,25,'Qual parte ficou sem resposta?','hx-label');txt(svg,28,54,'Compare uma ausência por vez.','hx-small');
      var controls=[],xvals=[168,470,772],names=['Contexto','Ferramentas','Verificação'],descriptions=['O que se sabe','O que pode agir','O que foi conferido'];
      var rail=add(svg,'g'),mainPaths=[];['M60 300H196','M264 300H436','M504 300H738','M806 300H916'].forEach(function(d){mainPaths.push(add(rail,'path',{d:d,'class':'hx-wire','marker-end':'url(#'+id+'-arrow)'}));});
      var branches=[];xvals.forEach(function(x,i){var wire=add(rail,'path',{d:'M'+x+' 174V230H'+([230,470,772][i])+'V266','class':'hx-wire'});branches.push(wire);});
      var railNodes=[];[230,470,772].forEach(function(x,i){var g=add(svg,'g');add(g,'rect',{x:x-34,y:266,width:68,height:68,rx:4,'class':'hx-rail-stage'});add(g,'path',{d:icons[[1,3,6][i]],transform:'translate('+(x-12)+' 288)','class':'hx-layer-icon'});railNodes.push(g);});
      var gapNodes=xvals.map(function(x){var g=add(svg,'g');add(g,'path',{d:'M'+x+' 212V237','class':'hx-circuit-gap'});add(g,'path',{d:'M'+x+' 210L'+(x+17)+' 225M'+x+' 235V247','class':'hx-break'});return g;});
      xvals.forEach(function(x,i){var g=add(svg,'g',{'class':'hx-node hx-fail-node'});txt(g,x,102,names[i],'hx-label',{'text-anchor':'middle'});txt(g,x,130,descriptions[i],'hx-small',{'text-anchor':'middle'});add(g,'rect',{x:x-31,y:151,width:62,height:27,rx:14,'class':'hx-switch-body'});var dot=add(g,'circle',{cx:x+17,cy:164.5,r:8.5,'class':'hx-switch-dot'});add(g,'rect',{x:x-135,y:73,width:270,height:117,rx:5,'class':'hx-hit'});interactive(g,function(){return current===i+1?0:i+1;},'Ativar ou desativar '+names[i]);controls.push({g:g,dot:dot});});
      txt(svg,64,355,'PEDIDO','hx-tag');txt(svg,916,355,'SAÍDA','hx-tag',{'text-anchor':'end'});
      var stateTitle=txt(svg,28,420,'','hx-state-big'),stateDesc=lines(svg,28,455,['',''],'hx-small',26);
      var stateLines=stateDesc.querySelectorAll('tspan');
      render=function(n){var mask=masks[n],noContext=Boolean(mask&1),noTools=Boolean(mask&2),noVerify=Boolean(mask&4);controls.forEach(function(c,i){var off=Boolean(mask&(1<<i));setClass(c.g,'hx-off',off);c.g.setAttribute('aria-pressed',String(!off));c.dot.style.transform='translateX('+(off?-34:0)+'px)';gapNodes[i].style.opacity=off?'1':'0';setClass(branches[i],'hx-lit',!off);setClass(branches[i],'hx-muted-wire',off);var node=railNodes[i].querySelector('rect');setClass(node,'hx-ok',!off&&(!noTools||i===0));setClass(node,'hx-blocked',off||(noTools&&i===2));});mainPaths.forEach(function(p,i){setClass(p,'hx-lit',!noTools||i===0);setClass(p,'hx-muted-wire',noTools&&i>1);});
        var title,desc,rows,artifact;
        if(noTools){title='Ficou só na conversa.';desc='A tarefa pede uma página. A ferramenta para criá-la está indisponível.';rows=[['Sabe','Tema e programação.'],['Entrega','Uma orientação em texto.'],['Falta','A página solicitada.']];artifact=code('“Você pode montar a página\ncom este título e\nesta programação…”');stateTitle.textContent='Sem ferramenta, a ação não acontece.';stateLines[0].textContent='O agente pode orientar ou preparar o conteúdo.';stateLines[1].textContent='Neste cenário, ainda não consegue criar a página.';}
        else if(noContext){title='Faltam informações.';desc='O briefing não trouxe o tema nem a programação.';rows=[['Sabe','Que é um workshop.'],['Entrega','Uma página com lacunas.'],['Falta','Pedir os dados ou buscar uma fonte.']];artifact=browserArtifact({label:'Exemplo: falta de contexto',missing:true});stateTitle.textContent='Sem contexto, surgem lacunas.';stateLines[0].textContent='O agente pode perguntar, buscar ou fazer suposições.';stateLines[1].textContent='Uma suposição pode virar informação inventada.';}
        else if(noVerify){title='Passou uma diferença.';desc='O botão deveria dizer “Inscrever-se”. Ficou “Saiba mais”.';rows=[['Pedido','Uma ação de inscrição.'],['Entrega','Texto diferente no botão.'],['Falta','Comparar a peça com o pedido.']];artifact=browserArtifact({label:'Exemplo: falha preparada',broken:true});stateTitle.textContent='Sem revisão, essa falha permanece.';stateLines[0].textContent='A diferença foi preparada para este exercício.';stateLines[1].textContent='Deixar de revisar não cria um erro por si só.';}
        else{title='O pedido virou entrega.';desc='O convite foi criado e a ação de inscrição foi conferida.';rows=[['Fonte','Tema e programação.'],['Ação','Página criada.'],['Revisão','Entrega comparada ao pedido.']];artifact=browserArtifact({label:'Exemplo: resultado conferido'});stateTitle.textContent='As três peças estão funcionando.';stateLines[0].textContent='Um pedido, informações para agir e uma conferência.';stateLines[1].textContent='Agora retire uma peça e veja o que muda.';}
        trace(title,desc,rows,artifact,'Missão: convite do workshop');foot.textContent='Cenário controlado: '+(3-[noContext,noTools,noVerify].filter(Boolean).length)+' de 3 funções ativas';animatePath(noTools?mainPaths[0]:mainPaths[3],1050);
      };
    }
    function setStep(value,notify){if(destroyed)return;current=Math.max(0,Math.min(count-1,Math.round(Number(value)||0)));render(current);root.setAttribute('data-step',String(current));if(notify)container.dispatchEvent(new CustomEvent('component:step',{bubbles:true,detail:{step:current,total:count}}));}
    setStep(0);
    return {stepCount:count,setStep:function(n){setStep(n,false);},destroy:function(){destroyed=true;cancelAnimationFrame(raf);clearTimeout(motionTimer);root.remove();}};
  }
  global.HarnessLab={mount:mount};
})(window);
