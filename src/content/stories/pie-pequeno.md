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
    - { character: longneck, x: 44, y: 85, height: 78, flip: true }
    - { character: flyer, x: 80, y: 35, height: 26 }
    - { character: triceratops, x: 21, y: 92, height: 43, flip: true }
    - { character: stegosaurus, x: 80, y: 92, height: 34 }
    - { character: duckbill, x: 54, y: 97, height: 33 }
  layer3: /assets/pie-pequeno/cover/layer-3.webp
scenes:
  - id: "scene-01"
    label: "Mañana en el Valle Verde"
    timeOfDay: "dawn"
    scrubSpeed: 1
    lightDirection: "right"
    copyAlign: "left"
    transition: "parting-foliage"
    placeholderMotif: "valley-river"
    highlightSfx: "/assets/pie-pequeno/audio/scene-01-cue.mp3"
    highlightLabel: "Río al amanecer"
    layers:
      far: "/assets/pie-pequeno/scene-01/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, x: 51, y: 83, height: 67 }
        - { character: triceratops, x: 79, y: 89, height: 39 }
        - { character: flyer, x: 16, y: 38, height: 23 }
        - { character: stegosaurus, x: 45, y: 94, height: 28, flip: true }
        - { character: duckbill, x: 18, y: 91, height: 32, flip: true, action: hop }
      foreground: /assets/pie-pequeno/cover/layer-3-dawn.webp
  - id: "scene-02"
    label: "El consejo de Sabio"
    timeOfDay: "dawn"
    scrubSpeed: 0.95
    lightDirection: "center"
    copyAlign: "left"
    transition: "sky-pan"
    placeholderMotif: "sabio-counsel"
    highlightSfx: "/assets/pie-pequeno/audio/scene-02-cue.mp3"
    highlightLabel: "Consejo de Sabio"
    layers:
      far: "/assets/pie-pequeno/scene-02/layer-0.webp"
      mid: particles
      subject:
        - { character: elder, x: 68, y: 83, height: 78 }
        - { character: longneck, x: 28, y: 91, height: 51, flip: true }
        - { character: duckbill, x: 46, y: 96, height: 25, flip: true }
      foreground: /assets/pie-pequeno/cover/layer-3-dawn.webp
  - id: "scene-03"
    label: "Rumbo al bosque frondoso"
    timeOfDay: "day"
    scrubSpeed: 1.05
    lightDirection: "right"
    copyAlign: "left"
    transition: "trunk-wipe"
    placeholderMotif: "sunlit-forest"
    highlightSfx: "/assets/pie-pequeno/audio/scene-03-cue.mp3"
    highlightLabel: "Brisa del bosque"
    layers:
      far: "/assets/pie-pequeno/scene-03/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, x: 39, y: 81, height: 67, flip: true }
        - { character: flyer, x: 75, y: 38, height: 23 }
        - { character: stegosaurus, x: 17, y: 88, height: 26, flip: true }
        - { character: triceratops, x: 74, y: 93, height: 39, flip: true }
        - { character: duckbill, x: 47, y: 96, height: 29, flip: true }
      foreground: /assets/pie-pequeno/cover/layer-3.webp
  - id: "scene-04"
    label: "El arroyo profundo"
    timeOfDay: "day"
    scrubSpeed: 1.1
    lightDirection: "left"
    copyAlign: "left"
    transition: "trunk-wipe"
    placeholderMotif: "rushing-stream"
    highlightSfx: "/assets/pie-pequeno/audio/scene-04-cue.mp3"
    highlightLabel: "Arroyo rápido"
    layers:
      far: "/assets/pie-pequeno/scene-04/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, x: 66, y: 83, height: 64 }
        - { character: triceratops, x: 80, y: 94, height: 32 }
        - { character: duckbill, x: 34, y: 93, height: 42 }
      foreground: /assets/pie-pequeno/cover/layer-3.webp
  - id: "scene-05"
    label: "El puente de piedras"
    timeOfDay: "day"
    scrubSpeed: 1
    lightDirection: "right"
    copyAlign: "right"
    transition: "trunk-wipe"
    placeholderMotif: "stone-bridge"
    highlightSfx: "/assets/pie-pequeno/audio/scene-05-cue.mp3"
    highlightLabel: "Puente de piedras"
    layers:
      far: "/assets/pie-pequeno/scene-05/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, x: 64, y: 84, height: 60 }
        - { character: flyer, x: 29, y: 35, height: 29 }
        - { character: triceratops, x: 36, y: 95, height: 42, flip: true, action: push }
      foreground: /assets/pie-pequeno/cover/layer-3.webp
  - id: "scene-06"
    label: "El sendero bloqueado"
    timeOfDay: "day"
    scrubSpeed: 1.15
    lightDirection: "top"
    copyAlign: "right"
    transition: "trunk-wipe"
    placeholderMotif: "fallen-branches"
    highlightSfx: "/assets/pie-pequeno/audio/scene-06-cue.mp3"
    highlightLabel: "Ramas en el sendero"
    layers:
      far: "/assets/pie-pequeno/scene-06/layer-0.webp"
      mid: particles
      subject:
        - { character: stegosaurus, x: 27, y: 84, height: 29, flip: true }
        - { character: triceratops, x: 62, y: 95, height: 52, flip: true, action: push }
      foreground: /assets/pie-pequeno/cover/layer-3.webp
  - id: "scene-07"
    label: "Camino de hojas grandes"
    timeOfDay: "day"
    scrubSpeed: 1
    lightDirection: "left"
    copyAlign: "right"
    transition: "trunk-wipe"
    placeholderMotif: "leaf-path"
    highlightSfx: "/assets/pie-pequeno/audio/scene-07-cue.mp3"
    highlightLabel: "Sendero de hojas"
    layers:
      far: "/assets/pie-pequeno/scene-07/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, x: 31, y: 79, height: 60, flip: true }
        - { character: duckbill, x: 71, y: 85, height: 29 }
        - { character: stegosaurus, x: 48, y: 96, height: 40, flip: true }
      foreground: /assets/pie-pequeno/cover/layer-3.webp
  - id: "scene-08"
    label: "La colina y el viento"
    timeOfDay: "dusk"
    scrubSpeed: 1.1
    lightDirection: "left"
    copyAlign: "right"
    transition: "sky-pan"
    placeholderMotif: "steep-hill-wind"
    highlightSfx: "/assets/pie-pequeno/audio/scene-08-cue.mp3"
    highlightLabel: "Viento en la colina"
    layers:
      far: "/assets/pie-pequeno/scene-08/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, x: 39, y: 89, height: 61, flip: true }
        - { character: flyer, x: 77, y: 38, height: 30, action: gust }
        - { character: triceratops, x: 74, y: 94, height: 34 }
        - { character: duckbill, x: 17, y: 95, height: 24, flip: true }
      foreground: /assets/pie-pequeno/cover/layer-3-dusk.webp
  - id: "scene-09"
    label: "La cadena de amistad"
    timeOfDay: "dusk"
    scrubSpeed: 1.05
    lightDirection: "right"
    copyAlign: "left"
    transition: "trunk-wipe"
    placeholderMotif: "friendship-chain"
    highlightSfx: "/assets/pie-pequeno/audio/scene-09-cue.mp3"
    highlightLabel: "Cadena de amigos"
    layers:
      far: "/assets/pie-pequeno/scene-09/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, x: 73, y: 67, height: 55, flip: true }
        - { character: triceratops, x: 53, y: 78, height: 34, flip: true }
        - { character: duckbill, x: 36, y: 85, height: 28, flip: true }
        - { character: stegosaurus, x: 19, y: 94, height: 26, flip: true, action: hop }
        - { character: flyer, x: 25, y: 53, height: 21 }
      foreground: /assets/pie-pequeno/cover/layer-3-dusk.webp
  - id: "scene-10"
    label: "El Gran Árbol Dorado"
    timeOfDay: "dusk"
    scrubSpeed: 0.9
    lightDirection: "center"
    copyAlign: "left"
    transition: "golden-reveal"
    portraitFocus: 86
    placeholderMotif: "golden-tree"
    highlightSfx: "/assets/pie-pequeno/audio/scene-10-cue.mp3"
    highlightLabel: "Destello dorado"
    layers:
      far: /assets/pie-pequeno/scene-10/layer-0.webp
      mid: particles
      subject:
        - { character: longneck, x: 38, y: 88, height: 51, flip: true }
        - { character: flyer, x: 19, y: 50, height: 19 }
        - { character: triceratops, x: 69, y: 90, height: 31, flip: true }
        - { character: stegosaurus, x: 24, y: 94, height: 23, flip: true }
        - { character: duckbill, x: 51, y: 96, height: 22, flip: true }
      foreground: /assets/pie-pequeno/cover/layer-3-dusk.webp
  - id: "scene-11"
    label: "De regreso con Sabio"
    timeOfDay: "night"
    portraitFocus: 91
    scrubSpeed: 0.95
    lightDirection: "top"
    copyAlign: "left"
    transition: "sky-pan"
    placeholderMotif: "valley-return"
    highlightSfx: "/assets/pie-pequeno/audio/scene-11-cue.mp3"
    highlightLabel: "Noche en el valle"
    layers:
      far: "/assets/pie-pequeno/scene-11/layer-0.webp"
      mid: particles
      subject:
        - { character: elder, x: 32, y: 80, height: 72, flip: true }
        - { character: longneck, x: 70, y: 88, height: 54 }
        - { character: triceratops, x: 49, y: 96, height: 34 }
        - { character: stegosaurus, x: 81, y: 96, height: 24 }
      foreground: /assets/pie-pequeno/cover/layer-3-night.webp
  - id: "scene-12"
    label: "La verdadera magia"
    timeOfDay: "night"
    portraitFocus: 91
    scrubSpeed: 0.9
    lightDirection: "center"
    copyAlign: "left"
    transition: "sky-pan"
    placeholderMotif: "starry-finale"
    highlightSfx: "/assets/pie-pequeno/audio/scene-12-cue.mp3"
    highlightLabel: "Final estrellado"
    layers:
      far: "/assets/pie-pequeno/scene-12/layer-0.webp"
      mid: particles
      subject:
        - { character: longneck, x: 50, y: 83, height: 68 }
        - { character: flyer, x: 16, y: 36, height: 24 }
        - { character: stegosaurus, x: 80, y: 91, height: 31 }
        - { character: triceratops, x: 24, y: 93, height: 36, flip: true }
        - { character: duckbill, x: 54, y: 97, height: 31, action: hop }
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
