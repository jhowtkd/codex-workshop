# Comparação de preços de modelos para a V3

**Conferência:** 02/12/2026, fuso America/Sao_Paulo. **Escopo dos cálculos:** API direta, texto, Standard global, prompts curtos, sem cache no cenário principal. A comparação não mede qualidade, tempo nem tarefas concluídas.

## 1. Orçamento e câmbio datado

**R$50,00 ÷ R$5,5686/US$ = US$8,97891750** antes de tributos, spread e taxas. A referência é a **PTAX venda do BCB de 01/12/2026**, registro retornado `2026-12-01 13:08:23.32688`. Não é cotação intradiária de 02/12 nem a taxa de um cartão.

A leitura HTTPS direta com Python recebeu HTTP 200 em duas fontes oficiais e retornou o mesmo valor. A ferramenta de busca não conseguiu abrir essas APIs.

- [BCB PTAX, dia 01/12/2026](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoDolarDia(dataCotacao=@dataCotacao)?@dataCotacao='12-01-2026'&$top=100&$format=json): `cotacaoCompra=5.56800`, `cotacaoVenda=5.56860`.
- [BCB SGS 1, dia 01/12/2026](https://api.bcb.gov.br/dados/serie/bcdata.sgs.1/dados?formato=json&dataInicial=01/12/2026&dataFinal=01/12/2026): `data=01/12/2026`, `valor=5.5686`.

## 2. Modelos atuais e tarifas de API

Os catálogos oficiais confirmam GPT-6 Luna, GPT-6.1 Terra e GPT-6.2 Sol/Astra. A linha Claude atual destacada pela Anthropic é Haiku 5.5, Sonnet 5.5, Opus 5.5 e Fable 5.2. Fable 5.2 foi lançado em 09/11/2026. Isso não implica disponibilidade de Claude dentro do seletor do Codex. [Catálogo OpenAI](https://developers.openai.com/api/docs/models), [catálogo Claude](https://platform.claude.com/docs/en/models/overview), [Fable](https://platform.claude.com/docs/en/models/fable-5-2/overview).

Valores em **US$ por 1 milhão de tokens**. Entrada sem cache e saída faturável.

| Modelo | Entrada | Saída | Leitura de cache | Escrita de cache curta | Escrita de cache longa |
| --- | ---: | ---: | ---: | ---: | ---: |
| [GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna) | 0,10 | 0,50 | 0,01 | 0,125 (30m) | 0,25 (12h) |
| [GPT-6.1 Terra](https://developers.openai.com/api/docs/models/gpt-6.1-terra) | 1,00 | 5,00 | 0,05 | 1,250 (30m) | 2,50 (12h) |
| [GPT-6.2 Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol) | 2,00 | 10,00 | 0,10 | 2,500 (30m) | 5,00 (12h) |
| [GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) | 8,00 | 40,00 | 0,40 | 10,000 (30m) | 20,00 (12h) |
| [Claude Haiku 5.5](https://platform.claude.com/docs/en/models/haiku-5-5/overview) | 0,10 | 0,50 | 0,01 | 0,125 (5m) | 0,20 (1h) |
| [Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) | 2,00 | 10,00 | 0,10 | 2,500 (5m) | 4,00 (1h) |
| [Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/overview) | 4,00 | 20,00 | 0,20 | 5,000 (5m) | 8,00 (1h) |
| [Claude Fable 5.2](https://platform.claude.com/docs/en/models/fable-5-2/overview) | 8,00 | 40,00 | 0,20 | 10,000 (5m) | 16,00 (1h) |

Tabelas confrontadas com [preços OpenAI](https://developers.openai.com/api/docs/pricing), [preços Claude Platform](https://platform.claude.com/docs/en/about-claude/pricing) e [página comercial Claude](https://claude.com/pricing). As retenções de cache diferem entre fornecedores. A primeira escrita e a reutilização posterior têm tarifas diferentes.

**Condição importante do Haiku 5.5:** as tarifas pequenas valem para prompts de até 100 mil tokens. Acima disso, a requisição inteira usa US$0,50 de entrada e US$2,50 de saída por milhão, com leitura de cache a US$0,05. Todos os blocos abaixo usam apenas 10 mil tokens de entrada. [Fonte](https://platform.claude.com/docs/en/models/haiku-5-5/overview).

Luna e Terra aplicam aumentos de tarifa acima de 272 mil tokens de entrada. A tabela usa o regime de contexto curto. Os volumes agregados abaixo são distribuídos entre requisições curtas, nunca um único prompt desse tamanho.

## 3. Cenário misto principal: 10 mil de entrada + 2 mil de saída

Cada **bloco aritmético** contém 10.000 tokens de entrada sem cache e 2.000 tokens de saída faturável. A razão é 5:1. O termo bloco não significa uma landing, um relatório, uma conversa ou uma tarefa real.

```text
B_USD = 50 / 5,5686
C_bloco_USD = (10.000 × preço_entrada + 2.000 × preço_saída) / 1.000.000
N_blocos_completos = piso(B_USD / C_bloco_USD)
```

| Modelo | Custo por bloco em US$ | Custo por bloco em R$ | Blocos completos com R$50 | Entrada agregada | Saída agregada |
| --- | ---: | ---: | ---: | ---: | ---: |
| GPT-6 Luna | 0,002 | 0,01114 | 4.489 | 44.890.000 | 8.978.000 |
| GPT-6.1 Terra | 0,020 | 0,11137 | 448 | 4.480.000 | 896.000 |
| GPT-6.2 Sol | 0,040 | 0,22274 | 224 | 2.240.000 | 448.000 |
| GPT-6.2 Astra | 0,160 | 0,89098 | 56 | 560.000 | 112.000 |
| Claude Haiku 5.5 | 0,002 | 0,01114 | 4.489 | 44.890.000 | 8.978.000 |
| Claude Sonnet 5.5 | 0,040 | 0,22274 | 224 | 2.240.000 | 448.000 |
| Claude Opus 5.5 | 0,080 | 0,44549 | 112 | 1.120.000 | 224.000 |
| Claude Fable 5.2 | 0,160 | 0,89098 | 56 | 560.000 | 112.000 |

O mesmo preço produz o mesmo resultado aritmético. Isso **não estabelece equivalência de qualidade, rapidez ou confiabilidade**. Os tokenizadores também podem contar o mesmo texto de maneiras diferentes.

### Volumes teóricos, para uma visualização contínua

| Modelo | Só entrada: limite teórico | Só saída: limite teórico | Total misto 5:1: limite teórico |
| --- | ---: | ---: | ---: |
| GPT-6 Luna | 89,789 milhões | 17,958 milhões | 53,874 milhões |
| GPT-6.1 Terra | 8,979 milhões | 1,796 milhões | 5,387 milhões |
| GPT-6.2 Sol | 4,489 milhões | 0,898 milhões | 2,694 milhões |
| GPT-6.2 Astra | 1,122 milhões | 0,224 milhões | 0,673 milhões |
| Claude Haiku 5.5 | 89,789 milhões | 17,958 milhões | 53,874 milhões |
| Claude Sonnet 5.5 | 4,489 milhões | 0,898 milhões | 2,694 milhões |
| Claude Opus 5.5 | 2,245 milhões | 0,449 milhões | 1,347 milhões |
| Claude Fable 5.2 | 1,122 milhões | 0,224 milhões | 0,673 milhões |

As colunas só entrada e só saída são limites separados, não quantidades simultaneamente compráveis. Saída faturável não é apenas texto visível. Na OpenAI, tokens de raciocínio são cobrados como saída. [Fonte](https://developers.openai.com/api/docs/guides/reasoning).

## 4. Cache e velocidade

O JSON inclui um cenário adicional com 8 mil tokens de entrada já em cache, 2 mil novos e 2 mil de saída. Ele exclui a criação inicial do cache e serve somente para explicar uma reutilização com cache aquecido. Não use esse número como custo completo de uma tarefa isolada.

| Modo de API | Tarifa verificada | Limite de interpretação |
| --- | --- | --- |
| OpenAI Fast | 2× Standard nos quatro modelos | Não equivale a 2× mais tarefas por minuto. |
| OpenAI Ultrafast, Sol/Astra 6.2 | 3× até 28/02/2027; 6× a partir de 01/03/2027, horário do Pacífico | Promoção de tarifa de API, separada do consumo do plano. |
| Claude Fast, Opus 5.5/Fable 5.2 | 2× Standard | Anthropic anuncia até 2,5× no throughput de saída; não foi medido neste trabalho. |
| Batch elegível, ambos | 50% de desconto em entrada e saída | Processamento assíncrono, não a interação padrão ao vivo. |


Não foi verificada tarifa Fast de Haiku 5.5 ou Sonnet 5.5. Fontes: [OpenAI API](https://developers.openai.com/api/docs/pricing), [Claude Fast e Batch](https://platform.claude.com/docs/en/about-claude/pricing).

## 5. Aplicativo, créditos e API são bases distintas

| Base de uso | O que significa | O que este cálculo permite |
| --- | --- | --- |
| Cota incluída no plano | Limites da assinatura, afetados pela tarefa, contexto e modelo | Não converter R$50 em mensagens ou tokens de assinatura. |
| Créditos do aplicativo | Unidade de cobrança com condições de compra e descontos | Mostrar a tabela de créditos, sem inventar câmbio para US$. |
| API direta | Cobrança pelas categorias de tokens e serviços usados | Aplicar as tarifas em US$/milhão ao cenário definido. |


Tarifas **Codex em créditos por 1 milhão de tokens, Standard**, para referência separada:

| Modelo | Entrada | Cache lido | Saída |
| --- | ---: | ---: | ---: |
| GPT-6 Luna | 2,50 | 0,25 | 12,50 |
| GPT-6.1 Terra | 25,00 | 1,25 | 125,00 |
| GPT-6.2 Sol | 50,00 | 2,50 | 250,00 |
| GPT-6.2 Astra | 200,00 | 10,00 | 1.000,00 |

Não foi usada nenhuma conversão de crédito para dólar. A documentação informa que preço de compra e descontos dependem do plano ou acordo; a cobrança em créditos do Codex não adiciona uma tarifa separada de escrita de cache. API-key usage segue a tabela de API. [Fonte oficial](https://learn.chatgpt.com/docs/pricing). A página do [Claude](https://claude.com/pricing) também distingue planos de aplicativo e tarifas de API.

## 6. Texto pronto para a apresentação

> R$50 em tokens de API. Cada bloco tem 10 mil tokens de entrada e 2 mil de saída. Standard, sem cache. PTAX venda BCB de 01/12/2026: R$5,5686 por dólar. É um cálculo de volume, não uma medida de qualidade ou de tarefas concluídas.

**Leitura recomendada:** compare primeiro o preço de entrada e saída; depois mostre quantos blocos cabem no orçamento. Evite dizer “faz 4.489 tarefas” ou “é 80 vezes melhor”. Avaliar um modelo exige medir as entregas que interessam, seus erros e o esforço de conferência.

## 7. Limites e incertezas

- A conta exclui IOF, spread de cartão, tributos, taxas e custos de ferramentas, runtime, busca, imagens e armazenamento.
- Não foram consultadas contas, elegibilidade, limites de taxa ou descontos negociados.
- Prompts longos, cache, raciocínio, repetição de contexto e modos acelerados mudam o custo real.
- O número de tokens de um trabalho real depende do harness e de quantas iterações ele exige.
- A cotação é oficial e datada, mas não é uma taxa de conversão comercial garantida.
- Preços e disponibilidade podem mudar depois de 02/12/2026.

## 8. Reproduzir o cálculo em Python

```python
from decimal import Decimal
budget_brl = Decimal("50")
brl_per_usd = Decimal("5.5686")
budget_usd = budget_brl / brl_per_usd

# Exemplo de tarifa de GPT-6.2 Sol, API Standard, sem cache.
input_rate = Decimal("2")
output_rate = Decimal("10")
unit_cost = (10000 * input_rate + 2000 * output_rate) / 1000000
whole_units = int(budget_usd / unit_cost)
print(budget_usd, unit_cost, whole_units)
# US$8.9789175..., US$0.04 por bloco, 224 blocos completos.
```

O arquivo `pricing-v3.json` contém as mesmas fórmulas, resultados detalhados, respostas oficiais de câmbio, tarifas de cache e velocidade e o mapa de referências recuperadas.

