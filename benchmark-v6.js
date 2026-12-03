/* Verified snapshot: Artificial Analysis Intelligence Index v5.0.2, 2026-12-02.
   Sources/configurations: research/model-comparison-v6.json. No live requests. */
(function (global) {
  'use strict';
  const MODELS = [
  {
    "id": "gpt-6-luna",
    "label": "GPT-6 Luna",
    "provider": "OpenAI",
    "input": 0.1,
    "output": 0.5,
    "index": 28,
    "cost": 0.15,
    "variant": "Max",
    "url": "https://artificialanalysis.ai/models/gpt-6-luna"
  },
  {
    "id": "gpt-6.1-terra",
    "label": "GPT-6.1 Terra",
    "provider": "OpenAI",
    "input": 1,
    "output": 5,
    "index": 51,
    "cost": 0.96,
    "variant": "Max",
    "url": "https://artificialanalysis.ai/models/gpt-6-1-terra"
  },
  {
    "id": "gpt-6.2-sol",
    "label": "GPT-6.2 Sol",
    "provider": "OpenAI",
    "input": 2,
    "output": 10,
    "index": 57,
    "cost": 1.01,
    "variant": "Max",
    "url": "https://artificialanalysis.ai/models/gpt-6-2-sol"
  },
  {
    "id": "gpt-6.2-astra",
    "label": "GPT-6.2 Astra",
    "provider": "OpenAI",
    "input": 8,
    "output": 40,
    "index": 62,
    "cost": 4,
    "variant": "Max",
    "url": "https://artificialanalysis.ai/models/gpt-6-2-astra"
  },
  {
    "id": "claude-haiku-5-5",
    "label": "Claude Haiku 5.5",
    "provider": "Anthropic",
    "input": 0.1,
    "output": 0.5,
    "index": 37,
    "cost": 0.41,
    "variant": "Max",
    "url": "https://artificialanalysis.ai/models/claude-haiku-5-5"
  },
  {
    "id": "claude-sonnet-5-5",
    "label": "Claude Sonnet 5.5",
    "provider": "Anthropic",
    "input": 2,
    "output": 10,
    "index": 55,
    "cost": 10.02,
    "variant": "Max, Default Fallback",
    "url": "https://artificialanalysis.ai/models/claude-sonnet-5-5"
  },
  {
    "id": "claude-opus-5-5",
    "label": "Claude Opus 5.5",
    "provider": "Anthropic",
    "input": 4,
    "output": 20,
    "index": 59,
    "cost": 10.04,
    "variant": "Max, Default Fallback",
    "url": "https://artificialanalysis.ai/models/claude-opus-5-5"
  },
  {
    "id": "claude-fable-5-2",
    "label": "Claude Fable 5.2",
    "provider": "Anthropic",
    "input": 8,
    "output": 40,
    "index": 65,
    "cost": 26.54,
    "variant": "Max, Default Fallback",
    "url": "https://artificialanalysis.ai/models/claude-fable-5-2"
  }
];
  const FORMAT = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const TICKS = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });
  const VIEWS = ['Índice de inteligência', 'Custo por tarefa', 'Inteligência × custo'];
  const SVG_NS = 'http://www.w3.org/2000/svg';
  let sequence = 0;
  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const color = model => model.provider === 'OpenAI' ? '#d7ff63' : '#f4a57d';
  const name = model => model.label + (model.variant.includes('Fallback') ? '*' : '');
  const pointTitle = model => model.label + ' · ' + model.variant + ' · Índice ' + model.index + ' · US$ ' + FORMAT.format(model.cost) + ' por tarefa do Intelligence Index v5.0.2';

  // Discrete Pareto set: lower cost and higher index are preferred. A tie in
  // both dimensions does not dominate; a strict improvement in one is required.
  function paretoFrontier(models) {
    return models.filter(candidate => !models.some(other =>
      other.cost <= candidate.cost && other.index >= candidate.index &&
      (other.cost < candidate.cost || other.index > candidate.index)
    )).sort((a,b) => a.cost - b.cost || a.index - b.index);
  }

  function barChart(kind) {
    const isCost = kind === 1;
    const maximum = isCost ? 30 : 70;
    const left = 310, right = 1180, width = right - left;
    const ticks = isCost ? [0,5,10,15,20,25,30] : [0,10,20,30,40,50,60,70];
    const metric = isCost ? 'US$ por tarefa do benchmark · menor é melhor' : 'Intelligence Index v5.0.2 · maior é melhor';
    let body = '<text x="310" y="23" class="bkv6-metric">' + metric + '</text>';
    body += ticks.map(value => {
      const x = left + value / maximum * width;
      return '<line x1="' + x + '" y1="40" x2="' + x + '" y2="373" class="bkv6-grid"/><text x="' + x + '" y="399" text-anchor="middle" class="bkv6-tick">' + value + '</text>';
    }).join('');
    body += MODELS.map((model, i) => {
      const y = 58 + i * 43;
      const value = isCost ? model.cost : model.index;
      const w = value / maximum * width;
      const shown = isCost ? FORMAT.format(value) : String(value);
      return '<g class="bkv6-row"><title>' + esc(pointTitle(model)) + '</title>' +
        '<text x="286" y="' + (y + 8) + '" text-anchor="end" class="bkv6-label">' + esc(name(model)) + '</text>' +
        '<rect x="' + left + '" y="' + (y - 12) + '" width="' + width + '" height="24" rx="4" class="bkv6-track"/>' +
        '<rect x="' + left + '" y="' + (y - 12) + '" width="' + w.toFixed(3) + '" height="24" rx="' + Math.min(4,w/2).toFixed(2) + '" fill="' + color(model) + '"/>' +
        '<text x="' + (left + w + 14).toFixed(2) + '" y="' + (y + 9) + '" class="bkv6-value" fill="' + color(model) + '">' + shown + '</text></g>';
    }).join('');
    return '<svg xmlns="' + SVG_NS + '" viewBox="0 0 1320 410" role="img" aria-label="' + esc(metric + '. ' + MODELS.map(m => m.label + ': ' + (isCost ? 'US$ ' + FORMAT.format(m.cost) : m.index)).join('; ')) + '">' + body + '</svg>';
  }

  function scatterChart() {
    const left = 90, right = 1260, top = 62, bottom = 338;
    const x = value => left + (Math.log10(value) + 1) / (Math.log10(30) + 1) * (right - left);
    const y = value => bottom - value / 70 * (bottom - top);
    const frontier = paretoFrontier(MODELS);
    const frontierIds = new Set(frontier.map(model => model.id));
    const positions = [
      [190,267,'start'], [536,174,'end'], [566,78,'middle'], [821,48,'middle'],
      [390,224,'start'], [1045,166,'middle'], [1010,84,'middle'], [1260,42,'end']
    ];
    let body = '<text x="18" y="25" class="bkv6-metric">Índice de inteligência</text>';
    body += [0,10,20,30,40,50,60,70].map(value =>
      '<line x1="' + left + '" x2="' + right + '" y1="' + y(value) + '" y2="' + y(value) + '" class="bkv6-grid"/>' +
      '<text x="70" y="' + (y(value)+6) + '" text-anchor="end" class="bkv6-tick">' + value + '</text>'
    ).join('');
    body += [.1,.3,1,3,10,30].map(value =>
      '<line x1="' + x(value) + '" x2="' + x(value) + '" y1="' + top + '" y2="' + bottom + '" class="bkv6-grid"/>' +
      '<text x="' + x(value) + '" y="368" text-anchor="middle" class="bkv6-tick">' + TICKS.format(value) + '</text>'
    ).join('');
    body += '<text x="675" y="402" text-anchor="middle" class="bkv6-metric">US$ por tarefa do benchmark · escala logarítmica</text>';
    body += '<g class="bkv6-frontier"><title>Fronteira de Pareto entre os oito modelos exibidos: ' + esc(frontier.map(model => model.label).join(', ')) + '. Os segmentos apenas ligam as opções observadas.</title>' +
      '<polyline points="' + frontier.map(model => x(model.cost).toFixed(2) + ',' + y(model.index).toFixed(2)).join(' ') + '" class="bkv6-frontier-line"/>' +
      '<line x1="90" x2="132" y1="282" y2="282" class="bkv6-frontier-line"/>' +
      '<text x="147" y="289" class="bkv6-pareto-label">Fronteira de Pareto <tspan dx="12" class="bkv6-pareto-count">' + frontier.length + ' dos ' + MODELS.length + ' modelos</tspan></text>' +
      '<text x="90" y="317" class="bkv6-pareto-caption">Nesses pontos, nenhum outro modelo do recorte melhora um eixo sem piorar o outro.</text></g>';
    body += MODELS.map((model,i) => {
      const px = x(model.cost), py = y(model.index), p = positions[i];
      const onFrontier = frontierIds.has(model.id);
      const leaderY = p[1] < py ? p[1] + 7 : p[1] - 25;
      const leadX = p[2] === 'start' ? p[0]+10 : p[2] === 'end' ? p[0]-10 : p[0];
      return '<g class="bkv6-point" data-model="' + esc(model.id) + '" data-pareto="' + onFrontier + '"><title>' + esc(pointTitle(model)) + (onFrontier ? ' · Na fronteira de Pareto deste recorte' : ' · Fora da fronteira de Pareto deste recorte') + '</title>' +
        '<line x1="' + px.toFixed(2) + '" y1="' + py.toFixed(2) + '" x2="' + leadX + '" y2="' + leaderY + '" stroke="' + color(model) + '" class="bkv6-leader"/>' +
        (onFrontier ? '<circle cx="' + px.toFixed(2) + '" cy="' + py.toFixed(2) + '" r="13" class="bkv6-frontier-ring"/>' : '') +
        '<circle cx="' + px.toFixed(2) + '" cy="' + py.toFixed(2) + '" r="8.5" fill="' + color(model) + '" stroke="#08090b" stroke-width="3"/>' +
        '<text x="' + p[0] + '" y="' + p[1] + '" text-anchor="' + p[2] + '" fill="' + color(model) + '" class="bkv6-scatter-label">' + esc(name(model)) + '</text></g>';
    }).join('');
    return '<svg xmlns="' + SVG_NS + '" viewBox="0 0 1320 410" role="img" aria-label="Dispersão: inteligência no eixo vertical, custo por tarefa do benchmark em escala logarítmica no eixo horizontal. Fronteira de Pareto marcada por linha tracejada e anéis: ' + esc(frontier.map(model => model.label).join(', ')) + '. ' + esc(MODELS.map(pointTitle).join('; ')) + '">' + body + '</svg>';
  }

  function mount(container, options) {
    if (!container || !container.replaceChildren) throw new Error('BenchmarkLab.mount requires a DOM container.');
    options = options || {};
    const id = 'benchmark-v6-' + (++sequence);
    let step = 0, alive = true;
    const root = document.createElement('section');
    root.className = 'bkv6-root';
    root.setAttribute('aria-label', 'Comparação de modelos no benchmark da Artificial Analysis');
    root.innerHTML =
      '<header class="bkv6-toolbar"><div class="bkv6-tabs" role="tablist" aria-label="Visões do benchmark">' +
      VIEWS.map((label,i) => '<button type="button" id="' + id + '-tab-' + i + '" role="tab" aria-controls="' + id + '-panel" data-bkv6-step="' + i + '">' + label + '</button>').join('') +
      '</div><div class="bkv6-key" aria-label="Famílias de modelos"><span><i class="bkv6-openai"></i>OpenAI</span><span><i class="bkv6-claude"></i>Claude</span></div></header>' +
      '<div class="bkv6-canvas" id="' + id + '-panel" role="tabpanel"></div>' +
      '<footer class="bkv6-footer"><div><strong>Artificial Analysis v5.0.2</strong><span> · Max · 02/12/2026</span><a href="https://artificialanalysis.ai/methodology/intelligence-benchmarking" target="_blank" rel="noopener noreferrer">Fonte e metodologia</a></div>' +
      '<p>* Sonnet, Opus e Fable: Default Fallback. Custo médio por tarefa do índice; não é cotação para seu trabalho.</p><p class="bkv6-frontier-footnote">Fronteira deste recorte. Os segmentos apenas ligam as opções observadas.</p></footer>';
    container.replaceChildren(root);
    const panel = root.querySelector('.bkv6-canvas');
    const tabs = Array.from(root.querySelectorAll('[data-bkv6-step]'));

    function render(next, notify) {
      if (!alive) return;
      step = Math.max(0,Math.min(2,Number.isFinite(Number(next)) ? Math.floor(Number(next)) : 0));
      root.dataset.step = String(step);
      tabs.forEach((tab,i) => {
        tab.setAttribute('aria-selected',String(i === step));
        tab.tabIndex = i === step ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby',id + '-tab-' + step);
      panel.innerHTML = step === 2 ? scatterChart() : barChart(step);
      if (notify) root.dispatchEvent(new CustomEvent('component:step',{bubbles:true,detail:{step:step,total:3}}));
    }
    function onClick(event) {
      const button = event.target.closest && event.target.closest('[data-bkv6-step]');
      if (!button || !root.contains(button)) return;
      render(Number(button.dataset.bkv6Step),true);
    }
    function onKeydown(event) {
      const button = event.target.closest && event.target.closest('[data-bkv6-step]');
      if (!button) return;
      if (event.key === ' ' || event.key === 'Enter') event.stopPropagation();
      const arrows = {ArrowLeft:-1,ArrowRight:1};
      if (Object.prototype.hasOwnProperty.call(arrows,event.key) || event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        event.stopPropagation();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (step+arrows[event.key]+3)%3;
        render(next,true);
        tabs[next].focus();
      }
    }
    root.addEventListener('click',onClick);
    root.addEventListener('keydown',onKeydown);
    render(0,false);
    return {
      stepCount:3,
      get step(){return step;},
      setStep:function(next){render(next,false);},
      destroy:function(){if(!alive)return;alive=false;root.removeEventListener('click',onClick);root.removeEventListener('keydown',onKeydown);root.remove();}
    };
  }
  global.BenchmarkLab = Object.freeze({mount:mount});
})(window);

