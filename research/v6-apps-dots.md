# V6: Apps, History, Computer Use e Dudu

Conferência em 02/12/2026, horário de São Paulo. Foram consultadas fontes primárias, incluindo o anúncio de Dots publicado nesta data. A data também foi conferida pelo serviço de hora da pesquisa web. A skill `openai-docs` orientou a verificação da superfície atual.

## Apps: o que significa procurar um MCP

**MCP** é o termo adequado à situação descrita: procurar uma conexão com um serviço que não aparece no catálogo. Isso é uma interpretação do contexto da solicitação, não uma confirmação de que o usuário pretendia uma sigla específica ao escrever “VMCP”.

O servidor MCP descreve ferramentas e atende pedidos para sistemas externos. A documentação OpenAI recomenda começar pelo diretório de plugins; servidores existentes podem ser conectados conforme a superfície. No ChatGPT web, ferramentas MCP remotas são usadas por plugins. Clientes locais de Codex também têm configuração direta de servidores. A existência de um servidor não implica que ele funcione em qualquer superfície ou com qualquer conta.

**Caminho didático adotado:** procurar a documentação oficial do serviço, usar o registro oficial do MCP como descoberta complementar e conferir editor, ações, acesso e compatibilidade. “Registro oficial” descreve o registro mantido pelo projeto MCP. Não significa que cada entrada seja um servidor oficial do fornecedor nem que seu código tenha sido auditado.

Não foi encontrado ou instalado um servidor novo para Canva, CapCut ou DaVinci Resolve nesta etapa. Os cartões de Canva e Drive são exemplos editoriais do pedido e da informação esperada; não são screenshots nem prova de conexão da conta. As capturas reais anteriores continuam sob responsabilidade do módulo de evidências.

Fontes:

- OpenAI, **Model Context Protocol**: https://learn.chatgpt.com/docs/extend/mcp
- Projeto MCP, **About the MCP Registry**: https://modelcontextprotocol.io/registry/about
- Registro oficial: https://registry.modelcontextprotocol.io/

### MCP e WebMCP não são sinônimos

A documentação do Chrome distingue MCP, usado na conexão com sistemas externos, de **WebMCP**, uma proposta de APIs do navegador pela qual uma página pode disponibilizar ferramentas aos agentes. As ferramentas WebMCP dependem da página aberta e do contexto daquela sessão. Não é uma extensão ou substituto direto do MCP. A cena não ensina WebMCP porque a busca por um servidor para um serviço corresponde ao problema de MCP.

Fonte: https://developer.chrome.com/docs/ai/webmcp/compare-mcp

## Computer History: um fio para retomar

A documentação descreve um recurso de adesão opcional no aplicativo de macOS, com disponibilidade e controles próprios de plano/workspace. Requer Memories. A ativação começa o registro; ela não recupera retroativamente o que ocorreu antes. O usuário escolhe apps e sites, pode pausar, consultar e apagar registros. A timeline contém resumos textuais de atividades, não gravações de tela ou áudio. Navegação privada é excluída. Eventos e contexto de acessibilidade viram resumos, memórias locais e uma timeline. Há processamento em servidor para gerar resumos; não afirmar que todo o processamento é local.

A timeline pode ajudar a encontrar a atividade e a fonte, mas não substitui ler o arquivo atual nem restaura versões. Uma sugestão de skill ou automação não prova que ela tenha sido criada.

**Exemplo editorial da cena:** campanha do próprio workshop. Às 09:10, briefing no Drive; 10:05, referências no navegador; 11:20, chamada do convite no Canva; 14:40, roteiro do teaser nas notas. Horários, entradas e decisões são ilustrativos. Os três estados são lembrar o assunto, localizar a pista e retomar com o contexto. Não há consulta real executada por esse HTML.

Fonte: https://learn.chatgpt.com/docs/customization/computer-history

## Dots: rotina, contexto e iniciativa

O anúncio de 02/12/2026 descreve Dots acompanhando assuntos e responsabilidades entre conversas, com apps escolhidos pelo usuário e capacidade de trazer atualizações proativamente. Também anuncia expansão ao Plus; a central de ajuda ressalta rollout gradual. A disponibilidade deve ser verificada na conta usada no workshop. Não prometer execução perfeita ou disponibilidade imediata para toda pessoa.

A central de ajuda permite nomear o dot e escolher um avatar ou pet. Dots recebem contexto de memórias e podem criar memórias próprias. Ações importantes seguem sob controle do usuário. Activity permite consultar tarefas e pendências; ela não deve ser apresentada como log de uma tarefa que não existe. O anúncio apresenta e-mail próprio como futuro e recursos financeiros/mensagens têm condições regionais, por isso não entram neste exemplo brasileiro.

**Dudu nesta apresentação:** imagem original criada para a masterclass, sem pretensão de ser mascote ou identidade oficial da OpenAI. As duas cenas têm quatro estados cada. A primeira apresenta o assunto, a rotina, o contexto e uma iniciativa possível. A segunda encena um combinado para a campanha, a atualização sobre público iniciante, a proposta de confirmar a data e um retorno revisável. As falas e resultados são ilustrativos, não execução ao vivo. Nenhuma automação, tarefa recorrente, conexão ou pet real foi criado por esses arquivos.

Fontes:

- Anúncio de 02/12/2026: https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/
- Configuração, memória, Activity e disponibilidade: https://help.openai.com/en/articles/20001530-getting-started-with-your-dot

## Computer Use: DaVinci Resolve e vídeo local

A cena propõe um fluxo de edição: contar o objetivo do teaser, acompanhar ações e verificar o arquivo final. Não afirma que o aplicativo esteja controlável em todo ambiente nem que uma edição real tenha sido concluída. A gravação ou o timelapse será fornecido pelo usuário depois.

O quadro inicial é uma composição editorial com o nome DaVinci Resolve, sem reproduzir sua interface. Não há vídeo fictício, carregamento falso ou tela de erro por ausência de captura. O player só recebe mídia quando o apresentador escolhe um arquivo local.

### Contrato do player

- `ApplicationScenesV4.openMediaPicker(el?)` abre a seleção local. Pode ser chamado a partir das notas. Há também um botão discreto no canto do quadro, visível por hover/foco.
- `ApplicationScenesV4.setVideoFile(file, el?)` recebe um `File` já selecionado pelo usuário.
- O arquivo vira uma URL `blob:` por `URL.createObjectURL`. Não há upload, chamada de rede, persistência ou envio para a apresentação publicada.
- O vídeo usa controles nativos e não inicia automaticamente. Ao sair da cena ou ocultar a aba, a reprodução é pausada.
- `clearVideo(el)` remove a mídia da sessão. Uma nova seleção revoga a URL anterior. `destroy(el)` também remove o observador e o listener de visibilidade.
- A reprodução depende dos codecs do navegador. Um `.mov`, por exemplo, pode não ser reproduzido mesmo que o seletor permita escolhê-lo. Nesse caso há uma mensagem real de compatibilidade e pode-se selecionar um MP4/WebM compatível.
- Recarregar a página exige selecionar o arquivo de novo. O arquivo não é incluído no build.

## Integração entregue

| Global | Chave | Estados conceituais |
| --- | --- | ---: |
| `ApplicationScenesV4` | `apps` | 3 |
| `ApplicationScenesV4` | `history` | 3 |
| `ApplicationScenesV4` | `computer` | 3 |
| `ApplicationScenesV4` | `sites` | 3 |
| `DotScenesV4` | `dots` | 4 |
| `DotScenesV4` | `dot-demo` | 4 |

Os botões continuam usando `data-build`. `render(slide, step, el)` mantém o contrato. As capturas reais adicionais de Apps e History são integradas pelo módulo raiz, sem abertura automática a partir dos componentes. Os arquivos de implementação não navegam por contas, não instalam MCPs e não executam Computer Use.

Sites mantém a prévia interativa de inscrição e a checklist local previamente aprovadas. Nenhum dado é enviado. A legenda deixou de prometer uma demonstração futura da interface de criação.
