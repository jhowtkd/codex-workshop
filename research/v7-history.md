# Computer History — revisão final

Conferido em 2 de dezembro de 2026.

## Fonte

OpenAI, **Computer History**:
https://learn.chatgpt.com/docs/customization/computer-history

Versão consultada em Markdown:
https://learn.chatgpt.com/docs/customization/computer-history.md

Trechos relevantes: “How Computer History helps”, “How Computer History works” e exemplos de perguntas.

## Uso na apresentação

O histórico resume atividade de aplicativos e sites permitidos. Ele fornece contexto recente e ajuda a localizar a fonte, que pode ser consultada diretamente. A documentação permite os quatro usos mostrados: encontrar trabalho recente, retomar após uma pausa, resumir o dia e reaproveitar um fluxo recorrente como ponto de partida para skill ou automação.

A timeline e as respostas da apresentação são **ilustrativas**, ligadas à mesma campanha fictícia. Não demonstram uma consulta executada na conta do apresentador. A cena mostra que a fonte atual precisa confirmar a informação e que uma sugestão de rotina é revisada antes de ser criada. History depende da ativação e das fontes escolhidas; não implica gravação de vídeo ou backup do computador.

## Cena adicionada

- Chave: `history_questions`.
- Título: “Pode perguntar assim”.
- 4 etapas: Encontrar, Retomar, Resumir, Reaproveitar.
- Local sugerido: logo depois de `history`.
- Exportada por `ApplicationScenesV4.slides()`; desenhada por `ApplicationScenesV4.render()`.

Perguntas em tela:

1. “Cadê aquela referência que eu abri hoje?”
2. “Antes do intervalo, onde eu tinha parado?”
3. “O que eu fiz hoje e o que ficou pendente?”
4. “Faço isso toda semana. Dá para criar uma rotina?”

## Ícones

Ícones vetoriais leves embutidos em HTML para Drive, navegador, Canva e Notas. São representações ilustrativas, acompanhadas pelos nomes dos aplicativos; não são capturas da interface oficial. Não adicionam dependências nem arquivos externos.

## Nota sugerida ao apresentador

Escolha uma pergunta e conecte a resposta à timeline anterior. Explique que o histórico ajuda a achar a pista e retomar o assunto; ao precisar conferir um conteúdo, o Codex consulta a fonte disponível. Na última etapa, mostre a possibilidade de revisar um fluxo repetido e pedir que vire uma skill ou automação.

## Verificação

- `node --check application-scenes.js`: aprovado.
- Preservados os blocos de Computer Use e Sites, inclusive o carregamento local de vídeo.
- A conferência visual da nova cena e da timeline será feita na integração pelo agente principal.
