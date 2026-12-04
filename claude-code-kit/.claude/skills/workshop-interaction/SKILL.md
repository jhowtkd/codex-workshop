---
name: workshop-interaction
description: "Implemente ou corrija cenas de apresentação HTML com revelação progressiva, teclado, retornos previsíveis e movimento didático. Use para transformar storyboard em uma experiência de apresentação ao vivo."
argument-hint: "[cena, interação ou defeito]"
---

# Interaction (interação)

## Inputs (entradas)

Resolva os caminhos a partir da raiz do projeto.
Leia `CLAUDE.md`, `briefing.md`, `storyboard.csv`, `design-tokens.json` e `assets-manifest.json`, se existirem.
Consulte `docs/PROCESSO.md`, `docs/PROMPTS.md` e a implementação atual.
Use `templates/` como ponto de partida somente quando não houver estrutura existente.
Limite a alteração a `$ARGUMENTS` e às dependências necessárias para corrigir o comportamento.

## State model (modelo de estados)

1. Identifique cena, etapa e elementos visíveis em cada estado.
2. Faça a renderização depender do estado atual, sem acumular efeitos soltos de cliques anteriores.
3. Garanta revelação acumulativa: o avanço acrescenta informação e preserva o contexto necessário.
4. Garanta reversibilidade: voltar recompõe exatamente o estado anterior.
5. Faça reiniciar limpar elementos, animações, seleção e progresso da cena.
6. Interrompa ou conclua a transição atual antes de aplicar avanços rápidos consecutivos.
7. Preserve foco e legibilidade durante as mudanças; nunca deixe dois textos concorrentes no mesmo lugar.

## Presenter controls (controles de apresentação)

- Use os atalhos e controles já definidos no projeto, preservando suas funções.
- Não capture teclas de digitação quando o foco estiver em um campo editável.
- Mantenha botões acessíveis por teclado e rótulos compreensíveis.
- Diferencie as notas do apresentador do conteúdo projetado.
- Atualize índice, mapa, número de cenas e links quando a sequência mudar.
- Faça a tela cheia funcionar sem exigir acesso indevido ao dispositivo.
- Não coloque detalhes de implementação no fluxo que o público acompanha.

## Visual implementation (implementação visual)

Reaproveite os tokens e assets aprovados; confirme que os caminhos existem.
Use SVG ou HTML para linhas, setas, órbitas, rótulos e gráficos que exigem precisão.
Posicione conectores de acordo com a geometria real dos elementos.
Use capturas reais para superfícies de produto; identifique reconstruções e simulações.
Calcule fronteira de Pareto e indicadores a partir dos dados declarados, com eixos e unidades claros.
Não substitua dados ausentes por valores plausíveis para completar um gráfico.
Respeite preferência por movimento reduzido e tamanhos de tela definidos no briefing.

## Verification (verificação)

Execute o build ou comando equivalente existente após a alteração.
Abra a prévia pela via de navegador disponível e permitida no ambiente.
Confira início, todos os avanços, retorno, reinício e mudanças rápidas na cena alterada.
Verifique cortes, sobreposições, foco, linhas e estados de carregamento.
Teste a vizinhança da cena quando a alteração afetar navegação ou ordem global.
Não rode uma bateria extensa se ela não resolver um risco concreto desta mudança.

## Output (entrega)

Entregue a interação funcional e mantenha as cenas aprovadas fora do escopo intactas.
Atualize notas e documentação afetadas para que descrevam o comportamento real.
Informe o que mudou, como foi conferido e o que ficou sem verificação direta.
Não confunda build concluído com revisão visual concluída.

## Done (conclusão)

Conclua quando a cena explicar a ideia, responder aos controles e permanecer estável ao avançar e voltar.
