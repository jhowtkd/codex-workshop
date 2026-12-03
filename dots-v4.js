/* V8: real Dudu identity, user-supplied personal case reports, and reflection. */
(function (global) {
  'use strict';
  const pet = '<img class="dv7-pet" src="assets/v7/dudu-original.webp" alt="Dudu, o sapinho verde de gravata-borboleta do Jhonatan">';
  const icons = {
    calendar:'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="9" width="38" height="34" rx="6" fill="#4285f4"/><path d="M5 20h38" stroke="#fff" stroke-width="3"/><path d="M15 5v9M33 5v9" stroke="#a9c9ff" stroke-width="4" stroke-linecap="round"/><text x="24" y="36" fill="white" text-anchor="middle" font-family="Arial,sans-serif" font-size="17">31</text></svg>',
    phone:'<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="10" y="3" width="20" height="34" rx="4"/><path d="M17 8h6M18 32h4"/></svg>',
    desktop:'<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="5" width="34" height="24" rx="3"/><path d="M20 29v7M12 36h16"/></svg>',
    chat:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 5h28v23H17L6 36Z"/><path d="M12 12h16M12 19h12"/></svg>',
    call:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="m10 4 7 8-5 5c3 6 5 8 11 11l5-5 8 7c-2 7-7 8-13 5C13 31 5 22 4 12c-1-5 1-7 6-8Z"/></svg>'
  };
  const concepts = [
    {
      caption:'De olho', label:'ROTINA, PERSISTÊNCIA E PROATIVIDADE', title:'Ele segue<br>de olho',
      spoken:'“Dudu, me avisa duas horas antes.<br>Só das coberturas presenciais confirmadas.”',
      detail:'Você combina o que checar<br>e quando vale te chamar.',
      tags:['Acompanhamento em segundo plano','Contexto que continua']
    },
    {
      caption:'Onde você estiver', label:'O MESMO DUDU, EM OUTROS LUGARES', title:'Você leva<br>a conversa',
      spoken:'Começa no computador.<br>Continua no celular ou no Slack.',
      detail:'Você também pode ligar para ele.<br>Os canais mantêm conversas próprias.',
      tags:['ChatGPT no computador e no celular','Slack','Voz']
    },
    {
      caption:'Suas contas', label:'MAIS DE UMA CONTA DO MESMO APP', title:'Um app,<br>várias contas',
      spoken:'“Olha as minhas duas agendas<br>antes de sugerir um horário.”',
      detail:'Nos apps compatíveis, conecte outras<br>contas e diga qual delas usar.',
      tags:['Gmail','Google Calendar','Pessoal e trabalho']
    },
    {
      caption:'O que andou', label:'VOCÊ ACOMPANHA TAMBÉM', title:'Dá para ver<br>o que andou',
      spoken:'“O que você está checando?<br>Tem alguma coisa esperando por mim?”',
      detail:'Abra a atividade, confira os resultados<br>e ajuste a rotina quando precisar.',
      tags:['Tarefas em andamento','Resultados','Pausa']
    }
  ];
  const cases = [
    {
      caption:'Agenda', label:'ORGANIZAÇÃO', title:'Organizou<br>minha agenda',
      copy:'Pegou uma lista de nove eventos, colocou no calendário e separou o tipo de cobertura.',
      detail:'Depois, ajustou os convidados quando pedi.',
      figure:'<div class="dv8-figure-number"><strong>9</strong><span>eventos<br>no calendário</span></div><div class="dv8-coverage-list"><p>Cobertura presencial</p><p>Envio de material</p><p>Repost</p></div><p class="dv8-figure-foot">Convidados ajustados após um novo pedido.</p>'
    },
    {
      caption:'Lembretes', label:'UMA REGRA COMBINADA', title:'Me avisou só<br>quando importava',
      copy:'Pedi um aviso duas horas antes das coberturas presenciais.',
      detail:'Na que dependia de confirmação, ele conferiu e não mandou outro alerta.',
      figure:'<div class="dv8-figure-number"><strong>2h</strong><span>antes da<br>cobertura presencial</span></div><div class="dv8-alert-outcome"><div><span>Confirmada</span><strong>Lembrete enviado</strong></div><div><span>Confirmação pendente</span><strong>Conferiu. Sem outro alerta.</strong></div></div>'
    },
    {
      caption:'Esta aula', label:'CONSTRUÇÃO EM CONJUNTO', title:'Ajudou a construir<br>esta aula',
      copy:'Buscou no ClickUp um caso por área e ligou cada caso a um recurso do Codex.',
      detail:'Montou o roteiro no Spaces e incorporou meus comentários no documento.',
      figure:'<div class="dv8-aula-flow"><div><span>ClickUp</span><p>Casos do trabalho de cada área</p></div><div><span>Codex</span><p>Um recurso ligado a cada caso</p></div><div><span>Spaces</span><p>Roteiro, comentários e revisão</p></div></div>'
    },
    {
      caption:'Pergunta por voz', label:'VAMOS PERGUNTAR AO DUDU', title:'',
      copy:'“Dudu, qual era a regra que eu te dei pros lembretes e o que você fez quando a cobertura não tava confirmada?”',
      detail:'',
      figure:'<div class="dv8-call-figure">'+pet+'<div class="dv8-call-mark">'+icons.call+'<span>Dudu</span></div><p>A regra dos lembretes,<br>na conversa com ele.</p></div>'
    }
  ];
  const peculiar = [
    {
      caption:'LEGO', label:'UM LEMBRETE BEM ESPECÍFICO',
      quote:'“Me lembra amanhã, às 7h40, de perguntar pra minha tia cadê minhas peças de LEGO.”',
      outcome:'Às 7h40, o lembrete apareceu aqui no chat.',
      figure:'<div class="dv8-odd-clock"><span>LEMBRETE</span><strong>7h40</strong><svg viewBox="0 0 230 110" aria-hidden="true"><g fill="#d7ff63" stroke="#304d2b" stroke-width="2"><rect x="15" y="48" width="200" height="52" rx="6"/><ellipse cx="51" cy="48" rx="25" ry="10"/><ellipse cx="115" cy="48" rx="25" ry="10"/><ellipse cx="179" cy="48" rx="25" ry="10"/><path d="M26 48V30h50v18M90 48V30h50v18M154 48V30h50v18"/><ellipse cx="51" cy="30" rx="25" ry="10"/><ellipse cx="115" cy="30" rx="25" ry="10"/><ellipse cx="179" cy="30" rx="25" ry="10"/></g></svg><p>Peças de LEGO</p></div>'
    },
    {
      caption:'Pokopia', label:'NO MEIO DO JOGO',
      quote:'“Como eu consigo Vine Rope no Pokopia?”',
      outcome:'Uma dica direta, sem estragar o resto do jogo.',
      figure:'<div class="dv8-odd-vine"><svg viewBox="0 0 330 210" aria-hidden="true"><path d="M107 12c-70 80 115 74 73 137-37 57-124 20-74-22 51-42 130 35 147 66" fill="none" stroke="#5c782e" stroke-width="13" stroke-linecap="round"/><path d="M105 48c-32-33-62-21-57 0 17 18 40 17 57 0M168 96c17-38 50-30 48-8-6 18-29 19-48 8M197 161c20-32 44-17 38 2-6 18-23 17-38-2" fill="#9bbd4b"/></svg><strong>Vine Rope</strong><p>Pokopia</p></div>'
    },
    {
      caption:'Vinocrático', label:'UMA CURIOSIDADE QUE VIROU CONTEÚDO',
      quote:'“Mas por que o pessoal da aldeia fez vinho?”',
      outcome:'Da origem do vinho ao roteiro do primeiro Reels do Vinocrático.',
      figure:'<div class="dv8-odd-wine"><svg viewBox="0 0 200 235" aria-hidden="true"><path d="M55 15h90l9 67c7 53-18 81-54 81S39 135 46 82Z" fill="none" stroke="#405b44" stroke-width="4"/><path d="M48 84c18-8 32 9 51 0s34 7 54 0c7 50-17 77-53 77S42 134 48 84Z" fill="#884361" opacity=".85"/><path d="M100 164v55M63 222h74" stroke="#405b44" stroke-width="4" stroke-linecap="round"/></svg><strong>Vinocrático</strong><p>Uma pergunta. Um primeiro Reels.</p></div>'
    },
    {
      caption:'Matt Pocock', label:'A FRASE QUE ABRIU ESTA AULA',
      quote:'“É do Karpathy ou do Matt Pocock?”',
      outcome:'Com dois nomes lembrados de cabeça e uma ideia, encontrou a frase original.',
      figure:'<div class="dv8-odd-pocock"><span>HARNESS</span><strong>Matt<br>Pocock</strong><p>A frase da abertura veio<br>dessa pergunta ao Dudu.</p></div>'
    }
  ];
  const thinking = [
    {
      caption:'Avatares e desejo', label:'UMA OBSERVAÇÃO MINHA', title:'De avatar de IA<br>a referência de desejo',
      quote:'“No meio gay, a gente já tinha um padrão de beleza alto, e agora tem avatar de IA virando referência de desejo.”',
      detail:'', words:['Avatar de IA','Padrão de beleza','Desejo']
    },
    {
      caption:'Encontro real', label:'A PERGUNTA QUE VEIO DEPOIS', title:'Como a gente<br>se encontra de verdade?',
      quote:'“Se todo mundo começa a se editar pra chegar nesse padrão, como é que a gente se encontra de verdade?”',
      detail:'', words:['A imagem','A edição','O encontro']
    },
    {
      caption:'Signo e símbolo', label:'UMA PERGUNTA PUXOU OUTRA', title:'O que é um signo?<br>E um símbolo?',
      quote:'“Eu não tava pedindo uma entrega. Eu tava pensando em voz alta.”',
      detail:'O Dudu me ajudou a dar nome pra umas coisas e a continuar nessa linha de raciocínio.',
      words:['Signo','Símbolo']
    }
  ];
  const heading = (label, title) => `<span class="overline">${label}</span><h2>${title}</h2>`;
  const nav = (items, label) => `<nav class="dv7-stepnav" aria-label="${label}">${items.map((item, i) => `<button type="button" data-build="${i}" aria-pressed="${i === 0}"><span>${String(i + 1).padStart(2, '0')}</span>${item.caption}</button>`).join('')}</nav>`;
  function conceptHtml(item) {
    return `<span class="dv7-label">${item.label}</span><h3>${item.title}</h3><p class="dv7-spoken">${item.spoken}</p><p class="dv7-detail">${item.detail}</p><div class="dv7-tags">${item.tags.map(tag => `<span>${tag}</span>`).join('')}</div>`;
  }
  function accountHtml() {
    return `<div class="dv7-accounts" aria-label="Exemplo de contas pessoal e de trabalho"><div class="dv7-account-app">${icons.calendar}<span>Google Calendar</span></div><div class="dv7-account"><b>P</b><span>Pessoal</span></div><div class="dv7-account"><b>T</b><span>Trabalho</span></div><p>Conexões separadas<br>para o mesmo aplicativo.</p></div>`;
  }
  function visualHtml(step) {
    if (step===1) return `<figure class="dv7-proof"><div class="dv7-proof-frame"><img src="assets/v7/dudu-profile.webp" alt="Perfil real do Dudu, com botões Ligar e Slack, navegador próprio e Mac conectado"></div><figcaption>Perfil real do Dudu</figcaption></figure><div class="dv7-contact-strip">${[['desktop','Computador'],['phone','Celular'],['chat','Slack'],['call','Ligação']].map(([icon,label])=>`<span>${icons[icon]}${label}</span>`).join('')}</div>`;
    if (step===2) return accountHtml();
    return `<div class="dv7-pet-orbit"><i aria-hidden="true"></i>${pet}</div><div class="dv7-pet-name"><span>O DOT DO JHONATAN</span><strong>Dudu</strong><p>${step===0?'O sapinho é só a cara dele.<br>O trabalho continua nos bastidores.':'Você pode abrir a atividade<br>e ver o que está acontecendo.'}</p></div>`;
  }
  function caseHtml(item, step) {
    return `<div class="dv8-case-copy ${step===3?'is-voice':''}"><span class="dv7-label">${item.label}</span>${item.title?`<h3>${item.title}</h3>`:''}<p class="dv8-case-main">${item.copy}</p>${item.detail?`<p class="dv8-case-detail">${item.detail}</p>`:''}</div><figure class="dv8-case-figure ${step===3?'is-voice':''}">${item.figure}</figure>`;
  }
  function peculiarHtml(item) {
    return `<div class="dv8-peculiar-copy"><span class="dv7-label">${item.label}</span><blockquote>${item.quote}</blockquote><p>${item.outcome}</p></div><figure class="dv8-peculiar-figure">${item.figure}</figure>`;
  }
  function thinkingHtml(item, step) {
    return `<div class="dv8-thinking-copy"><span class="dv7-label">${item.label}</span><h3>${item.title}</h3><blockquote>${item.quote}</blockquote>${item.detail?`<p>${item.detail}</p>`:''}</div><div class="dv8-thought-orbits dv8-thought-${step}" aria-label="Temas que atravessaram a conversa">${item.words.map((word,i)=>`<div class="dv8-thought-word dv8-thought-word-${i}"><span>${word}</span></div>`).join('')}</div>`;
  }
  function slides() {
    return [
      {
        key:'dots', title:'Dudu: um agente que acompanha', class:'dv7-scene dv7-dots-scene', count:4,
        captions:concepts.map(item => item.caption),
        html:heading('UM AGENTE QUE ACOMPANHA SUA ROTINA', 'Dots') + `<div class="dv7-heading-side"><h3>Esse é o Dudu</h3><p>Ele acompanha o que você combinou.</p></div><div class="dv7-layout"><div class="dv7-visual" data-dv7-visual>${visualHtml(0)}</div><div class="dv7-concept-column"><section class="dv7-concept" data-dv7-concept aria-live="polite">${conceptHtml(concepts[0])}</section>${nav(concepts,'Como o Dudu acompanha sua rotina')}</div></div><p class="dv7-note">Avatar e perfil enviados por Jhonatan. Canais e múltiplas contas dependem da disponibilidade e da conexão.</p>`
      },
      {
        key:'dot-real-cases', title:'O que o Dudu já fez comigo na prática', class:'dv7-scene dv8-story-scene dv8-cases-scene', count:4,
        captions:cases.map(item => item.caption),
        html:heading('NA ROTINA DO JHONATAN', 'O que o Dudu já fez comigo na prática') + nav(cases,'Casos reais com Dudu') + `<div class="dv8-case-layout" data-dv8-case aria-live="polite">${caseHtml(cases[0],0)}</div><p class="dv7-note">Casos reais, com nomes de clientes e dados internos omitidos.</p>`
      },
      {
        key:'dot-peculiar', title:'Coisas que eu realmente pedi pro Dudu', class:'dv7-scene dv8-story-scene dv8-peculiar-scene', count:4,
        captions:peculiar.map(item => item.caption),
        html:heading('PEDIDOS QUE FOGEM DO ROTEIRO', 'Coisas que eu realmente pedi pro Dudu') + nav(peculiar,'Pedidos reais ao Dudu') + `<div class="dv8-peculiar-layout" data-dv8-peculiar aria-live="polite">${peculiarHtml(peculiar[0])}</div><p class="dv7-note">Pedidos e resultados relatados por Jhonatan.</p>`
      },
      {
        key:'dot-thinking', title:'Pensar em voz alta também conta', class:'dv7-scene dv8-story-scene dv8-thinking-scene', count:3,
        captions:thinking.map(item => item.caption),
        html:heading('DE AVATAR DE IA A “O QUE É UM SIGNO?”', 'Pensar em voz alta também conta') + nav(thinking,'O caminho de uma conversa') + `<div class="dv8-thinking-layout" data-dv8-thinking aria-live="polite">${thinkingHtml(thinking[0],0)}</div><p class="dv7-note">Relato pessoal de uma conversa com Dudu.</p>`
      }
    ];
  }
  function render(slide, step, el) {
    if (!el || !slide || !Number.isInteger(step) || step < 0 || step >= slide.count) return;
    el.dataset.dotStep = String(step);
    el.querySelectorAll('.dv7-stepnav button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === step)));
    let panel;
    if (slide.key === 'dots') {
      el.querySelector('[data-dv7-concept]').innerHTML = conceptHtml(concepts[step]);
      el.querySelector('[data-dv7-visual]').innerHTML = visualHtml(step);
      panel=el.querySelector('.dv7-concept');
    } else if (slide.key === 'dot-real-cases') {
      panel=el.querySelector('[data-dv8-case]'); panel.innerHTML=caseHtml(cases[step],step);
    } else if (slide.key === 'dot-peculiar') {
      panel=el.querySelector('[data-dv8-peculiar]'); panel.innerHTML=peculiarHtml(peculiar[step]);
    } else if (slide.key === 'dot-thinking') {
      panel=el.querySelector('[data-dv8-thinking]'); panel.innerHTML=thinkingHtml(thinking[step],step);
    }
    if (panel && panel.getAnimations) panel.getAnimations().forEach(animation => animation.cancel());
    if (panel && panel.animate && !document.body.classList.contains('motion-paused') && !global.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel.animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}], {duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});
    }
  }
  global.DotScenesV4 = {slides, render};
})(window);
