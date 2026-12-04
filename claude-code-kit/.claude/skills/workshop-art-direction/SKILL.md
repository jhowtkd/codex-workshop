---
name: workshop-art-direction
description: "Converta referências e briefing em um sistema visual consistente para uma apresentação interativa. Use para definir tokens, composições, estilo de ilustração, hierarquia, movimento e correções de layout."
argument-hint: "[referência, cena ou problema visual]"
---

# Art direction (direção de arte)

## Inputs (entradas)

Resolva os caminhos a partir da raiz do projeto.
Leia `briefing.md`, `storyboard.csv`, `design-tokens.json` e `assets-manifest.json`, se existirem.
Consulte as imagens de referência e as cenas aprovadas, não apenas suas descrições.
Use `docs/PROCESSO.md`, `docs/IMAGENS.md` e os modelos em `templates/` quando necessário.
Trabalhe sobre `$ARGUMENTS`, preservando decisões aprovadas fora desse escopo.

## Direction (direção)

1. Extraia das referências composição, contraste, escala, materiais e comportamento.
2. Distinga características reutilizáveis de elementos exclusivos da referência.
3. Defina uma regra visual curta que funcione da abertura ao fechamento.
4. Registre cores, tipografia, espaçamento, bordas e movimento em `design-tokens.json`.
5. Escolha uma família de ilustrações com luz, textura, perspectiva e acabamento coerentes.
6. Separe plano de fundo, objeto recortado, texto e elementos de interface em camadas.
7. Reserve áreas limpas para o texto antes de posicionar a imagem principal.
8. Faça primeiro uma cena representativa; expanda o padrão após conferir o resultado.

## Layout (composição)

- Projete para a tela e a distância de leitura previstas no briefing.
- Use o contraste e o tamanho para indicar a ordem de leitura, sem encher tudo de cartões.
- Mantenha títulos, indicadores e controles em posições consistentes.
- Dê à imagem uma função: explicar, orientar atenção ou representar uma ideia.
- Mantenha diagramas precisos e seus rótulos em HTML, SVG ou outro formato determinístico.
- Evite texto dentro do raster quando precisar editar, traduzir ou animar separadamente.
- Para preços e benchmarks, priorize eixos, unidades, legenda e fonte legíveis.
- Use capturas reais para explicar a interface de um produto.
- Se houver reconstrução HTML, identifique-a como representação; não simule uma captura autêntica.
- Confirme alinhamento de conectores, órbitas e rótulos em todos os estados.

## Motion (movimento)

Defina o que muda a cada avanço e qual informação continua visível.
Use movimento para explicar relações; evite animação decorativa que atrase a fala.
Garanta estados estáveis antes e depois da transição.
Planeje retorno e reinício sem sobreposição de texto ou elementos residuais.
Respeite `prefers-reduced-motion` e preserve a compreensão com animações reduzidas.

## Asset brief (briefing de imagens)

Para cada asset, registre finalidade, proporção, recorte, referência e transparência necessária.
Use identificadores e caminhos consistentes no `assets-manifest.json` existente.
Não gere novamente um elemento aprovado se uma mudança de composição resolver a revisão.
Prepare os prompts para `/workshop-image-assets`; geração paga permanece explícita.

## Output (entrega)

Atualize os tokens e descreva as composições das cenas alteradas.
Liste os assets reaproveitados, os novos e as referências usadas.
Inclua uma versão estável da cena representativa e os pontos de revisão visual.
Mantenha nomes técnicos em inglês e explicações em português onde forem necessárias.

## Done (conclusão)

Conclua após conferir hierarquia, contraste, alinhamento e consistência com as cenas aprovadas.
Reporte limitações de visualização quando só tiver código e nenhum navegador ou captura.
