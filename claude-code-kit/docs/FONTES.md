# Sources (Fontes)

Consulta documental em **4 de dezembro de 2026**. As páginas abaixo são fontes primárias. Versões, modelos, cobrança e conectores podem mudar; confira novamente quando preparar outro ambiente.

## Projeto auditado

- Repositório: https://github.com/jhowtkd/codex-workshop
- Apresentação: https://conteudo-codex-masterclass.jhowminator.chatgpt.site/
- Base do código para a auditoria: fonte publicada `6416a4a9c7d646af367d2bbde0bb76f10644aeae`, com V9 e Open Graph.
- Cópia GitHub após Open Graph: `86c54e4a76ebddd51d13856efa13ce96332fb2cf`.
- Evidências: `README.md`, `app.js`, `revision.js`, `content.js`, `harness.js`, `capture-stage.js`, `capture-manifest.js`, `design-tokens.json`, `image-prompts*.md`, `build.py`, `research/`.
- Os prompts preservados neste kit são registros do trabalho do usuário. As novas skills e o adaptador de API são formalizações posteriores, não arquivos históricos.

## Claude Code

| Fonte | Sustenta |
| --- | --- |
| https://code.claude.com/docs/en/how-claude-code-works | Ferramentas de arquivo, terminal e pesquisa |
| https://code.claude.com/docs/en/memory | Uso de CLAUDE.md e contexto de projeto |
| https://code.claude.com/docs/en/skills | Estrutura, invocação e opções das skills |
| https://code.claude.com/docs/en/mcp | Configuração, escopos, variáveis e conexões MCP |
| https://code.claude.com/docs/en/sub-agents | Arquivos e ferramentas dos subagentes |
| https://code.claude.com/docs/en/hooks | Eventos e configuração de hooks |
| https://code.claude.com/docs/en/chrome | Alternativa de integração com Chrome |

## Conectores

| Fonte | Sustenta |
| --- | --- |
| https://github.com/microsoft/playwright-mcp | Playwright MCP, instalação e requisito de Node |
| https://context7.com/docs/clients/claude-code | Context7 no Claude Code, setup e autenticação |

Não foi verificado um endpoint MCP público específico de “Magen”. O nome foi interpretado no projeto como solicitação de geração de imagem. Também não foi incluída uma configuração presumida de Higgsfield: a equipe deve usar a documentação e a conexão efetivamente contratadas caso escolha esse caminho.

## Magnific/Sunburst: caminho padrão

Magnific, em magnific.com, foi confirmado pelo usuário como o provedor pretendido. A documentação de API consultada usa GPT Image 2.5 e seleciona Sunburst por `variant`. A identificação 2.6 da API direta OpenAI não foi transportada para uma rota Magnific presumida.

| Fonte | Sustenta |
| --- | --- |
| https://docs.magnific.com/authentication | Cabeçalho x-magnific-api-key e autenticação |
| https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5/overview | Sunburst explícito, transparência, proporção e tarefas assíncronas |
| https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5/generate | Corpo e rota de geração; PNG; variantes; limites |
| https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5/task-by-id | Consulta do ID e URLs de saída |
| https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5-edit/edit | Referências, formatos, limites e rota de edição |
| https://docs.magnific.com/modelcontextprotocol | MCP oficial com OAuth e configuração Claude Code |
| https://www.magnific.com/ai/docs/magnific-api | Créditos e configuração da conta API |

## Imagens e transparência: API direta OpenAI e validação

| Fonte | Sustenta |
| --- | --- |
| https://developers.openai.com/api/docs/guides/image-generation | Geração, edição, formatos, dimensões e parâmetros |
| https://developers.openai.com/api/docs/guides/image-prompting?model=gpt-image-2.6 | Uso de referências e instruções para a família 2.6 |
| https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst | Identificador e capacidades do modelo Sunburst |
| https://developers.openai.com/api/docs/models/gpt-image-2.6-flare | Identificador e capacidades do modelo Flare |
| https://developers.openai.com/api/reference/resources/images/methods/generate | Endpoint de geração |
| https://developers.openai.com/api/reference/python/resources/images/methods/edit | Endpoint de edição e referências |
| https://github.com/openai/openai-python | SDK oficial, cliente e configuração de retries |
| https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform | Faturamento de ChatGPT e API |
| https://pillow.readthedocs.io/en/stable/reference/Image.html | Leitura de modos, bandas, histogramas e alpha |

## Compartilhamento

- https://ogp.me/ — propriedades principais, dimensões, MIME e texto alternativo do Open Graph.

## Método editorial

O storyboard, a grade de revisão, a divisão das seis skills e os prompts de orquestração são recomendações elaboradas a partir da experiência deste projeto. Não são requisitos dos fornecedores nem uma metodologia oficial OpenAI/Anthropic.
