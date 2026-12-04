# Acceptance criteria (Critérios de aceite)

Formar os critérios a partir da oferta e do objetivo. Não apenas copiar a lista abaixo. Para cada critério, registrar resultado esperado, forma de conferir, status e evidência. Usar `pending`, `passed`, `failed` ou `not_applicable` com justificativa.

## Critérios essenciais

| Eixo | Critério observável | Verificação |
| --- | --- | --- |
| Clareza | No início da página, é possível identificar oferta, público e próximo passo | Leitura e captura do primeiro viewport |
| Coerência | Cada seção apoia compreensão, confiança, objeção ou ação | Revisão da narrativa |
| Conversão | CTAs principais levam ao destino confirmado | Clique observado e URL/estado real |
| Formulário | Erros são claros e sucesso só aparece após confirmação do serviço | Testes autorizados de erro e sucesso; separar teste local de integração |
| Marca | Tipo, cor, imagens e tom seguem a direção aprovada até o fim | Comparação com critérios e referências |
| Responsividade | Conteúdo e controles funcionam em desktop e celular, sem corte ou rolagem horizontal acidental | Navegador em ao menos dois tamanhos representativos; incluir extremos se houver risco concreto |
| Acessibilidade | Foco visível, ordem lógica, campos com rótulos, texto legível e movimento reduzido | Teclado, DOM, contraste e preferência de movimento |
| Veracidade | Números, provas, preços e recursos têm origem confirmada | Registro no briefing/fontes |
| Assets | Arquivos existem, têm dimensão apropriada e alpha quando requerido | Build, leitura do arquivo e inspeção visual |
| Entrega | Comando do projeto funciona; instruções e metadados estão corretos | Build e verificação do resultado |

Não afirmar conformidade completa de acessibilidade a partir de uma checagem breve. Não declarar ganho de conversão sem experimento. Não declarar métricas de performance sem medição.

## Critérios específicos, quando relevantes

- Evento: data, horário, fuso, local e destino de inscrição confirmados.
- Serviço: escopo e próximo passo claros, sem promessas de resultado não sustentadas.
- Software: imagens/funcionalidades correspondem ao produto ou estão identificadas como ilustrativas.
- Lista de espera: inscrição realmente persistida no destino combinado, se o cadastro fizer parte da entrega.
- Compra: CTA aponta ao checkout correto; testes não concluem compra real sem autorização.
- WhatsApp: telefone confirmado e mensagem adequada; não enviar uma mensagem como parte de teste sem autorização para envio.
- Analytics: instalar apenas o que foi definido; medir a ação correspondente ao objetivo. Não inserir IDs inventados.
- Compartilhamento: título, descrição, URL canônica e imagem válidos. Página privada mantém a audiência; informar limite de acesso de crawlers quando observado.

## Definição de pronto

**Pronto localmente:** página e comportamento essencial funcionam no ambiente de entrega, build passou e verificações exigidas foram feitas.

**Pronto para publicar:** além do anterior, dados e integrações necessários ao uso real estão configurados; falta apenas destino/ação de publicação quando não autorizado.

**Publicado:** publicação confirmada no destino autorizado, com URL e audiência verificadas.

**Pendência material:** registrar quando falta destino de CTA, asset obrigatório, recurso essencial ou uma verificação exigida. Não ocultar isso sob “100% pronto”.
