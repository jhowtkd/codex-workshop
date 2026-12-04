# Validation (Validação)

Verificação do pacote em **4/12/2026**.

## Entrada linear de landing page

O pacote ganhou `/landing-page-job`, uma skill autocontida com conversa de entrada, referências, critérios, construção, revisão e entrega. `CLAUDE.md` separa explicitamente landing page e workshop para impedir a aplicação de navegação por cenas à página comercial.

Foram conferidos frontmatter, JSON, sintaxe Python e links internos. Uma cópia isolada somente da pasta da skill passou pelos dry-runs do adaptador OpenAI usando `python -S`, sem chave, SDK ou rede. A cópia também executou o verificador de alpha: imagens opaca e invisível reprovaram; uma imagem com alpha de 0 a 254 passou. A integração Magnific foi acrescentada em seguida, conforme o provedor confirmado pelo usuário. Não houve chamada paga. A execução da skill pelo Claude Code no computador do usuário continua sendo uma etapa a conferir no destino.

## Conferido durante a preparação

### Magnific/Sunburst

O adaptador usa o contrato documentado de GPT Image 2.5 no Magnific, com `variant: sunburst`, PNG, transparência por padrão e uma imagem por pedido. A verificação offline usa respostas e arquivos de teste, sem chamadas ao provedor.

Foram aprovados 18 testes para: payload e persistência do ID antes da consulta; geração e edição por base64; retomada somente por GET; timeout de POST sem repetição; destinos existentes preservados; transparência exigida e saída opaca explícita; formato real do download; ausência de credencial no cliente de download; bloqueio de redirecionamento da API; limites de referência e dry-run sem dependências externas. A suíte também passou em uma cópia isolada somente da pasta da skill. Nessa cópia, o dry-run separado confirmou Sunburst, PNG e fundo transparente com `python -S`, sem chave, SDK, Pillow ou rede.

Os testes acompanham a skill em `tests/test_generate_magnific.py`. Com Pillow instalado, execute a partir da pasta dela:

```bash
python3 -m unittest discover -s tests -p 'test_*.py'
```

O adaptador de API direta OpenAI permanece disponível como alternativa. As verificações anteriores abaixo continuam descrevendo esse adaptador e os demais recursos do kit.

### Estrutura e recursos anteriores

| Item | Resultado |
| --- | --- |
| Estrutura das sete skills | Frontmatter YAML válido; nomes coincidem com os diretórios |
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
- Configuração de MAGNIFIC_API_KEY, Pillow e acesso da conta ao modelo. O SDK OpenAI só é necessário para a rota alternativa direta.
- Uma geração real autorizada e sua inspeção visual.
- Build e navegação da landing page ou apresentação que será criada com este kit.
- Hospedagem e prévia em aplicativos específicos de compartilhamento.

Não foram executadas gerações pagas, instalação de conectores no Mac, publicação de uma nova apresentação ou mudanças na apresentação já aprovada durante a criação deste pacote.

## Primeira verificação da landing page no Claude Code

1. Copie a pasta inteira de `landing-page-job` para o projeto e confira se o comando aparece.
2. Use apenas `/landing-page-job`: a conversa deve começar pelas lacunas de oferta, ação e referências.
3. Se já houver briefing completo, confira se a skill o aproveita e segue para critérios e construção sem repetir o questionário.
4. Confira o navegador e o adaptador de imagens conforme as necessidades do job. A ausência de integração deve aparecer como pendência, sem simular funcionamento.

## Primeira verificação da apresentação no Claude Code

1. Abra a raiz do projeto e confira se `/workshop-storyboard` está disponível.
2. Peça o inventário de capacidades de `docs/PROMPTS.md`.
3. Rode o dry-run do adaptador sem chave.
4. Configure o navegador e abra uma página local do projeto.
5. Quando houver autorização e credencial, gere uma peça pequena e confira alpha e visual.
6. Aprove a amostra de três cenas antes de expandir o restante.

Se um item falhar, registre a causa observada. Não declare o pacote instalado ou o resultado visual validado apenas porque os arquivos foram criados.
