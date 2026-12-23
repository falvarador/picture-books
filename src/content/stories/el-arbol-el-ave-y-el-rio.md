---
title: "El árbol, el ave y el río"
slug: "el-arbol-el-ave-y-el-rio"
summary: "Junto a un caudaloso río, un pequeño árbol descubre junto a una avecilla que su verdadero valor no está en su tamaño, sino en el lugar único que ocupa en el mundo."
ageRange: "3-7 años"
readingTime: "4 min"
cover: "/assets/el-arbol-el-ave-y-el-rio/cover/layer-0.webp"
accentColor: "oklch(0.72 0.12 195)"
pageTurnSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/page-turn.mp3"
characters:
  sapling:
    name: Pequeño Árbol
    image: /assets/el-arbol-el-ave-y-el-rio/cast/sapling.webp
    bio: Crece entre las piedras junto al río y sueña con descubrir su propio propósito.
  songbird:
    name: La Avecilla
    image: /assets/el-arbol-el-ave-y-el-rio/cast/songbird.webp
    bio: De plumas brillantes y canto dulce, encuentra el hogar perfecto junto al agua.
    flying: true
  elder_tree:
    name: Árbol Mayor
    image: /assets/el-arbol-el-ave-y-el-rio/cast/elder-tree.webp
    bio: Alto y robusto, mece sus hojas doradas con orgullo bajo el sol y el viento.
  nestlings:
    name: Los Polluelos
    image: /assets/el-arbol-el-ave-y-el-rio/cast/nestlings.webp
    bio: Llenan de vida y alegría el refugio tejido en las ramas del pequeño árbol.
coverLayers:
  layer0: /assets/el-arbol-el-ave-y-el-rio/cover/layer-0.webp
  layer1: particles
  layer2:
    - { character: elder_tree, x: 78, y: 80, height: 76, depth: 0.18, drift: [-2, -4] }
    - { character: sapling, x: 42, y: 92, height: 54, depth: 0.62, drift: [3, -3], flip: true }
    - { character: songbird, x: 56, y: 36, height: 24, depth: 0.78, drift: [-8, 5] }
  layer3: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3.webp
scenes:
  - id: "scene-01"
    label: "Junto al caudaloso río"
    timeOfDay: "day"
    scrubSpeed: 1
    lightDirection: "right"
    copyAlign: "left"
    transition: "parting-foliage"
    placeholderMotif: "river-sapling"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-day.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-01-cue.mp3"
    highlightLabel: "Sentir el río"
    interaction: { effect: splash, label: "Sentir el río" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-01/layer-0.webp"
      mid: particles
      subject:
        - { character: elder_tree, x: 78, y: 78, height: 74, depth: 0.18, drift: [-2, -4] }
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-sad.webp, x: 42, y: 92, height: 56, depth: 0.72, drift: [2, -3], action: lean, flip: true }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3.webp
  - id: "scene-02"
    label: "Los árboles mayores"
    timeOfDay: "day"
    scrubSpeed: 1.05
    lightDirection: "top"
    copyAlign: "left"
    transition: "trunk-wipe"
    placeholderMotif: "elder-trees"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-day.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-02-cue.mp3"
    highlightLabel: "Rayos de sol"
    interaction: { effect: sunbeams, label: "Rayos de sol" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-02/layer-0.webp"
      mid: particles
      subject:
        - { character: elder_tree, x: 72, y: 80, height: 82, depth: 0.22, drift: [-2, -4], action: nod }
        - { character: sapling, x: 34, y: 92, height: 44, depth: 0.74, drift: [2, -3], action: lean, flip: true }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3.webp
  - id: "scene-03"
    label: "Susurros al río"
    timeOfDay: "night"
    scrubSpeed: 0.95
    lightDirection: "top"
    copyAlign: "left"
    transition: "sky-pan"
    placeholderMotif: "moonlit-river"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-night.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-03-cue.mp3"
    highlightLabel: "Llamar luciérnagas"
    interaction: { effect: fireflies, label: "Llamar luciérnagas" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-03/layer-0.webp"
      mid: particles
      subject:
        - { character: elder_tree, x: 80, y: 78, height: 62, depth: 0.14, drift: [-1, -3] }
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-sad.webp, x: 46, y: 92, height: 58, depth: 0.68, drift: [2, -3], action: lean }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-night.webp
  - id: "scene-04"
    label: "La llegada de la avecilla"
    timeOfDay: "dawn"
    scrubSpeed: 1
    lightDirection: "right"
    copyAlign: "right"
    transition: "parting-foliage"
    placeholderMotif: "dawn-arrival"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-dawn.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-04-cue.mp3"
    highlightLabel: "Brisa de mañana"
    interaction: { effect: wind, label: "Brisa de mañana" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-04/layer-0.webp"
      mid: particles
      subject:
        - { character: elder_tree, x: 24, y: 78, height: 70, depth: 0.16, drift: [2, -4], flip: true }
        - { character: sapling, x: 64, y: 92, height: 52, depth: 0.64, drift: [-2, -3], action: nod }
        - { character: songbird, x: 56, y: 38, height: 24, depth: 0.82, drift: [-10, 8], action: soar }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-dawn.webp
  - id: "scene-05"
    label: "La pregunta tímida"
    timeOfDay: "dawn"
    scrubSpeed: 0.95
    lightDirection: "left"
    copyAlign: "right"
    transition: "sky-pan"
    placeholderMotif: "shy-question"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-dawn.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-05-cue.mp3"
    highlightLabel: "Hojas al viento"
    interaction: { effect: leaf-trail, label: "Hojas al viento" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-05/layer-0.webp"
      mid: particles
      subject:
        - { character: sapling, x: 42, y: 92, height: 66, depth: 0.52, drift: [2, -4], action: lean }
        - { character: songbird, pose: /assets/el-arbol-el-ave-y-el-rio/poses/songbird-nest.webp, x: 51, y: 55.5, height: 26, depth: 0.52, drift: [2, -4], action: nod }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-dawn.webp
  - id: "scene-06"
    label: "Un lugar perfecto"
    timeOfDay: "day"
    scrubSpeed: 1
    lightDirection: "center"
    copyAlign: "left"
    transition: "trunk-wipe"
    placeholderMotif: "perfect-shade"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-day.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-06-cue.mp3"
    highlightLabel: "Compartir calidez"
    interaction: { effect: kindness, label: "Compartir calidez" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-06/layer-0.webp"
      mid: particles
      subject:
        - { character: sapling, x: 48, y: 93, height: 68, depth: 0.54, drift: [2, -4], action: nod, flip: true }
        - { character: songbird, pose: /assets/el-arbol-el-ave-y-el-rio/poses/songbird-nest.webp, x: 56, y: 54, height: 26, depth: 0.54, drift: [2, -4], action: nod }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3.webp
  - id: "scene-07"
    label: "Alegría al amanecer"
    timeOfDay: "dawn"
    scrubSpeed: 0.95
    lightDirection: "right"
    copyAlign: "left"
    transition: "golden-reveal"
    placeholderMotif: "dawn-joy"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-dawn.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-07-cue.mp3"
    highlightLabel: "Cantar al amanecer"
    interaction: { effect: meadow, label: "Cantar al amanecer" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-07/layer-0.webp"
      mid: particles
      subject:
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-happy.webp, x: 46, y: 93, height: 68, depth: 0.54, drift: [2, -4], action: nod }
        - { character: nestlings, x: 49.5, y: 58, height: 19, depth: 0.54, drift: [2, -4], action: hop }
        - { character: songbird, x: 72, y: 34, height: 24, depth: 0.78, drift: [-8, 5], action: soar }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-dawn.webp
  - id: "scene-08"
    label: "Un lugar en el mundo"
    timeOfDay: "dusk"
    scrubSpeed: 0.9
    lightDirection: "center"
    copyAlign: "left"
    transition: "golden-reveal"
    placeholderMotif: "golden-river-finale"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-dusk.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-08-cue.mp3"
    highlightLabel: "Brisa dorada"
    interaction: { effect: golden-leaves, label: "Brisa dorada" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-08/layer-0.webp"
      mid: golden-leaves
      subject:
        - { character: elder_tree, x: 80, y: 80, height: 74, depth: 0.16, drift: [-2, -4] }
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-happy.webp, x: 40, y: 93, height: 62, depth: 0.56, drift: [3, -4], action: nod }
        - { character: nestlings, x: 43.5, y: 62, height: 18, depth: 0.56, drift: [3, -4], action: hop }
        - { character: songbird, x: 62, y: 34, height: 22, depth: 0.8, drift: [-8, 4], action: soar }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-dusk.webp
---

## scene-01

Junto a un caudaloso río, donde el agua murmuraba secretos al viento y las piedras dormían inmóviles bajo la corriente, crecía un pequeño árbol. Aunque deseaba alzar sus ramas al cielo como sus hermanos, las grandes piedras a su alrededor bloqueaban sus raíces, impidiéndole extenderse con libertad.

## scene-02

Los árboles mayores se mecían con orgullo bajo el sol, sus hojas brillaban al reflejar la luz dorada y sus troncos robustos soportaban la fuerza del viento. El pequeño árbol los observaba con anhelo.

## scene-03

—¿Por qué no puedo ser como ellos? —susurraba cada noche al río, esperando una respuesta entre sus aguas inquietas.

Sentía que jamás sería tan grande ni fuerte como sus hermanos. A veces, cuando la brisa nocturna traía murmullos de aves anidando en los árboles altos, el pequeño árbol cerraba los ojos con tristeza. Ninguna ave le había elegido jamás.

## scene-04

Hasta que, una mañana, llegó una avecilla de plumas brillantes. Revoloteó de un árbol a otro, inspeccionando cada rincón con atención. El pequeño árbol la observó en silencio, sabiendo que pronto se posaría en alguno de sus majestuosos hermanos. Pero, para su sorpresa, el ave descendió lentamente y aterrizó sobre su frágil tronco.

## scene-05

—¿Por qué has decidido construir tu nido en mí y no en mis grandes hermanos? —preguntó el árbol con timidez, sus hojas temblando con el viento.

## scene-06

El ave, mientras entretejía su nido con ramas finas y suaves, respondió con dulzura:

—Porque aquí, junto al río, encuentro lo que necesito. La sombra que me das es perfecta, y tu cercanía al agua me permite beber sin alejarme demasiado. Para mí, lo importante no es lo grande que eres, sino lo bien que encajas en mi mundo.

## scene-07

El árbol pequeño quedó en silencio, reflexionando sobre las palabras del ave. Por primera vez, no se sintió menos que sus hermanos. Entendió que la vida tenía formas únicas de dar propósito a cada ser.

Los días pasaron, y el árbol pequeño sintió algo nuevo: alegría. La avecilla cantaba al amanecer, sus trinos llenaban el aire con melodías que parecían una conversación con el río. Y pronto, el nido cobró vida con pequeños polluelos que piaban en su refugio.

## scene-08

El árbol ya no se comparaba más con sus hermanos. Comprendió que cada ser encuentra su propósito a su debido tiempo. Y así, bajo la suave melodía del río, el pequeño árbol abrazó con gratitud su lugar en el mundo, sabiendo que, a pesar de sus diferencias eso no significaba ser menos importante que los demás.

*Y Colorín colorado, esta historia y este cuento se han acabado.*
