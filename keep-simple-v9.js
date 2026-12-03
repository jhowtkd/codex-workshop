/* V9: a short, conceptual comparison of ways to organize agent work. */
(() => {
  'use strict';
  const botIcon='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5v6M16 5h8M9 13h22v20H9ZM4 19v8M36 19v8"/><circle cx="15" cy="21" r="1.6"/><circle cx="25" cy="21" r="1.6"/><path d="M15 27h10"/></svg>';
  const chatIcon='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 8h26v21H18l-9 6v-6H7ZM13 15h14M13 22h10"/></svg>';
  const rows=[['Pesquisa','Pesquisar referências'],['Conteúdo','Preparar o material'],['Revisão','Conferir a entrega']];
  function slide(){return {
    key:'keep-simple',class:'keep-simple-scene',count:2,
    captions:['Uma frente de trabalho. Uma conversa.','Comece com o Codex que você já tem'],
    html:`<span class="overline">ORGANIZE O TRABALHO</span><div class="kiss-heading"><h2>Keep It Simple</h2><p>mantenha isso simples.</p></div>
      <div class="kiss-compare">
        <p class="kiss-principle">Uma frente de trabalho. <strong>Uma conversa.</strong></p>
        <div class="kiss-interfaces">
          <section class="kiss-interface kiss-grok"><header><span>Grok Bot</span><small>Colegas com nome e função</small></header><div class="kiss-thread-list">${rows.map(([bot],i)=>`<div class="kiss-thread ${i===0?'is-current':''}">${botIcon}<span>${bot}</span><small>Bot</small></div>`).join('')}</div></section>
          <section class="kiss-interface kiss-codex"><header><span>Codex</span><small>Conversas por frente de trabalho</small></header><div class="kiss-thread-list">${rows.map(([,task],i)=>`<div class="kiss-thread ${i===0?'is-current':''}">${chatIcon}<span>${task}</span><small>Conversa</small></div>`).join('')}</div></section>
        </div>
        <p class="kiss-caption">Representação didática: a interface ajuda a organizar quem faz o quê.</p>
      </div>
      <div class="kiss-start" hidden>
        <div class="kiss-start-copy"><h3>Comece com<br>o Codex que<br><strong>você já tem.</strong></h3><p>Arquivos, aplicativos e ferramentas<br>para trabalhar no seu computador.</p></div>
        <div class="kiss-work"><img src="assets/orbital-token.png" alt="Núcleo orbital conectado às partes de um pedido"><div class="kiss-work-parts">${[['Objetivo','O que precisa acontecer'],['Contexto','O que ele precisa saber'],['Ferramentas','Com o que pode trabalhar'],['Entrega','O que você vai conferir']].map(([name,copy])=>`<div><strong>${name}</strong><span>${copy}</span></div>`).join('')}</div></div>
      </div>
      <p class="kiss-scope">Aqui, comparamos a organização do trabalho. Memória, rotinas e execução variam entre os produtos.</p>`
  };}
  function render(step,el){el.querySelector('.kiss-compare').hidden=step!==0;el.querySelector('.kiss-start').hidden=step!==1;}
  window.KeepSimpleV9={slide,render};
})();
