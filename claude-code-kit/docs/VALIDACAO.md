# Validation (Validação)

Verificação do pacote em **4/12/2026**.

## Conferido durante a preparação

| Item | Resultado |
| --- | --- |
| Estrutura das seis skills | Frontmatter YAML válido; nomes coincidem com os diretórios |
| Configurações de exemplo MCP | JSON válido; nenhum segredo embutido |
| Subagente de revisão | Somente Read, Glob e Grep; sem alegação de navegador disponível |
| Scripts Python | Sintaxe válida e comandos offline executados |
| `--dry-run` | Executado com `python3 -S`, sem chave, SDK, Pillow ou rede |
| Edição com referência | Seleção do endpoint e hashes conferidos em simulação |
| Proteção de arquivo existente | Sobrescrita recusada antes de uma nova requisição |
| Formato e dimensão | PNG como saída; dimensões inválidas para a família usada são recusadas |
| Alpha | Fixtures opaca e invisível reprovadas; recorte com alpha variável aprovado |
| Asset real da apresentação | Sol RGBA 1254 × 1254, alpha 0–254, aprovado na checagem básica sem exigir alpha máximo 255 |
| Resposta e erros da API | SDK simulado para saída, proveniência, request ID, usage, conexão e HTTP 500 |
| Repetição automática | Nenhuma no adaptador; resultado incerto registrado |
| Links relativos e modelos | Links internos conferidos; JSON e CSV parseados |
| Material histórico | Prompts preservados; pet V6 marcado como superado; caminhos internos removidos quando necessário |

Os testes com SDK simulado verificam o comportamento do adaptador. Não substituem uma chamada ao serviço real nem comprovam acesso da conta a um modelo.

## Depende do ambiente do usuário

- Instalação e autenticação do Claude Code.
- Carregamento das skills pelo Claude Code no diretório escolhido.
- Instalação e conexão efetiva do Playwright MCP, Context7 ou outro conector escolhido.
- Instalação da versão real do SDK e acesso da conta à API/modelo.
- Uma geração real autorizada e sua inspeção visual.
- Build e navegação da nova apresentação, que será criada com este kit.
- Hospedagem e prévia em aplicativos específicos de compartilhamento.

Não foram executadas gerações pagas, instalação de conectores no Mac, publicação de uma nova apresentação ou mudanças na apresentação já aprovada durante a criação deste pacote.

## Primeira verificação recomendada no Claude Code

1. Abra a raiz do projeto e confira se `/workshop-storyboard` está disponível.
2. Peça o inventário de capacidades de `docs/PROMPTS.md`.
3. Rode o dry-run do adaptador sem chave.
4. Configure o navegador e abra uma página local do projeto.
5. Quando houver autorização e credencial, gere uma peça pequena e confira alpha e visual.
6. Aprove a amostra de três cenas antes de expandir o restante.

Se um item falhar, registre a causa observada. Não declare o pacote instalado ou o resultado visual validado apenas porque os arquivos foram criados.
