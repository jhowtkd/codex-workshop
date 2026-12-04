# Criação guiada no Claude Code

**Guia e pacote reutilizável para Jhonatan · verificado em 4 de dezembro de 2026.**

## Landing page com uma única entrada

```text
/landing-page-job
```

A skill conduz a conversa sobre oferta, público, referências e ação principal; define os critérios; constrói; revisa e entrega a landing page. Faz até três perguntas por rodada, aproveita o contexto e segue para implementação sem exigir uma sequência de comandos ou confirmações repetidas.

Também pode receber um briefing direto:

```text
/landing-page-job Página de inscrição para uma oficina presencial,
voltada a iniciantes, com inscrição pelo WhatsApp e as referências anexadas.
```

**[Como instalar e usar a skill direta](docs/LANDING-PAGE-JOB.md).** A pasta `.claude/skills/landing-page-job/` é autocontida: pode ser copiada sozinha para outro projeto do Claude Code, incluindo a integração **Magnific + GPT Image 2.5 Sunburst + PNG transparente** e o verificador de alpha. A instalação e a autenticação das ferramentas continuam pertencendo ao ambiente de destino.

## Rota original: apresentação interativa

O restante deste guia documenta o processo da apresentação **Codex: anatomia de um agente**. Essa rota inclui seis skills específicas de workshop, prompts, modelos de documentos e uma integração de imagens com transparência. A nova entrada de landing page tem seu próprio fluxo, sem impor a identidade espacial nem a navegação de slides.

**O resultado depende de cinco coisas trabalhando juntas:** narrativa, sistema visual, imagens consistentes, interação que ajuda a explicar e revisão no navegador. Um prompt longo sozinho não substitui essas decisões.

## Comece por aqui para criar uma apresentação

1. Leia este guia e `docs/CONECTORES.md`.
2. Use o conteúdo desta pasta como base de um projeto. Preserve `.claude/`, mesmo que o gerenciador de arquivos esconda essa pasta.
3. Preencha `briefing.md` a partir de `templates/briefing.md`; indique público, duração, resultado esperado e restrições.
4. Configure uma forma de inspecionar o navegador e, quando precisar de novas imagens, a API de imagem.
5. Abra o Claude Code na raiz desse projeto e cole o prompt de partida abaixo.
6. Trabalhe com as seis skills por etapa; registre os slides aprovados para preservá-los nas revisões.

Para acessar este kit no repositório existente:

```bash
git clone https://github.com/jhowtkd/codex-workshop.git
cd codex-workshop/claude-code-kit
claude
```

O repositório exige uma conta Git autenticada com acesso. Para criar outra apresentação, copie esta pasta para um diretório vazio e abra o Claude Code ali. Para aplicar o método à apresentação existente, peça ao agente para mesclar as instruções relevantes na raiz do projeto, preservando qualquer `CLAUDE.md`, `.claude/` ou `.mcp.json` já existente. **A simples presença dos arquivos nesta subpasta não instala skills na raiz do deck nem em todos os projetos.**

## O que veio do trabalho original e o que é novo

| Elemento | Situação |
| --- | --- |
| Apresentação HTML/CSS/JavaScript, 36 cenas e duração editorial de 60 minutos | Existia no projeto auditado |
| Etapas reversíveis dentro de cada cena, diagrama do harness, loop e cenários de falha | Existiam no código |
| Preto, marfim, lima, azul-gelo, metal escovado, órbitas e objetos separados | Direção visual documentada |
| Prompts completos das imagens e referências de estilo | Preservados em `references/prompts-originais/` |
| Capturas reais, manifesto, fontes e dados de comparação | Faziam parte do processo; as imagens privadas não acompanham este kit |
| Open Graph espacial com título e descrição no HTML | Implementado na apresentação |
| `CLAUDE.md`, seis skills de workshop e scripts de API | Criados para tornar o processo portátil |
| `/landing-page-job` | Nova entrada linear para criar uma landing page, com recursos próprios |
| Provedor/modelo de API proposto para as próximas imagens | Adaptação nova; não identifica retroativamente o modelo interno que fez as imagens originais |

O projeto original usa ferramentas próprias do ambiente ChatGPT/Codex, incluindo geração de imagens, navegador e Sites. Não existe cópia automática dessas conexões para o Claude Code. Também não havia um pacote `.claude/skills/` no projeto original. A reconstrução com evidências está em [PROCESSO.md](docs/PROCESSO.md).

## 1. Prepare um conjunto pequeno de ferramentas

| Função | Caminho recomendado | É necessário MCP? |
| --- | --- | --- |
| Ler e editar arquivos, executar código, build e Git | Ferramentas locais do Claude Code | Não |
| Pesquisar recursos, preços e documentação | Busca/leitura web disponíveis e fontes oficiais | Só se o ambiente precisar de outra fonte |
| Gerar e editar ilustrações | API Magnific/Sunburst por `scripts/generate_magnific.py` | Não; o MCP oficial é uma alternativa |
| Ver slides, clicar, avançar e capturar estados | Playwright MCP | Uma opção; integração de navegador já disponível também serve |
| Consultar documentação de bibliotecas | Context7 | Opcional |
| Trabalhar com PRs e issues | GitHub CLI ou MCP GitHub | Opcional para um clone local |
| Publicar | Hospedagem estática escolhida para o projeto | Depende do destino |

**Configuração mínima recomendada:** Claude Code + Git + navegador + uma API de imagens. Canva, Figma, Higgsfield e outros serviços podem ser úteis em projetos específicos, mas não são dependências para reproduzir esta apresentação.

Uma skill orienta o trabalho. Um conector dá acesso a uma ferramenta. A autenticação e o suporte a transparência dependem do provedor. A existência de um `SKILL.md` não configura nada disso. Consulte os comandos e as referências oficiais em [CONECTORES.md](docs/CONECTORES.md).

## 2. Defina o briefing antes de desenhar

Neste trabalho, a mudança decisiva foi assumir uma **apresentação para condução ao vivo**. A tela acompanha a fala e o avanço do apresentador. Por isso, a experiência não deve se tornar um catálogo de botões como “explorar” ou “ver materiais”.

O briefing precisa responder:

- Quem está na sala e quanto conhece do assunto?
- O que essa pessoa deve entender ou conseguir fazer ao final?
- Quanto tempo existe para explicação, interação e demonstração?
- Quais fatos precisam de fonte e quais exemplos podem ser exibidos?
- Quais imagens são decorativas, quais são evidências e quais são identidades que precisam ser preservadas?
- O que já foi aprovado e quais pontos estão abertos à revisão?

Use `templates/briefing.md`. Para esta apresentação, os limites relevantes foram: linguagem didática, poucos termos de desenvolvimento, exemplos sem clientes, interface real em evidência e separação entre o texto projetado e as notas de quem apresenta.

## 3. Faça um storyboard com estados

Execute `/workshop-storyboard`.

Cada cena precisa de uma pergunta ou ideia central, um visual principal e uma consequência perceptível a cada avanço. Registre isso em `storyboard.csv` ou em uma fonte estruturada equivalente. Use identificadores estáveis; a numeração pode mudar durante a revisão.

Exemplo de planejamento:

| Cena | Pergunta | Primeiro estado | Avanço seguinte | Critério de término |
| --- | --- | --- | --- | --- |
| Chat, LLM e agente | Estamos falando da mesma coisa? | Três órbitas e uma pergunta | Cada papel aparece com uma frase concreta | A distinção pode ser explicada sem um parágrafo técnico |
| Harness | O que permite ao agente trabalhar? | Estrutura completa | Contexto, ferramentas, regras e verificação ganham foco, uma peça por vez | Cada peça tem uma função visível |
| Quando falta uma peça | Por que a entrega falha? | Objetivo e fluxo completos | Uma peça é retirada e a consequência aparece | O público percebe o efeito, não só lê um aviso |

Tempo e quantidade de cenas são decisões editoriais, não um padrão obrigatório do kit. As 36 cenas do projeto original atendiam àquela aula. O número novo deve decorrer do roteiro.

## 4. Estabeleça a direção visual e aprove uma pequena amostra

Execute `/workshop-art-direction`.

Comece por três cenas representativas: abertura, diagrama interativo e interface real ampliada. Elas provam que a identidade funciona em situações diferentes. Só então produza o restante.

A direção que utilizamos:

- Fundo quase preto: `#08090b`.
- Marfim para texto e contraste: `#f1f2ee`.
- Lima para foco e estado ativo: `#d7ff63`.
- Azul-gelo para reflexos e luz secundária: `#b5c8f1`.
- Materiais: metal prata escovado, pedra escura e vidro opalino.
- Tipografia de sistema, títulos grandes, pouco texto e bastante espaço livre.
- Movimento discreto e previsível, com redução de movimento respeitada.

Reaproveite os tokens de `templates/design-tokens.json`, adaptando-os à nova marca. A referência de site serve para estudar ritmo, escala e composição; não para copiar sua identidade ou transformar a aula em uma landing page.

**Atenção ao legado:** o `design-tokens.json` original ainda registra algumas decisões da V2, incluindo 19 cenas. O kit extrai a direção visual e não repete essa contagem como fato atual. Essa distinção evita transportar inconsistências antigas.

## 5. Gere uma família de imagens, não imagens avulsas

Execute `/workshop-image-assets` quando as peças e a configuração do provedor estiverem definidas.

Escolha uma imagem aprovada como referência de material, câmera, luz e intensidade de cor. Nas peças seguintes, mantenha esses invariantes e mude principalmente o sujeito: Lua, Terra, Sol, astro ou instrumento orbital. Uma imagem por arquivo facilita reaproveitar, posicionar e animar os elementos no HTML.

Separação que funcionou:

| Conteúdo | Forma de produzir |
| --- | --- |
| Planetas, órbitas, objetos táteis e fundos | Gerador de imagens |
| Títulos, legendas, preços e unidades | Texto HTML |
| Conexões, linhas, gráficos e fronteira de Pareto | SVG ou código de visualização com dados estruturados |
| Interface do Codex | Captura real ou demonstração identificada como ilustração |
| Avatar do Dudu | Imagem real fornecida; preservar identidade |
| Capa de compartilhamento | Raster final com texto, porque será entregue como uma miniatura única |

Não use o prompt histórico do pet genérico da V6 como identidade do Dudu: ele foi substituído pelo avatar verde real. O histórico foi mantido e marcado como superado.

### Transparência: três decisões separadas

1. **Pedir:** descrever fundo transparente, objeto inteiro e ausência de piso, cenário ou quadriculado.
2. **Configurar:** selecionar uma operação/modelo que aceite transparência e enviar `background="transparent"` com formato PNG.
3. **Conferir:** verificar alpha real e olhar as bordas em fundos claro e escuro.

O pacote inclui o adaptador Magnific de geração/edição e a validação. Ele seleciona explicitamente **GPT Image 2.5 Sunburst**, PNG e fundo transparente, acompanha a tarefa pelo ID e permite retomá-la. Essa é a versão do contrato Magnific conferido; a API direta OpenAI permanece uma alternativa separada. Não confundir assinatura do Claude com credencial e créditos do Magnific. [Detalhes e fontes](docs/IMAGENS.md).

Preparação local:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

Simulação sem chave, geração ou cobrança:

```bash
python3 scripts/generate_magnific.py --prompt-file prompts/orbital-transparent.txt --output assets/generated/orbital-v1.png --transparent --dry-run
```

Após configurar `MAGNIFIC_API_KEY`, execute o comando real descrito em `docs/IMAGENS.md` quando a geração já estiver autorizada. Use uma referência aprovada para as demais peças. O script salva os parâmetros, o ID da tarefa e a origem junto ao arquivo; a imagem só está pronta quando também estiver integrada ao slide.

## 6. Construa a apresentação como uma sequência de estados

Execute `/workshop-interaction`.

O avanço deve ter uma regra clara: se houver outra etapa na cena, revelar essa etapa; caso contrário, ir para a próxima cena. Voltar deve reconstruir o estado anterior. Uma animação não pode bloquear o teclado nem deixar texto antigo sobre texto novo.

O projeto original usa HTML/CSS/JavaScript sem framework. Esse é um bom ponto de partida para uma aula como esta. O kit recomenda uma fonte única de cenas, com título, capítulo, etapas, notas, fontes e assets. Os arquivos históricos de revisões sucessivas mostram a evolução do trabalho, mas não são uma arquitetura que precisamos repetir.

No contrato de um componente interativo, o apresentador precisa conseguir:

- Montar o componente na cena.
- Saber quantas etapas existem.
- Definir qualquer etapa diretamente.
- Voltar, reiniciar e navegar sem depender de eventos de animação.
- Liberar eventos e pausar vídeo ao sair.

Para telão, use proporção e escalas coerentes. O palco original é 1600 × 900. Se também houver consumo pelo celular, decida entre uma experiência horizontal de apresentação e uma versão de leitura; encolher tudo não resolve os dois usos.

## 7. Integre capturas e dados como evidência

Planeje os prints antes de coletá-los: tela desejada, recurso a explicar, enquadramento, estado da interface, versão e critério de privacidade. `templates/capture-plan.csv` ajuda a estruturar isso.

Capture o produto real com um cenário neutro. Preserve o original e use enquadramento no layout para ampliar o controle em discussão. Se o acesso não existir, registre a ausência. Um mockup bonito não comprova que uma função está disponível na conta.

Para comparações de modelos, mantenha fonte, data, moeda, unidade, entrada/saída, hipótese de câmbio e configuração do teste. Preço por milhão de tokens não equivale automaticamente a custo por tarefa. A fronteira de Pareto deve ser calculada sobre os pontos reais, com eixos e objetivo de otimização claros. Não peça ao gerador de imagens para inventar o gráfico.

## 8. Revise por cena e por estado

Execute `/workshop-review` e use o navegador configurado.

Uma revisão útil descreve: cena, etapa, problema observado, efeito para o público e correção esperada. “Está primário” indica insatisfação; “o terceiro avanço cobre a legenda anterior e impede distinguir os três papéis” torna a correção verificável.

Faça três passagens:

| Passagem | O que conferir |
| --- | --- |
| Didática | Uma ideia por estado, termos compreensíveis, exemplos tangíveis, notas fora da tela projetada |
| Visual | Texto e linhas sem sobreposição, identidade consistente, contraste, recortes e prints legíveis |
| Operação | Avançar/voltar, cliques rápidos, reinício, notas, mapa, tela cheia, vídeo e redução de movimento |

Mantenha uma lista curta de aprovado / ajustar / pendente. Preserve cenas aprovadas, salvo quando uma alteração global realmente as afetar. Após reordenar, atualize mapa, notas, sumário e referências. Quando o pedido envolve uma correção pequena, teste o ponto alterado e seus vizinhos; não transforme a revisão em trabalho infinito.

## 9. Prepare os arquivos de entrega e o compartilhamento

Execute `/workshop-release`.

Entregue os arquivos fonte, os assets utilizados, o build, instruções de execução, fontes e pendências reais. O repositório deve conseguir reconstruir a publicação. Confirme se há imagens ausentes antes de chamar a cópia de completa.

O Open Graph usa título, descrição, URL canônica e imagem pública em URL absoluta. Declare dimensões reais e texto alternativo; inclua `summary_large_image`. O original usa uma imagem opaca de 1733 × 908, próxima de 1,91:1. Uma imagem de 1200 × 630 também pode ser preparada como exportação final, respeitando os limites do gerador e conferindo o recorte.

Não publique apenas porque existe uma skill de entrega. Siga o destino e a autorização do projeto. Se a publicação já foi solicitada, conclua-a e verifique o resultado sem exigir nova aprovação redundante. Se o pedido for somente uma entrega local, deixe o build pronto. Sites é o destino do projeto original, não uma dependência deste kit.

## As seis skills de workshop

| Comando | Entrega esperada |
| --- | --- |
| `/workshop-storyboard` | Roteiro com cenas, estados, duração e critérios de compreensão |
| `/workshop-art-direction` | Tokens, regras visuais e especificação das peças |
| `/workshop-image-assets` | Imagens geradas/editadas, proveniência e alpha verificado |
| `/workshop-interaction` | Estados navegáveis, composição e controles funcionando |
| `/workshop-review` | Problemas observados, correções e evidências de verificação |
| `/workshop-release` | Build, Open Graph, documentação e publicação quando autorizada |

As skills estão em `.claude/skills/`. Geração e entrega têm invocação manual para deixar claro quando começam as operações com efeitos externos; isso não substitui a autorização nem cria a necessidade de perguntar novamente sobre uma operação já autorizada. A estrutura e os comandos seguem a documentação do Claude Code. [Fontes](docs/FONTES.md).

O subagente `workshop-reviewer` faz revisão de leitura dos arquivos e das evidências recebidas. Ele não tem navegador por padrão. Use-o para uma segunda opinião, sem alegar que executou uma verificação visual que não fez.

## Prompt de partida para colar no Claude Code

```text
Leia CLAUDE.md e os documentos deste kit. Vamos criar uma apresentação web
interativa para condução ao vivo, tomando como referência o método de
Codex: anatomia de um agente.

Use briefing.md como fonte das decisões. Primeiro inventarie as capacidades
realmente disponíveis: arquivos, terminal, pesquisa, navegador e geração/edição
de imagens. Não trate uma skill como conector instalado. Se faltar uma integração,
avance no que não depende dela e registre exatamente a configuração pendente.

Organize o roteiro por cenas e estados. Proponha uma direção visual e implemente
três cenas representativas: abertura, diagrama que se decompõe e interface real.
Depois, expanda a mesma linguagem para o restante.

Use geração de imagens para ilustrações, mantendo textos, números, linhas e
gráficos exatos em HTML/SVG. Peças sobrepostas ao layout precisam de transparência
real verificada. Preserve imagens de identidade e capturas originais.

Quero avanço progressivo e reversível, linguagem didática, notas separadas da
tela, consistência até a última cena e revisão no navegador. Mantenha as partes
aprovadas e corrija somente o que o feedback exigir. Registre fontes e limites.

Entregue projeto executável, assets, roteiro, instruções, Open Graph e evidências
de verificação. Publique apenas no destino já autorizado no briefing.
Comece pelo inventário e pelo storyboard, sem gerar imagens pagas nesta primeira etapa.
```

## Mapa do pacote

| Caminho | Uso |
| --- | --- |
| `CLAUDE.md` | Instruções estáveis para o agente |
| `.claude/skills/` | Procedimentos reutilizáveis |
| `.claude/agents/` | Segunda revisão, somente leitura |
| `.mcp.json.example` | Exemplo de navegador Playwright |
| `.mcp.context7.example.json` | Documentação opcional |
| `docs/PROCESSO.md` | Reconstrução do que foi feito e evidências do projeto |
| `docs/LANDING-PAGE-JOB.md` | Instalação e uso da entrada única para landing pages |
| `docs/CONECTORES.md` | Preparação e limites de portabilidade |
| `docs/IMAGENS.md` | Geração, edição, alpha e uso de referências |
| `docs/PROMPTS.md` | Prompts por fase, incluindo revisão e compartilhamento |
| `docs/FONTES.md` | Documentação primária consultada |
| `docs/VALIDACAO.md` | O que foi conferido e o que depende do seu ambiente |
| `templates/` | Briefing, storyboard, manifesto, tokens e plano de capturas |
| `prompts/` | Prompts de imagem prontos para o adaptador |
| `references/prompts-originais/` | Registro dos prompts da apresentação original |
| `scripts/` | Integração de imagem e verificação de transparência |

## Como tornar a próxima rodada mais eficiente

Entregue ao agente uma pequena amostra aprovada, o público, a duração, os recursos realmente disponíveis e uma lista de cenas com estados. Na revisão, use **cena + etapa + problema + resultado esperado**. Isso reduz interpretações e permite preservar a identidade visual sem recalibrar tudo a cada pedido.
