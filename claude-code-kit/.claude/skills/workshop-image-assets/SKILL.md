---
name: workshop-image-assets
description: "Gere ou edite imagens para a apresentação com um provedor disponível, preservando referências e validando transparência real. Use para fundos, objetos recortados e capas quando a execução de geração estiver autorizada."
argument-hint: "[asset, referência e requisito de transparência]"
disable-model-invocation: true
---

# Image assets (elementos de imagem)

## Inputs (entradas)

Resolva os caminhos a partir da raiz do projeto.
Leia `briefing.md`, `design-tokens.json`, `assets-manifest.json` e a cena em `storyboard.csv`, se existirem.
Consulte `docs/IMAGENS.md`, `docs/CONECTORES.md` e os prompts de `docs/PROMPTS.md`.
Examine os arquivos de referência antes de pedir uma edição.
Use os modelos de `templates/` somente quando faltarem registros iniciais.
Trabalhe sobre `$ARGUMENTS` e preserve o asset aprovado como referência.

## Capability check (verificação de capacidade)

1. Descubra as ferramentas, APIs ou CLIs realmente disponíveis no ambiente.
2. Confirme na documentação atual quais operações e parâmetros o provedor aceita.
3. Diferencie geração nova, edição por referência e remoção de fundo.
4. Confirme suporte a alpha real e a formato que o preserve antes de pedir transparência.
5. Identifique credencial, modelo, saída e condição de cobrança sem exibir segredos.
6. Verifique a autorização existente para geração e o limite de gasto, quando definido.
7. Prossiga com o trabalho já autorizado; pergunte apenas por uma decisão ausente que bloqueie a execução.

## Generation (geração)

- Não presuma que `image_gen`, Sites ou ferramentas desta conversa existam no Claude Code.
- O caminho configurado é Magnific, em magnific.com, com GPT Image 2.5, `variant: sunburst`, PNG e transparência para peças recortadas. Se o provedor estiver ambíguo, confirmar o domínio antes de usar credenciais.
- Use `scripts/generate_magnific.py --help` e leia o script antes de executar. A variável é `MAGNIFIC_API_KEY`. Preserve o ID da tarefa e use `--resume` para continuar sem outro POST.
- `scripts/generate_image.py` é uma alternativa direta OpenAI, apenas quando a equipe a escolher. Não trocar provedor ou modelo silenciosamente.
- Não invente flags, nomes de modelos, endpoints ou suporte a parâmetros de outro provedor.
- Especifique finalidade, proporção, objeto, material, iluminação, composição e restrições.
- Para objetos recortados, peça fundo transparente e margem que preserve todas as bordas.
- Mantenha texto, números e diagramas precisos fora da imagem raster por padrão.
- Quando houver tipografia raster autorizada, confira cada palavra no resultado.
- Use referências para preservar a identidade; uma descrição textual isolada não garante consistência.
- Gere somente as variantes necessárias ao objetivo, respeitando o orçamento autorizado.
- Salve o arquivo recebido; não considere uma URL temporária como entrega persistida.

## Transparency (transparência)

Execute `scripts/check_alpha.py --help` antes de usar o verificador disponível.
Confira canal alpha e pixels transparentes; extensão `.png` sozinha não prova transparência.
Visualize o objeto sobre fundos claros e escuros para localizar halos e bordas cortadas.
Rejeite o quadriculado desenhado na imagem como substituto de alpha.
Não renomeie JPEG para PNG nem trate branco como transparência.
Se o modelo não suportar alpha, use uma etapa de recorte documentada e autorizada.
Preserve contornos, sombra útil e identidade do objeto ao remover o fundo.
Não afirme equivalência entre geração transparente nativa e recorte posterior sem registrar o método.

## Record (registro)

Atualize `assets-manifest.json` no formato existente após verificar o arquivo.
Registre prompt, referência, provedor, modelo, data, dimensões, formato e transparência conferida.
Registre custo apenas quando informado pela API ou por uma estimativa identificada como tal.
Use caminho versionado para preservar a versão aprovada e permitir comparação.
Não inclua credenciais, respostas com segredos ou dados de clientes nos registros.

## Done (conclusão)

Conclua quando o arquivo existir no projeto, estiver visualmente conferido e atender ao recorte solicitado.
Informe a entrega, o método e qualquer diferença material entre o pedido e o resultado.
Se faltar acesso ao provedor, entregue prompt e especificação prontos e descreva o bloqueio exato.
