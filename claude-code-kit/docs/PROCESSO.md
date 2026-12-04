# Como chegamos à apresentação final

## Escopo deste registro

Este documento reconstrói o processo de **Codex: anatomia de um agente**, da Conteúdo, a partir dos arquivos e das decisões registradas no projeto. A base é a **V9, com 36 cenas, 7 capítulos e 60 minutos**, acrescida da capa Open Graph em **4 de dezembro de 2026**. É um guia para repetir o método no Claude Code, não uma promessa de reprodução idêntica por um único prompt.

Há três tipos de informação aqui: o que o projeto comprova, as decisões editoriais que explicam o resultado e as melhorias propostas para uma próxima execução. **As seis skills deste kit foram formalizadas agora.** O checkout da apresentação não continha um pacote `.claude/skills/` nem um `CLAUDE.md`; não estamos apresentando as novas skills como arquivos históricos usados naquela execução.

O projeto original pode ser consultado no [repositório codex-workshop](https://github.com/jhowtkd/codex-workshop). Os quatro documentos de prompts foram copiados para [`references/prompts-originais/`](../references/prompts-originais/), sem imagens ou capturas. Um caminho absoluto do ambiente anterior foi suprimido e a supressão está indicada na própria cópia.

## 1. A decisão que orientou o resto

A entrega precisava funcionar **durante a fala do apresentador**. O usuário rejeitou a sensação de catálogo, com convites para explorar recursos e consultar materiais, e pediu explicação direta, exemplos acessíveis e mais interatividade. Isso levou a um palco de apresentação em que o avanço revela uma ideia de cada vez.

Uma interação precisava ajudar a entender alguma coisa. No harness, seleciona-se uma peça para ver sua função. No loop, acompanha-se a mudança de estado. Quando falta uma peça, muda a consequência. Na interface, amplia-se a região que está sendo explicada. Movimento decorativo fica subordinado a essas ações.

O público não era exclusivamente desenvolvedor. Por isso, a linguagem saiu de instruções sobre `index.html` e comandos locais para objetivos reconhecíveis: preparar uma página de convite, encontrar uma referência, retomar um trabalho, organizar uma agenda e conferir uma entrega. Nomes técnicos continuam quando identificam um arquivo ou recurso real, acompanhados de explicação: `brief.md` (briefing), `criteria.md` (critérios), `decisions.md` (decisões), `review.md` (revisão).

**Evidências:** `README.md`, `revision.js`, `content.js`, `harness.js` e `capture-stage.js`.

## 2. Etapas, decisões e evidências

| Etapa | Decisão que permaneceu | Arquivos e evidências |
| --- | --- | --- |
| Definir a aula | Apresentação ao vivo, 60 minutos, conteúdo sem exemplos identificáveis de clientes | `README.md`, `content.js` |
| Construir a narrativa | Pergunta inicial, conceitos, mecanismo, recursos, execução, continuidade e tarefa final | Ordem final em `revision.js`; falas e fontes em `content.js` |
| Fixar a direção visual | Espaço, instrumentos de observação, prata escovada, marfim e luz lima sobre fundo escuro | `styles.css`, `design-tokens.json`, `image-prompts.md` |
| Gerar a família de imagens | Hero aprovado como referência de luz e materiais; objetos separados com silhueta e margem | `image-prompts-v6.md`, `image-prompts-v7.md` |
| Projetar a interação | Revelar etapas reversíveis, decompor peças e mostrar consequências | `app.js`, `harness.js`, `revision.js` |
| Expor a interface real | Capturas de uma execução neutra, com regiões de foco e limites explícitos | `capture-brief.md`, `capture-manifest.js`, `capture-stage.js` |
| Comparar modelos | Tarifas e benchmark em unidades distintas; configuração e data preservadas | `research/model-comparison-v6.json`, `pricing-v6.js`, `benchmark-v6.js` |
| Ajustar Dots | Usar o Dudu real e relatos fornecidos pelo apresentador, com linguagem cotidiana | `dots-v4.js`, `research/v8-dots.md`, `image-prompts-v7.md` |
| Revisar | Preservar partes aprovadas; corrigir sobreposição, ordem, legibilidade e abstrações excessivas | Revisões refletidas em `revision.js`, CSS e materiais auxiliares |
| Entregar | Deck, mapa, notas, roteiro e manual coerentes; build reproduzível | `build.py`, `manual-web.html`, `roteiro-apresentador.html` |
| Compartilhar | Capa própria, metadados no HTML inicial e arquivo com dimensões reais | `index.html`, `image-prompts-opengraph.md` |

Essa tabela resume decisões confirmadas nos arquivos e na revisão editorial. Ela não pretende provar a ordem exata de cada chamada de ferramenta feita durante o trabalho.

## 3. Uma sequência estável para repetir no Claude Code

### Passo 1 — Fechar o contrato da apresentação

Antes de desenhar, registrar tema, público, duração, objetivo, formato de apresentação, exemplos permitidos, materiais disponíveis e resultado esperado. Definir como uma entrega será aceita. A estrutura mínima é um briefing, critérios, decisões e revisão.

Uma boa instrução neste ponto seria: “Prepare uma apresentação para ser conduzida ao vivo, com pouco texto no palco e explicação nas notas. Cada interação deve revelar uma relação, uma etapa ou uma consequência. Registre o que depende de captura, pesquisa ou demonstração real.”

Essa formulação é uma recomendação do kit. O prompt histórico verificável do laboratório está em `capture-brief.md`; os prompts históricos de imagens estão na pasta de referências.

### Passo 2 — Resolver o argumento antes do acabamento

Escrever a pergunta de cada cena, a ideia que precisa ficar e a evidência que a sustenta. Definir o que o público vê e o que o apresentador fala. Separar conceitos próximos, como chat, modelo e agente, antes de mostrar mecanismos ou interfaces.

Na versão final, a família de modelos fica depois de “Quando falta uma peça”; a arquitetura da interface precede “Uma volta no loop”. O slide isolado de contexto foi retirado. As capturas da loja de plugins saíram do palco porque seriam mostradas ao vivo. Essas decisões de ordem vieram da condução da aula, não de uma lista fixa de funcionalidades.

### Passo 3 — Aprovar uma cena de referência

Usar a abertura para fixar luz, materiais, tipografia e densidade. Só depois gerar a família de objetos e ampliar o sistema. A abertura aprovada foi preservada nas revisões seguintes.

**Nova recomendação:** criar uma fonte única de tokens e uma pequena matriz de cenas de referência: abertura, conceito, diagrama, interface e gráfico. Isso reduz o desvio de estilo no final de um deck longo.

### Passo 4 — Fazer um inventário de imagens

Cada ativo precisa de uma função: cenário, objeto isolado, metáfora, captura ou capa de compartilhamento. Registrar nome, proporção, área que pode ocupar, transparência, referência visual e texto alternativo. Não pedir uma única imagem contendo todos os elementos da apresentação.

### Passo 5 — Gerar e conferir os ativos

Usar o hero aprovado como referência de materiais e iluminação. Repetir as invariantes do estilo e mudar apenas o sujeito necessário. Conferir silhueta, margem, consistência, transparência e resolução antes de integrar.

O projeto original usou geração nativa de imagens. No Claude Code, o passo precisa ser executado pela API ou pelo conector que estiver configurado. O nome de uma ferramenta interna do ChatGPT não instala uma capacidade no Claude Code.

### Passo 6 — Implementar o palco e os estados

Construir primeiro navegação, contagem de etapas, retorno, notas, mapa e componentes. Depois aplicar o acabamento. Uma pessoa deve conseguir avançar e voltar sem esperar uma animação terminar e sem perder a relação entre o slide e seu estado.

### Passo 7 — Integrar fatos, interface e exemplos

Usar pesquisa atual para afirmações sobre produtos, disponibilidade e preços. Usar capturas reais para a interface. Usar ilustração para a metáfora. Usar código para gráficos e diagramas exatos. Documentar quando um exemplo é didático, quando uma captura está pendente e quando um resultado foi relatado pelo apresentador.

### Passo 8 — Revisar em camadas

Fazer a revisão editorial, factual, visual, interativa e técnica descrita mais adiante. Corrigir os pontos observados, preservando as decisões aprovadas. Ao mudar a ordem, sincronizar títulos, mapa, notas, roteiro e manual.

### Passo 9 — Preparar compartilhamento e publicação

Gerar uma capa de link que continue legível em tamanho pequeno. Declarar Open Graph no HTML inicial, usar URL absoluta e dimensões reais. Executar o build, conferir arquivos publicados, registrar o commit e publicar pelo destino configurado. O projeto estático é portátil; o mecanismo interno do Sites não é uma dependência a copiar para o Claude Code.

## 4. Direção visual: o que copiar e o que atualizar

| Elemento | Direção comprovada |
| --- | --- |
| Fundo | Quase preto `#08090b` |
| Texto e superfícies claras | `#f1f2ee` |
| Destaque | Lima `#d7ff63` |
| Luz secundária | Azul-gelo `#b5c8f1` |
| Materiais | Prata escovada, obsidiana/pedra escura e vidro opalino |
| Tipografia | Arial/Helvetica/sans-serif; títulos grandes, tracking negativo |
| Imagens | Objetos tridimensionais tangíveis, margem, silhueta clara, poucos elementos |
| Movimento | Revelação de etapas e deslocamentos discretos; pausa e reduced motion |

O `design-tokens.json` é um registro útil, mas ficou parcialmente antigo: declara versão 2 e 19 cenas; a V9 tem 36. Seu `muted` é `#8b8d91`, enquanto o CSS principal usa `#9ca3ae`. Para reproduzir o estado final, conferir o código vigente. Para um projeto novo, unificar esses valores em uma fonte única é uma melhoria recomendada.

A direção visual é da apresentação. Ela não representa guia oficial, certificação ou patrocínio da OpenAI.

## 5. Grade didática: imagem, HTML, SVG ou captura?

| Necessidade | Meio usado ou indicado | Critério |
| --- | --- | --- |
| Criar atmosfera na abertura | Raster gerado | Reservar área limpa para o título em HTML |
| Mostrar Lua, Terra, Sol e Astra | Objetos raster isolados com alpha | Manter escala, materiais e luz coerentes |
| Representar o harness por uma escultura | Raster gerado | Metáfora visual; não é arquitetura literal |
| Explicar responsabilidades e conexões | HTML/SVG | Posição, rótulos e linhas precisam ser exatos e interativos |
| Mostrar custo, inteligência e Pareto | Dados estruturados + SVG | Valores e eixos devem ser calculados por código |
| Ensinar um controle do Codex | Captura real | Mostrar a interface disponível, com versão e finalidade |
| Demonstrar um comportamento simplificado | HTML identificado como representação didática | Não se apresentar como captura ou prova de uma ação real |
| Exibir vídeo do Computer Use | Vídeo fornecido pelo apresentador | Conferir reprodução e áudio; não substituir uma gravação ausente por resultado inventado |
| Criar miniatura de compartilhamento | Raster final com texto | Nesse destino, a capa precisa ser um único arquivo |

**Evidências:** regra de imagem em `design-tokens.json`; componentes em `harness.js` e `benchmark-v6.js`; origem exigida por `capture-stage.js`; capa em `image-prompts-opengraph.md`.

## 6. O contrato dos componentes

O projeto mantém a cena atual e um passo por cena. O avanço percorre os passos antes de mudar de cena; o retorno faz o inverso. Os módulos interativos seguem este contrato:

```js
const instance = Component.mount(container, options);
instance.stepCount;
instance.setStep(nextStep);
instance.destroy();
```

Interações dentro do componente emitem `component:step`; o palco atualiza o estado, os indicadores e as notas. A implementação real também limita o passo ao intervalo válido, marca revelações com `data-reveal`, desativa cenas fora do palco com `inert` e `aria-hidden` e pausa vídeos ao sair.

O palco base tem 1600 × 900 e escala uniforme para a janela. Isso resolve o uso em telão; não equivale a uma versão de leitura vertical para celular. Caso a próxima entrega precise das duas experiências, tratá-las como dois modos de leitura.

Atalhos: espaço/direita avançam; esquerda volta; M abre o mapa; N mostra notas; F alterna tela cheia; R reinicia; P pausa animações. O código preserva a digitação em campos e o comportamento de espaço em botões.

**Melhoria proposta:** manter um único schema de cenas com `id`, `title`, `chapter`, `steps`, `notes`, `sources`, `assets` e `criteria`. O projeto existente evoluiu por camadas de revisão; não é necessário reproduzir esse acúmulo de arquivos em um projeto novo.

## 7. Prompts originais úteis

### Hero: composição antes de detalhes

Trecho literal de [`image-prompts.md`](../references/prompts-originais/image-prompts.md):

```text
A monumental sculptural orbital ring in brushed liquid silver curves around a smooth obsidian planet, with a second thin astrolabe orbit intersecting it. Object is concentrated in the RIGHT HALF, leaving the entire LEFT 45 percent almost empty dark negative space for large website typography added separately.
```

O restante fixa fundo quase preto, prata escovada, luz marfim, borda lima, reflexos azul-gelo e exclusões. A posição do objeto atende ao layout do texto; não é um detalhe arbitrário do prompt.

### Objeto transparente: margem e alpha explícitos

Trechos literais do mesmo arquivo:

```text
Asset type: true transparent PNG decorative orbital token for an interactive presentation.

Composition: centered square composition, complete object visible with a wide transparent margin on all sides; orbital rings tipped diagonally. Beautiful readable silhouette to reuse at sizes from 120px to 500px.

Constraints: actual transparent alpha background with no backdrop and no floor shadow; no gray checkerboard baked into image; no floor plane, no stars, no text, numbers, letters, watermarks, UI, logos, extra objects, purple, rainbow, plastic look.
```

### Família de astros: invariantes compartilhadas

[`image-prompts-v6.md`](../references/prompts-originais/image-prompts-v6.md) repete em cada geração o mesmo material, luz e margem de 10–14%. Os sujeitos mudam: Lua mineral com crateras, Terra reconhecível, Sol com coroa contida e estrela Astra de oito pontas. As esferas ocupam aproximadamente 72% do quadro, para que os quatro cards tenham peso visual comparável.

**Atenção ao registro histórico:** o `dudu.png` claro da V6 é obsoleto. A V7 passou a usar o avatar verde real fornecido por Jhonatan. O prompt antigo foi preservado como histórico, não como orientação para recriar a identidade atual do Dudu.

### Harness: descrever uma metáfora simples

Trecho literal de [`image-prompts-v7.md`](../references/prompts-originais/image-prompts-v7.md):

```text
Create one elegant open gyroscopic cradle in brushed silver metal, visibly supporting a softly luminous pearl-white sphere. Around the cradle, four small metallic docking modules suggest tools connected to the central sphere. The cradle is the visually dominant outer structure, the sphere is clearly supported inside it.
```

A instrução final é explícita: “Do not render a diagram or interface.” A imagem sugere a estrutura; o diagrama didático explica as relações por código.

## 8. Transparência real e verificações úteis

Uma leitura dos arquivos em 4/12/2026 confirmou que token, órbitas e planetas são RGBA de 1254 × 1254; o harness é RGBA de 1536 × 1024. Existem pixels transparentes. Os hashes dos astros e do harness coincidem com os registros dos prompts. A conferência leu os arquivos, sem editar seus pixels.

Para validar uma nova imagem, conferir três coisas: formato/canal alpha, presença de transparência e presença de conteúdo visível. Depois observar sobre fundos escuro, claro e xadrez. A checagem visual continua necessária para encontrar halos, bordas ruins ou um xadrez desenhado dentro da imagem.

Não impor regras falsas:

- Uma extensão `.png` não garante transparência.
- RGBA pode estar inteiramente opaco.
- O alpha máximo não precisa ser 255: Sol e harness têm máximo 254 e continuam sendo ativos válidos.
- Escrever “transparent background” no prompt não substitui uma capacidade real do modelo/API.
- A geração nativa histórica não comprova o uso de um nome específico de modelo de API. O documento original informa que essa interface não expunha seleção de modelo.

A implementação no Claude Code deve pedir transparência pelo parâmetro efetivamente suportado pelo fornecedor, salvar a resposta em formato compatível e conferir o arquivo retornado. O kit não deve chamar uma API paga apenas para testar se a configuração existe.

## 9. Interface real, cenário controlado e limites

O manifesto de capturas distingue capturado, disponível sem captura, indisponível e bloqueado. Registra versão, data, superfície, cenário, o que aparece e o que não fica provado. `capture-stage.js` só trata uma imagem como captura real quando ela tem `status: captured`, `origin: real_ui` e caminho disponível. Ausência de imagem vira orientação de demonstração, não interface inventada.

As 17 capturas vieram de uma execução neutra. No exercício de revisão, o rótulo de e-mail foi retirado de uma cópia para produzir um caso controlado. O agente encontrou a ausência por leitura de código e a correção foi uma linha. As prévias visuais faltantes continuaram registradas como pendentes. Essa distinção ensina o próprio critério da aula: um arquivo criado, uma análise do código e uma interação observada são evidências diferentes.

Playwright é uma opção para o navegador; instalar esse conector não garante captura ou controle de aplicativos nativos. A coleta assistida continua válida: preparar a tela neutra, indicar a região e receber a captura manual. Um enquadramento CSS deixa uma região fora do palco, mas não remove informações do arquivo original; o acervo destinado a compartilhamento precisa ser apropriado para esse destino.

Os relatos de Dudu foram fornecidos pelo apresentador e incorporados sem reexecutar agenda, mensagens ou automações. Na apresentação, isso foi tratado como relato de uso, não como prova de uma execução realizada durante a montagem do deck.

## 10. Dados e Pareto sem misturar métricas

O snapshot usado no gráfico é de 2/12/2026. Ele separa tarifa por 1 milhão de tokens de custo por tarefa da suíte e registra versão do índice, esforço e limitações. O gráfico não transforma o índice em porcentagem de acerto nem usa o preço por token como custo de uma tarefa real do público.

A fronteira de Pareto é calculada por dominância discreta: menor custo e maior inteligência são preferíveis; é preciso melhorar estritamente pelo menos um eixo. Empate nos dois eixos não domina. O eixo de custo é logarítmico. Uma linha entre pontos orienta a leitura e não representa modelos intermediários.

Para a próxima aula, transportar o schema, as unidades e o método; consultar novamente os valores. Os arquivos históricos não tornam preços ou disponibilidade atuais.

## 11. Revisão por camadas

| Camada | Pergunta de revisão | Evidência de aprovação |
| --- | --- | --- |
| Editorial | Cada cena tem uma ideia clara? O exemplo faz sentido para este público? | Texto do palco curto e notas que completam a explicação |
| Factual | A afirmação tem fonte, data e escopo? | Registro de fonte; ilustração, relato e observação diferenciados |
| Visual | O foco está claro? Há sobreposição, corte ou tipografia pequena? | Inspeção das cenas no tamanho de apresentação |
| Interativa | Avançar, voltar, reiniciar e clicar levam ao estado certo? | Percurso real pelos estados e controles |
| Técnica | Arquivos carregam? O build inclui os ativos? Os metadados apontam para o destino certo? | Build válido, arquivos conferidos e verificação da publicação |
| Editorial final | Ordem, notas, mapa, roteiro e manual concordam? | Conferência após cada mudança de sequência |

As revisões do usuário mostram por que isso importa: ele identificou rótulos fora de órbita, linhas confusas, sobreposição, transições travadas, exemplos técnicos demais e perda de consistência no final. O próximo procedimento deve transformar essas observações em critérios, sem exigir uma bateria de testes desproporcional para cada ajuste simples.

## 12. Build, Open Graph e entrega

O build usa apenas Python padrão e copia uma lista explícita de arquivos, mais `assets/` e `research/`, para `dist/`. Alterações devem acontecer na fonte. Ao adicionar um novo módulo fora dessas pastas, conferir se ele entrou na lista do build.

A capa de compartilhamento foi gerada como raster completo. O prompt pediu 1200 × 630; o arquivo real tem **1733 × 908**. O `index.html` declara essas dimensões reais, junto com título, descrição, imagem absoluta, tipo, locale, texto alternativo, canonical e Twitter Card de imagem grande. O prompt integral está em [`image-prompts-opengraph.md`](../references/prompts-originais/image-prompts-opengraph.md).

A imagem de compartilhamento é RGB e opaca, de propósito. A exigência de transparência pertence aos objetos isolados, não a todo PNG do projeto. Conferir que HTML e imagem estão acessíveis no destino demonstra que os arquivos foram entregues; ver a miniatura em um aplicativo de compartilhamento é uma verificação diferente.

O resultado reproduzível é composto por narrativa, direção visual, inventário de ativos, interações com estado, pesquisa, capturas, critérios e versão salva. As skills do kit organizam esse trabalho para que o Claude Code encontre o procedimento certo e deixe evidências suficientes para a revisão seguinte.
