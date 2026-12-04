# Tools and connectors (Ferramentas e conectores)

Verificação documental: **4/12/2026**. Estes exemplos preparam uma instalação no Claude Code; nenhum conector foi instalado no computador do usuário durante a criação do kit.

## 1. Escolha o caminho mínimo

Parta de Claude Code instalado e autenticado, Git e Python 3.10 ou mais recente para os scripts deste kit. Node.js é necessário para a configuração Playwright abaixo. Confira com `claude --version`, `git --version`, `python3 --version` e `node --version`. Se o Claude Code ainda não estiver instalado, siga o [setup oficial](https://code.claude.com/docs/en/setup) adequado ao seu sistema.

O Claude Code precisa conseguir editar o projeto, executar seus comandos, inspecionar o navegador e chamar um serviço de imagens. MCP não é obrigatório em todas essas funções. Para este trabalho, arquivos e terminal locais resolvem boa parte da operação. [Ferramentas do Claude Code](https://code.claude.com/docs/en/how-claude-code-works).

| Camada | Recomendada | Alternativa | Como conferir |
| --- | --- | --- | --- |
| Projeto e arquivos | Ferramentas nativas + Git | Workspace remoto autorizado | Ler um arquivo e executar o comando local de build |
| Pesquisa | Web disponível + fontes primárias | Busca externa já conectada | Abrir uma fonte atual e registrar URL/data |
| Imagens | Script deste kit + API Magnific/Sunburst | MCP oficial Magnific | Simular parâmetros e, com autorização, gerar uma peça pequena |
| Navegador | Playwright MCP | Claude in Chrome ou navegador disponível | Abrir o projeto e avançar/voltar uma etapa |
| Documentação | Documentação oficial | Context7 | Consulta de uma biblioteca realmente usada |
| GitHub | Git + GitHub CLI quando necessário | MCP GitHub | Confirmar repositório e permissões de leitura |
| Publicação | Host estático definido no briefing | Integração de hospedagem já existente | Build e URL publicada correspondem à versão entregue |

Não é necessário instalar MCP de filesystem só para acessar uma pasta que o Claude Code já consegue ler. Da mesma forma, GitHub MCP não é requisito para usar Git em um clone local.

## 2. Navegador com Playwright MCP

Pré-requisito documentado: **Node.js 20 ou mais recente**. Verifique `node --version` no ambiente do Claude Code. A configuração vem do [repositório oficial da Microsoft](https://github.com/microsoft/playwright-mcp).

Na raiz do projeto:

```bash
claude mcp add --scope project --transport stdio playwright -- npx -y @playwright/mcp@latest
claude mcp list
claude mcp get playwright
```

No Claude Code, use `/mcp` para conferir a conexão e concluir as aprovações solicitadas pelo próprio cliente. Um servidor listado no arquivo pode estar desconectado; faça uma operação curta para confirmar.

O arquivo `.mcp.json.example` equivale à configuração de projeto. Se houver `.mcp.json`, mescle a entrada `playwright` em `mcpServers`; não substitua o arquivo inteiro. Se preferir o comando acima, não precisa copiar o exemplo também.

`@latest` facilita a configuração inicial. Depois de um teste bem-sucedido, registre a versão instalada e fixe-a se a equipe precisar reproduzir exatamente o ambiente.

### Como utilizar na apresentação

O agente deve iniciar o servidor de desenvolvimento previsto pelo projeto e abrir a URL que ele realmente retornar. Em um projeto estático local comum, um servidor Python pode servir a pasta do build; em ambientes gerenciados, use o mecanismo permitido pelo ambiente. Um bloqueio de acesso não autoriza criar um caminho alternativo para contorná-lo.

Solicitação útil:

```text
Abra a apresentação no navegador disponível. Na cena do harness, percorra todos
os estados para frente e para trás, incluindo dois avanços rápidos. Confira se
as linhas acompanham as peças, se as legendas permanecem legíveis e se não há
texto sobreposto. Registre os estados observados e corrija os problemas concretos.
```

Use captura para avaliar o visual e a árvore de acessibilidade/DOM para avaliar controles e estado. Uma lista de elementos não comprova, sozinha, que o layout está bem resolvido.

## 3. Imagens por API local

O caminho configurado não exige servidor MCP próprio: o Claude Code executa `scripts/generate_magnific.py` pelo terminal. O adaptador usa a API REST Magnific e a variante Sunburst da família GPT Image 2.5 documentada, com PNG transparente para assets recortados. Usa a biblioteca padrão do Python e Pillow; não exige SDK OpenAI.

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

Os exemplos usam macOS/Linux. No Windows, use `python -m venv .venv` e `.venv\Scripts\python.exe -m pip install -r requirements.txt`; substitua também `.venv/bin/python` nos comandos seguintes. Configure as variáveis pelo mecanismo do seu terminal. Depois de validar o ambiente real, registre as versões utilizadas, por exemplo com `.venv/bin/python -m pip freeze > requirements.lock.txt`.

Configure `MAGNIFIC_API_KEY` no ambiente do processo que iniciará o Claude Code. O adaptador fixa `variant: sunburst`, `output_format: png` e uma imagem por pedido. Transparência é o padrão; use `--opaque` quando a composição exigir um fundo completo. O arquivo `.env.example` apenas lista variáveis: ele não é carregado automaticamente pelo script.

No zsh do Mac, uma forma de inserir a chave sem incluí-la no histórico do comando é:

```zsh
read -s 'MAGNIFIC_API_KEY?Chave da API Magnific: '
export MAGNIFIC_API_KEY
claude
```

Não cole a chave na conversa, no `CLAUDE.md` ou no frontend. Se sua organização fornece um gerenciador de segredos ou outra autenticação, siga o mecanismo dela. Os comandos acima são um exemplo local; não representam uma configuração executada neste trabalho.

Leia [IMAGENS.md](IMAGENS.md) para geração, edição, retomada e validação. As chamadas usam os créditos da conta Magnific, conforme seu contrato; não usam a assinatura do Claude. [Autenticação Magnific](https://docs.magnific.com/authentication) · [API e créditos](https://www.magnific.com/ai/docs/magnific-api).

O provedor confirmado é Magnific, em magnific.com. A API direta OpenAI continua como alternativa explicitamente escolhida, com SDK e chave próprios.

## 4. Se preferir um MCP de imagens

O Magnific publica um MCP oficial com OAuth em `https://mcp.magnific.com`. Para Claude Code:

```bash
claude mcp add --scope project --transport http magnific https://mcp.magnific.com
```

Concluir a autenticação do cliente e inspecionar as ferramentas/modelos expostos. Essa rota não usa a chave do adaptador REST. Selecionar Sunburst e verificar que os argumentos reais da ferramenta pedem PNG transparente. [Documentação oficial do MCP](https://docs.magnific.com/modelcontextprotocol).

Use um servidor oferecido pelo fornecedor ou um adaptador mantido pela equipe. Antes de escolher, confira o contrato efetivo:

| Capacidade | Resultado que precisamos obter |
| --- | --- |
| Geração | Um arquivo novo a partir de prompt |
| Referências | Entrada de imagens existentes para manter material, luz ou identidade |
| Edição | Alterar uma propriedade sem redesenhar desnecessariamente o restante |
| Transparência | PNG/WebP com alpha real ou remoção de fundo documentada |
| Persistência | Download dos bytes para o projeto, não apenas URL temporária |
| Acompanhamento | Identificador da operação, status e tratamento de resultado incerto |
| Custos | Modelo/parâmetros claros e consumo registrado quando disponível |

Os nomes de ferramentas são definidos pelo servidor. O agente deve consultar o que está exposto e usar os argumentos desse contrato. `image_gen`, “Magen” e conectores internos desta sessão não identificam um endpoint público que possa ser instalado no Claude Code.

Higgsfield, fal, Canva ou um removedor de fundo podem ser opções quando já fizerem parte do ambiente. Este kit não fornece um endereço MCP presumido para eles. Gerar imagem, retirar fundo e obter um arquivo com alpha são capacidades diferentes; confirmar cada uma evita descobrir a limitação no fim da produção.

## 5. Context7, opcional

É útil quando o projeto usa bibliotecas cujas APIs precisam ser consultadas. A apresentação original, por ser estática e sem framework, não exige essa dependência.

O fornecedor documenta um setup para Claude Code:

```bash
npx ctx7 setup --claude
```

Como alternativa, `.mcp.context7.example.json` contém a entrada HTTP de documentação em `https://mcp.context7.com/mcp`, usando `CONTEXT7_API_KEY`. Mescle essa entrada em `.mcp.json` e configure a variável antes de usar. Não confunda essa variante de chave com a configuração OAuth do plugin, nem com o Admin MCP de gerenciamento da conta. [Instalação oficial](https://context7.com/docs/clients/claude-code).

## 6. GitHub e hospedagem

Para baixar e versionar arquivos, Git autenticado é suficiente. Para abrir PRs e consultar issues, a equipe pode usar GitHub CLI ou seu MCP já configurado. Não duplique credenciais sem necessidade.

O build do deck original é estático e pode ser servido por um host compatível. Não copie `.openai/hosting.json`, IDs de projeto ou helpers internos do Sites como se fossem configuração portátil. Se quiser continuar no mesmo Site, use o fluxo autorizado desse serviço; se a entrega for em outro host, configure o destino e o domínio de compartilhamento desse projeto.

## 7. Skills, subagentes e hooks

As skills do kit vivem em `.claude/skills/<nome>/SKILL.md`; o comando é `/<nome>`. `CLAUDE.md` guarda regras duráveis. O subagente de revisão fica em `.claude/agents/`. [Skills](https://code.claude.com/docs/en/skills), [memória](https://code.claude.com/docs/en/memory), [subagentes](https://code.claude.com/docs/en/sub-agents).

O kit começa sem hooks ativos. A revisão é acionada explicitamente para manter claro o que foi verificado. Quando existir uma necessidade repetitiva, um hook pode disparar um script local, por exemplo a checagem de um novo asset após uma escrita. O script precisa existir e interpretar os dados recebidos antes de habilitar a configuração.

Hooks pertencem a `.claude/settings.json`. `PostToolUse` acontece depois de uma ferramenta e não desfaz a operação. Não usar esse evento para gerar imagens pagas ou publicar a cada edição. Para este pacote, a geração e a entrega continuam sendo etapas explícitas. [Referência de hooks](https://code.claude.com/docs/en/hooks).

## 8. Verificação inicial

Peça ao Claude Code um relatório curto: capacidade / disponível / operação observada / pendência. Não peça uma bateria de testes longa. O objetivo é descobrir cedo se o ambiente pode executar o roteiro planejado.

Se imagem não estiver configurada, o agente pode terminar roteiro, layout, manifesto e prompts. Se navegador não estiver disponível, pode fazer build e verificações de arquivos, mas deve deixar a inspeção visual pendente. Não transformar ausência de uma ferramenta em uma falsa conclusão de sucesso.
