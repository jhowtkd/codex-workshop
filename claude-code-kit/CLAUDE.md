# Web creation (Páginas e apresentações)

## Select the workflow (Selecionar o fluxo)

Identificar o resultado pedido antes de aplicar um procedimento.

- **Landing page:** ao receber `/landing-page-job` ou um pedido de página comercial, seguir `.claude/skills/landing-page-job/SKILL.md` como fluxo completo. Usar uma página web com rolagem normal, CTA e critérios próprios. Não exigir os seis comandos de workshop, storyboard de cenas, notas do apresentador ou estética espacial.
- **Apresentação ao vivo:** aplicar o modo workshop abaixo, com cenas e estados. As seis skills existentes continuam disponíveis para esse trabalho.
- **Revisão de projeto existente:** preservar stack, identidade e mudanças aprovadas. Perguntar somente quando o resultado realmente estiver ambíguo.

Para landing pages, as fontes de verdade são os registros em `docs/landing-page-job/` do projeto de destino: briefing, critérios, mapa de seções, assets e progresso. Marcas, depoimentos e resultados só entram quando fornecidos/autorizados e sustentados; não inventar prova social.

Regras compartilhadas: português claro, segredos no ambiente, imagens com origem registrada, conteúdo exato em HTML/SVG, alpha real quando necessário, acessibilidade, testes relatados com honestidade e respeito às autorizações existentes.

## Workshop-only mode (Modo exclusivo de apresentação)

**Todas as seções seguintes se aplicam ao modo workshop.** Para landing pages, usar o fluxo e os recursos autocontidos de `landing-page-job`.

## Project intent (Objetivo do projeto)

Criar uma apresentação web para condução ao vivo. O apresentador controla cenas e etapas; cada interação deve revelar uma relação, uma peça ou uma consequência útil para a explicação.

Ler primeiro `briefing.md`, se existir. Os arquivos em `templates/` são modelos; copiar/adaptar apenas quando o arquivo de trabalho ainda não existir. Não sobrescrever instruções, credenciais, fontes ou cenas aprovadas de um projeto existente.

## Sources of truth (Fontes de verdade)

- `briefing.md`: público, objetivo, duração, marca, aprovações, autorização de geração e publicação.
- `storyboard.csv` ou arquivo estruturado equivalente: ordem, identificadores estáveis, estados e critérios de cada cena.
- `design-tokens.json`: paleta, tipo, material, luz e movimento aprovados.
- `assets-manifest.json`: arquivos usados, origem, status e necessidade de alpha.
- Dados técnicos e numéricos: arquivos estruturados com URL, data, unidade e limitações.

Se houver conflito entre dados antigos e a versão implementada, registrar o conflito e atualizar a fonte de verdade com evidência. Não promover uma suposição a fato.

## Visual and editorial rules (Regras visuais e editoriais)

- Português claro, didático e adequado ao público. Sem emojis ou exemplos identificáveis de clientes.
- Usar nomes técnicos de arquivos em inglês e explicá-los em português quando aparecerem na aula: `SKILL.md` (procedimento reutilizável), por exemplo.
- Separar texto projetado, notas do apresentador e fontes. Não exibir instruções de bastidor como conteúdo da lâmina.
- Preservar a direção até a última cena. Criar amostra de abertura, diagrama e interface antes de expandir.
- Gerar imagens para ilustrações. Construir texto, números, tabelas, linhas e gráficos precisos em HTML/SVG.
- Capturas reais demonstram produtos; mockups devem ser identificados. Nunca gerar um print fictício como prova de função disponível.
- Reutilizar os assets aprovados. Imagens de pessoas, logos e personagens fornecidos são referências de identidade, não convites a redesenhar.
- Objetos soltos precisam de alpha real quando o layout exige transparência. Uma extensão PNG ou um quadriculado visível não comprova isso.

## Implementation rules (Regras de implementação)

- Preferir HTML/CSS/JavaScript estático para este tipo de apresentação. Usar dependências adicionais somente se resolverem uma necessidade concreta.
- Um estado de navegação controla cena e etapa. Avançar/voltar/reiniciar precisa funcionar independentemente do fim da animação.
- Garantir foco de teclado, nomes acessíveis, contraste e redução de movimento. Não interceptar teclas enquanto a pessoa edita um campo.
- Cenas inativas não recebem foco. Vídeos param ao sair. Remover listeners ao destruir componentes.
- Atualizar sumário, notas, contagem e navegação juntos após mudanças na ordem.
- Preservar alterações do usuário; evitar refatoração geral durante correção pontual.

## Tools and credentials (Ferramentas e credenciais)

Descobrir as ferramentas realmente disponíveis antes de planejar chamadas. Não presumir disponibilidade de `image_gen`, `cua_repl`, Sites ou conectores do ChatGPT dentro do Claude Code.

Este kit oferece API Magnific/Sunburst por `scripts/generate_magnific.py`, sem exigir MCP de imagem. Ler `docs/IMAGENS.md`. A chave é `MAGNIFIC_API_KEY` no ambiente; não escrever seu valor em prompts, arquivos versionados, logs ou frontend. O adaptador usa a variante Sunburst da família GPT Image 2.5 documentada no Magnific, saída PNG e transparência por padrão. A API direta OpenAI é uma alternativa explícita, não um fallback automático. `.env.example` é um inventário, não um carregador de variáveis.

Reutilizar autenticação e autorização existentes. Preparar trabalho reversível sem pedir confirmação redundante. Geração externa precisa de escopo/orçamento definidos; publicar exige destino e audiência definidos. Um timeout incerto não autoriza repetir uma cobrança automaticamente.

## Working sequence (Sequência de trabalho)

1. Inventariar capacidades e ler briefing.
2. Usar `/workshop-storyboard` para cenas/estados.
3. Usar `/workshop-art-direction` para tokens e peças.
4. Usar `/workshop-image-assets` para assets quando a geração estiver autorizada.
5. Usar `/workshop-interaction` para implementar e integrar.
6. Usar `/workshop-review` após feedback e antes da entrega.
7. Usar `/workshop-release` para build, documentação, Open Graph e destino autorizado.

O subagente `workshop-reviewer` pode revisar arquivos e capturas recebidas em modo de leitura. Não confundir revisão de código com inspeção visual executada no navegador.

## Commands (Comandos)

Antes de um projeto ser implementado, não há build da apresentação neste kit. Consultar o comando real em seu README/package.json. O deck de origem usa `python3 build.py`; outro projeto só deve usar esse comando se o arquivo existir.

Simular geração sem rede: `python3 scripts/generate_magnific.py --prompt-file prompts/orbital-transparent.txt --output assets/generated/orbital-v1.png --transparent --dry-run`.

Verificar alpha: `.venv/bin/python scripts/check_alpha.py assets/generated/orbital-v1.png`.

## Definition of done (Critério de entrega)

Arquivos executáveis e versionados, imagens existentes e integradas, estados reversíveis, nenhuma sobreposição nas cenas alteradas, notas e fontes coerentes, build verificado, metadados de compartilhamento válidos e limites restantes informados. Não afirmar que instalou um conector, executou Claude Code ou fez teste pago sem ter feito essas ações.
