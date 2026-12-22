# Longneck character study

Open [longneck.blend](longneck.blend) in Blender. This is the editable sculpt, made and tested in Blender 5.3.1. Both the [original cast](../../src/assets/pie-pequeno/characters.jpg) and the [illustrated sheet](reference.png) are packed in the file. The original depicts a single three-quarter view. Other angles on the sheet are inferred, especially the back pattern and tail.

## Inspect the sculpt

- In `01 | Character studio`, render with F12 to see the [full character](sculpt.png). Switch the active camera to `Expression` and set the output to 1600 × 1200 to match the [close-up](expression.png).
- To compare proportions, enable the eye beside `Guides | Enable to compare in orthographic view` in the Outliner. Turn on viewport overlays, then choose Front, Right or Back orthographic view. Toggle X-Ray to see the drawing through the body. Use the Image Editor to see the full sheet or the original cast.
- In `02 | Turnaround`, render the [four views](turnaround.png) together. All instances share the sculpt. The rear instance is mirrored to match the direction of the tail in the drawing.
- The body faces negative Y. One Blender unit corresponds to 100 pixels on the side illustration. Skin is one continuous mesh. Edit the `Pigment` color attribute to change markings. Eyes, lids, brows, smile, cheek accents, nostrils and toenails are separate objects.

## Scope

[longneck.glb](longneck.glb) is a static, simplified export. The separate [animation study](animated.blend) contains a 40-bone skeleton with a neck chain, four tail segments, upper and lower lids, gaze, lip, cheek and brow controls, and three joints per leg. In Blender, select Longneck and switch actions in the Action Editor. The clips run at 24 fps.

| Action | Frames | Movement |
| --- | --- | --- |
| Breathe | 0–96 | Chest rise, subtle neck movement, tail and blink |
| Curious | 0–84 | Head tilt, converging gaze, raised brow and blink |
| Greet | 0–54 | Two nods, lifted cheeks, smile and blink |
| Walk | 0–40 | Four-beat gait, alternating weight transfer and tail sway |
| Joy, Listen, Excited | 0–72 | The friends play, listen to the elder and set off |
| Worry, Idea, Surprise | 0–72 | The stream, the bridge and the fallen branches |
| Caution, Hope, Resolve | 0–72 | Slippery leaves, discouragement turning to hope, and the climb |
| Wonder, Gratitude, Affection | 0–72 | The golden tree, the return and the friends' reunion |

Each story scene can select a clip with the optional `emotion` field. The forest's Emociones control reads the original narration and scene labels from Markdown. Use a fragment like `/forest-3d/#scene-08` to open a specific reaction. The browser plays each emotional sequence over 4.5 seconds or shows a held pose when motion is reduced.

The browser computes foot placement for turns in `src/features/forest-3d/turn.ts`. Each ankle maintains its ground position until lift-off. The neck leads and the tail follows. The turn angle comes from navigation and movement controls. Dragging the model remains a direct inspection control.

The browser loads [animated.glb](animated.glb) on `/character/` and `/forest-3d/`. The comparison starts in a still pose. Choose an angle to compare it with the illustration or drag to inspect the model. The rear view matches the mirrored instance in Blender. Use the magnifier to compare the face. The browser recreates the paper grain and contours with shaders. The two renderers have different lighting.

The walk uses a baked two-bone solution with 25 frames of stance and 15 of swing per foot. The clip stays in place for inspection. In the forest, `actor.ts` advances the model by 1.12 Blender units per cycle before applying the scene scale. Keep this stride synchronized with `gait` in the rig builder. The forest takes care of turns and start/stop blending. Contact shadows follow the ankle bones. The butterfly destination follows the head bone.

## Rebuild

Run from the project root with Blender on the PATH. Draft output goes to `/tmp/longneck-study`. The builder reads both source images from the repository.

```sh
blender --background --factory-startup --python-exit-code 1 --python tools/blender/longneck.py -- --draft
```

Omit `--draft` for full resolution in this directory. The builder refuses to overwrite the master unless you add `--replace`. Back up hand edits first. Add `--skip-render` to write only the Blender and GLB files. The GLB material and geometry simplifications run in memory after the editable file is saved.

Build the animation study from the saved master with the command below. Use `-- --replace` at the end only after backing up edits to the animation study. Replace the input path with `/tmp/longneck-study/longneck.blend` to rig the draft instead.

```sh
blender --background art/longneck/longneck.blend --python-exit-code 1 --python tools/blender/rig.py
node tools/blender/check-animation.mjs
```

<details>
<summary>Illustrated sheet generation prompt</summary>

Generated with the built-in image generation tool using the original cast as input.

> Use case: illustration-story, character turnaround for sculpting. Take the provided image as the strict character reference. Produce a beautiful hand-drawn model sheet for ONLY the small honey-brown long-neck dinosaur child labeled PIE PEQUEÑO, second from right, NOT the gray adult. Present four aligned full body orthographic views of that same character, four separate poses, arranged in one horizontal row, wide landscape canvas. From left to right: straight symmetrical front looking into camera, strict left-facing side profile, front three-quarter view facing left exactly matching the source drawing, direct rear view with tail curving slightly to right. Match height, ground line and proportions across all four. Appropriate space between, all silhouettes visible in full, no overlap. Exact likeness of provided brown character: young, graceful nearly upright thin gently curved long neck, small rounded cute head (just under one quarter total height), large expressive warm dark hazel eyes with golden brown irises, ivory whites, catchlights, raised expressive brow ridges, wide softly projecting rounded creamy smiling snout, two tiny nostrils, round cheeks, no hair. Slim long cream throat from chin to the warm pale belly, earthy milk-chocolate brown top of head and soft scalloped ridge of darker brown color down the back of the sandy tan neck, back and upturned tapering tail. Four sturdy gently tapered legs, three little rounded ivory toenails per foot. Height from floor to top of back exactly half the total height. Match reference artwork style precisely, delicate fine warm ink outlines, natural watercolor pigment, subtle pencil accents and highlights. Clean warm white paper, very faint pencil horizontal guides at ground and shoulder only. No titles, text, lettering, graphics, scenery, logos, clothing, labels, other creatures or extra design studies. High resolution.

</details>
