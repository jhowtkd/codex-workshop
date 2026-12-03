# Dudu: experiências reais, pedidos curiosos e pensamento em voz alta

Revisão de 3 de dezembro de 2026 (UTC). Relatos fornecidos por Jhonatan nesta conversa. Não foram usados exemplos de clientes nem novas imagens pessoais.

## Estrutura para integração

`DotScenesV4.slides()` retorna quatro cenas nesta ordem:

| Key | Título | Contagem | Etapas |
| --- | --- | ---: | --- |
| `dots` | Dudu: um agente que acompanha | 4 | De olho; Onde você estiver; Suas contas; O que andou |
| `dot-real-cases` | O que o Dudu já fez comigo na prática | 4 | Agenda; Lembretes; Esta aula; Pergunta por voz |
| `dot-peculiar` | Coisas que eu realmente pedi pro Dudu | 4 | LEGO; Pokopia; Vinocrático; Matt Pocock |
| `dot-thinking` | Pensar em voz alta também conta | 3 | Avatares e desejo; Encontro real; Signo e símbolo |

A sequência principal pode colocar peculiar e thinking antes de real-cases para fechar o bloco com a regra dos lembretes e a pergunta por voz. `render()` aceita o intervalo `0..slide.count-1`.

## Dots: conceito preservado

Preserva pet real, perfil, portabilidade, múltiplas contas e atividade. A abertura agora usa a regra real das coberturas presenciais confirmadas, com aviso duas horas antes. A etapa de múltiplas contas mantém um exemplo didático de agendas pessoal e de trabalho. Ela não registra uma execução real.

As fontes oficiais e as condições de disponibilidade permanecem em `research/v7-dots.md`. Esta revisão não transforma os relatos do usuário em promessas universais sobre automação.

## Casos reais

### Agenda

Relato fornecido:

> Organizou minha agenda. Pegou uma lista de nove eventos, colocou no calendário e separou cobertura presencial, envio de material e repost. Depois ajustou os convidados quando pedi.

A ilustração mostra nove eventos e as três categorias, sem atribuir quantidades a cada categoria e sem inventar nomes, datas ou convidados.

### Lembretes

Relato fornecido:

> Me avisou só quando importava. Mandei avisar duas horas antes das coberturas presenciais. Recebi o lembrete de uma que estava confirmada. Na que ainda dependia de confirmação, ele conferiu e não mandou outro alerta.

A cena compara os dois resultados relatados. Não afirma que o produto verifica automaticamente toda confirmação em qualquer tarefa.

### Esta aula

Relato fornecido:

> Ajudou a construir esta aula. Buscou no ClickUp um caso por área, ligou cada caso a um recurso do Codex e montou o roteiro no Spaces. Depois incorporou os comentários direto no documento.

A visualização mostra ClickUp, o vínculo com recursos do Codex e Spaces. Não reproduz dados ou nomes do material de trabalho.

### Fechamento por voz

Pergunta exata para a cena:

> Dudu, qual era a regra que eu te dei pros lembretes e o que você fez quando a cobertura não tava confirmada?

A lâmina mostra a pergunta e o Dudu. Não inicia uma chamada nem reproduz uma resposta gravada. O apresentador conduz a conversa por voz no aplicativo.

Fala completa fornecida para as notas:

> Essa aula é um exemplo. Eu pedi casos do trabalho de cada área, o Dudu buscou no ClickUp e montou o roteiro. Aí eu fui comentando no documento até ficar do jeito que eu queria. Na agenda foi diferente: eu passei uma regra uma vez, e ele voltou na hora certa pra checar se precisava me avisar. Em cada caso, eu decidi o que queria delegar e até onde ele podia ir.

Rodapé solicitado e implementado:

> Casos reais, com nomes de clientes e dados internos omitidos.

## Pedidos peculiares

1. “Me lembra amanhã, às 7h40, de perguntar pra minha tia cadê minhas peças de LEGO.” Resultado relatado: às 7h40, o lembrete apareceu no chat.
2. “Como eu consigo Vine Rope no Pokopia?” Resultado resumido: uma dica direta, sem estragar o resto do jogo. A cena não ensina uma mecânica do jogo.
3. “Mas por que o pessoal da aldeia fez vinho?” Percurso relatado: da curiosidade sobre a origem do vinho ao roteiro do primeiro Reels do Vinocrático.
4. “É do Karpathy ou do Matt Pocock?” Resultado relatado: com dois nomes lembrados de cabeça e uma ideia, encontrou a frase original escolhida para abrir a aula.

Fechamento fornecido para as notas:

> Inclusive, a frase que vocês leram no primeiro slide veio de uma pergunta que eu fiz pro Dudu sem nem lembrar direito quem tinha dito.

Na lâmina, “a frase da abertura” evita amarrar a fala a uma numeração que mudou durante a revisão.

## Pensar em voz alta

Título: “Pensar em voz alta também conta”. Identificação: “De avatar de IA a ‘o que é um signo?’”.

Relato fornecido:

> A conversa começou com uma observação minha: no meio gay, a gente já tinha um padrão de beleza alto, e agora tem avatar de IA virando referência de desejo. Aí eu pensei: se todo mundo começa a se editar pra chegar nesse padrão, como é que a gente se encontra de verdade? Daí fomos parar na diferença entre signo e símbolo.

Fala fornecida:

> Eu não tava pedindo uma entrega. Eu tava pensando em voz alta. O Dudu me ajudou a dar nome pra umas coisas e a continuar nessa linha de raciocínio.

A sequência apresenta a observação pessoal, a pergunta sobre encontro real e a passagem para signo/símbolo. As órbitas mostram apenas temas da conversa, sem propor uma teoria causal nem definições filosóficas novas.

## Arquivos e conferência

Somente `dots-v4.js`, `dots-v4.css` e este registro foram modificados pelo agente. Não foram adicionados arquivos de imagem. As ilustrações simples dos pedidos peculiares são SVGs no HTML e não são capturas de produtos. A identidade do Dudu usa os arquivos originais já existentes.

`node --check dots-v4.js` passou. Revisão visual integrada deve percorrer os 15 estados, especialmente os títulos longos, a pergunta por voz e as órbitas filosóficas.
