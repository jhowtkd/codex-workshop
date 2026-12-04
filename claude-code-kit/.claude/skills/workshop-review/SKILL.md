---
name: workshop-review
description: "Revise uma apresentação interativa quanto a conteúdo, layout, evidências, capturas e navegação, preservando o que já foi aprovado. Use antes de uma entrega ou para transformar comentários do usuário em correções verificáveis."
argument-hint: "[cenas, comentários ou entrega a revisar]"
---

# Review (revisão)

## Inputs (entradas)

Resolva os caminhos a partir da raiz do projeto.
Leia `briefing.md`, `storyboard.csv`, `design-tokens.json` e `assets-manifest.json`, se existirem.
Consulte `docs/PROCESSO.md`, `docs/FONTES.md` e os comentários mais recentes do usuário.
Examine a implementação e as capturas disponíveis das cenas em `$ARGUMENTS`.
Se faltarem registros iniciais, consulte `templates/` sem inventar aprovações anteriores.

## Scope (escopo)

1. Separe cenas aprovadas, pedidos de alteração e dúvidas ainda não resolvidas.
2. Identifique o defeito observável antes de propor uma refação.
3. Preserve a direção visual e o conteúdo já aprovados fora da alteração necessária.
4. Agrupe correções por causa para resolver o problema sem espalhar remendos.
5. Use o subagente `workshop-reviewer` para uma revisão independente quando isso ajudar.
6. Informe ao subagente quais arquivos, capturas e verificações ele realmente recebeu.

## Content (conteúdo)

- Confira se o público entende os exemplos sem depender de conhecimento de desenvolvimento.
- Remova do palco instruções dirigidas ao apresentador e textos de planejamento.
- Confira a ordem narrativa e a separação entre chat, modelo, agente e ferramentas.
- Preserve o inglês dos nomes técnicos com tradução explicativa quando necessário.
- Verifique fatos, unidades, datas, preços e hipóteses de conversão nas fontes registradas.
- Confira o cálculo do gráfico; não infira uma fronteira de Pareto apenas pela aparência.
- Diferencie exemplo demonstrativo, captura real, hipótese e dado medido.
- Não acrescente casos de clientes ou dados internos para tornar a revisão mais concreta.

## Visual and behavior (visual e comportamento)

Inspecione hierarquia, contraste, alinhamento, sobreposição e recorte de imagens.
Confira títulos, rótulos, conectores e legendas em todos os estados alterados.
Verifique se a revelação é acumulativa e o retorno recompõe o estado anterior.
Teste avanço rápido, reinício, teclado e tela cheia quando fizerem parte da experiência.
Confira se notas, mapa, sequência e número de cenas correspondem à implementação.
Use navegador ou capturas para conclusões visuais; leitura do código não substitui essa evidência.
Marque como não verificado aquilo que depender de uma superfície indisponível.

## Assets and sharing (imagens e compartilhamento)

Confira existência, identidade visual e dimensões dos assets usados.
Para transparência, confirme alpha e aparência em fundos claros e escuros.
Para interface, use captura real autorizada ou identifique explicitamente a reconstrução.
Para Open Graph, confira metadados no HTML inicial e URL absoluta da imagem.
Não diga que a prévia foi testada em uma rede social sem observar esse resultado.

## Output (entrega)

Liste cada achado com cena, evidência, impacto e correção recomendada.
Separe bloqueadores de apresentação de refinamentos opcionais.
Se a correção estiver autorizada, aplique-a e confira o comportamento afetado.
Se o pedido for apenas revisão, entregue os achados sem modificar arquivos.
Registre verificações feitas e limitações materiais, sem criar uma lista de riscos hipotéticos.

## Done (conclusão)

Conclua quando os pedidos do escopo estiverem resolvidos ou documentados com um bloqueio concreto.
