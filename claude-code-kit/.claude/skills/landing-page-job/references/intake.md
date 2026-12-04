# Intake (Conversa de entrada)

## Aproveitar o que já existe

Extrair do pedido, contexto e arquivos: oferta, público, ação, referências, marca, materiais, provas, restrições, integrações e destino. Registrar a origem. Marcar uma informação como assumida quando não foi confirmada.

Não apresentar um formulário com todos os campos. Escolher as próximas perguntas pelo que muda a página ou impede sua conclusão.

## Rodada inicial

Se não houver contexto, usar as três perguntas do `SKILL.md`. Quando já existir oferta/público/objetivo, pular diretamente para referências, materiais ou destino que estejam faltando.

Fazer perguntas com exemplos simples. Se houver interface nativa de perguntas estruturadas disponível, utilizá-la; caso contrário, perguntar normalmente na conversa. Não inventar ferramenta de formulário nem tornar sua instalação um pré-requisito.

## Segunda rodada, somente se necessária

Escolher até três perguntas:

- **Já existe uma marca, texto, foto ou vídeo que precisa entrar? Pode enviar o que tiver.**
- **Para onde o botão principal deve levar? Pode ser WhatsApp, formulário, agenda, checkout ou um link existente.**
- **Tem alguma informação obrigatória ou restrição, como data, preço, público, identidade visual ou algo que não pode aparecer?**

Adaptar à oferta. Para evento, perguntar data/local e inscrição se faltarem. Para serviço, o destino pode ser orçamento ou agendamento. Para software, demonstrar o produto precisa de material real ou de uma ilustração identificada.

Evitar uma terceira rodada por preferências menores. Se uma informação indispensável continuar faltando, reunir as lacunas em uma pergunta direta e explicar o que ela desbloqueia. Continuar em paralelo com o trabalho que não depende da resposta.

## Classificação que o agente faz

| Dimensão | Exemplos | Consequência |
| --- | --- | --- |
| Ação principal | Contato, compra, inscrição, agendamento, lista de espera | Define CTA e integração |
| Oferta | Serviço, produto, software, evento, conteúdo | Define quais informações precisam aparecer |
| Estágio do visitante | Primeiro contato, comparação, pronto para decidir | Ajusta explicação, provas e objeções |
| Linguagem visual | Editorial, técnica, humana, ilustrada, sóbria | Orienta imagem, tipo, ritmo e movimento |
| Experiência | Página curta, narrativa longa, demonstração interativa | Ajusta extensão e comportamento |

Não perguntar tudo isso como uma taxonomia. Recomendar uma combinação com base nas respostas. “Quero algo premium” não define público, oferta nem conversão; traduzi-lo em decisões visuais concretas.

## Como ler referências

Para cada link ou imagem, registrar:

- O que a pessoa disse que gosta.
- O que foi realmente observado.
- O que a nova página vai aproveitar.
- O que precisa mudar para servir à oferta e à marca.

Extrair princípios de composição, sem copiar afirmações, provas, identidade ou código indiscriminadamente. Uma referência pode orientar só tipografia; outra, o tipo de imagem. Não misturar todas as características de todos os sites.

Se não houver referência, usar contexto e materiais para propor uma direção. Se duas direções forem materialmente diferentes e não houver informação para decidir, mostrar uma escolha curta com recomendação. Não exigir escolha só para cumprir uma etapa.

## Defaults (Padrões propostos)

- Uma ação primária; navegação e ações secundárias apoiam esse objetivo.
- Marca existente governa a direção. Sem marca, propor paleta e tipo temporários claramente identificados.
- Stack existente governa implementação; em projeto novo, preferir solução simples.
- Copy comercial final sem texto de bastidor, TODOs ou notas ao agente.
- Provas apenas quando fornecidas ou verificáveis. Sem depoimentos, omitir a seção ou explicar o processo real.
- Imagens existentes podem resolver o layout. Geração externa depende da necessidade e da autorização já dada.
- Prévia e build locais como entrega preparada quando não há destino autorizado; isso não significa página publicada.

## Bloqueios reais e continuidade

| Lacuna | O que bloqueia | O que pode seguir |
| --- | --- | --- |
| Oferta/objetivo desconhecido | Narrativa final e CTA | Inventário e perguntas |
| Preferência estética aberta | Não bloqueia; propor | Direção e implementação |
| Endpoint de formulário ausente | Envio real e aceite funcional | Layout, campos e validação local |
| Chave/modelo de imagem indisponível | Geração naquele provedor | Página, prompts e outros assets válidos |
| Preço não confirmado | Exibição daquele preço | Restante da copy; não inventar desconto |
| Navegador indisponível | Inspeção visual executada | Build e verificações de arquivos |
| Hospedagem não escolhida | Publicação | Build e entrega local |

## Retomar

Após nova resposta, atualizar somente os campos afetados e continuar do estágio pendente. Se o usuário mandar uma referência tarde, avaliar o efeito sobre os critérios e preservar o que já foi aprovado. Invocar `/landing-page-job` novamente em um projeto existente deve retomar o trabalho, salvo pedido explícito de começar outro.
