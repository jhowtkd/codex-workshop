# Direção editorial e visual V3

## A abertura começa com uma pergunta

**“Quando você pede uma entrega à IA, o que precisa acontecer para ela realmente ser feita?”**

Deixar a pergunta sozinha no telão. Ouvir duas respostas antes de revelar qualquer definição. O primeiro avanço mostra o pedido neutro: “Crie a página de inscrição deste workshop”. O segundo separa três coisas que a conversa costuma misturar.

| Termo | Definição em tela | Papel visual |
| --- | --- | --- |
| Chat | Interface em que fazemos o pedido e acompanhamos o trabalho. | Superfície de entrada. Usar captura real. |
| LLM | Modelo que interpreta o contexto e produz uma resposta ou chamada de ferramenta. | Elemento distinto no diagrama. |
| Agente | Sistema que coordena decisões, ações e observações para realizar uma tarefa. | Conjunto em execução, incluindo modelo, harness e ferramentas. |

Essas categorias não são produtos concorrentes. Uma interface de chat pode dar acesso a um agente. A capacidade depende do sistema e das ferramentas disponíveis. Depois dessa distinção conceitual, apresentar Chat, Work e Codex como experiências de produto com capacidades que se sobrepõem. [Fonte oficial](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex).

## A anatomia deve esclarecer responsabilidades

Preservar a separação física das sete funções do harness e o ciclo atual. A revisão principal é editorial:

| Função | Responsabilidade que deve ficar clara |
| --- | --- |
| Instruções | Objetivo, critérios e limites fornecidos pelo humano e pelo projeto. O sistema os disponibiliza ao modelo. |
| Contexto | Estado e materiais usados na próxima chamada. Arquivos e memória são fontes possíveis, que precisam ser consultadas. |
| Orquestração | Recebe a saída do modelo, encaminha ações, atualiza o estado e conduz a próxima volta. |
| Ferramentas | Interfaces para operações concretas, como ler, editar e inspecionar. |
| Ambiente | Lugar em que as operações acontecem, com arquivos, processos e dependências. |
| Permissões | Controles aplicados à execução. O modelo não concede a si mesmo autoridade. |
| Verificação | Comparação do resultado com critérios, usando testes, observação e revisão humana conforme a tarefa. |

O modelo propõe uma chamada estruturada. O harness executa a operação disponível e acrescenta o resultado ao contexto para a próxima decisão. Verificação é uma responsabilidade do sistema e do processo, não uma afirmação de que todo produto possui um módulo separado com esse nome. Manter a legenda “Decomposição conceitual”. [Ciclo oficial do agente](https://openai.com/index/unrolling-the-codex-agent-loop/).

No layout, a pessoa fica fora da estrutura, definindo objetivo e limites. A memória alimenta o contexto. O modelo permanece visualmente distinto. O artefato produzido fica do lado da saída. Os fios devem ligar essas relações, evitando sugerir que todas as funções formam uma sequência rígida.

## O bloco “falta uma peça” precisa mostrar um contrafactual definido

Usar um caso controlado com o mesmo pedido, os mesmos arquivos e um defeito conhecido no formulário. A cada intervenção, mudar uma condição e mostrar a consequência observável.

- **Fonte ausente:** o sistema encontra uma lacuna. Mostrar a decisão de pedir a informação ou buscar uma fonte autorizada. O resultado não é necessariamente uma falha permanente.
- **Escrita indisponível:** a tarefa exige salvar um arquivo, mas a operação de escrita não está disponível. A proposta pode existir na conversa. O arquivo solicitado ainda não existe.
- **Sem inspeção da prévia:** o defeito inserido no caso controlado continua sem detecção nesta execução. Isso demonstra a lacuna de evidência, sem afirmar que toda entrega sem teste contém erro.

O efeito deve aparecer no próprio artefato: campo sem rótulo, arquivo ausente ou pendência de conteúdo. O texto explica o que mudou. A imagem mostra a consequência. Identificar o defeito como **preparado para a demonstração**, sem atribuí-lo espontaneamente ao modelo.

## Paralelismo: uma equipe preparando o mesmo evento

Pergunta para a turma: **“O que pode avançar ao mesmo tempo e o que precisa esperar?”**

Mostrar uma linha do tempo com três frentes independentes: conteúdo do convite, proposta visual e critérios de revisão. Todas recebem o mesmo briefing e deixam saídas distintas. Uma etapa de integração monta a página. A revisão da página montada depende dessa integração.

Na analogia, três pessoas preparam partes do mesmo evento. No sistema, agentes podem trabalhar em frentes separadas. O ganho depende da independência entre tarefas e do custo de coordenar e reunir as saídas. Evitar promessas numéricas de velocidade. Quando uma frente para, as outras continuam visíveis, sem fingir que a entrega final já está concluída.

## A interface real organiza a segunda metade

Captura real em grande escala, um objetivo por enquadramento e indicação da superfície de origem. O roteiro de execução acompanha a mesma página do workshop. Apps, Computer History, Computer Use, Sites e dots entram em cenas próprias, com disponibilidade confirmada na conta.

Os callouts ficam fora da imagem e podem apontar para controles visíveis. Ampliação na apresentação pode focar uma captura verdadeira. Não reconstruir controles para preencher lacunas. Quando falta captura, usar uma instrução curta de demonstração ao vivo.

Computer Use possui restrição para automatizar o próprio ChatGPT. A coleta da interface precisa usar captura suportada e permitida ou orientar Jhonatan a posicionar e capturar a janela manualmente. Nenhum mecanismo alternativo deve contornar esse limite. [Documentação de Computer Use](https://learn.chatgpt.com/docs/computer-use).
