# Fronteira de Pareto da comparação de modelos

Revisão de 02/12/2026. O recorte e os valores permanecem os de `model-comparison-v6.json`: Artificial Analysis Intelligence Index v5.0.2, esforço Max. Sonnet, Opus e Fable mantêm o rótulo Default Fallback. Não houve atualização ou recálculo de preços e custos nesta revisão.

## Regra usada

Minimizar o custo médio por tarefa do benchmark e maximizar a pontuação no índice. Um modelo A domina B quando A custa igual ou menos, tem índice igual ou maior e melhora estritamente pelo menos um desses dois valores. Empates em ambos os valores não dominam um ao outro.

A fronteira discreta contém todos os modelos sem outro ponto que os domine. O cálculo usa os valores publicados e arredondados do recorte. Não é uma classificação global de modelos, nem uma comparação de todas as capacidades.

| Modelo | Índice | US$ por tarefa | Situação neste recorte |
|---|---:|---:|---|
| GPT-6 Luna | 28 | 0,15 | Na fronteira |
| Claude Haiku 5.5 | 37 | 0,41 | Na fronteira |
| GPT-6.1 Terra | 51 | 0,96 | Na fronteira |
| GPT-6.2 Sol | 57 | 1,01 | Na fronteira |
| GPT-6.2 Astra | 62 | 4,00 | Na fronteira |
| Claude Sonnet 5.5 | 55 | 10,02 | Dominado por Sol e Astra |
| Claude Opus 5.5 | 59 | 10,04 | Dominado por Astra |
| Claude Fable 5.2 | 65 | 26,54 | Na fronteira |

O gráfico continua com eixo de custo em escala logarítmica. A linha tracejada liga os seis modelos eficientes em ordem de custo, e anéis brancos identificam esses pontos. Os segmentos servem como guia visual entre alternativas discretas. Não representam modelos intermediários, interpolação de qualidade, misturas ou uma curva contínua de desempenho.

Terra permanece na fronteira: Sol é mais inteligente, mas também custa mais. A fronteira de Pareto inclui esse ponto mesmo quando uma linha entre outros pontos passa acima dele. O cálculo não utiliza envoltória convexa.

## Texto visível e fala sugerida

Texto no gráfico: **Fronteira de Pareto — 6 dos 8 modelos**.

Explicação: “Nesses pontos, nenhum outro modelo do recorte melhora um eixo sem piorar o outro.”

Fala sugerida para as notas: “A linha passa pelas opções que continuam fazendo sentido quando olhamos só esses dois critérios. Para trocar uma delas por outra da linha, eu ganho inteligência e aceito mais custo, ou economizo e aceito menos inteligência. Sol e Astra, por exemplo, têm índice maior e custo menor que Sonnet neste benchmark. Isso ainda não escolhe o melhor modelo para todo trabalho: velocidade, ferramentas, preferências e qualidade em uma tarefa específica ficam fora destes eixos.”

## Apresentação e contratos

- `BenchmarkLab.mount` e suas três etapas permanecem iguais.
- Fronteira visível apenas na terceira etapa, Inteligência × custo.
- As duas primeiras etapas conservam todos os valores e suas escalas.
- Claude passa a laranja (`#f4a57d`) no gráfico, na legenda e na tabela de tarifas. A tabela também usa borda e fundo discretamente alaranjados para identificar o grupo.
- As tarifas continuam em US$ por 1 milhão de tokens. Os valores do gráfico continuam em US$ por tarefa do benchmark.

## Verificação executada

Sintaxe JavaScript válida. Verificação numérica cobriu os seis membros da fronteira atual, dominância com empate em custo, dominância com empate no índice, empate nos dois eixos, ponto eficiente abaixo da envoltória convexa e conjunto vazio. Também comparou todos os valores do módulo com o JSON original e confirmou seis anéis e dois pontos fora da fronteira no SVG.

A inspeção visual no navegador fica integrada à revisão da apresentação pelo agente principal.

## Fontes preservadas

- [Artificial Analysis, metodologia do Intelligence Index](https://artificialanalysis.ai/methodology/intelligence-benchmarking)
- [GPT-6 Luna](https://artificialanalysis.ai/models/gpt-6-luna)
- [GPT-6.1 Terra](https://artificialanalysis.ai/models/gpt-6-1-terra)
- [GPT-6.2 Sol](https://artificialanalysis.ai/models/gpt-6-2-sol)
- [GPT-6.2 Astra](https://artificialanalysis.ai/models/gpt-6-2-astra)
- [Claude Haiku 5.5](https://artificialanalysis.ai/models/claude-haiku-5-5)
- [Claude Sonnet 5.5](https://artificialanalysis.ai/models/claude-sonnet-5-5)
- [Claude Opus 5.5](https://artificialanalysis.ai/models/claude-opus-5-5)
- [Claude Fable 5.2](https://artificialanalysis.ai/models/claude-fable-5-2)
