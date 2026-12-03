# Recursos para a revisão V3 do workshop

Verificação pública em **2 de dezembro de 2026**, com data conferida pela ferramenta de internet no fuso UTC−03. Fontes: documentação e páginas oficiais OpenAI. A skill `openai-docs` e seus guias foram lidos; o helper confirmou `/tmp/openai-docs-cache/codex-manual.md` como atual. Nenhuma configuração de conta foi aberta ou modificada. Este arquivo não valida a disponibilidade na conta do apresentador.

## 1. Dots: responsabilidade contínua

**Afirmação para o palco:** um dot é um agente persistente que acompanha uma responsabilidade entre conversas, usa o contexto disponível e pode delegar trabalho ao Work ou ao Codex. Ele dispõe de computador e navegador na nuvem; conectar o computador pessoal é opcional. Isso não equivale a acesso irrestrito aos apps ou à máquina. [Visão geral oficial](https://learn.chatgpt.com/docs/dots). genui{"citation":{"ref":"turn430617212view0"}}

### Entrada e criação confirmadas

1. No navegador desktop, abrir [chatgpt.com/dots](https://chatgpt.com/dots). Também há configuração no app desktop, inclusive Windows. No app móvel atualizado, procurar a aba Dot ou Dots na barra lateral. Mobile web não é suportado.
2. Seguir a introdução e definir nome e aparência.
3. Conectar apenas os plugins necessários; esta etapa pode ser pulada.
4. Dar uma responsabilidade com contexto e limites. No desktop, abrir o perfil e **Activity** para revisar tarefas delegadas.

Fontes: [Primeiros passos no Help Center](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) e [Guia de criação](https://learn.chatgpt.com/docs/dots/getting-started). genui{"citation":{"refs":["turn757588855view0","turn430617212view1"]}}

### Configuração e controle

As instruções do dot são separadas das instruções gerais do ChatGPT. É possível defini-las na conversa. Regras opcionais ficam, quando disponíveis, em **Settings > Personalization > Custom rules**, sob **Permissions**; selecionar **Add**, descrever a ação, escolher o comportamento e salvar em **Add rule**. Regras não concedem acesso a apps nem substituem salvaguardas. **Pause** interrompe a tarefa principal; tarefas delegadas em **Activity** e recorrências em **Scheduled** devem ser verificadas separadamente. [Controles do dot](https://learn.chatgpt.com/docs/dots/controls). genui{"citation":{"ref":"turn166234182view1"}}

### Disponibilidade: divergência oficial encontrada

O Help Center atualizado hoje informa Pro disponível e Plus em liberação gradual, para maiores de 18 anos em regiões suportadas, **incluindo EEA, Reino Unido e Suíça**. Business Standard/Premium depende de elegibilidade. O guia Learn ainda exclui essas três regiões para Pro/Plus. Para atualidade, priorizar o Help Center e manter a ressalva de plano/região/conta; não repetir a exclusão antiga. genui{"citation":{"refs":["turn757588855view0","turn166234182view0"]}}

Enterprise, Edu e Healthcare elegíveis têm disponibilidade geral; o acesso passa a ficar habilitado por padrão desde 18/11/2026, salvo opção administrativa contrária. Workspaces com residência de dados ou inferência nos Emirados Árabes Unidos estão excluídos. A nota de 04/11 confirma essas condições. [Notas Enterprise e Edu](https://help.openai.com/en/articles/10128477-chatgpt-enterprise-and-edu-release-notes). genui{"citation":{"ref":"turn225191419view2"}}

### Demonstração proposta — não executada

Usar um briefing fictício de **Workshop de agentes**, data **A definir**, sem dados pessoais ou serviços conectados. Pedido sugerido:

> Acompanhe a preparação deste workshop. Use somente este briefing para listar decisões e pendências. Prepare uma checklist. Não publique, não envie mensagens e não crie agendamentos nesta demonstração. Mostre o que precisa da minha decisão.

Mostrar nome/aparência, escopo do pedido e Activity. Se o recurso não estiver disponível, usar uma representação com o rótulo “Demonstração ilustrativa”. Não simular notificações recebidas como resultado real.

## 2. Apps e plugins: Canva confirmado; CapCut sem confirmação

**App** conecta um serviço e disponibiliza informações ou ações suportadas. **Plugin** reúne capacidades de um fluxo e pode incluir apps e skills; alguns contêm apenas skills. Instalar não elimina autenticação ou regras do workspace. [Apps conectados](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt). genui{"citation":{"ref":"turn225191419view4"}}

### Caminho de instalação confirmado

Abrir **Plugins**, pesquisar e abrir os detalhes, selecionar o botão **+**, conectar o serviço quando solicitado e iniciar uma nova conversa. É possível pedir o resultado diretamente ou mencionar o plugin com `@`. Alguns plugins são exclusivos do desktop; o catálogo também atende Chat e Work, enquanto a extensão IDE não suporta plugins. [Guia oficial de plugins](https://learn.chatgpt.com/docs/plugins). genui{"citation":{"refs":["turn166234182view2","turn726123340view2"]}}

### Canva

A página oficial identifica o desenvolvedor **Canva Pty Ltd.** e confirma busca, criação e edição de designs, incluindo apresentações e peças visuais a partir da conversa. O resultado pode ser continuado no editor Canva. A disponibilidade depende do plano, do plugin e das regras do workspace; não é correto prometer que todos na plateia terão o mesmo acesso. [Página oficial Canva](https://openai.com/business/plugins/canva/). genui{"citation":{"ref":"turn517709963view2"}}

Link do catálogo obtido do botão oficial, sem instalação: [Canva no diretório](https://chatgpt.com/plugins/plugin_connector_68df33b1a2d081918778431a9cfca8ba). genui{"citation":{"ref":"turn225191419view3"}}

**Demo proposta:** criar três cards do workshop com texto fictício; revisar o design e a entrega. É uma operação real no serviço caso seja executada, por isso não a chamar de “só visualização”. O Canva pode receber contexto relevante da conversa e, quando habilitadas, memórias pertinentes. [Tratamento de contexto em apps](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt). genui{"citation":{"ref":"turn225191419view4"}}

### CapCut

**Não confirmado nas fontes oficiais pesquisadas.** Buscas dirigidas em OpenAI, Help Center, Learn, Developers e no catálogo público indexado não localizaram uma página equivalente à do Canva. Resultados antigos do fórum de comunidade não constituem confirmação oficial atual e foram descartados.

No slide: “CapCut: verificar integração disponível antes da demonstração”. Não desenhar um botão de plugin instalado nem prometer edição de timeline, exportação ou publicação por um conector CapCut. Usar Computer Use em um app instalado é outra modalidade; a documentação geral não comprova compatibilidade com um fluxo específico do CapCut. Essa ausência de confirmação **não prova inexistência** do plugin em todos os catálogos ou contas.

## 3. Computer History: contexto recente, com coleta controlada

Disponível no app macOS para Pro, Business e Enterprise, desligado por padrão; Business/Enterprise requerem liberação administrativa e adesão individual. A expansão para EEA, Suíça e Reino Unido aparece no changelog de **20/08/2026**, posterior à restrição inicial de 13/08. [Changelog](https://learn.chatgpt.com/docs/changelog). genui{"citation":{"ref":"turn225191419view0"}}

**O que registra:** eventos como cliques, digitação, atalhos, troca de apps e contexto de acessibilidade, convertidos em resumos e memórias. Não inclui screenshots, áudio nem navegação privada.

**Configurar:** no macOS, abrir **Settings > Integrations > Computer history**, ativar, revisar informações e habilitar **Memories** se solicitado. Escolher os apps/sites incluídos. Não requer permissão de gravação de tela; não está disponível por chave API ou Bedrock.

**Consultar:** em **Settings > Computer history > History**, revisar a linha do tempo; **Ask about your history** inicia a consulta em linguagem natural. Há controles de pausa, exclusão e inclusão de fontes.

**Privacidade:** eventos ficam temporariamente no Mac por até 48 horas; memórias permanecem até exclusão. A sumarização processa eventos nos servidores OpenAI, sem usá-los para treinamento nem reter esses arquivos após processamento, salvo exigência legal. Contexto usado em conversas futuras segue os controles de dados. As memórias locais não são criptografadas pelo recurso. Portanto, evitar “tudo fica apenas no computador”. [Guia atual](https://learn.chatgpt.com/docs/customization/computer-history). genui{"citation":{"refs":["turn225191419view1","turn726123340view0"]}}

**Demo proposta:** preparar atividade fictícia em um app escolhido, depois perguntar onde estava a checklist do workshop. Conferir o item da timeline e sua fonte. Nunca encenar a recuperação de atividade anterior à ativação como se tivesse sido registrada. Não usar conversas reais com terceiros como material de palco.

## 4. Computer Use e o papel do TypeScript

### Uso no produto

No ChatGPT desktop, entrar em Work ou Codex; abrir **Settings > Computer use > Control > Any App** e instalar/ativar quando oferecido. Ao iniciar a tarefa, aprovar o app pretendido. O prompt pode mencionar `@Computer` ou o app. A disponibilidade e o alcance dependem dos controles apresentados e da política do workspace.

macOS usa permissões de gravação de tela e acessibilidade. Windows exige o app visível na sessão ativa e toma o controle em primeiro plano. “Any App” é o nome do controle, não garantia universal: o recurso não automatiza terminais nem o próprio ChatGPT, não autentica como administrador e não aprova permissões de segurança/privacidade. Integrações estruturadas são preferidas para operações repetíveis quando disponíveis. [Guia Computer Use](https://learn.chatgpt.com/docs/computer-use). genui{"citation":{"refs":["turn166234182view4","turn726123340view1"]}}

**Demo proposta:** abrir a página local fictícia do workshop, observar a tela, clicar em Inscrever-se e conferir se o formulário apareceu. Resultado esperado: observação, ação, retorno e nova conferência. Nenhum dado precisa sair da página.

### TypeScript: afirmação correta e fronteira técnica

A documentação pública oferece exemplos em **TypeScript** para orquestrar o loop de Computer Use: enviar o pedido ao modelo, receber chamadas, executar uma operação no runtime autorizado e devolver observações. Ela também mostra Python. Logo, TypeScript é uma linguagem possível da integração, **não requisito para o usuário do desktop nem prova de que toda a implementação interna do Codex usa TypeScript**. [Computer Use na Responses API](https://developers.openai.com/api/docs/guides/tools-computer-use). genui{"citation":{"ref":"turn757588855view4"}}

Há ainda um fluxo diferente na **Agents API**, com navegador hospedado pela OpenAI. O aplicativo cria uma sessão, acompanha eventos, trata aprovações de origem/login e verifica o resultado. Os exemplos TypeScript configuram a ferramenta `computer_use` e ambiente hospedado com desktop habilitado. Isso não concede controle automático ao desktop pessoal. [Computer Use na Agents API](https://developers.openai.com/api/docs/guides/agents-api/tools/computer-use). genui{"citation":{"ref":"turn757588855view3"}}

**Como representar no harness:** “Exemplo de orquestração em TypeScript” e “chamada → ação autorizada → observação → próxima decisão”. Não apresentar uma função `exec_js`, SDK ou sequência ilustrativa como log real da sessão do apresentador. Não mostrar raciocínio privado inventado.

## 5. Sites: criação e publicação de sites e apps

Sites permite descrever um site, aplicativo web ou jogo em ChatGPT/Codex, revisar e publicar. Pode partir de uma ideia, remix ou projeto compatível. Há recursos de dados, conexões, compartilhamento e gestão, conforme disponibilidade. [Visão geral Sites](https://learn.chatgpt.com/docs/sites). genui{"citation":{"ref":"turn517709963view0"}}

### Caminho confirmado

1. No web/desktop, mencionar `@Sites` ou pedir explicitamente um website, com público, conteúdo e comportamento.
2. Experimentar a primeira versão e pedir ajustes.
3. No web, acessar **More > sites** ou [chatgpt.com/sites](https://chatgpt.com/sites); no desktop, abrir sites.
4. Na prévia, selecionar **Edit** e descrever alterações.

Para ensaio, pedir **uma versão salva sem deployment**: a documentação afirma que todo URL de deployment Sites é de produção. CLI e IDE podem editar/testar o projeto local, mas não têm a mesma tela independente de gestão de Sites. [Criar um site](https://learn.chatgpt.com/docs/sites/creating-a-site). genui{"citation":{"ref":"turn757588855view1"}}

Publicação e público são decisões separadas. Sites novos ficam limitados ao proprietário e administradores até a mudança de acesso; opções públicas dependem da conta e do workspace. [Publicar e compartilhar](https://learn.chatgpt.com/docs/sites/publishing-and-sharing). genui{"citation":{"ref":"turn757588855view2"}}

**Comparação editorial:** se Lovable for mencionado, usar somente como referência à categoria de construir apps por descrição. Esta pesquisa não verificou o produto concorrente. Não afirmar equivalência de recursos, superioridade, economia, desempenho ou “substituição completa”. O foco demonstrável é o fluxo Sites: pedido, versão, teste, ajuste e publicação com público definido.

**Demo proposta:** “Workshop de agentes”, data “A definir”, CTA “Inscrever-se” e formulário local sem envio. Mostrar primeiro o comportamento e o critério de conclusão. A etapa de publicação só faz sentido após a conferência da versão concreta.

## Decisões de conteúdo para V3

- Dots deve aparecer como responsabilidade contínua, com entrada real e controles de acompanhamento.
- Canva pode ser identificado como plugin oficial do fornecedor; CapCut permanece a verificar.
- Computer History e Computer Use precisam de cenas distintas: contexto de atividade e ação visual são mecanismos diferentes.
- TypeScript pertence à explicação ilustrativa da orquestração, sem transformá-lo em exigência para usar a interface.
- Sites pode ser situado na categoria de criação de aplicativos por prompt, sem benchmarks ou equivalência comercial.
- Manter todos os dados do workshop fictícios e todo log reconstruído identificado como exemplo.

## Fontes de implementação e data

- [Skill/guia de produto: índice Learn](https://learn.chatgpt.com/docs)
- [Changelog consultado até 02/12/2026](https://learn.chatgpt.com/docs/changelog), incluindo entrada CLI 0.173.0 no próprio dia. genui{"citation":{"ref":"turn954496314view1"}}
- [Diretório oficial Canva](https://openai.com/business/plugins/canva/)
- [Extensões de plugins — exemplo Canva](https://developers.openai.com/plugins/build/extensions)
- [Guia API de Computer Use](https://developers.openai.com/api/docs/guides/tools-computer-use)

Para melhorar a confiabilidade da demonstração, o próximo passo é conferir **somente disponibilidade e nomes dos controles na conta e versão que serão usadas no palco**, mantendo um fallback ilustrativo para recursos não liberados. Esta pesquisa não instala, ativa, conecta nem publica recursos.
