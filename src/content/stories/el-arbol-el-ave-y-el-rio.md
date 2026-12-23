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
    highlightLabel: "Despertar el río"
    interaction: { effect: river-current, label: "Despertar el río" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-01/layer-0.webp"
      mid: particles
      subject:
        - { character: elder_tree, x: 78, y: 78, height: 74, depth: 0.18, drift: [-2, -4] }
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-reaching.webp, x: 41, y: 92, height: 64, depth: 0.72, drift: [2, -3] }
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
    highlightLabel: "Iluminar las copas"
    interaction: { effect: canopy-light, label: "Iluminar las copas" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-02/layer-0.webp"
      mid: particles
      subject:
        - { character: elder_tree, pose: /assets/el-arbol-el-ave-y-el-rio/poses/elder-proud.webp, x: 72, y: 80, height: 88, depth: 0.22, drift: [-2, -4] }
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-admiring.webp, x: 34, y: 92, height: 52, depth: 0.74, drift: [2, -3] }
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
    highlightLabel: "Susurrar al río"
    interaction: { effect: river-whisper, label: "Susurrar al río" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-03/layer-0.webp"
      mid: particles
      subject:
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-whispering.webp, x: 52, y: 92, height: 81, depth: 0.68, drift: [1, -2] }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-night.webp
  - id: "scene-04"
    label: "El sueño del arbolito"
    timeOfDay: "night"
    scrubSpeed: 0.95
    lightDirection: "top"
    copyAlign: "left"
    transition: "trunk-wipe"
    placeholderMotif: "moon-feather"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-night.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-04-cue.mp3"
    highlightLabel: "Seguir la pluma"
    interaction: { effect: moon-feather, label: "Seguir la pluma" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-04/layer-0.webp"
      mid: particles
      subject:
        - { character: elder_tree, pose: /assets/el-arbol-el-ave-y-el-rio/poses/elder-sleeping.webp, x: 73, y: 80, height: 88, depth: 0.18, drift: [-1, -2] }
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-lonely.webp, x: 30, y: 93, height: 55, depth: 0.64, drift: [2, -2] }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-night.webp
  - id: "scene-05"
    label: "La llegada de la avecilla"
    timeOfDay: "dawn"
    scrubSpeed: 1
    lightDirection: "right"
    copyAlign: "right"
    transition: "parting-foliage"
    placeholderMotif: "scouting-flight"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-dawn.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-05-cue.mp3"
    highlightLabel: "Revolotear entre árboles"
    interaction: { effect: scouting-flight, label: "Revolotear entre árboles" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-05/layer-0.webp"
      mid: particles
      subject:
        - { character: elder_tree, x: 28, y: 79, height: 75, depth: 0.26, drift: [1, -3], flip: true }
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-curious.webp, x: 70, y: 90, height: 46, depth: 0.62, drift: [-1, -2] }
        - { character: songbird, pose: /assets/el-arbol-el-ave-y-el-rio/poses/songbird-scouting.webp, x: 65, y: 38, height: 24, depth: 0.84, drift: [-8, 5], action: soar }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-dawn.webp
  - id: "scene-06"
    label: "Una rama inesperada"
    timeOfDay: "dawn"
    scrubSpeed: 1
    lightDirection: "right"
    copyAlign: "right"
    transition: "sky-pan"
    placeholderMotif: "dawn-arrival"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-dawn.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-06-cue.mp3"
    highlightLabel: "Guiar a la avecilla"
    interaction: { effect: first-landing, label: "Guiar a la avecilla" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-06/layer-0.webp"
      mid: particles
      subject:
        - { character: elder_tree, pose: /assets/el-arbol-el-ave-y-el-rio/poses/elder-kind.webp, x: 24, y: 78, height: 70, depth: 0.16, drift: [2, -4], flip: true }
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-surprised.webp, x: 64, y: 92, height: 60, depth: 0.64, drift: [-2, -3] }
        - { character: songbird, x: 67, y: 50, height: 24, attachedTo: sapling }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-dawn.webp
  - id: "scene-07"
    label: "La pregunta tímida"
    timeOfDay: "dawn"
    scrubSpeed: 0.95
    lightDirection: "left"
    copyAlign: "right"
    transition: "sky-pan"
    placeholderMotif: "shy-question"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-dawn.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-07-cue.mp3"
    highlightLabel: "Hacer temblar las hojas"
    interaction: { effect: shy-leaves, label: "Hacer temblar las hojas" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-07/layer-0.webp"
      mid: particles
      subject:
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-shy.webp, x: 42, y: 92, height: 86, depth: 0.52, drift: [2, -4] }
        - { character: songbird, pose: /assets/el-arbol-el-ave-y-el-rio/poses/songbird-listening.webp, x: 50, y: 36, height: 28, attachedTo: sapling }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-dawn.webp
  - id: "scene-08"
    label: "Un nido entre las ramas"
    timeOfDay: "day"
    scrubSpeed: 1
    lightDirection: "center"
    copyAlign: "left"
    transition: "trunk-wipe"
    placeholderMotif: "perfect-shade"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-day.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-08-cue.mp3"
    highlightLabel: "Tejer el nido"
    interaction: { effect: weave-nest, label: "Tejer el nido" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-08/layer-0.webp"
      mid: particles
      subject:
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-listening.webp, x: 47, y: 97, height: 98, depth: 0.63, drift: [-2, -2] }
        - { character: songbird, pose: /assets/el-arbol-el-ave-y-el-rio/poses/songbird-nest.webp, x: 51, y: 33, height: 38, attachedTo: sapling }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3.webp
  - id: "scene-09"
    label: "Un lugar perfecto"
    timeOfDay: "day"
    scrubSpeed: 1
    lightDirection: "center"
    copyAlign: "left"
    transition: "sky-pan"
    placeholderMotif: "river-shade"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-day.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-09-cue.mp3"
    highlightLabel: "Jugar con las gotas"
    interaction: { effect: river-shade, label: "Jugar con las gotas" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-09/layer-0.webp"
      mid: particles
      subject:
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-touched.webp, x: 58, y: 88, height: 86, depth: 0.54, drift: [2, -4] }
        - { character: songbird, pose: /assets/el-arbol-el-ave-y-el-rio/poses/songbird-explaining.webp, x: 55, y: 31, height: 32, attachedTo: sapling }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3.webp
  - id: "scene-10"
    label: "El valor del arbolito"
    timeOfDay: "day"
    scrubSpeed: 1
    lightDirection: "center"
    copyAlign: "left"
    transition: "golden-reveal"
    placeholderMotif: "new-buds"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-day.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-10-cue.mp3"
    highlightLabel: "Hacer brotar las hojas"
    interaction: { effect: new-buds, label: "Hacer brotar las hojas" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-10/layer-0.webp"
      mid: particles
      subject:
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-reflecting.webp, x: 44, y: 93, height: 89, depth: 0.58, drift: [3, -2] }
        - { character: songbird, pose: /assets/el-arbol-el-ave-y-el-rio/poses/songbird-resting.webp, x: 45, y: 36, height: 24, attachedTo: sapling }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3.webp
  - id: "scene-11"
    label: "Alegría al amanecer"
    timeOfDay: "dawn"
    scrubSpeed: 0.95
    lightDirection: "right"
    copyAlign: "left"
    transition: "golden-reveal"
    placeholderMotif: "dawn-joy"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-dawn.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-11-cue.mp3"
    highlightLabel: "Cantar en familia"
    interaction: { effect: dawn-chorus, label: "Cantar en familia" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-11/layer-0.webp"
      mid: particles
      subject:
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-singing.webp, x: 44, y: 93, height: 84, depth: 0.54, drift: [2, -4] }
        - { character: nestlings, x: 44, y: 38, height: 21, attachedTo: sapling }
        - { character: songbird, pose: /assets/el-arbol-el-ave-y-el-rio/poses/songbird-singing.webp, x: 76, y: 27, height: 27, depth: 0.78, drift: [-4, 4], action: soar }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-dawn.webp
  - id: "scene-12"
    label: "Cada árbol es único"
    timeOfDay: "dusk"
    scrubSpeed: 0.9
    lightDirection: "center"
    copyAlign: "left"
    transition: "sky-pan"
    placeholderMotif: "shared-light"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-dusk.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-12-cue.mp3"
    highlightLabel: "Unir sus luces"
    interaction: { effect: shared-light, label: "Unir sus luces" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-12/layer-0.webp"
      mid: particles
      subject:
        - { character: elder_tree, pose: /assets/el-arbol-el-ave-y-el-rio/poses/elder-kind.webp, x: 77, y: 82, height: 83, depth: 0.18, drift: [-2, -3] }
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-confident.webp, x: 31, y: 92, height: 63, depth: 0.62, drift: [2, -3], flip: true }
        - { character: nestlings, pose: /assets/el-arbol-el-ave-y-el-rio/poses/nestlings-watching.webp, x: 31, y: 51, height: 16, attachedTo: sapling }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-dusk.webp
  - id: "scene-13"
    label: "Un lugar en el mundo"
    timeOfDay: "dusk"
    scrubSpeed: 0.9
    lightDirection: "center"
    copyAlign: "left"
    transition: "golden-reveal"
    placeholderMotif: "golden-river-finale"
    ambience: "/assets/el-arbol-el-ave-y-el-rio/audio/river-dusk.mp3"
    highlightSfx: "/assets/el-arbol-el-ave-y-el-rio/audio/scene-13-cue.mp3"
    highlightLabel: "Abrazar con hojas"
    interaction: { effect: golden-embrace, label: "Abrazar con hojas" }
    layers:
      far: "/assets/el-arbol-el-ave-y-el-rio/scene-13/layer-0.webp"
      mid: golden-leaves
      subject:
        - { character: sapling, pose: /assets/el-arbol-el-ave-y-el-rio/poses/sapling-grateful.webp, x: 44, y: 93, height: 76, depth: 0.56, drift: [2, -3] }
        - { character: nestlings, pose: /assets/el-arbol-el-ave-y-el-rio/poses/nestlings-sleeping.webp, x: 44, y: 46, height: 19, attachedTo: sapling }
        - { character: songbird, pose: /assets/el-arbol-el-ave-y-el-rio/poses/songbird-returning.webp, x: 68, y: 36, height: 22, depth: 0.8, drift: [-3, 2], action: soar }
      foreground: /assets/el-arbol-el-ave-y-el-rio/cover/layer-3-dusk.webp
---

## scene-01

Junto a un caudaloso río, donde el agua murmuraba secretos al viento y las piedras dormían inmóviles bajo la corriente, crecía un pequeño árbol. Aunque deseaba alzar sus ramas al cielo como sus hermanos, las grandes piedras a su alrededor bloqueaban sus raíces, impidiéndole extenderse con libertad.

## scene-02

Los árboles mayores se mecían con orgullo bajo el sol, sus hojas brillaban al reflejar la luz dorada y sus troncos robustos soportaban la fuerza del viento. El pequeño árbol los observaba con anhelo.

## scene-03

—¿Por qué no puedo ser como ellos? —susurraba cada noche al río, esperando una respuesta entre sus aguas inquietas.

## scene-04

Sentía que jamás sería tan grande ni fuerte como sus hermanos. A veces, cuando la brisa nocturna traía murmullos de aves anidando en los árboles altos, el pequeño árbol cerraba los ojos con tristeza. Ninguna ave le había elegido jamás.

## scene-05

Hasta que, una mañana, llegó una avecilla de plumas brillantes. Revoloteó de un árbol a otro, inspeccionando cada rincón con atención.

## scene-06

El pequeño árbol la observó en silencio, sabiendo que pronto se posaría en alguno de sus majestuosos hermanos. Pero, para su sorpresa, el ave descendió lentamente y aterrizó sobre su frágil tronco.

## scene-07

—¿Por qué has decidido construir tu nido en mí y no en mis grandes hermanos? —preguntó el árbol con timidez, sus hojas temblando con el viento.

## scene-08

El ave, mientras entretejía su nido con ramas finas y suaves, respondió con dulzura:

## scene-09

—Porque aquí, junto al río, encuentro lo que necesito. La sombra que me das es perfecta, y tu cercanía al agua me permite beber sin alejarme demasiado. Para mí, lo importante no es lo grande que eres, sino lo bien que encajas en mi mundo.

## scene-10

El árbol pequeño quedó en silencio, reflexionando sobre las palabras del ave. Por primera vez, no se sintió menos que sus hermanos. Entendió que la vida tenía formas únicas de dar propósito a cada ser.

## scene-11

Los días pasaron, y el árbol pequeño sintió algo nuevo: alegría. La avecilla cantaba al amanecer, sus trinos llenaban el aire con melodías que parecían una conversación con el río. Y pronto, el nido cobró vida con pequeños polluelos que piaban en su refugio.

## scene-12

El árbol ya no se comparaba más con sus hermanos. Comprendió que cada ser encuentra su propósito a su debido tiempo.

## scene-13

Y así, bajo la suave melodía del río, el pequeño árbol abrazó con gratitud su lugar en el mundo, sabiendo que, a pesar de sus diferencias eso no significaba ser menos importante que los demás.

*Y Colorín colorado, esta historia y este cuento se han acabado.*
