# Landing page job (Criação guiada de landing page)

**Uma entrada, do briefing à página pronta.** Criada para Claude Code em 4/12/2026.

## Comando

```text
/landing-page-job
```

Ou comece com o que já sabe:

```text
/landing-page-job Quero uma página para divulgar uma oficina presencial,
para quem está começando, com inscrição pelo WhatsApp. Tenho logo e duas referências.
```

O comando permanece na conversa principal. A pessoa responde, corrige e acompanha o trabalho sem chamar seis skills diferentes. A implementação segue a definição dos critérios; ela não depende de um novo “pode começar?” a cada documento.

## A sequência

| Etapa | O que a skill faz | O que você precisa fazer |
| --- | --- | --- |
| Entender | Lê contexto, arquivos e o pedido | Completar apenas as informações essenciais que faltarem |
| Definir direção | Interpreta referências, recomenda tipo e linguagem visual | Compartilhar referências/materiais quando existirem |
| Definir critérios | Registra objetivo, CTA, seções e critérios observáveis | Corrigir alguma interpretação, se necessário |
| Construir | Produz copy, design, assets e página funcional | Acompanhar; decisões rotineiras ficam com o agente |
| Revisar | Abre no navegador, testa e corrige | Dar feedback por seção e resultado esperado |
| Entregar | Verifica build, metadados e destino autorizado | Decidir apenas o que ainda não tiver sido definido, como hospedagem |

## Como a conversa começa

Se você enviar somente o comando, a primeira rodada será:

1. **O que a página vai oferecer e para quem?**
2. **Qual ação principal você quer que a pessoa faça?** Comprar, pedir contato, agendar ou se inscrever, por exemplo.
3. **Quais referências você quer usar e o que gosta nelas?** Podem ser links ou imagens. Sem referência, a skill propõe uma direção.

Se essas respostas já estiverem na conversa, ela pula as perguntas. Quando necessário, uma segunda rodada reúne marca/materiais, destino do CTA e informações obrigatórias. Não há um questionário fixo para preencher inteiro.

## O que significa “tipo”

A skill separa quatro decisões que costumam se misturar:

- **Objetivo:** captar contato, vender, inscrever ou agendar.
- **Oferta:** produto, serviço, software, evento ou conteúdo.
- **Direção visual:** editorial, ilustrada, técnica, humana ou outra linguagem coerente com a marca.
- **Experiência:** página curta, narrativa longa ou demonstração interativa, conforme o que ajuda a decidir.

Ela recomenda a combinação. Não exige que você conheça termos de design ou escolha framework.

## Exemplo do resumo antes da construção

> Vou criar uma página de inscrição para a oficina, voltada a iniciantes. A ação principal será o WhatsApp informado. Vou aproveitar a tipografia da primeira referência e a composição de imagens da segunda, usando a sua marca. A página terá abertura, conteúdo da oficina, informações práticas e inscrição. Vou conferir leitura no celular, funcionamento do CTA, contraste e consistência visual. Data e local serão os que você confirmou. Vou começar a implementação agora.

Esse resumo comunica as decisões e permite correção. Não cria uma etapa obrigatória de aprovação quando você já pediu a página completa.

## O que conta como entrega

- Página implementada, adaptada a desktop e celular.
- Copy coerente com a oferta e provas sustentadas por materiais reais.
- CTAs com destinos confirmados e formulário com estados corretos, quando aplicável.
- Imagens integradas, com alpha conferido quando exigido.
- Build, instruções e metadados de compartilhamento.
- Registro do que foi verificado e de qualquer pendência material.

Uma página com formulário sem destino não é declarada funcional. A skill termina o layout e a validação que puder, informa o bloqueio e retoma quando o destino chegar. A versão final é publicada depois do aceite essencial, quando destino, audiência e autorização já estiverem definidos. Uma prévia parcial publicada precisa ter sido solicitada como tal.

## Instalar uma única pasta

A pasta autocontida está em `.claude/skills/landing-page-job/` dentro deste kit. Ela inclui referências, modelos, adaptador Magnific/Sunburst e verificador de alpha.

Para usar em um projeto, copie **essa pasta inteira** para `.claude/skills/landing-page-job/` na raiz do projeto. Para disponibilizar nos seus projetos do Claude Code, o destino pessoal documentado é `~/.claude/skills/landing-page-job/`.

Se já existir uma skill com esse nome, compare e mescle antes de substituir. Não é necessário copiar o `CLAUDE.md` do workshop para usar esta skill. Dentro deste kit, o `CLAUDE.md` foi atualizado para separar a rota landing page da rota apresentação.

Verifique no Claude Code se `/landing-page-job` aparece. A pasta em um repositório não significa instalação no seu computador. A estrutura, invocação e localização seguem a [documentação oficial de skills](https://code.claude.com/docs/en/skills).

## Imagens e conectores

O fluxo usa **Magnific → GPT Image 2.5 Sunburst → PNG transparente** para criar os assets recortados. O adaptador `generate_magnific.py` fixa a variante Sunburst, pede uma imagem, acompanha o ID da tarefa e confere o PNG recebido. Para fundos completos e Open Graph, há a opção `--opaque`. [Contrato e preparação](../.claude/skills/landing-page-job/references/magnific.md).

O provedor confirmado é **Magnific, em magnific.com**. A seleção do modelo é `variant: sunburst`; o nome da API direta OpenAI não deve ser copiado como se fosse o identificador desse provedor.

A pasta inclui tudo que pertence à skill, mas a execução real precisa de `MAGNIFIC_API_KEY` e Pillow no ambiente. Não é preciso instalar um servidor MCP de imagens para usar o script; o MCP oficial é uma alternativa de acesso documentada. Playwright MCP pode completar a revisão no navegador.

O adaptador direto OpenAI permanece disponível para uma escolha explícita, sem substituição automática do provedor. A presença do código não gera cobrança nem instala conectores.

As referências visuais da nova página governam a geração: órbitas, planetas, preto e lima não são impostos a toda landing page.

## Retomar e revisar

Os registros ficam em `docs/landing-page-job/` do projeto de destino. A skill retoma o estado registrado, preserva decisões e evita perguntar novamente pelo que já sabe. Para vários jobs em um mesmo repositório, usa subpastas separadas.

Feedback útil:

```text
Na seção de inscrição, o botão fica pouco visível no celular.
Quero manter o texto e a identidade, mas dar mais destaque à ação.
O restante está aprovado.
```

## Limites da verificação deste pacote

Os arquivos e recursos foram preparados e verificados localmente; o teste de portabilidade usa somente a pasta da skill. A execução pelo Claude Code e uma chamada real ao provedor de imagens precisam ocorrer no ambiente em que você vai usá-la. A skill não foi instalada automaticamente no seu Mac.

## Melhor entrada para um job

Informe **oferta + público + ação principal**, e anexe referências e materiais que já existirem. O comando funciona sem esses dados, mas fornecê-los permite começar diretamente na definição dos critérios e na construção.
