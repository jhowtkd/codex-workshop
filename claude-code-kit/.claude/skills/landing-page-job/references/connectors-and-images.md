# Connectors and images (Conectores e imagens)

## Descobrir antes de depender

Identificar ferramentas de arquivos, terminal, pesquisa, navegador, imagem e publicação realmente disponíveis. Uma skill é um procedimento; não instala nem autentica seus conectores. Preferir recursos já configurados.

O fluxo principal usa arquivos/terminal locais, um navegador e a API Magnific/Sunburst para os assets que precisam ser gerados. GitHub MCP, Context7 e plataformas de design são opcionais. Não inventar endereços de MCP nem supor que `image_gen` ou Sites existam no Claude Code.

Para navegador, Playwright MCP é uma opção documentada. Quando sua instalação fizer parte do escopo autorizado:

```bash
claude mcp add --scope project --transport stdio playwright -- npx -y @playwright/mcp@latest
```

Confirmar conexão com `/mcp` e uma operação pequena. Preservar configurações existentes. O servidor requer Node.js 20 ou mais recente. Fontes: https://code.claude.com/docs/en/mcp e https://github.com/microsoft/playwright-mcp.

## Recursos autocontidos

Esta skill inclui `scripts/generate_magnific.py`, `scripts/check_alpha.py` e `requirements.txt`. O adaptador direto OpenAI, `scripts/generate_image.py`, permanece como alternativa explícita. Os scripts são recursos da skill; prompts, imagens, ambiente virtual e registros de produção pertencem ao projeto de destino.

O Claude Code substitui `${CLAUDE_SKILL_DIR}` no corpo do `SKILL.md`. Resolver essa pasta antes de executar comandos. Em um terminal comum, usar seu caminho real; a expressão não deve ser tratada como variável de shell automaticamente existente. Fonte: https://code.claude.com/docs/en/skills.

Instalar dependências em ambiente virtual do projeto quando necessário e autorizado:

```bash
python3 -m venv .venv
```

Em seguida, executar o Python desse ambiente com `-m pip install -r` e o caminho absoluto resolvido do `requirements.txt` desta skill. No Windows, o executável está em `.venv\Scripts\python.exe`; em macOS/Linux, em `.venv/bin/python`.

## API configurada: Magnific + Sunburst

Ler [magnific.md](magnific.md) para autenticação, comandos, retomada e contrato completo. Usar `MAGNIFIC_API_KEY`, o adaptador `generate_magnific.py` e a variante `sunburst`, fixada pelo script. Ele gera PNG transparente por padrão, com `--opaque` para fundos completos e Open Graph. A versão documentada da API é GPT Image 2.5; não atribuir versão 2.6 a essa chamada.

Esse caminho usa a biblioteca padrão do Python e Pillow; não precisa de SDK ou chave OpenAI. Fazer `--dry-run` antes da execução real. A tarefa é assíncrona: preservar seu ID, retomar com `--resume` e conferir os bytes recebidos. Não enviar uma nova geração para substituir uma consulta de status.

## Alternativa explícita: API direta OpenAI

Somente quando a equipe escolher essa rota, instalar `openai>=2.0.0` e usar `generate_image.py`, SDK OpenAI e chave `OPENAI_API_KEY` do ambiente. O modelo padrão configurável é `gpt-image-2.6-sunburst`, também selecionável por `OPENAI_IMAGE_MODEL` ou `--model`. A documentação foi conferida em 4/12/2026; confirmar acesso e parâmetros antes de usar em outro ambiente/data. Essa alternativa não é um fallback automático para falta de credencial Magnific.

O programa aceita `--prompt-file`, `--output`, `--reference` repetível, `--transparent`, `--size`, `--quality` e `--dry-run`. Ler `--help` e o script. Com referência, usa edição; sem referência, geração. A saída é PNG e a proveniência fica em `<arquivo>.png.json`.

Criar um prompt do projeto, por exemplo `docs/landing-page-job/prompts/hero.txt`. Resolver o caminho do script e executar primeiro com `--dry-run`, que não precisa de chave nem de rede. Para a execução real, confirmar a autorização existente e executar sem essa flag. Não imprimir a chave nem colocá-la no frontend.

A skill inclui um exemplo de prompt em `templates/image-prompt.txt`. Adaptar sujeito, marca, referências e composição; não enviar o template com campos ainda abertos.

Fontes: https://developers.openai.com/api/docs/guides/image-generation e https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst.

## Transparência

Para uma peça que será sobreposta ao layout:

1. Pedir objeto inteiro, margem e ausência de cenário/quadriculado no prompt.
2. Usar uma operação que aceite `background="transparent"`; nos adaptadores, passar `--transparent`.
3. Executar `check_alpha.py` sobre o arquivo recebido.
4. Conferir bordas e recorte sobre fundos claro e escuro.

PNG não comprova alpha. Um arquivo completamente opaco ou invisível reprova. O verificador confirma transparência e visibilidade básicas, mas não avalia a beleza do recorte. Um alpha máximo menor que 255 não é falha automática.

Fundos completos e capas de compartilhamento podem ser opacos. O requisito depende do uso, não da extensão. Não exigir transparência para toda imagem.

## Custo, falhas e identidade

Registrar modelo, parâmetros e uso retornado, sem inventar preço. A API possui cobrança própria. O adaptador usa uma imagem por pedido, não sobrescreve arquivos e desativa retries automáticos. Um timeout pode deixar resultado remoto incerto; investigar antes de uma nova chamada.

Edição generativa não garante igualdade pixel a pixel. Preservar originais de logos, pessoas, personagens e interfaces. Não fabricar prova de produto, depoimento ou resultado por geração de imagem.

Se a ferramenta de imagem não estiver configurada, concluir o que não depende dela, preparar prompts e registrar a pendência. Usar assets fornecidos ou composição nativa quando atenderem ao objetivo. Não trocar silenciosamente um asset obrigatório por um placeholder e chamar a página de concluída.
