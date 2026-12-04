# Codex: anatomia de um agente

> **Estado da cópia no GitHub:** o código V9 está disponível; 26 imagens aguardam conclusão do envio. A apresentação publicada no Sites está completa. Veja [IMAGENS-PENDENTES.md](IMAGENS-PENDENTES.md) para a lista e o motivo.

Masterclass V9 da Conteúdo: **36 cenas, 60 minutos, 7 capítulos e 17 capturas originais preservadas**. A abertura aprovada permanece. A apresentação de Jhonatan inclui o print de uso enviado por ele. A família de modelos usa Lua, Terra, Sol e Astra; Dudu aparece com seu avatar e perfil reais, também enviados pelo apresentador.

Depois da capa, a frase de Matt Pocock, “the model is often not the variable — the harness is.”, introduz o tema ([AI Hero, Harness](https://www.aihero.dev/ai-coding-dictionary/harness)). A apresentação pessoal vem em seguida. A aula parte de uma pergunta ao público, separa Chat, LLM e agente e mostra como o Codex organiza a execução. O laboratório de evidências continua sendo a página neutra do **Workshop de agentes**, com data **A definir**. O bloco de Dudu reúne pedidos e resultados relatados pelo apresentador em 03/12/2026.

Código fonte privado: [jhowtkd/codex-workshop](https://github.com/jhowtkd/codex-workshop).

## Apresentar

Abra `index.html` mantendo os arquivos da pasta juntos. Os exemplos do deck funcionam localmente. Abrir fontes ou serviços reais exige conexão e disponibilidade na conta.

- **Direita ou espaço:** revelar o próximo estágio; depois avançar de cena.
- **Esquerda:** voltar ao estágio anterior.
- **M:** abrir o mapa da apresentação.
- **N:** mostrar as notas.
- **F:** alternar tela cheia.
- **R:** reiniciar a cena.
- **P:** pausar ou retomar animações.

Com botão em foco, espaço ativa o botão. Abra `roteiro-apresentador.html` em outra janela no segundo monitor para manter as falas fora do telão.

### Vídeo local do DaVinci — cena 24

Na cena 24, pressione **N** e use **Carregar vídeo do DaVinci** nas notas. Selecione o arquivo local e inicie a reprodução pelos controles do player. O percurso tem três etapas: **pedido, edição e revisão**.

A gravação ainda será fornecida pelo apresentador. Até selecionar um arquivo, a cena exibe uma composição editorial do fluxo. O player lê o arquivo escolhido na sessão, sem upload; recarregar a página exige selecioná-lo novamente. Ensaie o codec e o áudio com o arquivo da aula. Selecionar um vídeo local não o incorpora automaticamente à publicação.

## Sequência de 60 minutos

| Capítulo | Cenas | Tempo |
| --- | --- | --- |
| Pergunta | 1–5 | 00–07 min |
| Anatomia | 6–9 | 07–18 min |
| Ambiente | 10–16 | 18–31 min |
| Procedimentos | 17–20 | 31–36 min |
| Aplicações | 21–29 | 36–51 min |
| Execução | 30–32 | 51–55 min |
| Continuidade | 33–36 | 55–60 min |

A família de modelos vem depois de **Quando falta uma peça**. A arquitetura da interface vem depois da comparação de modelos e antes de **Uma volta no loop**. **Keep It Simple** vem logo depois do loop, das **30–31 min**; o loop ocupa **28–30 min**. A antiga cena isolada de contexto saiu da sequência. O mapa, as notas e o roteiro seguem esta ordem.

## Keep It Simple

A cena 16 compara a organização por Bots com a organização de frentes em conversas no Codex: pesquisar, preparar material e revisar. A orientação é começar com objetivo, contexto, ferramentas e uma entrega conferível, acrescentando estrutura quando necessário. As interfaces são representações didáticas. A analogia não estabelece equivalência total de recursos: identidade, memória, rotinas e infraestrutura podem diferir. Fontes e limites: [Keep It Simple](research/v9-keep-it-simple.md).

## Mapa da V9

| Cena | Conteúdo e condução |
| --- | --- |
| 1 | Abertura aprovada: Codex, anatomia de um agente. |
| 2 | “A variável é o harness”: citação de Matt Pocock, com tradução e fonte. |
| 3 | Jhonatan: apresentação e print real do uso no Codex. |
| 4–5 | Pergunta orbital; depois Chat como interface, LLM como modelo e agente em execução. |
| 6 | Humano, modelo, harness e memória: quem responde por cada parte. |
| 7 | Harness decomposto, com ligações entre suas peças. |
| 8 | Codex como harness para os agentes do ChatGPT. |
| 9 | Quatro cenários controlados: conjunto completo e ausência de uma peça. |
| 10–11 | Família de modelos e quiz de escolha, com ícones nos cards. |
| 12 | Tarifas de entrada e saída da API; Claude identificado em laranja. |
| 13 | Artificial Analysis: inteligência, custo por tarefa e fronteira de Pareto. |
| 14 | Arquitetura da interface real: visão geral, composer, arquivos, modelo e esforço. |
| 15 | Uma volta no loop: ação, retorno, verificação e próximo passo. |
| 16 | Keep It Simple: organizar uma frente por conversa, usando uma analogia de interface. |
| 17–20 | Mapa de capacidades, Skills, Hooks e componentes dos Plugins. |
| 21 | Apps: Canva, Drive e procura por MCP; a loja será mostrada ao vivo. |
| 22–23 | Computer History com ícones e perguntas para encontrar, retomar, resumir e reaproveitar. |
| 24 | Computer Use no DaVinci: pedido, edição e revisão, com vídeo local. |
| 25 | Sites: pedido, página interativa e checklist. |
| 26 | Dudu real: acompanhamento, portabilidade, contas conectadas e atividade. |
| 27 | Pedidos reais: LEGO, Pokopia, Vinocrático e a frase de Matt Pocock. |
| 28 | Pensar em voz alta: avatares, desejo, encontro real, signo e símbolo. |
| 29 | Dudu na prática: nove eventos, alertas seletivos, esta aula e uma pergunta por voz. |
| 30–32 | Pedido e plano, arquivo produzido e revisão do caso controlado. |
| 33–34 | Memória recuperável e trabalho em várias frentes, com integração. |
| 35–36 | Critérios de entrega e uma tarefa concreta para usar depois da aula. |

Os títulos, falas, fontes e horários individuais ficam em `content.js` e no `roteiro-apresentador.html`. Ilustrações dos modelos não representam uma escala científica de capacidade. Os dados do perfil são os exibidos no print fornecido por Jhonatan: não foram recalculados nem convertidos em medida de produtividade.

## Capturas e material fornecido

Os **17 PNGs originais da V5** pertencem à coleta de 02/12/2026 no ChatGPT para macOS (Codex), versão 26.1123.92249. A V9 preserva os arquivos e os limites documentados em [assets/captures/collection.json](assets/captures/collection.json).

| Uso | Cena | Capturas |
| --- | --- | --- |
| Arquitetura da interface | 14 | 01, 02, 03, 04, 04a |
| Computer History | 22 | 17 |
| Pedido e plano | 30 | 05, 06, 07 |
| Execução e arquivo | 31 | 08, 09, 11 |
| Revisão e correção | 32 | 13, 14 |
| Preservadas no acervo, fora do palco | — | 16, 16a, 16b: catálogo, Canva e busca CapCut |

As imagens registram estados reais, não uma sessão ao vivo. A captura 03 mostra o seletor nativo de arquivos; não prova anexação. A 05 mostra leitura por comandos. A 06 é o pedido refeito após a atualização, ainda pronto para envio. O plano da 07 é texto corrido. A dica da 04a não foi ativada. A 17 mostra History ligado e uma atividade neutra, sem consulta executada.

As prévias 10, 12 e 15 e a demonstração 18 de Computer Use ficaram bloqueadas na coleta original. Sites foi omitido por mostrar projetos privados. A coleta antiga não localizou uma superfície própria de Dots; **o avatar e o perfil do Dudu agora vêm dos anexos enviados por Jhonatan**, uma fonte posterior e distinta. O enquadramento do perfil mantém as áreas pessoais fora da região apresentada.

O print de uso, o avatar do Dudu e seu perfil são imagens fornecidas pelo apresentador. Os casos das cenas 27–29 são relatos fornecidos pelo apresentador em 03/12/2026, sem reexecução nesta revisão. Nenhuma agenda, mensagem, conta conectada ou automação foi alterada para produzir o material.

## O caso controlado

A versão inicial já tinha rótulos. Para o exercício, o rótulo E-mail foi removido de uma cópia. A captura **13** registra que o Codex encontrou o defeito sozinho **por leitura de código**, sem avaliação visual em 390 px. A **14** mostra uma alteração de **uma linha**, recolocando o rótulo associado ao campo. Os outros pontos citados na revisão não foram corrigidos nessa etapa.

As duas versões finais recebidas já contêm a correção e são idênticas; não constituem um antes/depois visual. O formulário está visível, e o código intercepta o envio e mostra uma confirmação simulada. **A interação não foi testada no navegador.** Os cliques dos exemplos próprios do deck não comprovam o comportamento do laboratório.

A cena 35 distingue arquivo entregue, teste visual pendente, limite preservado e próximo passo claro. O formulário que abre pelo CTA na cena de Sites é uma variação didática. O laboratório recebido não foi publicado nem teve o formulário enviado nesta revisão.

## Apps, History, Sites e Dudu

**Apps** mostra Canva, Drive e procura por um MCP oficial. As três capturas da loja saíram do palco para dar lugar à demonstração ao vivo. O acervo preservado indica Canva instalado/listado e uma busca CapCut sem resultado naquela conta e filtro; não prova conexão ativa nem indisponibilidade universal.

**Computer History** liga atividades das fontes escolhidas em uma timeline. A cena 23 traz perguntas concretas: onde estava uma referência, onde o trabalho parou, o que foi feito no dia e se uma rotina recorrente pode virar uma skill ou automação. Os registros ajudam a localizar a fonte, que precisa ser consultada para conferir o estado atual. Timeline e respostas são ilustrativas.

**Sites** mantém a página e a checklist interativas. A apresentação é um Site publicado; o laboratório da coleta é separado e continua sem publicação. A lista privada de Sites não faz parte dos exemplos.

**Dudu** é o dot de Jhonatan, apresentado pelo avatar verde de gravata-borboleta e pelo perfil fornecido. A cena 26 explica acompanhamento, persistência, proatividade e a possibilidade de continuar por dispositivos e canais compatíveis. Conversas de canais diferentes mantêm seus próprios fios. Múltiplas contas dependem do suporte do app e da conexão; Gmail e Google Calendar são os exemplos documentados.

As cenas 27–29 partem de relatos fornecidos por Jhonatan em **03/12/2026**:

- **Pedidos do dia a dia:** um lembrete sobre peças de LEGO, uma dúvida no Pokopia, a origem do vinho para o primeiro Reels do Vinocrático e a busca pela frase de Matt Pocock que abre esta aula.
- **Pensar em voz alta:** uma conversa sobre avatares e padrões de desejo, o encontro real e a diferença entre signo e símbolo. É uma reflexão pessoal, apresentada como percurso de conversa.
- **Trabalho concreto:** nove eventos organizados na agenda; uma regra de avisar duas horas antes apenas quando a equipe precisava estar presencialmente; pesquisa no ClickUp e montagem desta aula no Spaces.

O exemplo de alerta preserva a condição: quando a cobertura estava sem confirmação, o relato informa que Dudu conferiu e não enviou outro aviso. A conclusão pode ser retomada por voz: “Dudu, qual era a regra que eu te dei pros lembretes e o que você fez quando a cobertura não tava confirmada?” A pergunta está preparada para a aula; esta revisão não realizou a ligação.

Os casos são atribuídos ao apresentador e não expõem nomes de clientes. Rotinas e canais dependem do combinado e das conexões disponíveis; os relatos não implicam checagem instantânea de toda atividade.

## Contrato dos arquivos

| Nome literal | Função |
| --- | --- |
| `brief.md` (briefing) | Objetivo e fatos conhecidos. |
| `criteria.md` (critérios) | Critérios para aceitar a entrega. |
| `decisions.md` (decisões) | Decisões vigentes e pendências. |
| `old-draft.md` (rascunho antigo) | Material anterior, sem vigência presumida. |
| `review.md` (revisão) | Conferências realizadas e limites. |
| `content.md` (conteúdo) | Texto preparado para a página. |
| `SKILL.md` (procedimento) | Instruções para repetir um trabalho. |
| `AGENTS.md` (instruções dos agentes) | Orientações do projeto. |
| `index.html` (página) | Entrega local do laboratório. |

O laboratório é separado da pasta da apresentação. Use uma cópia própria para repetir o caso. Skills orientam procedimentos; hooks respondem a eventos configurados; plugins podem reunir instruções e ferramentas.

## Tarifas, Artificial Analysis e Pareto

**Cena 12:** tarifas de API direta Standard, em **US$ por 1 milhão de tokens**, com entrada sem cache e contexto curto. Contexto longo, cache e serviços adicionais podem mudar a conta. Cota de assinatura e créditos do aplicativo são outras bases. Claude é comparado pela API do fornecedor; isso não implica presença no seletor do Codex.

**Cena 13:** Artificial Analysis Intelligence Index v5.0.2 em três vistas: índice, custo em US$ por tarefa da suíte e relação entre ambos. A base está em [research/model-comparison-v6.json](research/model-comparison-v6.json), com dados de 02/12/2026. A configuração é **Max**, preservando **Default Fallback** para Sonnet, Opus e Fable. O eixo de custo da terceira vista é logarítmico.

A **fronteira de Pareto deste recorte** reúne Luna, Haiku, Terra, Sol, Astra e Fable. Nenhum outro ponto mostrado oferece inteligência igual ou maior com custo igual ou menor e melhora estrita em pelo menos um eixo. Sonnet fica dominado por Sol; Opus, por Astra. A linha liga modelos discretos para orientar a leitura, sem prever opções intermediárias. A fronteira considera somente esses dois indicadores e os oito pontos exibidos.

O índice é composto, não porcentagem de acerto. O custo foi medido nas tarefas do benchmark, não é uma tarifa por token nem o orçamento da tarefa do participante. Use a comparação para formular uma hipótese e conferir o resultado no trabalho real.

## Materiais e atualização

- `content.js`: notas, tempos, títulos e fontes das 36 cenas.
- `roteiro-apresentador.html`: roteiro sincronizado, com impressão pelo navegador.
- `manual-web.html`: prática, prompts, tarifas, benchmark e apoio do apresentador.
- `assets/captures/`: 17 PNGs originais e manifesto `collection.json`.
- `assets/v7/`: materiais da revisão final, incluindo imagens fornecidas pelo apresentador.
- `research/model-comparison-v6.json`: snapshot das tarifas e do benchmark usado na apresentação.
- `research/v7-history.md`, `research/v7-dots.md` e `research/v7-pareto.md`: fontes e critérios dos recursos.
- `research/v8-dots.md`: proveniência e limites dos relatos fornecidos pelo apresentador em 03/12/2026.
- `research/v9-keep-it-simple.md`: analogia de organização por frente, fontes e limites da comparação de interfaces.
- `capture-brief.md`: preparação de outra coleta.
- `design-tokens.json` e `image-prompts-v6.md`: direção visual e registro das ilustrações anteriores.

Confira a ordem das 36 cenas e a duração de 60 minutos após uma mudança editorial. O desenvolvimento local e a organização dos arquivos estão descritos abaixo.

Fontes: [Codex](https://learn.chatgpt.com/docs), [Dots](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot), [Computer History](https://learn.chatgpt.com/docs/customization/computer-history), [Computer Use](https://learn.chatgpt.com/docs/computer-use), [Sites](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites), [OpenAI API](https://developers.openai.com/api/docs/pricing), [Claude API](https://platform.claude.com/docs/en/about-claude/pricing) e [metodologia Artificial Analysis](https://artificialanalysis.ai/methodology/intelligence-benchmarking).

A direção espacial é da masterclass; não implica certificação ou patrocínio OpenAI. Para melhorar a apresentação, ensaie as passagens para a interface ao vivo e o vídeo do DaVinci, deixando clara a diferença entre ilustração, captura e resultado observado.

## Desenvolvimento local

Esta apresentação usa HTML, CSS e JavaScript, com imagens e dados incluídos no projeto. O build usa apenas a biblioteca padrão do Python 3. Git e Python 3 são suficientes para clonar, preparar os arquivos e abrir uma prévia local.

### Clonar e preparar

```bash
git clone https://github.com/jhowtkd/codex-workshop.git
cd codex-workshop
python3 build.py
```

Como o repositório é privado, o Git precisa estar autenticado em uma conta com acesso. O build recria a pasta `dist/` com a apresentação, o README e seus materiais de apoio.

### Abrir a prévia

Na raiz do projeto, execute:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Abra `http://127.0.0.1:8000/` no navegador. Mantenha o terminal aberto durante a apresentação e use `Ctrl+C` para encerrar o servidor.

Depois de alterar um arquivo fonte, execute `python3 build.py` novamente e recarregue a página. `dist/` é a saída gerada; faça as alterações nos arquivos da raiz e nas pastas `assets/` e `research/`.

### Organização do projeto

| Arquivo ou pasta | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura da apresentação e carregamento dos módulos. |
| `app.js` e `revision.js` | Cenas, ordem, navegação, etapas e interações gerais. |
| `content.js` | Títulos, tempos, notas do apresentador e fontes. |
| `harness.js` e `harness.css` | Anatomia do harness, ciclo e cenários de ausência de peças. |
| `application-scenes.js` e `application-scenes.css` | Apps, Computer History, Computer Use e Sites. |
| `dots-v4.js` e `dots-v4.css` | Dudu, acompanhamento de tarefas e exemplos de continuidade. |
| `pricing-v6.js` e `benchmark-v6.js` | Tarifas e gráficos da comparação de modelos. |
| Demais arquivos `.css` | Tipografia, layout, transições e ajustes das cenas. |
| `assets/` | Ilustrações, capturas e imagens fornecidas pelo apresentador. |
| `research/` | Dados, fontes e critérios usados na apresentação. |
| `manual-web.html` | Material de prática e apoio, com opção de impressão. |
| `roteiro-apresentador.html` | Falas, horários, fontes e links para as cenas. |
| `build.py` | Preparação da saída estática em `dist/`. |

Ao inserir, remover ou mover uma cena, atualize a sequência, as notas de `content.js`, o roteiro e as referências numéricas do manual. O gráfico usa um snapshot documentado em `research/`; uma mudança de preços ou benchmark precisa atualizar números, data, configuração e fontes em conjunto.

### Conferir uma alteração

1. Execute o build e abra a prévia local.
2. Percorra as etapas das cenas alteradas com as setas e com os controles da tela.
3. Confira o mapa (`M`), as notas (`N`), os links e o conteúdo em tela cheia (`F`).
4. Se alterou ordem ou quantidade de cenas, confira também o roteiro e o manual.

### Vídeo da demonstração

O player de DaVinci permite selecionar um vídeo local pelas notas do apresentador. O arquivo fica disponível na aba durante a sessão; após recarregar a página, selecione-o novamente. Escolher um vídeo nesse controle não o acrescenta ao repositório nem à publicação.

### Publicação e arquivos gerados

O repositório guarda o código fonte. A pasta `dist/` é reproduzida pelo build e pode ser usada na hospedagem estática escolhida. A publicação é uma etapa separada da prévia local.

O material contém imagens e capturas fornecidas pelo apresentador. Este repositório permanece privado. O controle de acesso da publicação original é fornecido pelo Sites; outra hospedagem precisa ter seu próprio controle de acesso.

Na cópia do GitHub, arquivos gerados ou temporários, como `dist/`, arquivos ZIP/TAR de entrega, caches Python e arquivos do sistema operacional, ficam fora do versionamento. A configuração `.openai/hosting.json` é específica da publicação no Sites e também fica fora dessa cópia.

### Compartilhamento do link

O `index.html` contém Open Graph, Twitter Card de imagem grande, descrição e URL canônica. A capa está em `assets/opengraph/codex-workshop-20261204.png` (1733 × 908 pixels) e acompanha o build. O prompt de criação está em `image-prompts-opengraph.md`.

As URLs dos metadados são absolutas e apontam para a publicação original. Ao hospedar em outro domínio, atualize `canonical`, `og:url`, `og:image`, `og:image:secure_url` e `twitter:image`. Quando trocar a imagem, use um novo nome de arquivo e atualize suas dimensões e texto alternativo. Os aplicativos de compartilhamento podem manter a prévia anterior em cache.

## Reproduzir o processo no Claude Code

O [kit para Claude Code](claude-code-kit/README.md) documenta o processo desta apresentação e inclui seis skills de workshop, instruções de projeto, prompts originais e reutilizáveis, modelos de briefing/storyboard, exemplos MCP e scripts de geração/edição de imagens com validação de alpha. O pacote foi preparado em 4/12/2026 e distingue o trabalho histórico da adaptação nova para Claude Code.

Comece por `claude-code-kit/README.md`. Configuração e testes no ambiente do usuário estão descritos em `claude-code-kit/docs/VALIDACAO.md`. As configurações são exemplos; nenhum conector é instalado automaticamente.

## Landing page com um comando

O kit inclui a entrada `/landing-page-job`: uma conversa linear que entende oferta, público, ação e referências, define critérios e segue para construção, revisão e entrega da página. Ela aproveita respostas existentes, faz até três perguntas por rodada e usa a identidade do novo projeto.

Consulte o [guia da landing page](claude-code-kit/docs/LANDING-PAGE-JOB.md). A pasta `claude-code-kit/.claude/skills/landing-page-job/` pode ser copiada inteira para outro projeto do Claude Code; inclui referências, modelos e integração Magnific/Sunburst para PNG transparente, com retomada por ID e checagem de alpha. As seis skills da apresentação continuam disponíveis em sua rota própria.
