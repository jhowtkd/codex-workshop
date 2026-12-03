/* Public API Standard prices, checked 2026-12-02. All prices are USD per 1M tokens. */
window.PRICING_DATA = {
  "checkedDate": "2026-12-02",
  "defaultBudgetBRL": 50,
  "defaultExchangeBRL": 5.5686,
  "exchangeDate": "2026-12-01",
  "exchangeType": "PTAX venda",
  "block": {
    "input": 10000,
    "output": 2000
  },
  "models": [
    {
      "id": "gpt-6-luna",
      "name": "GPT-6 Luna",
      "provider": "OpenAI",
      "input": 0.1,
      "output": 0.5,
      "url": "https://developers.openai.com/api/docs/models/gpt-6-luna",
      "condition": ""
    },
    {
      "id": "gpt-6.1-terra",
      "name": "GPT-6.1 Terra",
      "provider": "OpenAI",
      "input": 1.0,
      "output": 5.0,
      "url": "https://developers.openai.com/api/docs/models/gpt-6.1-terra",
      "condition": ""
    },
    {
      "id": "gpt-6.2-sol",
      "name": "GPT-6.2 Sol",
      "provider": "OpenAI",
      "input": 2.0,
      "output": 10.0,
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-sol",
      "condition": ""
    },
    {
      "id": "gpt-6.2-astra",
      "name": "GPT-6.2 Astra",
      "provider": "OpenAI",
      "input": 8.0,
      "output": 40.0,
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-astra",
      "condition": ""
    },
    {
      "id": "claude-haiku-5-5",
      "name": "Claude Haiku 5.5",
      "provider": "Anthropic",
      "input": 0.1,
      "output": 0.5,
      "url": "https://platform.claude.com/docs/en/models/haiku-5-5/overview",
      "condition": "Prompt de até 100 mil tokens de entrada."
    },
    {
      "id": "claude-sonnet-5-5",
      "name": "Claude Sonnet 5.5",
      "provider": "Anthropic",
      "input": 2.0,
      "output": 10.0,
      "url": "https://platform.claude.com/docs/en/models/sonnet-5-5/overview",
      "condition": ""
    },
    {
      "id": "claude-opus-5-5",
      "name": "Claude Opus 5.5",
      "provider": "Anthropic",
      "input": 4.0,
      "output": 20.0,
      "url": "https://platform.claude.com/docs/en/models/opus-5-5/overview",
      "condition": ""
    },
    {
      "id": "claude-fable-5-2",
      "name": "Claude Fable 5.2",
      "provider": "Anthropic",
      "input": 8.0,
      "output": 40.0,
      "url": "https://platform.claude.com/docs/en/models/fable-5-2/overview",
      "condition": ""
    }
  ],
  "sources": {
    "openai": "https://developers.openai.com/api/docs/pricing",
    "anthropic": "https://platform.claude.com/docs/en/about-claude/pricing",
    "exchange": "https://api.bcb.gov.br/dados/serie/bcdata.sgs.1/dados?formato=json&dataInicial=01/12/2026&dataFinal=01/12/2026"
  }
};
