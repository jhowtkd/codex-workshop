# Image workflow (Fluxo de imagens)

Verificado em **4/12/2026**. Esta é a adaptação para Claude Code. As imagens originais da aula foram produzidas pelo gerador integrado do ambiente ChatGPT/Codex; o projeto não registra um identificador de modelo de API para atribuir a elas.

## Caminho padrão: Magnific + Sunburst

O kit usa **a API Magnific com GPT Image 2.5 Sunburst**, conforme o contrato documentado do provedor. O adaptador é `scripts/generate_magnific.py`. Ele fixa `variant: sunburst`, `output_format: png` e `num_images: 1`; o fundo é transparente por padrão. `--opaque` atende fundos completos e capas de compartilhamento.

O campo de variante é necessário: o padrão remoto é Flare. O modelo é da OpenAI, mas o endpoint, a credencial e a cobrança são do Magnific. A rota Magnific documentada consultada é 2.5; não a rotulamos como 2.6 nem substituímos seu protocolo pelo SDK OpenAI. [Contrato de geração](https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5/generate).

### Preparar

Configure `MAGNIFIC_API_KEY` no ambiente conforme [CONECTORES.md](CONECTORES.md). Python 3.10+ e Pillow são suficientes:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

Use `--help` para conferir todas as flags. Estes comandos são exemplos macOS/Linux; no Windows, o Python do ambiente é `.venv\Scripts\python.exe`.

### Simular sem chave, rede ou cobrança

```bash
python3 scripts/generate_magnific.py --prompt-file prompts/orbital-transparent.txt --output assets/generated/orbital-v1.png --transparent --resolution 1k --aspect-ratio square_1_1 --quality medium --dry-run
```

### Gerar e conferir o asset

O comando seguinte faz a chamada real, quando a geração já estiver autorizada:

```bash
.venv/bin/python scripts/generate_magnific.py --prompt-file prompts/orbital-transparent.txt --output assets/generated/orbital-v1.png --transparent --resolution 1k --aspect-ratio square_1_1 --quality medium
.venv/bin/python scripts/check_alpha.py assets/generated/orbital-v1.png
```

O adaptador registra a tarefa, acompanha seu estado e baixa o PNG. A checagem básica precisa encontrar transparência e conteúdo visível. Depois, inspecione bordas e recorte sobre fundos claro e escuro. PNG ou HTTP concluído não comprovam, sozinhos, um recorte adequado.

### Manter consistência por referência

```bash
.venv/bin/python scripts/generate_magnific.py --prompt-file prompts/moon-transparent.txt --reference assets/generated/orbital-v1.png --output assets/generated/moon-v1.png --transparent --resolution 1k --aspect-ratio square_1_1 --quality medium
```

Com `--reference`, o script usa a rota de edição do Magnific. A flag aceita arquivos locais PNG, JPEG ou WebP e pode ser repetida. As referências são enviadas em base64; o adaptador não precisa publicá-las. Descreva no prompt quais propriedades preservar. Edição generativa não garante identidade pixel a pixel. [Contrato de edição](https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5-edit/edit).

### Retomar sem uma segunda geração

```bash
.venv/bin/python scripts/generate_magnific.py --resume assets/generated/orbital-v1.png.json
```

O registro de proveniência preserva o ID. Retomar consulta a tarefa e recupera a saída, sem outro POST. Se houver falha antes de receber o ID, investigar o resultado no provedor antes de decidir outra geração. Não apagar o registro para contornar a proteção de sobrescrita.

### Fundos completos e Open Graph

```bash
.venv/bin/python scripts/generate_magnific.py --prompt-file prompts/opengraph.txt --reference assets/generated/orbital-v1.png --output assets/generated/opengraph-v1.png --opaque --resolution 1k --aspect-ratio horizontal_2_1 --quality medium
```

Esse é um ponto de partida de proporção, não uma garantia de 1200 × 630. Confira as dimensões recebidas e prepare a exportação final apropriada. Com `aspect_ratio: auto`, 2k e 4k resultam em uma imagem quadrada no contrato consultado; para peça retangular, use proporção explícita.

O [guia autocontido da integração](../.claude/skills/landing-page-job/references/magnific.md) reúne endpoints, autenticação, referências, limitações e o MCP oficial como alternativa. Ao copiar apenas a skill, use os scripts dentro dela e resolva seus caminhos pelo `SKILL.md`.

## Alternativa explícita: API direta OpenAI

**As seções seguintes documentam somente essa alternativa.** Não são necessárias para usar Magnific e não são acionadas automaticamente quando falta sua credencial. Se a equipe escolher OpenAI direta, instalar também `openai>=2.0.0` no ambiente.

### 1. O que o adaptador direto faz

`scripts/generate_image.py` usa o SDK oficial OpenAI e oferece duas operações:

- Sem `--reference`: gera uma imagem nova.
- Com um ou mais `--reference`: envia os arquivos ao endpoint de edição.

O script salva PNG, registra proveniência em `<arquivo>.png.json`, preserva versões existentes e não faz repetição automática da requisição. `--dry-run` verifica a configuração sem chave, SDK, rede ou geração. A execução real importa `openai` e `Pillow`, requer `OPENAI_API_KEY` e usa uma imagem por pedido.

A documentação atual confirma `gpt-image-2.6-sunburst` e `gpt-image-2.6-flare`. O kit adota Sunburst como ponto de partida configurável; escolher Flare é uma decisão explícita de iteração. Não são os nomes internos dos modelos que escrevem o código. [Sunburst](https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst) · [Flare](https://developers.openai.com/api/docs/models/gpt-image-2.6-flare).

### 2. Comece por um asset de referência

Descreva seu papel no layout antes da aparência. Uma peça para sobrepor em vários slides tem necessidades diferentes de um fundo completo.

| Uso | Composição | Transparência |
| --- | --- | --- |
| Token orbital | Objeto inteiro, centralizado, margem de 10–14% | Necessária |
| Família Lua/Terra/Sol/Astra | Câmera, escala, luz e materiais constantes | Necessária |
| Capa espacial | Objeto de um lado, espaço negativo para título | Geralmente opaca |
| Dudu | Referência real fornecida; identidade preservada | Conforme a peça e o uso |
| Open Graph | Hierarquia legível em miniatura | Opaca |

Aprove uma peça e reutilize-a como referência. Evite gerar quatro interpretações independentes do mesmo estilo. Se o resultado está quase certo, altere um ponto por vez: espessura do anel, luz, proporção ou recorte.

### 3. Geração transparente

Prepare o ambiente conforme [CONECTORES.md](CONECTORES.md). Confira primeiro:

```bash
python3 scripts/generate_image.py --prompt-file prompts/orbital-transparent.txt --output assets/generated/orbital-v1.png --transparent --dry-run
```

**O comando seguinte faz uma chamada real à API.** Execute quando a geração estiver autorizada e a chave estiver configurada:

```bash
.venv/bin/python scripts/generate_image.py --prompt-file prompts/orbital-transparent.txt --output assets/generated/orbital-v1.png --transparent --size 1024x1024 --quality medium
```

O script envia `background="transparent"` e `output_format="png"`. Pedir transparência só no texto não substitui a configuração da operação. [Referência de geração](https://developers.openai.com/api/reference/resources/images/methods/generate).

Confira o arquivo:

```bash
.venv/bin/python scripts/check_alpha.py assets/generated/orbital-v1.png
```

### 4. Manter a mesma linguagem nas próximas peças

Depois de aprovar o token, use-o como referência de estilo para a Lua:

```bash
.venv/bin/python scripts/generate_image.py --prompt-file prompts/moon-transparent.txt --reference assets/generated/orbital-v1.png --output assets/generated/moon-v1.png --transparent --size 1024x1024 --quality medium
```

O prompt precisa explicar que a referência define materiais, iluminação e acabamento, enquanto o sujeito solicitado é outro. No script, a presença de referência seleciona `client.images.edit(...)`. A API aceita entradas reais; não invente um caminho que o processo não consegue ler. [Referência de edição](https://developers.openai.com/api/reference/python/resources/images/methods/edit).

Para Terra, Sol e Astra, reutilize o bloco de estilo dos prompts originais e substitua o sujeito. Especifique invariantes: mesmo enquadramento, escala aparente, luz principal e intensidade do verde. Não reaproveite um prompt de pet genérico quando a identidade necessária é a do Dudu real.

### 5. Remover fundo de uma imagem existente

Crie um prompt com invariantes explícitos. O arquivo `prompts/remove-background.txt` já oferece uma base. Exemplo para uma imagem fornecida:

```bash
.venv/bin/python scripts/generate_image.py --prompt-file prompts/remove-background.txt --reference assets/reference/personagem-original.webp --output assets/generated/personagem-recortado-v1.png --transparent --size 1024x1024 --quality medium
```

O caminho de referência é um exemplo: o arquivo precisa ser colocado ali pelo usuário. Esse processo é uma **edição generativa**, que pode alterar detalhes. Para capturas de interface, logotipos ou imagens cuja fidelidade precisa ser literal, preserve o original e utilize um recorte/máscara apropriado e autorizado. Não confunda preservação solicitada com garantia de igualdade pixel a pixel.

### 6. Validar transparência de verdade

O verificador é somente de leitura. Ele identifica tamanho, formato, alpha mínimo/máximo, pixels transparentes/translúcidos/opacos, área visível e se o arquivo passa na checagem básica.

| Resultado | Interpretação |
| --- | --- |
| Alpha mínimo 255 | Tudo opaco; não atende a uma peça que exige transparência |
| Alpha máximo 0 | Arquivo invisível; não é uma entrega utilizável |
| Há alpha abaixo de 255 e acima de 0 | Existe transparência e conteúdo visível; ainda falta avaliação visual |
| Só tem extensão `.png` | Não comprova transparência |
| Quadriculado pintado na imagem | Não substitui alpha |

Não exija alpha máximo 255 como condição universal. O Sol e a ilustração do harness da apresentação original têm máximo 254, com conteúdo visível e transparência válida. Também não confunda “alguns pixels translúcidos” com um recorte completo: o teste numérico é um primeiro filtro.

Inspecione o resultado sobre branco, preto e a cor real do slide. Veja bordas claras, halos, partes cortadas, vazios indevidos entre anéis, reflexos e sombras. Uma transparência tecnicamente válida pode continuar visualmente ruim. A leitura do alpha usa operações documentadas do [Pillow](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.Image.getextrema).

### 7. Fundos completos e Open Graph

Para uma capa, solicite área vazia no lado do título. Os textos do slide continuam em HTML para permanecer nítidos e editáveis. O Open Graph é uma exceção: a imagem de compartilhamento pode incorporar o título porque será exibida como um único raster.

O script valida as dimensões documentadas para a família 2.6. Uma peça quadrada de 1024 × 1024 e um fundo 1536 × 864 são pontos de partida. Para uma capa de compartilhamento próxima de 1,91:1, 1216 × 640 é uma dimensão válida para geração. O tamanho final 1200 × 630 pode ser obtido por exportação posterior apropriada; ele não deve ser enviado sem conferir as restrições do modelo.

```bash
.venv/bin/python scripts/generate_image.py --prompt-file prompts/opengraph.txt --reference assets/generated/orbital-v1.png --output assets/generated/opengraph-v1.png --size 1216x640 --quality medium
```

Sem `--transparent`, o adaptador solicita fundo opaco. Confira a ortografia do raster e declare no HTML as dimensões reais, mesmo que sejam diferentes do tamanho inicialmente planejado. [Guia de geração e tamanhos](https://developers.openai.com/api/docs/guides/image-generation).

### 8. Proveniência e custos

O JSON ao lado da imagem registra prompt, modelo, parâmetros, hash das referências, hash do arquivo, request ID quando disponível, resultado da validação e uso retornado pela API. Não insere credenciais e não inventa preço. Atualize também `assets-manifest.json` com o uso e a aprovação editorial.

O custo depende de modelo, tamanho, qualidade, prompt e referências. Uma troca de qualidade pode mudar o consumo, mesmo quando as tarifas por token são iguais. Consulte a tabela vigente e o projeto de API. Faturamento de ChatGPT e API é separado; benefícios promocionais, quando existentes, pertencem à organização correspondente. [Faturamento](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform).

O SDK é configurado com `max_retries=0`. Isso evita repetição automática, mas não é um limite financeiro. Se houver timeout, o resultado remoto pode ser incerto. O script registra esse estado e não sobrescreve a proveniência em uma nova execução no mesmo destino. Investigue o pedido antes de decidir uma nova geração. [SDK Python oficial](https://github.com/openai/openai-python#retries).

### 9. Quando considerar outro fornecedor

Se a equipe já tem uma ferramenta contratada que gera, edita e entrega alpha, pode utilizá-la com as mesmas regras de asset e manifestação de origem. Mantenha prompt, arquivo e prova de transparência como contrato do projeto; o transporte pode ser CLI, API ou MCP.

A migração exige confirmar endpoint, autenticação, modelo, limites, entrada de referências, formato final e semântica de cobrança. Não apenas trocar o nome da ferramenta no prompt. Se alpha não existir nativamente, documente a etapa de remoção de fundo e reavalie as bordas.
