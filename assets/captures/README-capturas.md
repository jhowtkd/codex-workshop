# Capturas reais incorporadas à apresentação V5

Coleta recebida em 02/12/2026, com 17 PNGs para 23 itens planejados. A referência usada foi o manifesto da pasta `coleta-2026-12-02-1400`; os manifestos antigos da raiz não foram usados como estado atual.

## Integridade e exibição

Os 17 PNGs foram copiados sem alteração de bytes. As dimensões declaradas foram conferidas e os hashes SHA-256 estão em `collection.json`. O componente da apresentação aproxima regiões por CSS, sem recortar ou regravar os arquivos. “Visão inteira” volta ao enquadramento recebido; “PNG original” abre o arquivo original.

Versão do app informada pelo manifesto: 26.1123.92249. Datas, versão e método de coleta vêm desse registro, não de metadados independentes nos PNGs. A versão do macOS não foi informada.

## Onde aparecem

| Cena | Capturas | O que a sequência mostra |
| --- | --- | --- |
| 8 | 01, 02, 03, 04, 04a | Conversa e espaço de trabalho; pedido; seletor nativo de arquivos; modelo; esforço e dica de velocidade. |
| 16 | 16, 16a, 16b | Catálogo de plugins; Canva instalado; busca CapCut sem resultado naquele contexto. |
| 17 | 17 | Histórico do computador ligado e atividade desta demonstração. |
| 22 | 05, 06, 07 | Contexto lido, pedido preparado e plano anunciado. |
| 23 | 08, 09, 11 | Ferramenta, alteração do arquivo e revisão com pendência. |
| 24 | 13, 14 | Achado pela leitura do código e correção de uma linha. A última etapa registra a prévia pendente. |

## Limites da evidência

- 03 é o seletor nativo do macOS chamado pelo Codex. Não comprova anexação.
- 05 mostra comandos de leitura e síntese do contexto. Não mostra anexos no composer.
- 06 foi refeita com o pedido pronto, sem envio, após a atualização do app. A execução foi registrada nas outras imagens.
- 09 e 14 usam o filtro “Sem commit”.
- 13 identifica o rótulo ausente por leitura do código. Não houve teste visual em 390 px. A análise também relata outros pontos; 14 corrige somente o rótulo solicitado.
- 16a mostra Canva instalado/listado, sem provar conexão ativa ou criação de design.
- 16b mostra uma busca CapCut sem resultado com filtro Local. Não prova ausência global de integração.
- 17 mostra configuração e registro, sem consulta executada ao histórico.

## O que ficou sem captura

| Item | Estado da coleta |
| --- | --- |
| 10, 12 e 15 | Abertura da prévia local bloqueada; nenhuma renderização capturada. |
| 18 | A demonstração de Computer Use dependia dessa prévia e não foi capturada. O recurso aparece nas configurações. |
| 19 | Sites foi localizado, mas sua listagem foi omitida por conter projetos de clientes. |
| 20 | Não foi localizada uma área própria de Dots naquele app durante a coleta; havia uma opção em notificações. |

A apresentação mantém os exemplos de Sites, Computer Use e Dots identificados como exemplos didáticos. A ausência de uma captura nesta coleta não define a disponibilidade global do recurso.

## Laboratório recebido

A página tem os campos do formulário já presentes no HTML. “Inscrever-se” é um botão de envio simulado: o código intercepta o envio e escreve uma mensagem local. Isso foi conferido apenas por leitura do código. As interações da apresentação que abrem um formulário são variações didáticas, não uma reprodução dessa execução.

Os dois HTML finais recebidos são idênticos e já contêm o rótulo E-mail. O arquivo `caso-controlado/index.html` não representa mais o estado anterior ao reparo. Não existe captura visual do antes ou do depois.

## Separação do material de trabalho

A pasta `_work/` não foi extraída nem incluída nesta apresentação ou no pacote limpo. O pacote limpo contém somente as 17 imagens, o laboratório sem histórico Git e os registros da coleta. A pasta original no computador de origem não foi alterada por esta integração.
