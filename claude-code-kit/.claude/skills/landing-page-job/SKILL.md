---
name: landing-page-job
description: "Conduza a criação ou revisão de uma landing page do briefing à página funcional: referências, objetivo, tipo, conteúdo, critérios, design, imagens, implementação, revisão e entrega. Use quando a pessoa pedir um trabalho completo de landing page, com uma única entrada e sequência linear."
argument-hint: "[oferta, público, objetivo ou pasta do projeto]"
disable-model-invocation: true
---

# Landing page job (Criação guiada de landing page)

Conduzir o trabalho inteiro nesta conversa. Não pedir que a pessoa chame outras skills nem transformar as etapas em um menu de comandos. Trabalhar sobre `$ARGUMENTS` e o contexto já fornecido.

## Contract (Contrato)

- Entregar uma landing page implementada, responsiva e verificada; briefing e especificação são etapas intermediárias.
- Manter o usuário no assunto da página. Resolver escolhas técnicas rotineiras pelo projeto e pelas capacidades existentes.
- Fazer no máximo três perguntas curtas por rodada, somente sobre lacunas relevantes. Não repetir respostas presentes em arquivos ou conversa.
- Aceitar respostas parciais. Propor padrões para preferências abertas e registrar suposições reversíveis.
- Mostrar o resumo dos critérios e seguir para implementação, salvo se o usuário tiver solicitado aprovar antes ou se restar uma decisão realmente bloqueadora.
- Respeitar instruções e autorizações existentes. Não pedir aprovação de novo para o mesmo escopo autorizado.
- Não inventar testemunhos, clientes, estatísticas, resultados, descontos ou funções demonstradas.
- Usar uma página de rolagem normal. Não herdar palco de slides, notas do apresentador, teclas capturadas ou estética espacial do workshop sem pedido explícito.

## 0. Resume or start (Retomar ou iniciar)

Ler instruções do repositório, arquivos existentes, pedido e registros de `docs/landing-page-job/`, se houver. Preservar trabalho e decisões já aprovados. Identificar se é uma página nova ou revisão.

Usar `docs/landing-page-job/` para briefing, critérios, assets, estado e evidências do trabalho atual. Em um repositório com várias páginas, usar uma subpasta identificada pelo job, preservando os registros anteriores. Partir dos modelos desta skill somente quando necessário.

Manter `brief.md` com fatos e decisões, `criteria.md` com aceite e `job.json` com etapa, pendências e próxima ação. Atualizar esses registros ao concluir uma etapa ou aguardar informação, para permitir retomada sem refazer a conversa. Criar registros de assets e verificação quando houver conteúdo para registrar; não gerar documentos vazios só para cumprir uma lista.

Inventariar arquivos, execução, navegador, pesquisa, geração/edição de imagens e publicação disponíveis. Não exigir todos os conectores para começar. A falta de imagem ou publicação não bloqueia roteiro, layout e implementação local.

## 1. Discover (Entender)

Ler [intake.md](references/intake.md) para selecionar as perguntas e classificar o trabalho.

Se o pedido estiver vazio, perguntar apenas:

1. **O que a página vai oferecer e para quem?**
2. **Qual ação principal você quer que a pessoa faça: comprar, pedir contato, agendar, se inscrever ou outra?**
3. **Quais referências você quer usar e o que gosta nelas? Pode mandar links ou imagens; se não tiver, eu proponho a direção.**

Se esses dados já existirem, ir às lacunas de marca, materiais e destino da ação. Identificar restrições de conteúdo, prazo e recursos a partir do contexto. Não pedir linguagem de programação, framework ou nomenclatura de design a quem só quer a página.

Tratar ausência de oferta ou objetivo como bloqueio de narrativa. Referências e estilo podem ser propostos. Destino desconhecido do formulário bloqueia sua ativação real, não a construção do restante.

## 2. Define direction (Definir direção)

Separar objetivo de conversão, tipo de oferta, linguagem visual e padrão de interação. Recomendar o tipo de página a partir do objetivo; não exigir que a pessoa saiba classificá-lo.

Inspecionar referências fornecidas com os meios permitidos. Registrar de cada uma o que aproveitar: composição, tipografia, imagem, movimento ou argumento. Se só recebeu um nome/URL não acessível, informar o limite e não fingir que observou o design.

Definir uma direção coerente com a marca, público e materiais. Se faltarem referências, propor uma direção fundamentada e seguir; oferecer alternativas somente quando uma decisão material exigir escolha.

Planejar o percurso da página e a função de cada seção. Selecionar apenas as seções que ajudam a entender a oferta, resolver dúvidas ou realizar a ação. Não impor um modelo fixo de doze blocos.

## 3. Set criteria (Definir critérios)

Ler [criteria.md](references/criteria.md). Registrar critérios observáveis em `criteria.md`, usando [criteria-template.md](templates/criteria-template.md) como base.

O resumo para o usuário deve caber em poucas linhas: público e oferta; ação principal; direção visual; seções essenciais; materiais e integrações; critérios de aceite. Distinguir confirmado, assumido e pendente.

**Depois desse resumo, começar a construir.** Não encerrar o turno com “posso começar?” quando o pedido já autoriza a criação. Não exigir aprovação de wireframe, copy e layout separadamente por padrão.

## 4. Build (Construir)

Ler [production.md](references/production.md). Usar a stack e o sistema visual existentes quando houver. Em projeto novo, escolher a solução mais simples que entregue comportamento e manutenção necessários.

Escrever copy concreta, definir tokens de design e implementar a página inteira com hierarquia visual contínua. Adaptar a composição ao celular desde o início. Produzir imagens e elementos conforme a direção, sem reaproveitar automaticamente os planetas ou textos da masterclass.

Para novas imagens, ler [connectors-and-images.md](references/connectors-and-images.md) e [magnific.md](references/magnific.md). O caminho configurado é a API Magnific com GPT Image 2.5 Sunburst, PNG e fundo transparente para assets recortados. Confirmar o domínio se o nome do provedor estiver ambíguo. Não trocar silenciosamente por Flare, pela API direta OpenAI ou por outro serviço. Esta pasta inclui adaptadores e verificador de alpha. Usar os caminhos de recursos desta skill, não os do projeto anterior. Referências, prompts e saídas pertencem ao projeto de destino.

Construir texto, preços, ícones funcionais, tabelas e diagramas precisos em HTML/SVG. Gerar ilustrações quando fizer sentido. Capturas reais e identidades fornecidas devem manter sua natureza e origem.

Conectar CTAs e formulário ao destino confirmado. Diferenciar validação no navegador, envio recebido pelo serviço e confirmação real. Nunca exibir sucesso de envio sem confirmação. Sem destino, manter prévia sem envio e registrar o bloqueio fora da copy comercial; não declarar conversão funcional.

## 5. Review and fix (Revisar e corrigir)

Conferir a página no navegador disponível em desktop e celular. Testar menu, CTAs, foco, validação do formulário, mensagens de erro e destino de conversão com dados de demonstração quando a execução do teste estiver autorizada.

Comparar cada critério com uma evidência observada. Corrigir sobreposição, contraste, recorte, rolagem horizontal, conteúdo genérico, links falsos e estados incompletos. Respeitar redução de movimento. Não substituir revisão visual por leitura de código.

Fazer uma passagem editorial: oferta e ação reconhecíveis no início, linguagem adequada, provas sustentadas, consistência até o fim. Não prometer resultado de conversão, SEO ou velocidade sem medição correspondente.

Em revisões, preservar as partes aprovadas. Repetir testes somente nos pontos afetados e nos riscos ainda concretos. Se o navegador estiver indisponível, terminar os checks possíveis e marcar a inspeção visual como pendente.

## 6. Deliver (Entregar)

Executar o build ou comando real do projeto. Conferir arquivos usados, instruções, título/descrição e Open Graph quando houver compartilhamento. Declarar dimensões reais da imagem e URL do destino; não inventar domínio.

Publicar a versão final quando os critérios essenciais estiverem satisfeitos e destino, audiência e autorização já estiverem definidos. CTA/integração operacional, assets obrigatórios e verificações exigidas fazem parte desse aceite. Com pendência essencial, entregar a prévia e o build possíveis, indicando o que impede a conclusão. Uma prévia parcial publicada exige pedido explícito desse resultado e deve ter seu estado registrado. Não alterar acesso público/privado por inferência.

Atualizar `job.json` a partir de [job-template.json](templates/job-template.json), com estado real, critérios verificados e pendências. Não marcar completo se faltar comportamento essencial, assets obrigatórios ou verificação exigida.

Responder com resultado, como abrir, o que funciona, o que foi verificado e limites materiais. Finalizar com uma melhoria concreta para a próxima rodada, sem reabrir decisões já resolvidas.

## Resource paths (Caminhos dos recursos)

`${CLAUDE_SKILL_DIR}` identifica a pasta desta skill no Claude Code. Após expansão, usar caminhos entre aspas. Não presumir que essa expressão seja uma variável exportada em um terminal comum.

- Adaptador Magnific/Sunburst: `${CLAUDE_SKILL_DIR}/scripts/generate_magnific.py`.
- Alternativa OpenAI direta, somente se escolhida: `${CLAUDE_SKILL_DIR}/scripts/generate_image.py`.
- Verificador: `${CLAUDE_SKILL_DIR}/scripts/check_alpha.py`.
- Dependências: `${CLAUDE_SKILL_DIR}/requirements.txt`.
- Exemplos e modelos: `references/` e `templates/` relativos a esta skill.

Ler scripts antes de usar e confirmar suas flags. Nenhuma credencial acompanha a skill. Não instalar conectores ou executar chamadas pagas apenas por ter lido este arquivo.
