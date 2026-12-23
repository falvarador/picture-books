---
title: "Pie Pequeño y el Gran Árbol Dorado"
slug: "pie-pequeno"
summary: "Pie Pequeño, Cera, Petrie, Pato y Espora recorren el bosque en busca del árbol mágico que brilla como el sol, descubriendo la verdadera magia de la amistad."
ageRange: "3-7 años"
readingTime: "5 min"
cover: "/assets/pie-pequeno/cover/layer-0.webp"
accentColor: "oklch(0.76 0.14 82)"
pageTurnSfx: "/assets/pie-pequeno/audio/page-turn.mp3"
characters:
  longneck:
    name: Pie Pequeño
    image: /assets/pie-pequeno/cast/longneck.webp
    previewPath: "/forest-3d/"
    bio: Siempre tiene una idea para ayudar a sus amigos.
  triceratops:
    name: Cera
    image: /assets/pie-pequeno/cast/triceratops.webp
    bio: Con sus cuernos y su fuerza abre camino entre las ramas.
  duckbill:
    name: Pato
    image: /assets/pie-pequeno/cast/duckbill.webp
    bio: Le encanta nadar y es la primera en probar el agua.
  stegosaurus:
    name: Espora
    image: /assets/pie-pequeno/cast/stegosaurus.webp
    bio: Observa hasta las hojas más pequeñas del camino.
  flyer:
    name: Petrie
    image: /assets/pie-pequeno/cast/flyer.webp
    bio: Desde el cielo descubre cosas que nadie más puede ver.
    flying: true
  elder:
    name: Sabio
    image: /assets/pie-pequeno/cast/elder.webp
    bio: Conoce los secretos del valle y del Gran Árbol Dorado.
coverLayers:
  layer0: /assets/pie-pequeno/cover/layer-0.webp
  layer1: particles
  layer2:
    - { character: longneck, x: 44, y: 85, height: 78, depth: 0.21, drift: [2, -4], flip: true }
    - { character: flyer, x: 80, y: 35, height: 26, depth: 0.47, drift: [-6, 4] }
    - { character: triceratops, x: 21, y: 92, height: 43, depth: 0.56, drift: [-1, -5], flip: true }
    - { character: stegosaurus, x: 80, y: 92, height: 34, depth: 0.77, drift: [2, -3] }
    - { character: duckbill, x: 54, y: 97, height: 33, depth: 0.98, drift: [-2, -1] }
  layer3: /assets/pie-pequeno/cover/layer-3.webp
scenes:
  - id: "scene-01"
    emotion: Joy
    interaction: { effect: meadow, label: "Saltar juntos" }
    label: "Mañana en el Valle Verde"
    timeOfDay: "dawn"
    scrubSpeed: 1
    lightDirection: "right"
    copyAlign: "left"
    transition: "parting-foliage"
    placeholderMotif: "valley-river"
    ambience: "/assets/pie-pequeno/audio/meadow.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-01-cue.mp3"
    highlightLabel: "Río al amanecer"
    layers:
      far: "/assets/pie-pequeno/scene-01/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, pose: /assets/pie-pequeno/poses/play.webp, x: 38, y: 70, height: 61, depth: 0.25, drift: [5, -3], action: stride }
        - { character: flyer, pose: /assets/pie-pequeno/poses/scout.webp, x: 78, y: 28, height: 17, depth: 0.46, drift: [-3, 6], action: soar, flip: true }
        - { character: triceratops, pose: /assets/pie-pequeno/poses/bound.webp, x: 77, y: 89, height: 42, depth: 0.62, drift: [-2, -4], action: hop, flip: true }
        - { character: stegosaurus, pose: /assets/pie-pequeno/poses/leap.webp, x: 18, y: 94, height: 28, depth: 0.81, drift: [5, -5], action: hop }
        - { character: duckbill, pose: /assets/pie-pequeno/poses/skip.webp, x: 47, y: 99, height: 29, depth: 0.97, drift: [2, -1], action: hop }
      foreground: /assets/pie-pequeno/cover/layer-3-dawn.webp
  - id: "scene-02"
    emotion: Listen
    interaction: { effect: kindness, label: "Compartir cariño" }
    label: "El consejo de Sabio"
    timeOfDay: "dawn"
    scrubSpeed: 0.95
    lightDirection: "center"
    copyAlign: "left"
    transition: "sky-pan"
    placeholderMotif: "sabio-counsel"
    ambience: "/assets/pie-pequeno/audio/grove.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-02-cue.mp3"
    highlightLabel: "Consejo de Sabio"
    layers:
      far: "/assets/pie-pequeno/scene-02/layer-0.webp"
      mid: particles
      subject:
        - { character: elder, pose: /assets/pie-pequeno/poses/advise.webp, x: 66, y: 80, height: 81, depth: 0.1, drift: [1, -3], action: nod }
        - { character: longneck, pose: /assets/pie-pequeno/poses/listen.webp, x: 22, y: 90, height: 53, depth: 0.61, drift: [1, -5], action: lean }
        - { character: duckbill, pose: /assets/pie-pequeno/poses/reach.webp, x: 45, y: 99, height: 27, depth: 0.95, drift: [1, -3], action: lean }
      foreground: /assets/pie-pequeno/cover/layer-3-dawn.webp
  - id: "scene-03"
    emotion: Excited
    interaction: { effect: sunbeams, label: "Iluminar el bosque" }
    label: "Rumbo al bosque frondoso"
    timeOfDay: "day"
    scrubSpeed: 1.05
    lightDirection: "right"
    copyAlign: "left"
    transition: "trunk-wipe"
    placeholderMotif: "sunlit-forest"
    ambience: "/assets/pie-pequeno/audio/canopy.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-03-cue.mp3"
    highlightLabel: "Brisa del bosque"
    layers:
      far: "/assets/pie-pequeno/scene-03/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, pose: /assets/pie-pequeno/poses/look-back.webp, x: 63, y: 65, height: 60, depth: 0.22, drift: [8, -6], action: stride }
        - { character: flyer, pose: /assets/pie-pequeno/poses/glide.webp, x: 23, y: 31, height: 18, depth: 0.5, drift: [12, 6], action: soar }
        - { character: triceratops, pose: /assets/pie-pequeno/poses/march.webp, x: 23, y: 87, height: 40, depth: 0.42, drift: [8, -5], action: stride }
        - { character: stegosaurus, pose: /assets/pie-pequeno/poses/stroll.webp, x: 76, y: 96, height: 27, depth: 0.81, drift: [4, -4], action: stride }
        - { character: duckbill, pose: /assets/pie-pequeno/poses/wonder.webp, x: 44, y: 98, height: 30, depth: 0.98, drift: [7, -1], action: stride }
      foreground: /assets/pie-pequeno/cover/layer-3.webp
  - id: "scene-04"
    emotion: Worry
    interaction: { effect: splash, label: "Salpicar con Pato" }
    label: "El arroyo profundo"
    timeOfDay: "day"
    scrubSpeed: 1.1
    lightDirection: "left"
    copyAlign: "left"
    transition: "trunk-wipe"
    placeholderMotif: "rushing-stream"
    ambience: "/assets/pie-pequeno/audio/brook.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-04-cue.mp3"
    highlightLabel: "Arroyo rápido"
    layers:
      far: "/assets/pie-pequeno/scene-04/layer-0.webp"
      mid: particles
      subject:
        - { character: duckbill, pose: /assets/pie-pequeno/poses/swim.webp, x: 17, y: 57, height: 22, depth: 0.12, drift: [0, 6], action: swim, flip: true }
        - { character: longneck, pose: /assets/pie-pequeno/poses/worry.webp, x: 56, y: 82, height: 44, depth: 0.51, drift: [-3, -5], action: nod }
        - { character: triceratops, pose: /assets/pie-pequeno/poses/concern.webp, x: 81, y: 96, height: 32, depth: 0.94, drift: [-2, -2], action: lean }
      foreground: /assets/pie-pequeno/cover/layer-3.webp
  - id: "scene-05"
    emotion: Idea
    interaction: { effect: bridge, label: "Armar el puente" }
    label: "El puente de piedras"
    timeOfDay: "day"
    scrubSpeed: 1
    lightDirection: "right"
    copyAlign: "right"
    transition: "trunk-wipe"
    placeholderMotif: "stone-bridge"
    ambience: "/assets/pie-pequeno/audio/brook.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-05-cue.mp3"
    highlightLabel: "Puente de piedras"
    layers:
      far: "/assets/pie-pequeno/scene-05/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, pose: /assets/pie-pequeno/poses/idea.webp, x: 28, y: 75, height: 65, depth: 0.27, drift: [-3, -6], action: lean }
        - { character: flyer, pose: /assets/pie-pequeno/poses/search.webp, x: 73, y: 36, height: 23, depth: 0.68, drift: [-14, 10], action: soar }
        - { character: triceratops, pose: /assets/pie-pequeno/poses/boulder.webp, x: 57, y: 97, height: 43, depth: 0.93, drift: [7, -3], action: push }
      foreground: /assets/pie-pequeno/cover/layer-3.webp
  - id: "scene-06"
    emotion: Surprise
    interaction: { effect: branches, label: "Empujar con Cera" }
    label: "El sendero bloqueado"
    timeOfDay: "day"
    scrubSpeed: 1.15
    lightDirection: "top"
    copyAlign: "right"
    transition: "trunk-wipe"
    placeholderMotif: "fallen-branches"
    ambience: "/assets/pie-pequeno/audio/trail.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-06-cue.mp3"
    highlightLabel: "Ramas en el sendero"
    layers:
      far: "/assets/pie-pequeno/scene-06/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, pose: /assets/pie-pequeno/poses/encourage.webp, x: 31, y: 62, height: 42, depth: 0.16, drift: [1, -4], action: lean }
        - { character: stegosaurus, pose: /assets/pie-pequeno/poses/flinch.webp, x: 16, y: 93, height: 26, depth: 0.49, drift: [1, -5], action: nod }
        - { character: triceratops, pose: /assets/pie-pequeno/poses/branch.webp, x: 60, y: 97, height: 49, depth: 0.94, drift: [6, -4], action: push }
      foreground: /assets/pie-pequeno/cover/layer-3.webp
  - id: "scene-07"
    emotion: Caution
    interaction: { effect: leaf-trail, label: "Colocar hojas" }
    label: "Camino de hojas grandes"
    timeOfDay: "day"
    scrubSpeed: 1
    lightDirection: "left"
    copyAlign: "right"
    transition: "trunk-wipe"
    placeholderMotif: "leaf-path"
    ambience: "/assets/pie-pequeno/audio/trail.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-07-cue.mp3"
    highlightLabel: "Sendero de hojas"
    layers:
      far: "/assets/pie-pequeno/scene-07/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, x: 23, y: 72, height: 59, depth: 0.18, drift: [-1, -6], action: nod, flip: true }
        - { character: duckbill, pose: /assets/pie-pequeno/poses/lay-leaf.webp, x: 74, y: 63, height: 33, depth: 0.43, drift: [4, -8], action: lean }
        - { character: stegosaurus, pose: /assets/pie-pequeno/poses/leaf.webp, x: 45, y: 97, height: 44, depth: 0.95, drift: [10, -3], action: stride }
      foreground: /assets/pie-pequeno/cover/layer-3.webp
  - id: "scene-08"
    emotion: Hope
    interaction: { effect: wind, label: "Soplar el viento" }
    label: "La colina y el viento"
    timeOfDay: "dusk"
    scrubSpeed: 1.1
    lightDirection: "left"
    copyAlign: "right"
    transition: "sky-pan"
    placeholderMotif: "steep-hill-wind"
    ambience: "/assets/pie-pequeno/audio/hill.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-08-cue.mp3"
    highlightLabel: "Viento en la colina"
    layers:
      far: "/assets/pie-pequeno/scene-08/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, pose: /assets/pie-pequeno/poses/think.webp, x: 39, y: 84, height: 62, depth: 0.32, drift: [-2, -7], action: lean }
        - { character: flyer, pose: /assets/pie-pequeno/poses/headwind.webp, x: 77, y: 30, height: 22, depth: 0.7, drift: [-6, 11], action: gust }
        - { character: triceratops, pose: /assets/pie-pequeno/poses/tired.webp, x: 72, y: 93, height: 32, depth: 0.68, drift: [3, -5] }
        - { character: duckbill, pose: /assets/pie-pequeno/poses/sad.webp, x: 17, y: 96, height: 27, depth: 0.96, drift: [2, -2] }
      foreground: /assets/pie-pequeno/cover/layer-3-dusk.webp
  - id: "scene-09"
    emotion: Resolve
    interaction: { effect: climb, label: "Subir juntos" }
    label: "La cadena de amistad"
    timeOfDay: "dusk"
    scrubSpeed: 1.05
    lightDirection: "right"
    copyAlign: "left"
    transition: "trunk-wipe"
    placeholderMotif: "friendship-chain"
    ambience: "/assets/pie-pequeno/audio/hill.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-09-cue.mp3"
    highlightLabel: "Cadena de amigos"
    layers:
      far: "/assets/pie-pequeno/scene-09/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, pose: /assets/pie-pequeno/poses/lead.webp, x: 78, y: 64, height: 51, depth: 0.28, drift: [3, -6], action: climb }
        - { character: triceratops, pose: /assets/pie-pequeno/poses/climb.webp, x: 53.4, y: 83, height: 35, depth: 0.42, drift: [3, -6.5], action: climb }
        - { character: duckbill, pose: /assets/pie-pequeno/poses/reach.webp, x: 36.5, y: 99, height: 26, depth: 0.56, drift: [3, -7], action: climb }
        - { character: stegosaurus, pose: /assets/pie-pequeno/poses/leap.webp, x: 15, y: 94, height: 25, depth: 0.92, drift: [4, -8], action: hop }
        - { character: flyer, pose: /assets/pie-pequeno/poses/ascend.webp, x: 21, y: 50, height: 23, depth: 0.15, drift: [14, 6], action: soar }
      foreground: /assets/pie-pequeno/cover/layer-3-dusk.webp
  - id: "scene-10"
    emotion: Wonder
    interaction: { effect: golden-leaves, label: "Lluvia de hojas" }
    label: "El Gran Árbol Dorado"
    timeOfDay: "dusk"
    scrubSpeed: 0.9
    lightDirection: "center"
    copyAlign: "left"
    transition: "golden-reveal"
    portraitFocus: 86
    placeholderMotif: "golden-tree"
    ambience: "/assets/pie-pequeno/audio/clearing.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-10-cue.mp3"
    highlightLabel: "Destello dorado"
    layers:
      far: /assets/pie-pequeno/scene-10/layer-0.webp
      mid: golden-leaves
      subject:
        - { character: longneck, pose: /assets/pie-pequeno/scene-10/longneck.webp, x: 23, y: 85, height: 68, depth: 0.16, drift: [2, -6] }
        - { character: flyer, x: 81, y: 35, height: 21, depth: 0.4, drift: [-13, 8] }
        - { character: triceratops, pose: /assets/pie-pequeno/scene-10/triceratops.webp, x: 81, y: 87, height: 41, depth: 0.55, drift: [-2, -4] }
        - { character: stegosaurus, pose: /assets/pie-pequeno/scene-10/stegosaurus.webp, x: 38, y: 99, height: 31, depth: 0.75, drift: [-3, -2] }
        - { character: duckbill, pose: /assets/pie-pequeno/scene-10/duckbill.webp, x: 63, y: 97, height: 32, depth: 0.99, drift: [1, -7] }
      foreground: /assets/pie-pequeno/cover/layer-3-dusk.webp
  - id: "scene-11"
    emotion: Gratitude
    interaction: { effect: fireflies, label: "Llamar luciérnagas" }
    label: "De regreso con Sabio"
    timeOfDay: "night"
    portraitFocus: 91
    scrubSpeed: 0.95
    lightDirection: "top"
    copyAlign: "left"
    transition: "sky-pan"
    placeholderMotif: "valley-return"
    ambience: "/assets/pie-pequeno/audio/night.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-11-cue.mp3"
    highlightLabel: "Noche en el valle"
    layers:
      far: "/assets/pie-pequeno/scene-11/layer-0.webp"
      mid: particles
      subject:
        - { character: elder, pose: /assets/pie-pequeno/poses/welcome.webp, x: 27, y: 80, height: 78, depth: 0.12, drift: [-1, -4], action: lean }
        - { character: longneck, pose: /assets/pie-pequeno/poses/thankful.webp, x: 70, y: 81, height: 55, depth: 0.41, drift: [-3, -6], action: nod }
        - { character: triceratops, pose: /assets/pie-pequeno/poses/attentive.webp, x: 46, y: 97, height: 35, depth: 0.75, drift: [3, -2], flip: true, action: nod }
        - { character: stegosaurus, pose: /assets/pie-pequeno/scene-10/stegosaurus.webp, x: 78, y: 99, height: 25, depth: 0.94, drift: [-2, -2], flip: true }
      foreground: /assets/pie-pequeno/cover/layer-3-night.webp
  - id: "scene-12"
    emotion: Affection
    interaction: { effect: constellation, label: "Unir las estrellas" }
    label: "La verdadera magia"
    timeOfDay: "night"
    portraitFocus: 91
    scrubSpeed: 0.9
    lightDirection: "center"
    copyAlign: "left"
    transition: "sky-pan"
    placeholderMotif: "starry-finale"
    ambience: "/assets/pie-pequeno/audio/night.mp3"
    highlightSfx: "/assets/pie-pequeno/audio/scene-12-cue.mp3"
    highlightLabel: "Final estrellado"
    layers:
      far: "/assets/pie-pequeno/scene-12/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, pose: /assets/pie-pequeno/poses/affection.webp, x: 61, y: 73, height: 64, depth: 0.15, drift: [2, -5], action: nod }
        - { character: flyer, x: 16, y: 37, height: 19, depth: 0.37, drift: [0, 4] }
        - { character: triceratops, pose: /assets/pie-pequeno/poses/laugh.webp, x: 20, y: 92, height: 42, depth: 0.52, drift: [4, -4] }
        - { character: stegosaurus, pose: /assets/pie-pequeno/poses/rest.webp, x: 78, y: 96, height: 30, depth: 0.77, drift: [0, -3] }
        - { character: duckbill, pose: /assets/pie-pequeno/poses/cherish.webp, x: 40, y: 99, height: 31, depth: 0.98, drift: [0, -2], action: lean }
      foreground: /assets/pie-pequeno/cover/layer-3-night.webp
---

## scene-01

Era una hermosa mañana en el Valle Verde. Pie Pequeño, Cera, Petrie, Pato y Espora jugaban alegremente cerca del río cuando el anciano Sabio les habló de un árbol mágico escondido en lo profundo del bosque: **el Gran Árbol Dorado**, cuyas hojas brillaban como el sol y desprendían un aroma dulce que llenaba de alegría a quien lo encontraba.

## scene-02

"Pero para llegar allí," les dijo Sabio con una sonrisa misteriosa, "necesitan trabajar juntos y confiar en su amistad."

## scene-03

Entusiasmados, los cinco amigos emprendieron la aventura. Mientras caminaban, el paisaje cambiaba: de praderas verdes y soleadas, pasaron a un bosque frondoso donde la luz se filtraba entre las hojas en pequeños destellos dorados.

## scene-04

El primer obstáculo apareció pronto: un arroyo profundo con el agua corriendo rápidamente. Pato fue la primera en intentarlo, pero la corriente era demasiado fuerte para nadar.

## scene-05

Pie Pequeño tuvo una idea: “Podemos buscar piedras grandes y hacer un puente.” Cera, con su fuerza, movió algunas rocas pesadas mientras Petrie volaba para encontrar las más adecuadas. Juntos, construyeron un paso seguro y lograron cruzar.

## scene-06

Más adelante, encontraron un sendero bloqueado por enormes ramas caídas. Cera, con su determinación, embistió con todas sus fuerzas hasta abrir un camino estrecho.

## scene-07

Pero aún quedaba un problema: el suelo estaba resbaladizo y podían caer en un barranco. Espora observó con atención y dijo: “Si colocamos hojas grandes, podremos caminar sin resbalar.” Con paciencia, los cinco amigos cubrieron el suelo con hojas y lograron avanzar con cuidado.

## scene-08

Después de una larga caminata, llegaron a la parte más difícil: una colina empinada que parecía imposible de escalar. Petrie intentó volar hasta la cima, pero el viento lo empujaba hacia atrás. Desanimados, se sentaron a pensar. Fue entonces cuando Pie Pequeño recordó las palabras del anciano Sabio: *"Confíen en su amistad."*

## scene-09

"Si hacemos una cadena con nuestras patas y colas, podremos ayudarnos a subir juntos," sugirió. Todos estuvieron de acuerdo. Pie Pequeño subió primero, asegurándose en una roca, luego ayudó a Cera, quien a su vez sostuvo a Pato. Espora y Petrie, más ligeros, lograron subir con pequeños saltos. Finalmente, con esfuerzo y trabajo en equipo, todos llegaron a la cima.

## scene-10

Ante sus ojos, el Gran Árbol Dorado brillaba majestuoso. Sus hojas doradas danzaban con el viento, desprendiendo un aroma dulce y acogedor. Pero, más allá de la belleza del árbol, los amigos se dieron cuenta de algo importante: el verdadero tesoro no era el árbol, sino la aventura que vivieron juntos, la ayuda que se brindaron mutuamente y el cariño que los unía.

## scene-11

Al regresar al valle, Sabio los recibió con una sonrisa. “Hoy aprendieron una valiosa lección,” dijo con calma. “El camino que recorremos con amigos siempre será más significativo que cualquier tesoro que encontremos al final.”

## scene-12

Pie Pequeño y sus amigos se miraron con alegría, sabiendo que aquella aventura los había hecho más unidos que nunca. Desde ese día, nunca olvidaron que la verdadera magia estaba en la amistad y en el apoyo mutuo.

*Y Colorín colorado, esta historia y este cuento se han acabado.*
