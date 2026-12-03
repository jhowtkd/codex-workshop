/* Direct API Standard token rates verified 2026-12-02.
   Sources and conditions: research/model-comparison-v6.json. */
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
  const FORMAT = new Intl.NumberFormat('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const esc = value => String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function providerPanel(provider,title) {
    const rows = MODELS.filter(model=>model.provider===provider);
    return '<section class="tfv6-panel tfv6-' + (provider==='OpenAI'?'openai':'claude') + '" aria-label="Tarifas ' + title + '">' +
      '<h3><i aria-hidden="true"></i>' + title + '</h3><table><thead><tr><th scope="col">Modelo</th><th scope="col">Entrada</th><th scope="col">Saída</th></tr></thead><tbody>' +
      rows.map(model=>'<tr><th scope="row">' + esc(model.label) + '</th><td>' + FORMAT.format(model.input) + '</td><td>' + FORMAT.format(model.output) + '</td></tr>').join('') +
      '</tbody></table></section>';
  }

  function mount(container,options) {
    if(!container||!container.replaceChildren)throw new Error('TariffLab.mount requires a DOM container.');
    let alive=true;
    const root=document.createElement('section');
    root.className='tfv6-root';
    root.setAttribute('aria-label','Tarifas de entrada e saída por um milhão de tokens');
    root.innerHTML =
      '<div class="tfv6-unit"><strong>US$ por 1 milhão de tokens</strong><span>API Standard · entrada sem cache · contexto curto</span></div>' +
      '<div class="tfv6-panels">' + providerPanel('OpenAI','OpenAI') + providerPanel('Anthropic','Claude · Anthropic') + '</div>' +
      '<footer class="tfv6-footer"><p>GPTs: tarifa mostrada até 272 mil tokens de entrada. Haiku: até 100 mil; acima disso, US$ 0,50 / 2,50.</p>' +
      '<div><span>Contexto maior nos GPTs: entrada ×2 e saída ×1,5. Não inclui ferramentas ou taxas. Consulta: 02/12/2026.</span>' +
      '<span class="tfv6-sources"><a href="https://developers.openai.com/api/docs/pricing" target="_blank" rel="noopener noreferrer">OpenAI</a><a href="https://platform.claude.com/docs/en/about-claude/pricing" target="_blank" rel="noopener noreferrer">Anthropic</a></span></div></footer>';
    container.replaceChildren(root);
    return {stepCount:1,get step(){return 0;},setStep:function(){},destroy:function(){if(!alive)return;alive=false;root.remove();}};
  }
  global.TariffLab=Object.freeze({mount:mount});
})(window);

