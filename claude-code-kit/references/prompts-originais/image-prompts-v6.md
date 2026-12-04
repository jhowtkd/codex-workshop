> Cópia documental dos prompts e registros da apresentação original. As referências a ImageGen nativo descrevem o ambiente anterior; a geração dentro do Claude Code depende do conector/API configurado no kit. Não acompanha imagens ou capturas.

> **Versão histórica:** o pet claro descrito como `dudu.png` foi substituído pelo avatar verde real fornecido por Jhonatan na V7. Não usar esse prompt como identidade vigente do Dudu. Os prompts dos astros continuam úteis como referência de estilo.

# Imagens da masterclass — V6

## Direção e uso

Seis PNGs separados em `assets/v6/`, gerados individualmente pelo image_gen built-in. O built-in não expõe um nome de modelo selecionável nesta interface. Nenhuma geração por CLI, atlas, edição de código ou imagem criada por Python.

Referência de estilo: `assets/orbital-hero.png`, a abertura aprovada, examinada antes da geração. `assets/orbital-token.png` também foi examinado. A referência conserva luz, materiais e linguagem espacial; os novos objetos são originais. Abertura preservada.

- `orbits.png`: composição escultórica para Chat / LLM / Agente; os rótulos permanecem em HTML.
- `moon.png`, `earth.png`, `sun.png`, `astra.png`: quatro astros independentes, para quatro colunas.
- `dudu.png`: pet original de demonstração, com olhar orientado à direita para ocupar a coluna esquerda.

Todos foram pedidos com transparência real. Os arquivos originais produzidos pelo gerador foram copiados para o projeto, sem recorte, retoque ou regravação raster. Dimensões e hashes estão registrados ao final.

## Dots: referência editorial

Pesquisa oficial consultada em 02/12/2026:

- [Bringing dots to more people in ChatGPT](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/).
- [Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot).

O Help descreve a escolha de nome, personagem ou pet e a possibilidade de gerar um pet. Isso permite um personagem didático próprio; não estabelece um mascote único oficial. Dudu aqui é uma criação ilustrativa da masterclass, não uma captura, identidade oficial ou evidência de um dot configurado na conta.

## Prompts completos

### orbits.png

```text
Use case: stylized-concept. Asset type: original raster illustration for a premium live workshop presentation. Match the provided reference image only in its material vocabulary and light: brushed silver chrome, luminous ivory, soft ice-blue reflections, a restrained pale-lime rim. Create a new object, not a copy of the reference composition. Sophisticated physically based 3D product rendering, fine material texture, clear silhouette, deep dimensional form, meticulous studio lighting. Keep the whole object inside the frame with 10–14% clear margin. True transparent background with clean alpha edges, including the gaps within the object. No floor, no cast floor shadow, no scene, no backdrop, no baked black rectangle, no checkerboard. No letters, words, numbers, logo, watermark, UI, labels, arrows, or diagram notation. No purple galaxy, no colorful nebula, no busy particles, no extra props. Primary request: one striking orbital sculpture to accompany the conceptual question Chat / LLM / Agent. Square canvas. A modest luminous milk-glass sphere at the center, surrounded by exactly three broad elegant orbital ellipse bands at different tilts. The bands are brushed silver on the light-facing surfaces and dark polished chrome on the undersides, with an extremely subtle pale-lime reflection along one edge. The three bands read as a coherent dimensional system, with uncluttered gaps, graceful overlapping arcs, and no detached spheres or satellites. The complete sculpture is centered and occupies about 80% of the square. Camera: three-quarter view, long lens, slightly above the object. Beautifully controlled highlights from upper left. This is a conceptual editorial sculpture, not a scientific diagram. Strong visual hierarchy, quiet and monumental.
```

### moon.png

```text
Use case: stylized-concept. Asset type: original raster illustration for a premium live workshop presentation. Match the provided reference image only in its material vocabulary and light: brushed silver chrome, luminous ivory, soft ice-blue reflections, a restrained pale-lime rim. Create a new object, not a copy of the reference composition. Sophisticated physically based 3D product rendering, fine material texture, clear silhouette, deep dimensional form, meticulous studio lighting. Keep the whole object inside the frame with 10–14% clear margin. True transparent background with clean alpha edges, including the gaps within the object. No floor, no cast floor shadow, no scene, no backdrop, no baked black rectangle, no checkerboard. No letters, words, numbers, logo, watermark, UI, labels, arrows, or diagram notation. No purple galaxy, no colorful nebula, no busy particles, no extra props. Primary request: a single recognizably lunar sphere, full round Moon, sculpted in pale grey and ivory mineral material. Square canvas. Keep realistic, restrained crater topography and broad darker lunar plains: not a featureless ball. Camera and framing for a coordinated four-object family: sphere centered, diameter 72% of the canvas, front three-quarter lighting, upper-left soft ivory key, gently shaded lower right, tiny pale-lime reflection at the lower rim. Matte pearly stone with minute metallic highlights, neutral cool shadows, visible relief. No rings, no satellites, no surrounding stars, no face. All four model objects will be displayed at equal size, so make this whole Moon crisp and legible at small scale.
```

### earth.png

```text
Use case: stylized-concept. Asset type: original raster illustration for a premium live workshop presentation. Match the provided reference image only in its material vocabulary and light: brushed silver chrome, luminous ivory, soft ice-blue reflections, a restrained pale-lime rim. Create a new object, not a copy of the reference composition. Sophisticated physically based 3D product rendering, fine material texture, clear silhouette, deep dimensional form, meticulous studio lighting. Keep the whole object inside the frame with 10–14% clear margin. True transparent background with clean alpha edges, including the gaps within the object. No floor, no cast floor shadow, no scene, no backdrop, no baked black rectangle, no checkerboard. No letters, words, numbers, logo, watermark, UI, labels, arrows, or diagram notation. No purple galaxy, no colorful nebula, no busy particles, no extra props. Primary request: a single recognizably terrestrial globe with visible continents and soft thin cloud swirls, centered on the Atlantic so the landmasses remain recognizable. Stylized premium Earth sculpture, not a cartographic diagram. Square canvas. Camera and framing for a coordinated four-object family: globe centered, diameter 72% of the canvas, front three-quarter lighting, upper-left soft ivory key and gently shaded lower right. Oceans in muted dark ice blue with a polished glass depth, continents in mineral ivory and silver grey, restrained pearly white clouds. Very fine cool atmospheric rim and a tiny pale-lime reflection at the lower edge. Overall palette predominantly ivory, silver and desaturated ice blue, no saturated green or bright cyan. No rings, no satellites, no surrounding stars, no face. Whole globe visible and crisp at small scale.
```

### sun.png

```text
Use case: stylized-concept. Asset type: original raster illustration for a premium live workshop presentation. Match the provided reference image only in its material vocabulary and light: brushed silver chrome, luminous ivory, soft ice-blue reflections, a restrained pale-lime rim. Create a new object, not a copy of the reference composition. Sophisticated physically based 3D product rendering, fine material texture, clear silhouette, deep dimensional form, meticulous studio lighting. Keep the whole object inside the frame with 10–14% clear margin. True transparent background with clean alpha edges, including the gaps within the object. No floor, no cast floor shadow, no scene, no backdrop, no baked black rectangle, no checkerboard. No letters, words, numbers, logo, watermark, UI, labels, arrows, or diagram notation. No purple galaxy, no colorful nebula, no busy particles, no extra props. Primary request: a single radiant Sun, recognizable as a luminous stellar sphere, in a restrained warm-ivory and pale-lime palette. Square canvas. Framing for a coordinated four-object family: solar disc centered, diameter about 68% of the canvas, a fine short corona expands to at most 80%. The sphere has finely resolved surface granulation and a few elegant small flowing plasma arcs close to the edge, not a violent explosion. Luminous ivory and very pale warm straw surface, some dimensional grey-silver shadow detail, soft pale-lime halo restricted close to the edge. Preserve fine detail instead of blowing the whole disc out to pure white. Clean alpha around the corona; no opaque background, no broad haze filling the image. No orange-red fireball, no yellow cartoon sun, no spikes drawn as an icon, no face, no rings, no satellites.
```

### astra.png

```text
Use case: stylized-concept. Asset type: original raster illustration for a premium live workshop presentation. Match the provided reference image only in its material vocabulary and light: brushed silver chrome, luminous ivory, soft ice-blue reflections, a restrained pale-lime rim. Create a new object, not a copy of the reference composition. Sophisticated physically based 3D product rendering, fine material texture, clear silhouette, deep dimensional form, meticulous studio lighting. Keep the whole object inside the frame with 10–14% clear margin. True transparent background with clean alpha edges, including the gaps within the object. No floor, no cast floor shadow, no scene, no backdrop, no baked black rectangle, no checkerboard. No letters, words, numbers, logo, watermark, UI, labels, arrows, or diagram notation. No purple galaxy, no colorful nebula, no busy particles, no extra props. Primary request: one original astral star sculpture to represent the name Astra, distinct from the Sun and planets. Square canvas. A dimensional eight-point celestial star: four elongated primary rays and four shorter diagonal rays, all smooth, tapered, softly rounded and elegantly faceted. A small luminous frosted-glass core is integrated into brushed silver and ivory chrome surfaces. A very subtle pale-lime glow lives within the core and along two inner edges. Framing for a coordinated four-object family: centered star occupies about 76% of the canvas, viewed in a slight three-quarter angle, upper-left soft ivory key, gently shaded lower right. A beautifully crafted cosmic object with believable thickness and depth, not a flat vector symbol, not a logo, not a snowflake. No surrounding sparkle field, no starfield, no planets, no orbit bands.
```

### dudu.png

```text
Use case: stylized-concept. Asset type: original raster illustration for a premium live workshop presentation. Match the provided reference image only in its material vocabulary and light: brushed silver chrome, luminous ivory, soft ice-blue reflections, a restrained pale-lime rim. Create a new object, not a copy of the reference composition. Sophisticated physically based 3D product rendering, fine material texture, clear silhouette, deep dimensional form, meticulous studio lighting. Keep the whole object inside the frame with 10–14% clear margin. True transparent background with clean alpha edges, including the gaps within the object. No floor, no cast floor shadow, no scene, no backdrop, no baked black rectangle, no checkerboard. No letters, words, numbers, logo, watermark, UI, labels, arrows, or diagram notation. No purple galaxy, no colorful nebula, no busy particles, no extra props. Primary request: Dudu, an original cute space pet created specifically for this workshop, not an official OpenAI mascot and not an imitation of any existing branded character. Square canvas. A single small round creature with silky short ivory-white fur, a softly plump body, small rounded triangular ears, two expressive dark glass eyes, a tiny charcoal nose and a subtle warm curious smile. Two small visible feet and two short paws, one paw lifted in a gentle greeting. It has one simple thin polished-chrome orbital collar with a tiny pale-lime luminous accent, no other costume or props. Whole body visible. Body occupies about 76% of the frame. Face in a slight three-quarter turn looking gently toward the viewer's right, to suit placement on the left of a slide with copy to its right. Friendly, clever, calm and companionable; charming but not an infant toy or exaggerated caricature. High-end cinematic creature rendering with detailed soft fur, restrained ivory/chrome/pale-lime materials, beautifully controlled rim lighting. Floating naturally in transparent space without a platform or shadow. Do not put the name Dudu into the image.
```

## Arquivos finais

Todos os arquivos têm **1254 × 1254 px**, PNG RGBA com transparência real. A verificação apenas leu metadados e comparou bytes; não houve edição raster. As seis cópias são idênticas às respectivas saídas originais do gerador. Cada imagem veio de uma chamada independente ao built-in.

| Arquivo | SHA-256 |
| --- | --- |
| `assets/v6/orbits.png` | `782cf5543def83dcd68068774c92ce08c2d93903d040fde3f45a846819256839` |
| `assets/v6/moon.png` | `0a1fd229b5c9cc1fa8457274b9fcb960f4c87ec963da3ab446230f93b170cf80` |
| `assets/v6/earth.png` | `f6b7c2cec840a0dcaa83c69ea7b5aa9cc992aca84047632dc5e240db777a12dd` |
| `assets/v6/sun.png` | `9bef764b41062900348b7d00cd1f1cc796c97548d348946600361c722182a2d8` |
| `assets/v6/astra.png` | `752274521545647328cb8c5cbf787941fc99424ca3d8ce0bb494b2d38f23cdf7` |
| `assets/v6/dudu.png` | `8774e898ae976f22da0cd7cae9d49f445ba33f9231867ebf2e3634712f51651e` |

Inspeção visual: seis objetos completos, sem textos ou interface simulada, nas cores da abertura. Lua e Terra têm textura mineral e sombras frias; Sol tem coroa marfim/lima; Astra é uma estrela escultórica cromada; Dudu é um pet original claro com gola orbital. O conjunto é uma metáfora visual para a aula, não uma comparação científica entre modelos.

Os caminhos originais retornados pelo gerador foram preservados em `generated_images/` [caminho absoluto interno suprimido nesta cópia]; os arquivos usados pela apresentação ficam em `assets/v6/`. A ferramenta retornou caminhos locais válidos, portanto não foi necessário decodificar o data URL.

Somente os seis PNGs e este documento foram criados para esta etapa. Nenhum JS/CSS ou ativo da abertura foi alterado.


