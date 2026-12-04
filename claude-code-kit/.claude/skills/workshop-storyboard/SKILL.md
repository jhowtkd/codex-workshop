---
name: workshop-storyboard
description: "Estruture ou revise a narrativa de um workshop em cenas didáticas e interativas, com texto de palco, notas, fontes e critérios de aprovação separados. Use ao transformar briefing e comentários em uma apresentação ao vivo."
argument-hint: "[tema, público ou revisão solicitada]"
---

# Storyboard (roteiro visual)

## Inputs (entradas)

Resolva os caminhos a partir da raiz do projeto.
Leia `CLAUDE.md`, `briefing.md` e `storyboard.csv`, quando existirem.
Consulte também `design-tokens.json` e `assets-manifest.json` para considerar decisões e imagens existentes.
Consulte `docs/PROCESSO.md` e `docs/PROMPTS.md` para a sequência e os exemplos.
Se faltar um documento inicial, examine `templates/` e adapte o modelo pertinente.
Trate `$ARGUMENTS` como o escopo desta execução.

## Workflow (processo)

1. Identifique público, duração, objetivo de aprendizagem e contexto da apresentação.
2. Recupere decisões e cenas já aprovadas antes de propor alterações.
3. Converta o conteúdo em uma sequência com começo, desenvolvimento e aplicação.
4. Abra conceitos difíceis com uma pergunta ou uma situação reconhecível pelo público.
5. Defina uma ideia central e uma ação de apresentação para cada cena.
6. Diferencie o texto visível, as notas da fala e as fontes de apoio.
7. Especifique os estados de cada interação: início, avanço, retorno e reinício.
8. Planeje as imagens e capturas necessárias antes de pedir sua geração ou coleta.
9. Some os tempos das cenas e reserve espaço para demonstrações e perguntas.
10. Atualize a ordem, os títulos e as referências cruzadas nos arquivos existentes.

## Narrative rules (regras de narrativa)

- Escreva para uso ao vivo; não transforme a apresentação em uma página de exploração.
- Use linguagem concreta e exemplos próximos do público descrito no briefing.
- Explique termos técnicos na primeira ocorrência e preserve nomes reais de arquivos.
- Use o nome técnico em inglês e a explicação em português quando isso ajudar.
- Mantenha exemplos de clientes e dados internos fora do palco quando essa restrição existir.
- Identifique cenários demonstrativos e casos controlados sem fazê-los passar por evidência real.
- Evite instruções dirigidas ao apresentador no texto exibido à plateia.
- Planeje uma consequência visível para a ausência de cada peça importante do sistema.
- Conecte o fechamento à pergunta inicial e a uma tarefa que o público consiga conferir.

## Evidence (evidências)

Registre fatos verificáveis com fonte e data em `research/` ou no registro já utilizado.
Para preços, guarde moeda, unidade, entrada, saída, cache e hipóteses de conversão.
Para gráficos, descreva os dados disponíveis e as transformações; não invente pontos.
Quando faltar uma fonte, marque a lacuna e avance nas partes independentes.
Não atribua ao processo ferramentas, integrações ou resultados que não foram observados.

## Output (entrega)

Entregue `briefing.md` e `storyboard.csv` atualizados, respeitando o esquema existente.
Liste por cena: ideia central, texto de palco, interação, mídia, fonte e critério de aceite.
Mantenha notas e materiais auxiliares nos locais que o projeto já usa.
Registre apenas dúvidas que realmente bloqueiem uma decisão; resolva escolhas rotineiras.
Ao revisar, apresente o conjunto alterado e preserve o restante que já foi aprovado.

## Done (conclusão)

Conclua quando a narrativa couber no tempo, tiver exemplos compreensíveis e critérios conferíveis.
Informe as cenas prontas e as mídias ou fontes que ainda precisam ser fornecidas.
Não alegue que uma interação ou captura foi testada apenas porque está descrita no roteiro.
