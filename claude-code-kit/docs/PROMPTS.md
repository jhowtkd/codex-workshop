# Prompt library (Biblioteca de prompts)

Os textos abaixo são **prompts reutilizáveis formalizados a partir do processo**. Os prompts históricos das ilustrações estão em `references/prompts-originais/`. Preencha os campos entre colchetes antes de executar. Use o menor prompt que resolva a etapa; não cole esta biblioteca inteira em toda conversa.

## 01. Inventário do ambiente

```text
Leia CLAUDE.md e briefing.md. Identifique as capacidades disponíveis para este
projeto: arquivos, terminal, busca web, navegador, geração/edição de imagens e Git.

Para cada uma, informe a ferramenta real, o que conseguiu verificar e a pendência
concreta. Diferencie ferramenta instalada, ferramenta autenticada e operação já
testada. Não considere que uma skill instala o conector que ela descreve.

Avance no trabalho que já é possível. Nesta etapa, não gere imagens pagas nem
publique. Entregue um mapa curto de preparação e comece o storyboard.
```

## 02. Roteiro e storyboard

```text
/workshop-storyboard

Crie uma apresentação de [duração] para [público]. Ao final, a pessoa precisa
conseguir [resultado observável]. É uma apresentação conduzida ao vivo.

Organize cada cena com id estável, pergunta ou ideia central, visual principal,
estados de avanço, fala sugerida, tempo, fontes e critério de compreensão.

Use linguagem didática e exemplos próximos da rotina do público. Quando aparecer
um termo técnico, explique a função e uma analogia curta. Evite index.html,
terminal e outros detalhes de implementação como exemplo para uma plateia não dev.

Separe texto projetado e notas. Reserve tempo para a demonstração e transições.
Não inclua exemplos de clientes identificáveis. Registre dúvidas e dados que
precisam de pesquisa; não preencha lacunas com recursos ou números inventados.
```

## 03. Direção visual a partir de uma referência

```text
/workshop-art-direction

Analise [referência visual] para extrair ritmo, escala de tipografia, contraste,
densidade e movimento. A nova identidade é [marca/tema], conforme o briefing.

Defina tokens de cor, tipo, espaço, material, câmera, luz e motion. Classifique
o que será imagem gerada, HTML/SVG, captura real ou vídeo.

Prepare três cenas representativas: abertura, diagrama por etapas e interface
ampliada. Quero uma linguagem que funcione nas três e possa chegar ao final da
apresentação sem perder personalidade. Mantenha textos e gráficos editáveis.
```

## 04. Planejamento de assets

```text
Leia storyboard e design-tokens. Faça uma lista de imagens por função, não uma
imagem para cada slide automaticamente. Para cada asset, defina nome, cena,
sujeito, proporção, margem, referência, necessidade de alpha e texto alternativo.

Identifique onde reutilizar a mesma peça. Comece pela imagem que vai estabelecer
material e luz da família; depois derive as demais usando a referência aprovada.
Produza o manifesto e os prompts antes de chamar o provedor.
```

## 05. Objeto orbital transparente

```text
/workshop-image-assets token orbital

Use os tokens aprovados e a referência [arquivo]. Gere um único objeto orbital
3D para sobreposição em slides HTML. Prata escovada, esfera escura ou vidro
opalino e uma borda de luz lima discreta. Vista em três quartos, luz principal
no alto à esquerda, objeto inteiro e margem transparente de 10–14%.

Sem piso, sombra de piso, cenário, retângulo preto, quadriculado, texto, números,
logo ou partículas extras. Preserve os espaços transparentes entre as órbitas.

Use a API Magnific com a variante Sunburst da família GPT Image 2.5 documentada,
formato PNG e background transparent. Use o adaptador generate_magnific.py,
preserve o ID da tarefa e retome com --resume se a execução for interrompida.
Salve PNG versionado, registre os parâmetros e execute a checagem de alpha. Depois confira
as bordas em fundos claro e escuro e integre a peça à cena prevista.

A geração autorizada nesta etapa é [quantidade/limite já definido no briefing].
```

## 06. Família de imagens consistente

```text
Use [asset aprovado] apenas como referência de material, câmera, luz e acabamento.
Crie [Lua/Terra/Sol/astro] como sujeito novo. Mantenha a escala aparente, a direção
da iluminação, a intensidade do verde e o espaço livre nas bordas.

Não copie os anéis se o sujeito não os pede. Não altere a paleta para as cores
mais óbvias do objeto quando isso quebrar a família. O sujeito precisa continuar
reconhecível. Entregue uma peça por arquivo com alpha real, sem rótulos incorporados.
```

## 07. Edição pontual e preservação de identidade

```text
Edite [imagem] e altere somente [mudança]. Preserve enquadramento, proporção,
materiais, iluminação e todos os elementos que não foram citados.

Se for o Dudu, use a imagem real fornecida como referência obrigatória. Preserve
olhos, textura verde e gravata. Não substitua por outro pet nem por um ícone genérico.

Se a alteração for remoção de fundo, entregue alpha real e confira os contornos.
Se o procedimento generativo mudar a identidade ou detalhes que precisam ser
exatos, não aprove a versão: mantenha o original e indique o ajuste necessário.
```

## 08. Construção da cena e do avanço

```text
/workshop-interaction [id da cena]

Implemente os estados definidos no storyboard. A primeira tela precisa criar
uma pergunta; cada avanço deve revelar uma parte da explicação ou uma consequência.

Use uma máquina de estados única. Avançar, voltar, reiniciar e saltar diretamente
para uma etapa devem renderizar o estado correto. A conclusão da animação não
pode ser pré-requisito para o teclado responder.

Confira particularmente os elementos que saem de cena: textos, rótulos e linhas
não podem permanecer sobre o próximo estado. Reserve áreas estáveis para texto
e imagem. Respeite redução de movimento, foco e navegação do apresentador.
```

## 09. Interface real e plano de prints

```text
Crie um plano de captura para mostrar [recursos]. Para cada print, descreva a tela,
o estado, a região a enquadrar, a ação anterior necessária e o detalhe que será
explicado. Use um projeto neutro e confira a presença de dados de clientes.

Preserve as imagens originais e registre versão, data, origem e limitações.
Quando possível, use o mesmo print para visão geral e zoom por CSS.

Se não conseguir acessar uma função, marque o item como pendente. Se usar uma
reconstrução HTML para explicar o conceito, identifique-a como demonstração
ilustrativa e não como captura do produto. Não peça ao gerador para fabricar prints.
```

## 10. Dados, preços e Pareto

```text
Pesquise [modelos/medidas] nas fontes primárias e no benchmark solicitado.
Registre URL, data, versão, unidade, moeda, entrada/saída, contexto do teste e
limites de comparabilidade. Diferencie tarifa por token, consumo e custo por tarefa.

Mantenha os dados em JSON e os gráficos em SVG/código. No gráfico de custo versus
inteligência, explique quais eixos queremos minimizar/maximizar. Calcule os pontos
não dominados: um ponto fica fora da fronteira se outro custar o mesmo ou menos,
atingir inteligência igual ou maior e for estritamente melhor em pelo menos um eixo.

Não trate preço por token como custo por tarefa medido. Se faltar o dado, marque
como indisponível ou apresente uma simulação com hipóteses explícitas.
```

## 11. Revisão sem perder o que foi aprovado

```text
/workshop-review

Feedback desta rodada:
- [cena/etapa]: [problema observado] → [resultado esperado].
- [cena/etapa]: aprovada.

Transforme os ajustes em itens verificáveis. Preserve as cenas aprovadas.
Corrija primeiro sobreposição, legibilidade e estados; depois refine o acabamento.
Não reescreva a apresentação inteira para resolver uma questão local.

Após corrigir, percorra no navegador as etapas alteradas e as transições vizinhas.
Se mover cenas, atualize mapa, notas, contagem e links. Informe o que foi corrigido,
o que foi observado e o que continua pendente, sem declarar teste não executado.
```

## 12. Segunda revisão independente

```text
Use o subagente workshop-reviewer para ler briefing, storyboard, arquivos das
cenas alteradas e as capturas da verificação. Peça problemas concretos por cena
e etapa, indicando efeito para o público e sugestão de correção.

O subagente não deve modificar arquivos. Ele deve distinguir inspeção de código,
inspeção de captura e comportamento realmente executado. A decisão de alterar
fica com o agente principal, considerando o feedback e as aprovações existentes.
```

## 13. Open Graph e compartilhamento

```text
Crie uma capa de compartilhamento com a identidade aprovada, título legível em
miniatura e pouca informação. Use o texto exato [título] e [subtítulo curto].

Configure no HTML inicial title, description, canonical, og:title, og:description,
og:type, og:url, og:image, tipo/dimensões/alt e Twitter Card de imagem grande.
Use o domínio real da publicação e um arquivo de imagem versionado.

Confira as dimensões reais e a ortografia. Após publicar, verifique a entrega
anônima da página e da imagem quando o acesso for público. Preserve a audiência
existente. Não afirme teste dentro de um aplicativo de compartilhamento se só
conferiu o HTML e o arquivo de imagem.
```

## 14. Entrega

```text
/workshop-release

Prepare a entrega no destino [autorizado no briefing]. Verifique build, imagens
referenciadas, navegação das cenas alteradas, notas, fontes e Open Graph.

Registre no repositório somente o material necessário à entrega. Não inclua chaves,
capturas privadas de teste ou arquivos temporários. Confirme que a cópia contém
os assets necessários; enumere ausências reais sem ocultá-las.

Se a publicação já estiver autorizada, execute e verifique a versão. Se for uma
entrega local, deixe os arquivos e instruções prontos. Resuma resultado, teste
executado e limites. Não encerre na proposta quando a ação já está autorizada.
```
