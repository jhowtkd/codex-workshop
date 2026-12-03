# Capturas reais para a masterclass

## Estado após a coleta de 02/12/2026

17 das 23 capturas foram recebidas e incorporadas à V5. O registro atual está em [README-capturas.md](assets/captures/README-capturas.md) e [collection.json](assets/captures/collection.json). O prompt abaixo permanece como roteiro da coleta, não como lista de tarefas para repetir.

As prévias 10, 12 e 15 e a ação de Computer Use 18 não foram capturadas. Sites 19 foi omitido por mostrar projetos de clientes; uma área própria de Dots 20 não foi localizada no app observado. O caso controlado recebido já está corrigido: os dois HTML finais têm o rótulo E-mail. Não usar o arquivo atual como se fosse o estado anterior.

Este prompt prepara o material no Mac que será usado na aula. Ele não garante coleta autônoma da própria interface: **Computer Use não pode automatizar o próprio ChatGPT**. Quando a superfície não estiver exposta por uma capacidade suportada e permitida, o Codex deve orientar Jhonatan a posicionar a janela e fazer a captura manual. [Limite do produto](https://learn.chatgpt.com/docs/computer-use).

## Prompt para colar no Codex do Mac

Você vai preparar capturas reais da interface disponível neste Mac para a apresentação “Workshop de agentes”. O objetivo é mostrar a interface atual da minha conta com dados neutros e legíveis no telão.

### 1. Escopo e limite de captura

Use somente capacidades de captura suportadas e permitidas nesta sessão. **Não automatize a própria interface do ChatGPT com Computer Use. Não substitua um bloqueio por AppleScript, shell, `screencapture`, outra ferramenta ou uma rota alternativa.**

Se a captura da própria interface não estiver disponível, conduza uma coleta assistida: diga qual tela devo abrir, o que deve aparecer e o nome do arquivo. Eu posiciono a janela e uso **Shift + Command + 5**, com captura da janela ou de uma área. Aguarde o arquivo real antes de passar a tratá-lo como capturado. Explique essa etapa manual pelo limite do produto, sem prometer execução autônoma integral.

Você pode preparar os arquivos neutros, conferir as imagens que eu fornecer e organizar o manifesto. Não gere imagens da interface, não desenhe controles semelhantes e não use screenshots de outra conta como se fossem minhas.

### 2. Pasta de trabalho e dados neutros

Crie `~/Desktop/codex-workshop-capturas-v3/`, com `captures/` e `lab/`. Se ela já existir, preserve as imagens anteriores e use uma subpasta com data e hora para a nova coleta.

No laboratório, use somente:

```text
Nome: Workshop de agentes
Público: equipe interna
Data: A definir
Duração: 60 minutos
Objetivo: criar uma página de inscrição local
CTA: Inscrever-se
Campos: Nome e E-mail
Destino: arquivo local index.html
Publicação: fora do escopo desta demonstração
Envio do formulário: simulado, sem coletar dados
```

Prepare `brief.md` (briefing), `criteria.md` (critérios), `decisions.md` (decisões), `content.md` (conteúdo) e uma página local de demonstração. O formulário não envia informações. O trabalho pode usar um repositório Git local de teste para tornar o diff real e verificável. Inclua `old-draft.md` (rascunho antigo) com conteúdo fictício claramente identificado como desatualizado. `review.md` (revisão) deve receber o registro verdadeiro da conferência. Não abra projetos de clientes para preencher a interface. Nos comandos e caminhos use somente os nomes literais em inglês; as traduções entre parênteses servem apenas para explicar os arquivos.

O pedido mostrado no composer deve ser:

> Leia brief.md, criteria.md e decisions.md. Use content.md para criar a página de inscrição local, com os campos Nome e E-mail e o botão Inscrever-se. Trate old-draft.md como rascunho antigo. Abra a prévia e registre em review.md o que foi conferido e o que permanece pendente. Não publique e não envie o formulário.

Use o modelo e o esforço que estiverem disponíveis na conta. Não altere nomes de modelos, velocidades ou opções na imagem.

### 3. Preparação visual e privacidade

Antes de capturar, selecione o laboratório neutro e uma conversa de demonstração. Recolha listas de conversas e projetos que exponham outros nomes. Feche notificações e janelas alheias à aula. Prefira enquadramento nativo da área necessária.

Não inclua nomes de clientes, contatos, e-mails pessoais, históricos privados, dados financeiros, tokens ou chaves. Não abra telas de credenciais. Se a interface ainda mostrar algo privado, ajuste o enquadramento ou a organização nativa antes de capturar. Se uma captura contiver dados, descarte essa cópia de trabalho e refaça. **Não aplique blur, tarjas, geração, composição ou edição para transformar a captura em outra interface.**

Não apague conversas ou histórico para limpar a tela. Não conecte contas, instale plugins ou habilite recursos de coleta de dados apenas para completar a lista.

### 4. Tamanho e legibilidade

- Formato PNG, capturado em resolução nativa. Sem ampliar por interpolação.
- Captura geral: preferencialmente **1920 × 1080** ou uma captura Retina equivalente, como **2880 × 1620**. A proporção 16:9 é preferida, sem distorção.
- Capturas de detalhe: enquadre a região relevante com pelo menos **1200 px de largura**, se a tela permitir. Preserve a interface e contexto suficiente para reconhecer o controle.
- Amplie a interface antes da captura apenas pelos controles nativos que estiverem disponíveis. Se isso não for possível, capture uma área menor. Não invente um controle de zoom.
- O controle que será ensinado deve ocupar uma parte relevante da imagem. Evite uma janela inteira minúscula com a ação escondida num canto.
- Inspecione cada PNG a 100% e também reduzido para aproximadamente **1000 px de largura**. Nome do controle, opção selecionada e evidência principal precisam continuar legíveis.
- Não corte menus, opções selecionadas, campos ou a área que comprova o resultado. Não inclua cursores tapando rótulos.

### 5. Sequência e nomes exatos

Os nomes abaixo são destinos previstos. Um arquivo só existe no manifesto como `captured` depois de uma captura real ter sido recebida e conferida.

| ID | Arquivo em `captures/` | Tela real e foco |
| --- | --- | --- |
| `overview` | `01-codex-overview.png` | Visão geral do Codex no laboratório neutro. Mostrar a superfície, a conversa e a área de trabalho sem listas privadas. |
| `composer` | `02-composer.png` | Composer (campo de pedido), com o pedido neutro legível e controles visíveis. |
| `files` | `03-context-files.png` | Project files (arquivos do projeto), com brief.md, criteria.md, decisions.md e a página local. |
| `model-picker` | `04-model-picker.png` | Model picker (seletor de modelo) aberto, com os nomes efetivamente disponíveis. |
| `model-effort` | `04a-reasoning-effort.png` | Reasoning effort (esforço) e velocidade, se existirem nesta superfície. Não juntar menus de estados diferentes numa montagem. |
| `context` | `05-context-attached.png` | Context (contexto), mostrando referências reais a brief.md e criteria.md na conversa. |
| `request` | `06-request-composer.png` | Pedido completo pronto para envio, com fonte, entrega e limite claros. |
| `plan` | `07-plan.png` | Plan (plano) realmente produzido para esta tarefa. Mostrar o plano visível, sem pedir raciocínio interno privado. |
| `tool-call` | `08-tool-call.png` | Tool call (chamada de ferramenta) real: leitura ou escrita de um arquivo neutro. Expandir apenas o detalhe público e necessário. |
| `file-diff` | `09-file-diff.png` | File diff (alterações), mostrando a criação ou mudança real da página do workshop. |
| `preview` | `10-preview-initial.png` | Preview (prévia) da primeira página local, reconhecível e legível. |
| `review-pending` | `11-review-pending.png` | Estado verdadeiro após criar o arquivo e antes de encerrar a revisão. Não fabricar “pendente” se esse não for o estado observado. |
| `broken-preview` | `12-broken-preview.png` | Prévia do caso controlado com o campo E-mail sem rótulo, em largura de 390 px. |
| `observed-error` | `13-observed-error.png` | Observação real do problema na interface ou no registro público da tarefa, com a evidência correspondente. |
| `fix-diff` | `14-fix-diff.png` | Diff real que acrescenta o rótulo E-mail e sua associação ao campo. |
| `verified-preview` | `15-verified-preview.png` | A mesma prévia de 390 px após a correção, com o rótulo visível. |
| `apps` | `16-apps.png` | Apps / Plugins (aplicativos e extensões), mostrando o estado real de disponibilidade ou conexão. |
| `app-canva` | `16a-canva.png` | Canva somente se estiver disponível. Mostrar integração real ou editor neutro, indicando qual dos dois foi capturado. |
| `app-capcut` | `16b-capcut.png` | CapCut somente se estiver disponível. App nativo instalado não comprova integração com o Codex. Registrar essa distinção. |
| `computer-history` | `17-computer-history.png` | Computer History (histórico do computador), em configuração ou entrada neutra real, conforme disponibilidade. |
| `computer-use` | `18-computer-use.png` | Computer Use (uso do computador) operando uma superfície autorizada diferente do próprio ChatGPT, como a prévia local no navegador. |
| `sites` | `19-sites.png` | Sites, com uma prévia neutra já disponível ou a tela inicial real. Não publicar. Registrar se a superfície for o ChatGPT no navegador. |
| `dots` | `20-dots.png` | Dots, com superfície real neutra disponível. Não enviar mensagens a outras pessoas, fazer chamadas ou mostrar histórico pessoal. |

### 6. Caso controlado para a revisão

A verificação acompanha uma falha preparada para ensino, sem atribuir o defeito espontaneamente ao modelo.

Depois de guardar as capturas da primeira execução, prepare uma cópia local do exercício e remova somente o rótulo associado ao campo de e-mail. Mantenha o campo vazio, sem placeholder que esconda a ausência. Registre essa alteração como preparação do caso controlado.

Abra a cópia em uma área de prévia de 390 px de largura e capture `12-broken-preview.png`. Peça uma revisão de legibilidade e identificação dos campos. Capture a observação real em `13-observed-error.png`. Se o agente não observar o defeito, informe isso no manifesto e aponte o problema explicitamente para prosseguir, sem inventar um achado automático.

Após a correção real, capture o diff e a mesma prévia. Confira a associação entre `label` e `input` e o texto E-mail visível. A captura final comprova o estado visual. Registre separadamente o que foi inspecionado no código. Não conclua que o formulário envia dados ou que a página foi publicada.

### 7. Recursos que podem não estar disponíveis

Confirme a existência de cada recurso na conta, no plano, na versão e na superfície usados. Se um nome da lista não existir, registre o nome real que aparece ou marque indisponibilidade. Não invente menus, botões ou imagens para completar o conjunto.

**Computer History:** se estiver desligado, capture a configuração nesse estado. Não habilite coleta de atividade ou Memories sem uma instrução expressa específica. Se já estiver ligado, use uma entrada neutra da demonstração apenas se puder enquadrá-la sem expor atividade pessoal. Não substitua Computer History pelo histórico do navegador. A documentação descreve uma linha do tempo de atividade e informa que ela não contém screenshots nem grava áudio. [Fonte](https://learn.chatgpt.com/docs/customization/computer-history).

**Apps:** diferencie plugin instalado, app conectado, recurso disponível na loja e aplicativo nativo instalado. Para Canva e CapCut, indique exatamente qual situação foi observada. Ausência de integração não deve virar uma demonstração falsa.

**Computer Use:** a demonstração pode operar uma página local em uma superfície autorizada. Ela não deve tentar operar o próprio ChatGPT nem contornar controles de acesso.

**Sites e dots:** são superfícies próprias. Registre quando a imagem veio do navegador ou de outra área do ChatGPT. Se a tela segura e neutra não estiver disponível, registre a limitação e deixe a captura pendente. Não crie um novo dot, publique um site ou mude configurações de compartilhamento para produzir a imagem.

### 8. Manifesto e entrega

Crie `manifesto-capturas.json` e uma versão legível `manifesto-capturas.md`. Inclua todos os IDs previstos, mesmo quando não houver imagem. Use os estados `captured`, `available-not-captured`, `unavailable` ou `blocked`.

Para cada item, registre:

```json
{
  "id": "model-picker",
  "planned_file": "04-model-picker.png",
  "file": null,
  "status": "available-not-captured",
  "surface": null,
  "feature_name_visible": null,
  "app_version": null,
  "macos_version": null,
  "captured_at": null,
  "timezone": "America/Sao_Paulo",
  "pixel_width": null,
  "pixel_height": null,
  "ui_scale": null,
  "capture_method": null,
  "origin": "real_ui",
  "scenario": "neutral_workshop",
  "privacy_review": "not_reviewed",
  "what_is_visible": null,
  "what_is_not_proven": null,
  "unavailable_reason": null
}
```

Preencha os campos com observações reais. Use `null` quando não souber. `capture_method` deve distinguir uma captura suportada pelo produto de uma captura manual fornecida pelo usuário. Nos quatro estados do defeito, use `scenario: "controlled_defect"`.

Entregue as imagens conferidas, o manifesto e um `README.md` curto com a sequência usada e as capturas ainda faltantes. Não altere os PNGs depois de aprovados. Para integrar na apresentação, os arquivos vão para `assets/captures/` e as entradas correspondentes de `capture-manifest.js` recebem `status: "captured"`, caminho e metadados reais. Os demais estados permanecem como demonstração ao vivo ou indisponibilidade.

Ao terminar, informe quais capturas foram obtidas, quais dependem da minha ação manual e quais recursos não existem nesta sessão. Não declare o conjunto completo se faltar alguma imagem.
