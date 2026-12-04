# Magnific + Sunburst (Imagens pela API)

Configuração documental conferida em **4/12/2026**. O provedor confirmado para esta integração é **Magnific, em magnific.com**.

## Contrato configurado

| Item | Valor |
| --- | --- |
| Provedor | Magnific |
| Autenticação | Variável local `MAGNIFIC_API_KEY`, enviada como `x-magnific-api-key` |
| Família documentada | GPT Image 2.5, da OpenAI |
| Variante | `sunburst`, explicitamente selecionada |
| Arquivo | PNG |
| Fundo dos assets recortados | Transparente |
| Quantidade por execução | Uma imagem |
| Resultado | Tarefa assíncrona; consultar pelo ID e baixar o arquivo concluído |

O endpoint documentado é `https://api.magnific.com/v1/ai/text-to-image/gpt-image-2-5`. Com referências, usar `/v1/ai/text-to-image/gpt-image-2-5-edit`. As respostas têm `data.task_id`, `data.status` e, na conclusão, URLs em `data.generated`. Não são respostas `b64_json` da API direta OpenAI.

A seleção precisa conter:

```json
{
  "variant": "sunburst",
  "output_format": "png",
  "background": "transparent",
  "num_images": 1
}
```

Omitir `variant` seleciona Flare no contrato consultado. Não enviar `gpt-image-2.6-sunburst` como se fosse um identificador Magnific. Não inventar uma rota 2.6 a partir do nome comercial; este adaptador identifica a versão 2.5 que efetivamente chama. Se outra versão for obrigatória, conferir seu contrato antes de mudar o código.

## Preparação no Claude Code

O adaptador é `scripts/generate_magnific.py`, dentro desta skill. Resolver o caminho a partir de `${CLAUDE_SKILL_DIR}` no `SKILL.md`; não presumir que essa expressão seja uma variável exportada no terminal.

Python 3.10 ou mais recente e Pillow são suficientes para o caminho Magnific. Instalar o `requirements.txt` da skill no ambiente virtual do projeto. Não é necessário um SDK OpenAI nem uma chave OpenAI para esse caminho.

Configurar `MAGNIFIC_API_KEY` no ambiente do processo que executa Claude Code. A variável é uma convenção deste adaptador; o cabeçalho oficial é `x-magnific-api-key`. Não colocar a chave no prompt, no frontend, nos arquivos versionados ou em flags visíveis do comando. O modelo de variáveis em `templates/env.example` é apenas um inventário e não é carregado automaticamente.

Em zsh no Mac, a chave pode ser inserida sem digitá-la no histórico do comando:

```zsh
read -s 'MAGNIFIC_API_KEY?Chave da API Magnific: '
export MAGNIFIC_API_KEY
claude
```

Usar o mecanismo equivalente do ambiente da equipe em outros sistemas. O kit não cria uma chave, instala o Claude Code nem autentica uma conta automaticamente.

## Percurso dentro do job

1. Definir o papel de cada asset, sua proporção, referência visual e necessidade de alpha.
2. Preparar os prompts no projeto de destino, mantendo textos e diagramas precisos em HTML/SVG.
3. Rodar `--dry-run` para conferir parâmetros e arquivos, sem rede ou cobrança.
4. Com geração autorizada e credencial disponível, executar a geração. O adaptador fixa Sunburst e PNG; transparência é o padrão.
5. Acompanhar a tarefa pelo mesmo ID. Em uma interrupção com ID registrado, usar `--resume` em vez de gerar novamente.
6. Baixar e conferir o PNG, validar alpha e olhar as bordas em fundos claro e escuro.
7. Integrar a peça à página, registrar dimensões e origem, e conferir o resultado no navegador.

As flags completas estão em `--help`. Exemplo depois de resolver o caminho do adaptador:

```text
python3 /caminho/da/skill/scripts/generate_magnific.py --prompt-file docs/landing-page-job/prompts/hero.txt --output assets/generated/hero-v1.png --transparent --resolution 1k --aspect-ratio square_1_1 --quality medium --dry-run
```

O caminho é ilustrativo: substituí-lo pelo caminho real da skill. Na execução real, usar o Python do ambiente com Pillow e retirar `--dry-run`. Uma chamada real utiliza os créditos da conta Magnific; a simulação local não estima preço.

## Referências e identidade

Acrescentar `--reference caminho/arquivo.png` para edição; a flag é repetível. O adaptador aceita arquivos locais PNG, JPEG e WebP, confere seu conteúdo e os envia em base64 para o endpoint de edição. A API documenta até 16 entradas, 20 MiB por imagem e 64 MiB no conjunto. O adaptador não publica as referências para obter uma URL.

Especificar o que cada referência fixa: sujeito, material, luz, composição ou identidade. Geração com referência não garante igualdade pixel a pixel. Preservar os originais de logos, personagens, pessoas e capturas reais.

`--aspect-ratio auto` em `1k` permite que o modelo escolha a forma. Em `2k` e `4k`, `auto` resulta em formato quadrado segundo a documentação consultada; escolher uma proporção explícita para peças retangulares.

## Transparência e fundos completos

O padrão é PNG com `background: transparent`. `--transparent` deixa a escolha explícita. Para fundos completos ou Open Graph, usar `--opaque`. O formato continua sendo PNG.

O verificador `scripts/check_alpha.py` reprova um arquivo completamente opaco ou invisível. Alpha entre 0 e 254 é válido para esse primeiro filtro. Não exigir que exista um pixel com alpha exatamente 255. O teste não detecta sozinho halos, recorte inadequado ou um quadriculado desenhado.

Não renomear um JPEG para PNG nem considerar uma URL concluída como prova de transparência. A dimensão declarada no HTML deve ser a do arquivo efetivamente recebido.

## Retomada e resultado incerto

A proveniência fica ao lado da saída, em `<arquivo>.png.json`. Preservar esse registro: contém tarefa, modelo, parâmetros e o estado observado, sem a chave.

```text
python3 /caminho/da/skill/scripts/generate_magnific.py --resume assets/generated/hero-v1.png.json
```

A retomada consulta a tarefa e recupera a saída; não envia outro POST. Se o POST falhar antes de devolver um ID, o estado pode ser incerto: investigar no painel do provedor antes de autorizar outra geração. Não repetir automaticamente uma operação potencialmente cobrada nem sobrescrever uma versão existente.

Um arquivo que reprove transparência exige revisão. Não tratá-lo como asset aprovado só porque a API concluiu a tarefa.

## MCP oficial como alternativa de acesso

Se a equipe preferir o MCP do mesmo provedor, a documentação publica o servidor `https://mcp.magnific.com`, com OAuth:

```bash
claude mcp add --scope project --transport http magnific https://mcp.magnific.com
```

Esse caminho usa autenticação própria do MCP. Não exige repetir a configuração de chave do script. Consultar o catálogo e as configurações efetivamente expostas; selecionar Sunburst, PNG e transparência sem inventar nomes de argumentos. O script REST acima permanece o caminho direto de API deste kit.

## Fontes oficiais

- [Autenticação](https://docs.magnific.com/authentication)
- [GPT Image 2.5: visão geral](https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5/overview)
- [Criar imagem](https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5/generate)
- [Consultar tarefa](https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5/task-by-id)
- [Editar com referências](https://docs.magnific.com/api-reference/text-to-image/gpt-image-2-5-edit/edit)
- [MCP oficial](https://docs.magnific.com/modelcontextprotocol)

As capacidades descritas vêm da documentação; acesso da conta e resultado de uma chamada real precisam ser conferidos no ambiente de uso.
