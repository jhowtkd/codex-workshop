/* Workshop V9: 36 cenas, 60 minutos. Revisão de 03/12/2026. */
window.WORKSHOP_NOTES = [
  {
    "id": 1,
    "chapter": 1,
    "chapterTitle": "Pergunta",
    "time": "00–00:30 min",
    "title": "Codex: anatomia de um agente",
    "kicker": "Masterclass / Conteúdo",
    "summary": "Como um pedido se transforma em trabalho observável.",
    "notes": "Apresente o percurso de 60 minutos. A V9 tem 36 cenas, a citação de Matt Pocock, sua apresentação pessoal, a frase Codex como harness, modelos antes da interface e loop logo depois da arquitetura. A cena isolada de contexto foi retirada. As 17 capturas originais permanecem preservadas, mas os três estágios de prints de plugins saíram do palco para a demonstração ao vivo. O pet e o perfil do Dudu são os arquivos reais enviados por você. O bloco do Dudu usa relatos reais fornecidos pelo apresentador em 03/12/2026, com nomes de clientes e dados internos omitidos. Os demais exemplos interativos continuam didáticos. O laboratório real é uma página neutra do Workshop de agentes, com data A definir e formulário local sem envio. A coleta não incluiu teste visual do laboratório. O vídeo do DaVinci ainda será fornecido e pode ser carregado localmente na cena 24. A cena Keep It Simple fecha o bloco de ambiente, após o loop, em um minuto.",
    "reveal": "Capa; citação de Matt Pocock; apresentação pessoal; pergunta à turma.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/get-started-with-work",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 2,
    "chapter": 1,
    "chapterTitle": "Pergunta",
    "time": "00:30–01:30 min",
    "title": "A variável é o harness",
    "kicker": "Matt Pocock / AI Hero",
    "summary": "O mesmo modelo pode trabalhar de maneiras diferentes conforme a estrutura ao redor dele.",
    "notes": "Leia a frase de Matt Pocock: “the model is often not the variable — the harness is.” Tradução: muitas vezes, a variável não é o modelo — é o harness. No texto original, a observação trata de diferenças de comportamento entre produtos ou entre versões da mesma experiência. Ferramentas, instruções, permissões e gestão de contexto podem alterar o comportamento sem mudar o modelo. É a pergunta que guia a aula: o que existe ao redor do modelo para transformar um pedido em uma entrega?",
    "reveal": "Uma frase em escala grande, com destaque em “the harness is.” e tradução em português.",
    "sourceUrls": [
      "https://www.aihero.dev/ai-coding-dictionary/harness"
    ]
  },
  {
    "title": "Jhonatan Araujo",
    "summary": "Minha experiência com produto, marketing e agentes.",
    "notes": "Apresente sua atuação em desenvolvimento e pesquisa de produtos e marketing. Na segunda etapa, mostre o print original enviado nesta rodada: 38,2 bilhões de tokens totais, pico de 1,5 bilhão, tarefa mais longa de 10h54min e sequência de 75 dias. São números do registro de 02/12/2026, não um contador ao vivo. O print não informa a janela do pico. Não converter tokens em faturamento ou produtividade.",
    "reveal": "Apresentação pessoal; depois o registro de uso no Codex.",
    "sourceUrls": [
      "assets/v7/jhonatan-codex-usage.webp"
    ],
    "id": 3,
    "chapter": 1,
    "chapterTitle": "Pergunta",
    "time": "01:30–02 min"
  },
  {
    "id": 4,
    "chapter": 1,
    "chapterTitle": "Pergunta",
    "time": "02–04 min",
    "title": "Chat, LLM e agente são a mesma coisa?",
    "kicker": "Antes da definição",
    "summary": "Três nomes, três perguntas diferentes.",
    "notes": "Abra a pergunta para a turma. Cada avanço destaca um dos três termos na imagem orbital. Chat: onde você conversa? LLM: quem interpreta o pedido? Agente: o que executa a tarefa? Ouça duas respostas antes da definição. Há um único texto por estado, sem sobreposição de frases.",
    "reveal": "Chat → LLM → Agente. A imagem permanece e o foco muda.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/working-with-agents",
      "https://developers.openai.com/api/docs/guides/function-calling"
    ]
  },
  {
    "id": 5,
    "chapter": 1,
    "chapterTitle": "Pergunta",
    "time": "04–07 min",
    "title": "Chat, LLM e agente",
    "kicker": "Interface, modelo e sistema",
    "summary": "Conversar, gerar e agir são capacidades relacionadas.",
    "notes": "Chat é uma experiência de interação. LLM é o modelo que recebe contexto e produz saídas. Um agente combina modelo, instruções, ferramentas e um ciclo que observa resultados para continuar a tarefa. Esses termos não definem caixas isoladas: uma conversa pode acionar um agente, e o produto pode oferecer ferramentas em diferentes superfícies. O ponto é distinguir texto proposto, ação solicitada e mudança observada.",
    "reveal": "Definir os três termos e acompanhar o mesmo pedido até um resultado verificável.",
    "sourceUrls": [
      "https://openai.com/index/unrolling-the-codex-agent-loop/",
      "https://developers.openai.com/api/docs/guides/function-calling",
      "https://learn.chatgpt.com/docs/get-started-with-work"
    ]
  },
  {
    "id": 6,
    "chapter": 2,
    "chapterTitle": "Anatomia",
    "time": "07–10 min",
    "title": "Quem responde por qual parte?",
    "kicker": "Responsabilidades que se complementam",
    "summary": "Humano define escopo; modelo propõe; harness coordena; memória registra.",
    "notes": "Explique responsabilidades sem atribuir garantia de qualidade a uma peça isolada. Humano: define objetivo, limites e avalia. Modelo: interpreta e propõe ações. Harness: base que oferece ferramentas e coordena contexto, execução, permissões e verificação. Memória: registros recuperáveis, que só orientam o trabalho quando entram no contexto. O diagrama é didático, não uma especificação interna do Codex.",
    "reveal": "Revelar as funções e depois as relações, sem colocar o humano como componente interno.",
    "sourceUrls": [
      "https://openai.com/index/unrolling-the-codex-agent-loop/",
      "https://learn.chatgpt.com/docs/agent-approvals-security",
      "https://learn.chatgpt.com/docs/customization/memories"
    ]
  },
  {
    "id": 7,
    "chapter": 2,
    "chapterTitle": "Anatomia",
    "time": "10–14 min",
    "title": "O harness, peça por peça",
    "kicker": "O sistema em volta do modelo",
    "summary": "Contexto, instruções, ferramentas, runtime, controles e retornos.",
    "notes": "Decomponha as sete funções do harness. Cada placa pode ser selecionada e as conexões permanecem alinhadas. Use a missão concreta de preparar o convite do workshop. Explique que ferramentas fazem parte do harness, mas o harness também prepara contexto, orquestra ações e aplica controles. As saídas do painel são exemplos ilustrativos, não registros da captura real.",
    "reveal": "Montar as peças progressivamente; perguntar qual delas falta em um bloqueio concreto.",
    "sourceUrls": [
      "https://openai.com/index/unrolling-the-codex-agent-loop/",
      "https://learn.chatgpt.com/docs/agent-approvals-security",
      "https://learn.chatgpt.com/docs/integrated-terminal"
    ]
  },
  {
    "title": "Codex é um harness para os agentes do ChatGPT",
    "summary": "Uma estrutura ao redor do modelo para executar a tarefa.",
    "notes": "Use a frase como ponte entre as peças do harness e o produto que será demonstrado. A ilustração representa a estrutura que sustenta o núcleo e conecta ferramentas. O Codex harness fornece o loop e a lógica de execução das experiências Codex. A frase é uma síntese didática para esta aula, não uma definição de todas as superfícies do ChatGPT.",
    "reveal": "Uma frase, uma ilustração. Depois, veja o que acontece quando uma peça falta.",
    "sourceUrls": [
      "https://openai.com/index/unrolling-the-codex-agent-loop/"
    ],
    "id": 8,
    "chapter": 2,
    "chapterTitle": "Anatomia",
    "time": "14–15 min"
  },
  {
    "id": 9,
    "chapter": 2,
    "chapterTitle": "Anatomia",
    "time": "15–18 min",
    "title": "Quando falta uma peça",
    "kicker": "Localizar a causa antes de aumentar o sistema",
    "summary": "Uma ausência por vez deixa uma consequência visível.",
    "notes": "Há quatro estados: conjunto completo; sem contexto; sem ferramenta; sem verificação. Um clique desliga apenas a capacidade escolhida. Contexto ausente: a página tem lacunas; o agente pode perguntar, buscar ou fazer suposições. Ferramenta ausente: o resultado fica em orientação na conversa. Verificação ausente: a diferença preparada no texto do botão permanece. Não afirme que toda entrega sem revisão terá erro, nem que todo agente sem contexto inventará informações.",
    "reveal": "Quatro estados, sem combinar ausências. Os ícones da anatomia permanecem.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/agent-approvals-security",
      "https://developers.openai.com/api/docs/guides/function-calling"
    ]
  },
  {
    "id": 10,
    "chapter": 3,
    "chapterTitle": "Ambiente",
    "time": "18–20 min",
    "title": "Uma família. Quatro pontos de partida.",
    "kicker": "Escolher pela tarefa",
    "summary": "Modelo, esforço e velocidade são controles distintos.",
    "notes": "Use as quatro imagens como âncora: Lua/Luna para volume delimitado; Terra para trabalho visual; Sol como ponto de partida cotidiano; Astra para problemas complexos. São orientações de escolha, não fronteiras rígidas entre modelos. A imagem muda o foco da conversa, enquanto os critérios continuam sendo adequação, custo e resultado conferido.",
    "reveal": "Luna → Terra → Sol → Astra. Clique nos astros ou avance.",
    "sourceUrls": [
      "https://openai.com/pt-BR/index/introducing-gpt-6-2-astra-sol/",
      "https://developers.openai.com/api/docs/models/gpt-6-luna",
      "https://developers.openai.com/api/docs/models/gpt-6.1-terra"
    ]
  },
  {
    "id": 11,
    "chapter": 3,
    "chapterTitle": "Ambiente",
    "time": "20–21 min",
    "title": "Qual modelo pra qual trabalho?",
    "kicker": "Quatro tarefas, quatro pontos de partida",
    "summary": "Volume: Luna. Tela: Terra. Várias etapas: Sol. Problema difícil: Astra.",
    "notes": "Mostre as quatro tarefas e pergunte: qual vocês escolheriam para começar? Revele os modelos e explique que trocar de modelo ao longo do trabalho faz sentido: use Luna no lote e Astra só no caso que travou. Compare tempo até uma entrega aprovada, incluindo espera, conferência e retrabalho. Velocidade e esforço são ajustes diferentes. O que aparece no seletor varia por plano e workspace. O gráfico seguinte mede custo na API, não cota da assinatura do Codex.",
    "reveal": "Revele os modelos depois de ouvir a turma. Em seguida, compare as tarifas da API e as três vistas do benchmark.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/models",
      "https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex"
    ]
  },
  {
    "id": 12,
    "chapter": 3,
    "chapterTitle": "Ambiente",
    "time": "21–22 min",
    "title": "Quanto custa cada token?",
    "kicker": "Uma conta de volume, com premissas",
    "summary": "Tarifas oficiais de entrada e saída, em US$ por milhão de tokens.",
    "notes": "Tarifas consultadas em 02/12/2026, API Standard, entrada sem cache e contexto curto. OpenAI: Luna 0,10/0,50; Terra 1/5; Sol 2/10; Astra 8/40. Anthropic: Haiku 0,10/0,50; Sonnet 2/10; Opus 4/20; Fable 8/40. Esses números são por um milhão de tokens de entrada/saída. Haiku muda acima de 100 mil tokens de entrada; GPTs acima de 272 mil têm entrada x2 e saída x1,5 para a requisição inteira. Não são preços de assinatura, cotas do Codex nem custo por tarefa. A calculadora R$50 saiu do palco.",
    "reveal": "Tabela única, sem simulação de saldo.",
    "sourceUrls": [
      "https://developers.openai.com/api/docs/models/gpt-6-luna",
      "https://developers.openai.com/api/docs/models/gpt-6.1-terra",
      "https://developers.openai.com/api/docs/models/gpt-6.2-sol",
      "https://developers.openai.com/api/docs/models/gpt-6.2-astra",
      "https://platform.claude.com/docs/en/about-claude/pricing"
    ]
  },
  {
    "time": "22–25 min",
    "title": "Inteligência tem preço. Mas qual?",
    "summary": "Índice, custo por tarefa e a relação entre os dois.",
    "notes": "Snapshot Artificial Analysis Intelligence Index v5.0.2, consultado em 02/12/2026. Use as três vistas: índice de inteligência, custo por tarefa da suíte e dispersão combinada. Todas as variantes são Max; Sonnet, Opus e Fable carregam o rótulo Default Fallback. O índice é composto, não porcentagem nem garantia para todo trabalho. O custo é a média ponderada por tarefa do benchmark, incluindo os tipos de tokens usados; não é uma cotação para a tarefa do participante nem custo por tarefa bem-sucedida. Na dispersão, X é logarítmico: mais à esquerda custa menos, mais alto tem maior índice. Não derive índice por dólar. A série atual 5.0.2 não deve ser misturada aos números 5.0.1 do lançamento. Dados e fontes completas: research/model-comparison-v6.json. A linha tracejada marca a fronteira de Pareto: nenhum outro modelo do recorte tem custo menor ou igual e índice maior ou igual com melhora em pelo menos um dos dois. Na fronteira: Luna, Haiku, Terra, Sol, Astra e Fable. Sonnet é dominado por Sol e Astra; Opus por Astra. O cálculo usa pontos discretos e os números publicados. A linha apenas liga as opções, sem representar modelos intermediários. Terra permanece eficiente: Sol tem mais inteligência, mas também mais custo. Velocidade e qualidade na tarefa do participante não estão nesses eixos.",
    "reveal": "Índice; custo por tarefa; inteligência × custo com fronteira de Pareto.",
    "sourceUrls": [
      "https://artificialanalysis.ai/models/gpt-6-2-sol",
      "https://artificialanalysis.ai/models/gpt-6-2-astra",
      "https://artificialanalysis.ai/models/claude-fable-5-2",
      "https://artificialanalysis.ai/methodology/intelligence-benchmarking"
    ],
    "id": 13,
    "chapter": 3,
    "chapterTitle": "Ambiente"
  },
  {
    "id": 14,
    "chapter": 3,
    "chapterTitle": "Ambiente",
    "time": "25–28 min",
    "title": "A arquitetura na interface real",
    "kicker": "Ler a interface como evidência",
    "summary": "A interface real, uma área por vez.",
    "notes": "Percorra cinco capturas: visão geral, campo de pedido, arquivos, seletor de modelo e esforço. A visão geral registra a conversa do caso controlado; não mostra execução em andamento. A tela de arquivos é o seletor nativo do macOS aberto pelo Codex, não uma árvore de arquivos do próprio aplicativo. No seletor, Terra aparece escolhido e a lista pode rolar. O controle de esforço está em Alto; a dica de velocidade aparece, mas o modo não foi ativado. Esses estados pertencem à conta e à versão observadas na coleta. Use a tela para localizar cada função, sem apresentar a captura estática como ação ao vivo.",
    "reveal": "Visão geral → pedido → seletor de arquivos → modelos → esforço.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/app",
      "https://learn.chatgpt.com/docs/code-review",
      "https://learn.chatgpt.com/docs/computer-use",
      "https://learn.chatgpt.com/docs/image-inputs",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 15,
    "chapter": 3,
    "chapterTitle": "Ambiente",
    "time": "28–30 min",
    "title": "Uma volta no loop",
    "kicker": "A observação altera a próxima ação",
    "summary": "Uma ação produz um resultado; o resultado orienta a próxima ação.",
    "notes": "Use o convite do workshop: ler o briefing, propor a página, acionar a ferramenta, ver o resultado e comparar com o pedido. O exercício contém uma diferença preparada: o botão diz Saiba mais, mas o pedido era Inscrever-se. A revisão identifica a diferença; o agente ajusta e confere de novo. Esse é um exemplo didático, separado do caso real do rótulo de e-mail mostrado nas capturas.",
    "reveal": "Nove etapas: visão do loop, observar, decidir, executar, receber, verificar, devolver evidência, ajustar e concluir.",
    "sourceUrls": [
      "https://openai.com/index/unrolling-the-codex-agent-loop/",
      "https://developers.openai.com/api/docs/guides/function-calling"
    ]
  },
  {
    "id": 16,
    "chapter": 3,
    "chapterTitle": "Ambiente",
    "time": "30–31 min",
    "title": "Keep It Simple: mantenha isso simples",
    "kicker": "Organize o trabalho",
    "summary": "Uma frente de trabalho. Uma conversa. Comece com o Codex que você já tem.",
    "notes": "No Grok Bot, você vê colegas com nome e função. No Codex, pode organizar conversas por frente: uma pesquisa, outra prepara o material, outra revisa. Para o trabalho local que estamos mostrando, você já pode começar aqui. Dê objetivo, contexto, ferramentas e uma entrega que consiga conferir. Acrescente estrutura quando o trabalho pedir. Esta é uma analogia de organização, não uma igualdade técnica: Bot tem identidade e contexto duráveis; uma thread é uma conversa. Memória, rotinas, infraestrutura local ou na nuvem e integrações diferem. A documentação não sustenta que Codex faça tudo que Grok Bot faz nem superioridade universal de inteligência ou liberdade. As interfaces desta cena são representações didáticas, não prints dos aplicativos.",
    "reveal": "Compare a organização por Bots e por conversas. Depois, revele objetivo, contexto, ferramentas e entrega.",
    "sourceUrls": [
      "https://docs.grok.com/grok-bot/bots",
      "https://docs.grok.com/grok-bot/faq",
      "https://learn.chatgpt.com/docs/environments/modes",
      "https://learn.chatgpt.com/docs/computer-use"
    ]
  },
  {
    "time": "31–32 min",
    "title": "O Codex ganha novas capacidades",
    "summary": "Um mapa de plugins, skills e hooks antes dos detalhes.",
    "notes": "Apresente os três conceitos juntos. Plugin: pacote que pode reunir capacidades. Skill: instruções para um procedimento reutilizável. Hook: ação configurada ligada a um evento. Os conceitos se combinam, não representam três nomes para a mesma coisa. O desenho orbital é didático e não uma captura da interface. Em seguida, siga a ordem aprovada: skills, hooks, plugins.",
    "reveal": "Conjunto → Plugins → Skills → Hooks.",
    "sourceUrls": [
      "https://developers.openai.com/plugins/concepts/skills",
      "https://learn.chatgpt.com/docs/skills-and-plugins",
      "assets/captures/collection.json",
      "https://learn.chatgpt.com/docs/hooks",
      "https://learn.chatgpt.com/docs/plugins",
      "https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt"
    ],
    "id": 17,
    "chapter": 4,
    "chapterTitle": "Procedimentos"
  },
  {
    "id": 18,
    "chapter": 4,
    "chapterTitle": "Procedimentos",
    "time": "32–34 min",
    "title": "Skills: guarde um jeito de fazer",
    "kicker": "Abra, aplique, confira",
    "summary": "Reaplique esta revisão em outra página.",
    "notes": "Abra uma skill curta de revisão de interfaces e mostre três partes: quando usar, o que conferir e o que entregar. No exemplo de procedimento, peça a leitura do código, a checagem dos rótulos e o teste da tela quando houver uma superfície disponível. Na execução recebida, a análise ocorreu pelo código e a interação ficou pendente. A skill contém instruções, não executa sozinha nem amplia permissões. O briefing descreve esta tarefa; a skill guarda um jeito reutilizável de trabalhar. O resultado precisa ser conferido em cada caso, e o registro deve dizer o que não foi testado.",
    "reveal": "Abrir o procedimento → aplicar à página → conferir a evidência.",
    "sourceUrls": [
      "https://developers.openai.com/plugins/concepts/skills",
      "https://learn.chatgpt.com/docs/skills-and-plugins",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 19,
    "chapter": 4,
    "chapterTitle": "Procedimentos",
    "time": "34–35 min",
    "title": "Hooks: quando acontecer, faça",
    "kicker": "Um evento, uma ação configurada",
    "summary": "Ao iniciar a sessão, rode esta checagem.",
    "notes": "Comece pelo evento: a sessão acabou de iniciar. Mostre a regra configurada para verificar os arquivos essenciais e, depois, o retorno dessa ação. A turma deve enxergar o que disparou o comando e o que ele devolveu. Compare com a cena anterior: a skill orienta um procedimento; o hook responde a um evento configurado. O ambiente executa o comando dentro das permissões disponíveis, e ele pode falhar. Um log de início não comprova que a página funciona. Eventos e suporte a hooks variam por superfície, inclusive entre execução local e Work na nuvem. Identifique o retorno preparado como exemplo quando não houver execução real.",
    "reveal": "Mostrar o evento → disparar o comando do exemplo → ler o retorno.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/hooks",
      "https://learn.chatgpt.com/docs/plugins"
    ]
  },
  {
    "id": 20,
    "chapter": 4,
    "chapterTitle": "Procedimentos",
    "time": "35–36 min",
    "title": "Plugins: o que vem no pacote?",
    "kicker": "Abra o pacote antes de escolher",
    "summary": "Veja quais instruções e ferramentas o pacote traz.",
    "notes": "Abra o pacote conceitual e separe instruções, ferramentas e conexões. Pergunte o que faltava para fazer o trabalho. Um plugin pode trazer uma skill para orientar o uso e ferramentas para operar um serviço. Instalação, conexão de conta e autorização da ação são estados distintos. As capturas da próxima cena mostram o catálogo e Canva instalado/listado, mas não comprovam conexão de conta ou operação no editor. A configuração serve à tarefa; a coleta não precisou criar uma peça ou conectar outro serviço para registrar o que estava disponível. Use essa distinção para preparar a passagem aos exemplos de Apps.",
    "reveal": "Abrir o pacote → separar as capacidades → conferir o acesso disponível.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/plugins",
      "https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 21,
    "chapter": 5,
    "chapterTitle": "Aplicações",
    "time": "36–37:30 min",
    "title": "Apps: leve o pedido ao Canva",
    "kicker": "O mesmo workshop, dois apps",
    "summary": "Canva e Drive nos exemplos. Depois, o estado real da conta.",
    "notes": "A cena mantém as situações ilustrativas de Canva, Drive e conexão MCP. Os prints de catálogo, Canva instalado e busca CapCut saíram da sequência a pedido do apresentador, que mostrará os plugins ao vivo. Se uma integração não aparece no catálogo, pesquise a documentação oficial e solicite configurar o servidor MCP compatível, quando existir. Isso não equivale a instalar qualquer aplicativo. A distinção entre integração disponível e aplicativo controlado pela tela continua válida.",
    "reveal": "Canva; Drive; MCP. Depois, demonstração ao vivo dos plugins, se desejada.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/extend/mcp",
      "https://modelcontextprotocol.io/registry/about",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 22,
    "chapter": 5,
    "chapterTitle": "Aplicações",
    "time": "37:30–39 min",
    "title": "Computer History: onde eu parei?",
    "kicker": "Encontre a atividade e volte à fonte",
    "summary": "History ligado. Uma atividade desta demonstração já aparece.",
    "notes": "Mostre a timeline com ícones e nomes: briefing no Drive, referências no navegador, convite no Canva e notas do teaser. O histórico resume atividade autorizada e ajuda a recuperar contexto ou localizar fontes. Ele não restaura o computador. A captura real registra a configuração ligada e uma atividade neutra da demonstração; a timeline é ilustrativa. A próxima cena traz perguntas que podem usar esse contexto.",
    "reveal": "Timeline com aplicativos; contexto recuperado; retomada. Depois, captura real da configuração.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/customization/computer-history",
      "assets/captures/collection.json"
    ]
  },
  {
    "title": "Pode perguntar assim",
    "summary": "Perguntas concretas para recuperar o contexto do trabalho.",
    "notes": "Escolha uma pergunta e conecte a resposta à timeline anterior. O histórico ajuda a achar a pista e retomar o assunto. Quando é necessário conferir um conteúdo, o Codex consulta a fonte disponível. O exemplo contém encontrar uma referência, retomar depois do intervalo, resumir o que ficou pendente e reaproveitar uma rotina como skill ou automação. As respostas são ilustrativas, não consultas executadas na conta. A fonte atual pode ter mudado e precisa ser conferida.",
    "reveal": "Encontrar; Retomar; Resumir; Reaproveitar. Cada pergunta mostra a relação com a atividade e um próximo passo.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/customization/computer-history"
    ],
    "id": 23,
    "chapter": 5,
    "chapterTitle": "Aplicações",
    "time": "39–40 min"
  },
  {
    "id": 24,
    "chapter": 5,
    "chapterTitle": "Aplicações",
    "time": "40–42 min",
    "title": "Computer Use: do pedido ao DaVinci",
    "kicker": "A ação precisa mudar a tela",
    "summary": "Observar, agir no aplicativo e conferir o vídeo.",
    "notes": "A demonstração prevista usa DaVinci Resolve. O usuário ainda fornecerá um vídeo acelerado da operação. Antes da sessão, abra N nesta cena e escolha Carregar vídeo do DaVinci. O arquivo será reproduzido só nesta aba, via URL local; não é enviado a um servidor. Recarregar exige selecionar de novo. Até o vídeo chegar, a cena mostra uma representação conceitual identificada, sem fingir uma gravação real. Use três momentos: preparar a tarefa, operar o aplicativo, conferir o resultado. A disponibilidade de controle do computador depende do ambiente e das permissões; não prometa controle irrestrito de qualquer aplicativo.",
    "reveal": "Três passos do trabalho. Quando carregado, o vídeo usa controles nativos. Voltar de cena pausa a reprodução.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/computer-use",
      "https://developers.openai.com/api/docs/guides/tools-computer-use",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 25,
    "chapter": 5,
    "chapterTitle": "Aplicações",
    "time": "42–44 min",
    "title": "Sites: uma ideia vira página",
    "kicker": "Descreva, abra, teste",
    "summary": "Uma ideia vira página. A lista privada fica fora da aula.",
    "notes": "Mostre descrição, prévia didática com clique que abre o formulário e checklist interativa. Esta apresentação é um site publicado pelo Sites; as interações do slide são exemplos locais de comportamento. A captura do recurso Sites foi omitida da coleta porque a tela listava projetos de clientes. O recurso estava disponível, mas a imagem não entrou no material. Não abra a lista privada para preencher essa ausência. O laboratório recebido não foi publicado: ele é separado desta apresentação e contém um formulário já visível, com envio simulado por código. Ao final, explique a omissão em uma frase e siga a aula.",
    "reveal": "Descrição → prévia didática → checklist → indicar a captura omitida para preservar projetos privados.",
    "sourceUrls": [
      "https://openai.com/index/chatgpt-for-your-most-ambitious-work/",
      "https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites",
      "https://learn.chatgpt.com/docs/sites/creating-a-site",
      "https://learn.chatgpt.com/docs/sites/publishing-and-sharing",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 26,
    "chapter": 5,
    "chapterTitle": "Aplicações",
    "time": "44–45:30 min",
    "title": "Dots: esse é o Dudu",
    "kicker": "Workshop, referências, leituras",
    "summary": "O mesmo Dudu, com contexto, canais e contas que acompanham a rotina.",
    "notes": "Apresente o Dudu real de Jhonatan com o avatar e o perfil fornecidos. O foco é uma relação que continua: combinar o que acompanhar, retomar por dispositivos e canais compatíveis, usar mais de uma conta quando o app oferece suporte e abrir a atividade para acompanhar o andamento. Os canais podem manter conversas próprias. O perfil é uma captura, não uma execução ao vivo. Use os casos relatados nas próximas cenas para mostrar o que isso significou no dia a dia, sem prometer checagem instantânea de tudo.",
    "reveal": "Acompanhamento; portabilidade; contas do mesmo app; atividade.",
    "sourceUrls": [
      "assets/v7/dudu-original.webp",
      "assets/v7/dudu-profile.webp",
      "https://learn.chatgpt.com/docs/dots/tasks-and-memory.md",
      "https://learn.chatgpt.com/docs/dots/channels.md",
      "https://help.openai.com/en/articles/20001494-connecting-and-managing-app-accounts-in-chatgpt",
      "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
    ]
  },
  {
    "title": "Coisas que eu realmente pedi pro Dudu",
    "kicker": "Pedidos que só fazem sentido no dia a dia",
    "summary": "LEGO, jogo, vinho e uma frase lembrada pela metade.",
    "notes": "Os exemplos foram fornecidos pelo apresentador nesta conversa em 03/12/2026. Abra com o pedido de lembrar às 7h40 de perguntar à tia pelas peças de LEGO; o relato informa que o lembrete apareceu no chat. Passe pela pergunta sobre Vine Rope no Pokopia sem transformar a cena em um tutorial do jogo. No Vinocrático, a curiosidade sobre a origem do vinho levou ao roteiro do primeiro Reels. Feche com a busca entre Karpathy e Matt Pocock: a frase encontrada é a que abre esta aula. Fala sugerida: Inclusive, a frase que vocês leram no começo veio de uma pergunta que eu fiz pro Dudu sem nem lembrar direito quem tinha dito.",
    "reveal": "LEGO → Pokopia → Vinocrático → Matt Pocock. Um pedido curioso por vez.",
    "sourceUrls": [
      "research/v8-dots.md",
      "https://www.aihero.dev/ai-coding-dictionary/harness"
    ],
    "id": 27,
    "chapter": 5,
    "chapterTitle": "Aplicações",
    "time": "45:30–47 min"
  },
  {
    "title": "Pensar em voz alta também conta",
    "kicker": "Uma conversa que ajudou a continuar pensando",
    "summary": "De avatares e padrões de desejo a signo e símbolo.",
    "notes": "Relato fornecido por Jhonatan em 03/12/2026: a conversa começou com a observação de que, no meio gay, padrões de beleza já elevados encontram avatares de IA como referência de desejo. A pergunta passou a ser: se todo mundo se edita para chegar a esse padrão, como a gente se encontra de verdade? A conversa então chegou à diferença entre signo e símbolo. Não é uma afirmação estatística sobre comportamento, nem uma aula fechada de semiótica: é o percurso de uma reflexão pessoal. Fala sugerida: Eu não tava pedindo uma entrega. Eu tava pensando em voz alta. O Dudu me ajudou a dar nome pra umas coisas e a continuar nessa linha de raciocínio.",
    "reveal": "Avatares e desejo → encontro real → signo e símbolo.",
    "sourceUrls": [
      "research/v8-dots.md"
    ],
    "id": 28,
    "chapter": 5,
    "chapterTitle": "Aplicações",
    "time": "47–48 min"
  },
  {
    "title": "O que o Dudu já fez comigo na prática",
    "kicker": "Casos relatados pelo apresentador",
    "summary": "Agenda organizada, aviso seletivo e a construção desta aula.",
    "notes": "Os três casos são relatos do apresentador, fornecidos em 03/12/2026. Agenda: uma lista de nove eventos foi colocada no calendário, separando cobertura presencial, envio de material e repost; os convidados foram ajustados depois. Lembretes: a regra era avisar duas horas antes somente quando a equipe precisava estar presencialmente. Houve alerta para uma cobertura confirmada; no caso ainda sem confirmação, Dudu conferiu e não mandou outro alerta. Aula: buscou no ClickUp um caso por área, associou cada caso a um recurso do Codex e montou o roteiro no Spaces; os comentários foram incorporados no documento. Feche este bloco com a pergunta por voz: Dudu, qual era a regra que eu te dei pros lembretes e o que você fez quando a cobertura não tava confirmada? A pergunta está preparada na tela; esta revisão não executa ligações nem cria rotinas. Não abra agendas, e-mails ou nomes de clientes no telão. Fala de conclusão: Em cada caso, eu decidi o que queria delegar e até onde ele podia ir.",
    "reveal": "9 eventos → regra de alerta → esta aula → pergunta por voz.",
    "sourceUrls": [
      "research/v8-dots.md"
    ],
    "id": 29,
    "chapter": 5,
    "chapterTitle": "Aplicações",
    "time": "48–51 min"
  },
  {
    "id": 30,
    "chapter": 6,
    "chapterTitle": "Execução",
    "time": "51–52 min",
    "title": "Faça um pedido que dá para conferir",
    "kicker": "Fontes, entrega e critério",
    "summary": "Fontes, pedido e plano: o trabalho começa pelo combinado.",
    "notes": "Mostre três capturas: contexto lido por comandos, pedido pronto no campo de envio e plano em texto. A captura do pedido foi refeita depois da atualização do app e registra uma mensagem ainda não enviada; a execução original usou o mesmo texto na versão anterior. O plano é uma resposta em texto corrido, não uma lista estruturada de tarefas. O contrato da coleta pede página local, título, público, data A definir, duração, rótulos e botão Inscrever-se, sem envio real. Não exige que o CTA abra um formulário escondido. A versão recebida tem os campos visíveis e um botão de envio com confirmação simulada por código.",
    "reveal": "Contexto lido → pedido preparado → plano visível.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/prompting",
      "https://learn.chatgpt.com/docs/projects",
      "https://learn.chatgpt.com/docs/image-inputs",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 31,
    "chapter": 6,
    "chapterTitle": "Execução",
    "time": "52–53 min",
    "title": "Cadê o arquivo?",
    "kicker": "Abra o resultado da ação",
    "summary": "Comando, arquivo e revisão. O teste visual ficou pendente.",
    "notes": "Percorra a chamada de ferramenta, o diff do arquivo e a resposta com pendências. A chamada mostra a leitura dos documentos e seu retorno. O diff registra a criação de index.html e alterações em review.md; os rótulos já aparecem nessa versão inicial. Na resposta final, o agente informa que a prévia visual e a largura de 390 px não foram conferidas porque o arquivo local não abriu no navegador autorizado. A leitura do código mostra formulário visível, prevenção do envio e mensagem simulada. O formulário não foi preenchido ou enviado no teste, e o comportamento não foi observado no navegador. A entrega concreta inclui esse limite registrado.",
    "reveal": "Chamada e retorno → diff do arquivo → revisão com prévia pendente.",
    "sourceUrls": [
      "https://developers.openai.com/api/docs/guides/function-calling",
      "https://learn.chatgpt.com/docs/integrated-terminal",
      "https://learn.chatgpt.com/docs/code-review",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 32,
    "chapter": 6,
    "chapterTitle": "Execução",
    "time": "53–55 min",
    "title": "Você encontra o problema?",
    "kicker": "Olhe, corrija, confira de novo",
    "summary": "Achou pelo código. Corrigiu uma linha. Falta ver na tela.",
    "notes": "Explique que o rótulo E-mail foi removido de uma cópia preparada para ensino. Na captura 13, o Codex encontra o defeito sozinho por leitura do código, sem navegação nem avaliação visual em 390 px. Ele também aponta outros pontos, que não foram corrigidos nesta etapa. Na captura 14, a alteração acrescenta somente a linha <label for=\"email\">E-mail</label> antes do campo correspondente. O diff é +1 -0. A etapa final informa que a prévia não foi capturada. As duas versões finais recebidas já contêm a correção e são idênticas; não use uma delas como antes visual. O formulário permanece visível, com envio simulado por código. Renderização e interação continuam pendentes.",
    "reveal": "Defeito encontrado por leitura de código → rótulo corrigido em uma linha → prévia visual pendente.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/computer-use",
      "https://learn.chatgpt.com/docs/code-review",
      "https://learn.chatgpt.com/docs/browser",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 33,
    "chapter": 7,
    "chapterTitle": "Continuidade",
    "time": "55–56 min",
    "title": "Da próxima vez, comece daqui",
    "kicker": "Deixe um registro que ajuda",
    "summary": "Leia o que decidimos e diga o próximo passo.",
    "notes": "Compare a nota vaga “pronto” com o registro real em review.md. Ele separa o que foi conferido no código do que continua pendente: aparência, largura de 390 px e comportamento no navegador. Preserve também a data A definir e o motivo de não publicar o laboratório. A correção do rótulo é uma mudança verificável no código; o registro não deve transformá-la em teste visual concluído. Uma nova sessão precisa recuperar essas informações e conferir se continuam válidas. O ganho está em deixar um ponto de retomada útil: a próxima pessoa sabe o que abrir e qual teste ainda precisa realizar.",
    "reveal": "Ler o registro → separar código conferido e teste pendente → definir a retomada.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/customization/memories",
      "https://learn.chatgpt.com/docs/long-running-work",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 34,
    "chapter": 7,
    "chapterTitle": "Continuidade",
    "time": "56–58 min",
    "title": "Divida o trabalho. Junte o resultado.",
    "kicker": "Três frentes, uma entrega",
    "summary": "Cada frente faz uma parte; a revisão junta o resultado.",
    "notes": "Use a equipe de lançamento como analogia visual, mantendo os trabalhos concretos na frente: conteúdo, construção e teste. Pesquisa organiza as fontes em content.md; construção produz index.html; a checagem precisa de uma versão aberta para observar o formulário. Mostre a dependência em vez de apresentar três frentes como se tudo pudesse acontecer ao mesmo tempo. A integração reúne os achados e entrega uma página com review.md. Defina quem pode alterar cada arquivo e qual saída cada frente precisa fornecer. Mais agentes podem acrescentar coordenação e conflitos; para uma tarefa pequena, uma frente só pode ser suficiente.",
    "reveal": "Separar as frentes → mostrar de que o teste depende → juntar e revisar a entrega.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/agent-configuration/subagents",
      "https://learn.chatgpt.com/docs/long-running-work"
    ]
  },
  {
    "id": 35,
    "chapter": 7,
    "chapterTitle": "Continuidade",
    "time": "58–59 min",
    "title": "O que falta para chamar de pronto?",
    "kicker": "Abra, teste, marque as pendências",
    "summary": "Correção no código. Visual e interação ainda pendentes.",
    "notes": "Use a coleta para marcar estados concretos. Arquivo gerado e diff registrado: comprovados. Rótulo E-mail associado ao campo no código: conferido. Aparência, legibilidade em 390 px e interação no navegador: pendentes. O laboratório recebido usa formulário já visível e envio simulado; não implementa o CTA que abre formulário dos exemplos didáticos do deck. Outros pontos citados na revisão não foram corrigidos pelo patch de uma linha. A página de laboratório não foi publicada nem teve o formulário enviado durante a revisão. Pergunte o que falta para aceitar essa entrega. O fim da resposta pode registrar avanço e limite sem declarar o trabalho inteiro concluído.",
    "reveal": "Arquivo entregue → teste visual pendente → limite preservado → próximo passo claro.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/long-running-work",
      "https://learn.chatgpt.com/docs/code-review",
      "assets/captures/collection.json"
    ]
  },
  {
    "id": 36,
    "chapter": 7,
    "chapterTitle": "Continuidade",
    "time": "59–60 min",
    "title": "Qual tarefa sai da sua lista amanhã?",
    "kicker": "Escolha uma coisa para experimentar",
    "summary": "Escolha uma tarefa que você saiba conferir.",
    "notes": "Dê alguns segundos para cada pessoa escolher uma tarefa da própria rotina. Peça um pedido com entrega, fontes, alcance permitido e maneira de conferir. Acrescente quando parar ou pedir ajuda. Ouça um exemplo e ajude a trocar palavras vagas por um resultado que possa ser aberto ou observado. Retome a pergunta inicial somente para amarrar a experiência: a conversa recebe o pedido, o modelo interpreta e o agente usa ações e retornos para trabalhar. Feche com a tarefa escolhida pela turma, sem prometer que qualquer delegação termina sozinha ou que um único componente garante qualidade.",
    "reveal": "Escolher uma tarefa → escrever um pedido conferível → ouvir uma aplicação.",
    "sourceUrls": [
      "https://learn.chatgpt.com/docs/prompting",
      "https://learn.chatgpt.com/docs/working-with-agents"
    ]
  }
];
