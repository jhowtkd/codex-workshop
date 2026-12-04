---
name: workshop-release
description: "Prepare e entregue a versão final de uma apresentação interativa, com build, assets, metadados e publicação no host já configurado quando autorizada. Use para uma entrega concreta e conferível."
argument-hint: "[destino de entrega ou versão]"
disable-model-invocation: true
---

# Release (entrega)

## Inputs (entradas)

Resolva os caminhos a partir da raiz do projeto.
Leia `CLAUDE.md`, `briefing.md`, `storyboard.csv`, `design-tokens.json` e `assets-manifest.json`, se existirem.
Consulte `docs/PROCESSO.md`, `docs/CONECTORES.md` e os comandos reais do projeto.
Use `templates/` apenas para documentos de entrega ausentes, sem substituir arquivos existentes.
Interprete `$ARGUMENTS` junto com o destino e a autorização já presentes na conversa.

## Prepare (preparação)

1. Confira o estado do repositório e preserve alterações alheias.
2. Resolva os bloqueadores da revisão que pertencem ao escopo autorizado.
3. Execute o build existente e confirme que todos os assets referenciados foram incluídos.
4. Confira a abertura, a navegação das cenas alteradas e o encerramento.
5. Sincronize notas, mapa, roteiro e materiais de apoio com a versão entregue.
6. Registre a versão e as verificações em local que o projeto já usa.

## Open Graph (compartilhamento)

Confirme título, descrição, URL canônica e metadados Open Graph no HTML inicial.
Use URL HTTPS absoluta e estável para a capa, com MIME, dimensões reais e texto alternativo.
Mantenha título, descrição e imagem coerentes com os campos de Twitter Card, se usados.
Use um nome versionado quando substituir a imagem de compartilhamento.
Não declare uma prévia em WhatsApp, LinkedIn ou outro serviço sem tê-la observado.

## Publish (publicação)

- Identifique o host e o método de publicação realmente configurados.
- Não invoque Sites, `cua_repl` ou `image_gen` como ferramentas universais do Claude Code.
- Respeite a autorização existente; não peça novamente uma publicação já autorizada.
- Preserve domínio, projeto, audiência e controle de acesso, salvo solicitação explícita.
- Se a publicação estiver autorizada e o acesso estiver disponível, execute e confira o resultado.
- Se faltar autorização ou acesso, conclua build e pacote antes de pedir o último passo necessário.
- Não substitua silenciosamente o host nem exponha material privado para obter um link público.
- Não trate um envio iniciado como concluído; confirme o estado devolvido pelo provedor.
- Se o resultado do envio for incerto, consulte o estado antes de tentar outra publicação.

## Verification (verificação)

Quando o destino for público, confira página, metadados e imagem sem credenciais.
Quando o destino for privado, respeite o acesso e explique o limite das prévias externas.
Confira que a URL entregue abre a versão esperada e que os arquivos necessários existem.
Use apenas os testes relevantes à alteração e ao contrato de entrega.
Não inclua segredos, capturas de teste sensíveis ou arquivos temporários no pacote.

## Output (entrega)

Entregue link publicado ou arquivo pronto, de acordo com o pedido.
Informe o que mudou, a versão, as verificações e qualquer bloqueio que ainda impeça publicação.
Inclua instruções curtas para abrir, apresentar e retomar a manutenção.
Persista os arquivos no repositório acordado quando o trabalho incluir esse destino.
Não afirme que um conector foi instalado ou autenticado apenas por fornecer a configuração.

## Done (conclusão)

Conclua com uma entrega acessível e verificável, mantendo explícita qualquer etapa final ainda pendente.
