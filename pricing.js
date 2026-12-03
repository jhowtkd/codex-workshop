/* PriceLab: offline comparison of published API prices, not application credits. */
(function (global) {
  'use strict';
  let instanceCount = 0;
  const nf0 = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
  const nf2 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nf4 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 4, maximumFractionDigits: 4 });
  const compact = new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 2 });
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const date = value => String(value).split('-').reverse().join('/');
  const color = model => model.provider === 'OpenAI' ? '#d7ff63' : '#b5c8f1';
  const whole = value => Math.floor(value + Math.max(1, value) * Number.EPSILON * 4);
  const count = value => value >= 1e12 ? compact.format(value) : nf0.format(value);
  const short = value => value >= 1e6 ? compact.format(value) : nf0.format(value);

  function parseDecimal(raw) {
    let value = String(raw).trim().replace(/\s/g, '');
    if (value.includes(',') && value.includes('.')) value = value.replace(/\./g, '');
    value = value.replace(',', '.');
    return /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) ? Number(value) : NaN;
  }

  function mount(container, options) {
    if (!container || !container.replaceChildren) throw new Error('PriceLab.mount requires a DOM container.');
    const data = global.PRICING_DATA;
    if (!data || !Array.isArray(data.models) || !data.models.length) throw new Error('Load pricing-data.js before mounting PriceLab.');
    options = options || {};
    const models = data.models.map(model => Object.assign({}, model));
    if (models.some(model => !(model.input > 0) || !(model.output > 0))) throw new Error('PriceLab requires positive API token prices.');
    const blockInput = Number(data.block.input);
    const blockOutput = Number(data.block.output);
    const id = 'price-lab-' + (++instanceCount);
    let step = 0;
    let selected = Math.max(0, models.findIndex(model => model.id === 'gpt-6.2-sol'));
    let direction = 'input';
    let budget = Number(data.defaultBudgetBRL);
    let exchange = Number(data.defaultExchangeBRL);
    let valid = true;
    let alive = true;
    const root = document.createElement('section');
    root.className = 'price-lab';
    root.setAttribute('aria-label', 'Laboratório de preços de APIs');
    root.innerHTML = `
      <header class="pl-toolbar">
        <div class="pl-tabs" role="tablist" aria-label="Etapas da comparação">
          <button type="button" class="pl-tab" id="${id}-tab-0" role="tab" aria-controls="${id}-panel" data-pl-step="0"><span>01</span> Tarifas</button>
          <button type="button" class="pl-tab" id="${id}-tab-1" role="tab" aria-controls="${id}-panel" data-pl-step="1"><span>02</span> <b class="pl-budget-tab">R$ 50 em tokens</b></button>
          <button type="button" class="pl-tab" id="${id}-tab-2" role="tab" aria-controls="${id}-panel" data-pl-step="2"><span>03</span> Fluxo 10k + 2k</button>
        </div>
        <div class="pl-controls">
          <label class="pl-field"><span>Orçamento em R$</span><input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" data-pl-input="budget" aria-label="Orçamento em reais" value="${nf2.format(budget)}"></label>
          <label class="pl-field pl-fx-field"><span>Câmbio: R$ por US$</span><input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" data-pl-input="exchange" aria-label="Reais por dólar" value="${nf4.format(exchange)}"></label>
          <div class="pl-conversion" aria-live="polite"><strong class="pl-usd"></strong><span class="pl-fx-status"></span></div>
        </div>
      </header>
      <div class="pl-body" id="${id}-panel" role="tabpanel">
        <div class="pl-chart">
          <div class="pl-chart-top">
            <h3 class="pl-chart-title"></h3>
            <div class="pl-price-key"><span class="pl-key-input"></span> Entrada <span class="pl-key-output"></span> Saída</div>
            <div class="pl-direction" role="group" aria-label="Tipo de tokens">
              <button type="button" data-pl-direction="input">Entrada</button>
              <button type="button" data-pl-direction="output">Saída</button>
            </div>
            <span class="pl-block-key">Blocos completos</span>
          </div>
          <div class="pl-grid-head" aria-hidden="true"><span>Modelo</span><div class="pl-axis"><span>0</span><span class="pl-axis-max"></span></div><span class="pl-value-label"></span></div>
          <div class="pl-rows" role="group" aria-label="Selecione um modelo para ver os detalhes">
            ${models.map((model, index) => `<button type="button" class="pl-row${index === 4 ? ' pl-provider-start' : ''}" data-pl-model="${index}" style="--pl-model:${color(model)}"><span class="pl-model-name">${esc(model.name)}</span><span class="pl-bars" aria-hidden="true"><span class="pl-bar pl-bar-input"></span><span class="pl-bar pl-bar-output"></span></span><span class="pl-row-value"></span></button>`).join('')}
          </div>
          <div class="pl-chart-caption"><span class="pl-provider"><i class="pl-openai"></i> OpenAI</span><span class="pl-provider"><i class="pl-claude"></i> Claude</span><span>Escala linear comum aos 8 modelos</span></div>
        </div>
        <aside class="pl-detail" aria-label="Detalhes do modelo selecionado" aria-live="polite" aria-atomic="true"></aside>
      </div>
      <footer class="pl-footer">
        <div class="pl-footer-top"><strong>Blocos de tokens, não tarefas concluídas.</strong><div class="pl-sources">Fontes · ${date(data.checkedDate)} <a href="${esc(data.sources.openai)}" target="_blank" rel="noopener noreferrer">OpenAI</a><a href="${esc(data.sources.anthropic)}" target="_blank" rel="noopener noreferrer">Anthropic</a><a href="${esc(data.sources.exchange)}" target="_blank" rel="noopener noreferrer">BCB</a></div></div>
        <p>Saída faturável inclui raciocínio. Haiku 5.5: tarifa para até 100 mil tokens de entrada por pedido.</p>
        <p>API Standard, contexto curto · sem cache, ferramentas ou taxas · planos e créditos do Codex têm cobrança própria. Referência: PTAX venda, ${date(data.exchangeDate)}.</p>
      </footer>`;
    container.replaceChildren(root);
    const q = selector => root.querySelector(selector);
    const tabs = Array.from(root.querySelectorAll('[data-pl-step]'));
    const rows = Array.from(root.querySelectorAll('[data-pl-model]'));
    const directions = Array.from(root.querySelectorAll('[data-pl-direction]'));
    const budgetInput = q('[data-pl-input="budget"]');
    const exchangeInput = q('[data-pl-input="exchange"]');
    const panel = q('.pl-body');
    const detail = q('.pl-detail');

    function calculations(model) {
      const dollars = budget / exchange;
      const unitUSD = (blockInput * model.input + blockOutput * model.output) / 1e6;
      const blocks = whole(dollars / unitUSD);
      return {
        dollars,
        tokens: whole(dollars / model[direction] * 1e6),
        unitUSD,
        unitBRL: unitUSD * exchange,
        blocks,
        usedBRL: blocks * unitUSD * exchange,
        inputTotal: blocks * blockInput,
        outputTotal: blocks * blockOutput
      };
    }

    function details(model, values, animate) {
      const provider = model.provider === 'OpenAI' ? 'OpenAI' : 'Anthropic';
      const header = `<div class="pl-detail-provider">${provider} · API Standard</div><h3>${esc(model.name)}</h3>`;
      let body;
      if (step === 0) {
        body = `<div class="pl-rate-pair"><div><span>Entrada</span><strong>${nf2.format(model.input)}</strong></div><div><span>Saída</span><strong>${nf2.format(model.output)}</strong></div></div><div class="pl-unit">US$ por 1 milhão de tokens</div><div class="pl-formula"><span>10 mil entrada + 2 mil saída</span><strong>US$ ${nf4.format(values.unitUSD)} por bloco</strong></div><p class="pl-note">${model.condition ? esc(model.condition) + ' ' : ''}Preço menor não comprova qualidade nem velocidade.</p>`;
      } else if (step === 1) {
        const noun = direction === 'input' ? 'entrada' : 'saída faturável';
        body = `<div class="pl-result"><strong title="${nf0.format(values.tokens)}">${count(values.tokens)}</strong><span>tokens de ${noun}</span></div><div class="pl-formula"><strong>Tarifa: US$ ${nf2.format(model[direction])} por milhão</strong></div><p class="pl-explanation">Limite teórico: todo o orçamento em ${direction === 'input' ? 'entrada, sem comprar saída' : 'saída, sem comprar entrada'}.</p><p class="pl-note">Volume entre pedidos de contexto curto. Não representa uma única janela de contexto.</p>`;
      } else {
        body = `<div class="pl-result"><strong title="${nf0.format(values.blocks)}">${count(values.blocks)}</strong><span>blocos completos de 10k + 2k</span></div><div class="pl-flow-totals"><div><span>Entrada total</span><b>${count(values.inputTotal)}</b></div><div><span>Saída total</span><b>${count(values.outputTotal)}</b></div></div><div class="pl-formula"><strong>R$ ${nf4.format(values.unitBRL)} por bloco</strong></div><p class="pl-note">Consumo: R$ ${nf2.format(values.usedBRL)}. Saldo: R$ ${nf2.format(Math.max(0, budget - values.usedBRL))}.<br>10.000 de entrada + 2.000 de saída por bloco.</p>`;
      }
      detail.style.setProperty('--pl-selected', color(model));
      detail.innerHTML = `<div class="pl-detail-inner${animate ? ' pl-enter' : ''}">${header}${body}<a class="pl-model-source" href="${esc(model.url)}" target="_blank" rel="noopener noreferrer">Ficha e condições do modelo</a></div>`;
    }

    function render(animate) {
      if (!alive) return;
      root.dataset.step = String(step);
      root.dataset.direction = direction;
      root.classList.toggle('pl-invalid', !valid);
      tabs.forEach((tab, index) => {
        tab.setAttribute('aria-selected', String(index === step));
        tab.tabIndex = index === step ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', id + '-tab-' + step);
      q('.pl-budget-tab').textContent = 'R$ ' + (Number.isInteger(budget) ? nf0.format(budget) : nf2.format(budget)) + ' em tokens';
      q('.pl-usd').textContent = valid ? '≈ US$ ' + nf2.format(budget / exchange) : 'Valor inválido';
      const defaultRate = Math.abs(exchange - Number(data.defaultExchangeBRL)) < 1e-10;
      q('.pl-fx-status').textContent = !valid ? 'Revise os campos' : defaultRate ? 'BCB · ' + date(data.exchangeDate) : 'Câmbio informado';
      directions.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.plDirection === direction)));
      q('.pl-chart-title').textContent = ['US$ por 1 milhão de tokens', 'Quanto cabe no orçamento', '10 mil entrada + 2 mil saída'][step];
      q('.pl-price-key').hidden = step !== 0;
      q('.pl-direction').hidden = step !== 1;
      q('.pl-block-key').hidden = step !== 2;
      q('.pl-value-label').textContent = ['Entrada / saída', 'Tokens', 'Blocos'][step];
      const results = models.map(calculations);
      const rawMaximum = step === 0 ? Math.max(...models.map(model => Math.max(model.input, model.output))) : Math.max(...results.map(result => step === 1 ? result.tokens : result.blocks));
      const maximum = rawMaximum || 1;
      q('.pl-axis-max').textContent = step === 0 ? nf0.format(rawMaximum) : short(rawMaximum);
      rows.forEach((row, index) => {
        const model = models[index];
        const values = results[index];
        const first = step === 0 ? model.input : step === 1 ? values.tokens : values.blocks;
        const second = step === 0 ? model.output : first;
        row.querySelector('.pl-bar-input').style.width = (first / maximum * 100) + '%';
        row.querySelector('.pl-bar-output').style.width = (second / maximum * 100) + '%';
        row.querySelector('.pl-row-value').textContent = step === 0 ? nf2.format(model.input) + ' / ' + nf2.format(model.output) : step === 1 ? short(values.tokens) : count(values.blocks);
        row.classList.toggle('pl-selected', selected === index);
        row.setAttribute('aria-pressed', String(selected === index));
        row.setAttribute('aria-label', model.name + ': ' + (step === 0 ? 'entrada US$ ' + nf2.format(model.input) + ', saída US$ ' + nf2.format(model.output) + ' por um milhão de tokens' : step === 1 ? nf0.format(values.tokens) + ' tokens de ' + (direction === 'input' ? 'entrada' : 'saída faturável') : nf0.format(values.blocks) + ' blocos completos'));
      });
      details(models[selected], results[selected], animate);
    }

    function setStep(value) {
      if (!alive) return step;
      const number = Number(value);
      step = Math.max(0, Math.min(2, Number.isFinite(number) ? Math.floor(number) : 0));
      render(true);
      return step;
    }

    function go(value) {
      setStep(value);
      root.dispatchEvent(new CustomEvent('component:step', { bubbles: true, detail: { step, total: 3 } }));
    }

    function onClick(event) {
      const target = event.target.closest('button');
      if (!target || !root.contains(target)) return;
      if (target.dataset.plStep !== undefined) go(target.dataset.plStep);
      if (target.dataset.plModel !== undefined) { selected = Number(target.dataset.plModel); render(true); }
      if (target.dataset.plDirection !== undefined) { direction = target.dataset.plDirection; render(true); }
    }

    function onInput(event) {
      if (!event.target.matches('[data-pl-input]')) return;
      const nextBudget = parseDecimal(budgetInput.value);
      const nextExchange = parseDecimal(exchangeInput.value);
      const budgetValid = Number.isFinite(nextBudget) && nextBudget >= 0;
      const exchangeValid = Number.isFinite(nextExchange) && nextExchange > 0;
      valid = budgetValid && exchangeValid && Number.isFinite(nextBudget / nextExchange * 1e7);
      budgetInput.setAttribute('aria-invalid', String(!budgetValid));
      exchangeInput.setAttribute('aria-invalid', String(!exchangeValid));
      if (valid) { budget = nextBudget; exchange = nextExchange; }
      render(false);
    }

    function onKey(event) {
      const target = event.target;
      if (target.matches('input')) { event.stopPropagation(); return; }
      if (target.matches('button') && (event.key === ' ' || event.key === 'Enter')) event.stopPropagation();
      if (target.dataset.plStep !== undefined && ['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        event.stopPropagation();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (step + (event.key === 'ArrowRight' ? 1 : 2)) % 3;
        go(next);
        tabs[next].focus();
      }
    }

    root.addEventListener('click', onClick);
    root.addEventListener('input', onInput);
    root.addEventListener('keydown', onKey);
    setStep(options.initialStep || 0);
    return {
      stepCount: 3,
      setStep,
      destroy() {
        if (!alive) return;
        alive = false;
        root.removeEventListener('click', onClick);
        root.removeEventListener('input', onInput);
        root.removeEventListener('keydown', onKey);
        root.remove();
      }
    };
  }
  global.PriceLab = { mount };
})(window);
