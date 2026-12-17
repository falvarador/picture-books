# Nano Banana 3 Scene & Layer Prompt Guide: *Pie Pequeño y el Gran Árbol Dorado*

This guide contains production-ready English prompts for **Google AI Studio / Gemini Nano Banana 3** to generate the **4 parallax depth layers** (`layer-0.webp` through `layer-3.webp`) for the Cover and all **12 scenes** of *Pie Pequeño y el Gran Árbol Dorado*.

---

## 1. Visual Style Anchor (Reference: `style`)

Attach the **`style`** reference image to every prompt and preserve this exact artistic language:
> **Style Anchor:** Hand-painted children's picture-book watercolor and gouache illustration on cold-press textured cotton paper with delicate dark-sepia ink linework, mossy ancient forest trees with gnarled roots, lush layered foliage, volumetric diagonal sunbeams, tiny floating golden pollen motes, and warm storybook depth.

---

## 2. Character Consistency Sheet (Reference: `characters`)

Attach the **`characters`** turnaround sheet whenever generating **Layer 2** (characters) and strictly preserve relative heights and markings:
- **Petrie (Height ~1.2):** Small warm-terracotta pterosaur with expressive amber eyes, pointed crest, and leathery rust-tan wings.
- **Pato (Height ~1.6):** Cheerful fresh leaf-green hadrosaur with pale-cream belly, rounded duckbill snout, and small head crest.
- **Espora (Height ~1.3):** Gentle soft lavender-blue baby stegosaurus with rounded golden-ochre dorsal plates along the back and tail.
- **Cera (Height ~2.1):** Determined burnt-orange triceratops with scalloped frill, three ivory horns, and sturdy clawed feet.
- **Pie Pequeño (Height ~4.0):** Warm olive-taupe long-necked sauropod with creamy underbelly, soft brown dorsal spots, and kind gentle eyes.
- **Sabio (Height ~6.0):** Elderly, towering sage-gray-green brachiosaurus with wise half-lidded eyes, weathered skin folds, and calm paternal posture.

---

## 3. Asset & Alpha Conversion Rules

1. **Aspect Ratio:** Generate all layers at **`16:9`** (`3840x2160` or `1920x1080` scaled to WebP).
2. **Layer 0 (`layer-0.webp`, `data-depth="0.15"`):** Full-bleed **opaque** sky, distant hills, sun/moon glow, and atmospheric haze. Keep the central and upper-left/right copy pocket calm and uncluttered.
3. **Layers 1, 2, and 3 (`layer-1.webp`, `layer-2.webp`, `layer-3.webp`):**
   - **MANDATORY ISOLATION:** Generate on a **pure solid flat white background (`#FFFFFF`)** with **NO background sky, NO ground shadows cast onto the white canvas, and crisp clean silhouettes** so automated background removal produces clean RGBA transparent `.webp` plates.
   - **Edge Bleeding:** Bleed ground edges of Layer 1 off the bottom edge and framing branches of Layer 3 off the left/right/top borders so parallax motion never exposes cut edges.
4. **Target Directory:** Save converted `.webp` files under:
   - `public/assets/pie-pequeno/cover/layer-0.webp` ... `layer-3.webp` (plus a flattened `public/assets/pie-pequeno/cover.webp`)
   - `public/assets/pie-pequeno/scene-01/layer-0.webp` ... `public/assets/pie-pequeno/scene-12/layer-3.webp`

---

## Cover (`cover`) — *Dawn / Golden Morning*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a full-bleed `16:9` watercolor storybook sky at golden sunrise over the distant misty hills of Valle Verde. Warm peach-gold and soft morning mist gradient, faint distant forest silhouettes along the lower third, gentle diagonal sunbeams entering from the upper right, and calm uncluttered sky space across the upper-center for the book title.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint a lush mossy forest clearing in Valle Verde with gnarled tree trunks, a winding morning creek, and soft mossy banks on the lower third, framed to leave the center clear. Isolated cleanly on a pure solid flat `#FFFFFF` background with zero sky, zero ambient fog behind the trees, and no cast shadows on the white canvas.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, illustrate all five young dinosaurs—Pie Pequeño, Cera, Petrie, Pato, and Espora—gathered together in the lower-middle third looking excitedly toward a distant golden glow on the right, with tall Sabio standing calmly behind them on the right. Strictly preserve turnaround proportions and colors. Isolated cleanly on a pure solid flat `#FFFFFF` background with zero ground shadows on the white canvas.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint close-up foreground mossy tree boughs, overhanging fern fronds, and tiny golden morning light motes framing only the far-left, far-right, and top corners, leaving the center 70% completely open. Isolated cleanly on a pure solid flat `#FFFFFF` background.

---

## Scene 01 (`scene-01`) — *Dawn · Light from Right · Copy Left*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a `16:9` golden-peach dawn sky over misty green hills and a calm sunlit horizon. Leave the upper-left quadrant soft, bright, and low-detail as an open reading copy pocket, with warm sunrise rays streaming from the upper right.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint a gentle winding river bank in Valle Verde with smooth river stones, soft green reeds, and mossy woodland bushes along the lower third and right side, keeping the upper-left clear. Isolated cleanly on a pure solid flat `#FFFFFF` background with zero sky and no shadows on the white canvas.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, depict Pie Pequeño, Cera, Petrie, Pato, and Espora playing happily near the right-center river bank while tall elderly Sabio stands serenely beside them gesturing toward a distant woodland path, warm dawn rim-light from the right. Strictly match turnaround proportions and colors. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint close-up foreground dew-kissed fern leaves and a mossy oak branch framing the bottom-left and right borders only, keeping the center and upper-left reading area open. Isolated on a pure solid flat `#FFFFFF` background.

---

## Scene 02 (`scene-02`) — *Dawn · Light from Center · Copy Center*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a tranquil `16:9` sunrise forest canopy clearing with soft golden-amber mist rising in the center and a spacious luminous sky opening in the upper-center for text.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint curved mossy tree trunks and grassy meadow stones framing the left and right midground edges below eye level. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, depict Sabio leaning his long neck gently down in the lower-right with a warm, mysterious smile, while Pie Pequeño, Cera, Petrie, Pato, and Espora listen attentively in a semicircle in the lower-left. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint soft foreground meadow grass blades and overhanging pale-green leaves along the extreme bottom corners and upper edges only. Isolated on a pure solid flat `#FFFFFF` background.

---

## Scene 03 (`scene-03`) — *Day · Light from Right · Copy Left*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a crisp sunlit `16:9` transition from bright green meadows into a deep, luminous forest where golden sunbeams pierce diagonally through high leaves from the upper right. Keep the upper-left calm and soft for text legibility.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint tall ancient mossy tree trunks, mossy roots, and a sunlit dirt forest trail curving into the distance along the lower and right thirds. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, show Pie Pequeño leading enthusiastically forward with Cera, Pato, and Espora walking eagerly along the forest path and Petrie gliding overhead in dappled daylight. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint close-up ancient mossy bark and layered forest foliage framing the outer left and right edges with golden sunlight motes. Isolated on a pure solid flat `#FFFFFF` background.

---

## Scene 04 (`scene-04`) — *Day · Light from Left · Copy Right*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a bright forest canopy `16:9` backdrop with cool teal-green woodland mist and soft daylight entering from the upper left, leaving the upper-right sky pocket uncluttered for text.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint a deep, fast-flowing woodland stream with white watercolor foam ripples and mossy riverbanks cutting diagonally across the lower half. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, depict Pato dipping one foot cautiously at the rushing stream edge in the lower-left while Pie Pequeño, Cera, Espora, and hovering Petrie watch with concerned expressions. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint close-up riverside ferns, smooth wet reeds, and low overhanging willow twigs along the bottom-left and right outer margins. Isolated on a pure solid flat `#FFFFFF` background.

---

## Scene 05 (`scene-05`) — *Day · Light from Right · Copy Left*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a cheerful sunlit forest glade `16:9` backdrop with warm dappled rays from the upper right and calm pale-sage foliage haze in the upper-left copy pocket.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint the rushing creek crossed by a sturdy row of large flat stepping-stone boulders placed across the water in the lower-center. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, show Cera pushing a heavy flat boulder with determination, Petrie flying low pointing out a flat rock, and Pie Pequeño, Pato, and Espora carefully stepping across the newly built stone bridge. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint foreground mossy riverbank rocks and crisp fern fronds along the extreme lower-left and lower-right edges. Isolated on a pure solid flat `#FFFFFF` background.

---

## Scene 06 (`scene-06`) — *Day · Light from Top · Copy Right*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a dense green forest interior `16:9` backdrop with vertical shafts of midday light filtering from the top canopy, leaving the upper-right area soft and open for text.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint a narrow woodland trail blocked by huge fallen mossy tree branches and tangled limbs along the lower half, with a narrow cleared gap pushed open in the center. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, depict Cera lowering her horned frill to powerfully push aside a massive fallen branch on the lower-left while Pie Pequeño, Pato, Espora, and Petrie cheer her on from behind. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint close-up framing forest boughs and foreground leaves tucked around the upper-left and bottom corners. Isolated on a pure solid flat `#FFFFFF` background.

---

## Scene 07 (`scene-07`) — *Day · Light from Left · Copy Left*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a cool mossy forest cliffside `16:9` backdrop with soft daylight from the upper left and a misty ravine drop-off in the lower-right, keeping the upper-left open for text.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint a narrow slippery muddy ledge along a woodland ravine covered with a neat path of giant broad tropical-ferns and broad green leaves placed as stepping mats. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, show Espora pointing thoughtfully toward a pile of giant broad leaves while Pie Pequeño, Cera, Pato, and Petrie gently place leaves and step carefully in single file across the ledge. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint close-up broad green forest leaves and mossy cliffside roots framing the bottom-right and outer left margins. Isolated on a pure solid flat `#FFFFFF` background.

---

## Scene 08 (`scene-08`) — *Dusk · Light from Left · Copy Right*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a dramatic violet-amber twilight `16:9` sky with low sunset glow on the left horizon and swirling golden wind ribbons across the upper valley, leaving the upper-right sky uncluttered for dark-themed reading text.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint a steep rocky ridge rising sharply from lower-left toward upper-center, with wind-bent bushes along the slope. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, depict Petrie mid-air struggling against gusting dusk wind near the ridge while Pie Pequeño, Cera, Pato, and Espora sit huddled thoughtfully at the base, Pie Pequeño looking up with emerging hope. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint wind-swept twilight grass blades and dark silhouettes of framing branches along the bottom-left and top-left corners. Isolated on a pure solid flat `#FFFFFF` background.

---

## Scene 09 (`scene-09`) — *Dusk · Light from Right · Copy Left*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a rich amber-and-lavender dusk `16:9` mountain sky with warm golden rim light cresting over the hilltop on the right and calm deep twilight sky in the upper-left for text.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint the rocky crest of the steep hill anchored by a sturdy sunlit outcrop rock near the top-right summit. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, depict Pie Pequeño bracing himself firmly on the summit rock, extending his tail and front leg down to pull up Cera, who holds Pato, while agile Espora and Petrie hop joyfully upward beside them in teamwork. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint twilight-tinted cliffside ferns and dark framing tree twigs along the outer left and bottom-right corners. Isolated on a pure solid flat `#FFFFFF` background.

---

## Scene 10 (`scene-10`) — *Dusk · Light from Center · Copy Center*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint an awe-inspiring sunset-violet and radiant gold `16:9` hilltop sky glowing warmly behind the summit clearing, leaving the top-center sky calm and luminous for text.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint the majestic **Gran Árbol Dorado** centered slightly below the upper reading area: an ancient wide-rooted tree with shimmering golden watercolor leaves dancing in the dusk breeze and swirling golden light motes. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, depict Pie Pequeño, Cera, Petrie, Pato, and Espora standing close together in awe and warm affection beneath the golden boughs, looking warmly at one another as much as at the tree. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint delicate glowing golden leaves drifting across the extreme outer left, right, and lower corners without obscuring the characters or upper text space. Isolated on a pure solid flat `#FFFFFF` background.

---

## Scene 11 (`scene-11`) — *Night · Light from Top · Copy Left*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a peaceful deep-indigo starry night `16:9` sky over Valle Verde with a soft silver-blue moon glow from the top and gentle mist above the valley, keeping the upper-left sky uncluttered for readable cream text.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint the calm moonlit valley meadow and tranquil river bank at night, bathed in soft cool moonlight and dotted with tiny golden fireflies. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, depict wise elderly Sabio smiling warmly down at the five friends in the moonlit valley as Pie Pequeño, Cera, Petrie, Pato, and Espora gather happily around him. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint deep indigo-green night foliage and softly glowing fireflies framing the extreme outer left, right, and lower corners. Isolated on a pure solid flat `#FFFFFF` background.

---

## Scene 12 (`scene-12`) — *Night · Light from Center · Copy Center*

- **Layer 0 (Far Background · Opaque):**
  Using the `style` reference image, paint a serene, magical indigo night sky `16:9` filled with soft stars and a faint warm golden trail glowing softly over the distant hilltop ridge, leaving the upper-center clear for the closing narration.
- **Layer 1 (Midground · `#FFFFFF` Background):**
  Using the `style` reference image, paint a cozy mossy clearing in Valle Verde under moonlight with soft sleeping ferns and glowing golden fireflies hovering gently above the grass. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 2 (Characters · `#FFFFFF` Background):**
  Using the `characters` turnaround sheet and `style` reference image, depict Pie Pequeño, Cera, Petrie, Pato, and Espora huddled close together smiling at each other in warm moonlight, with gentle Sabio watching peacefully nearby. Isolated on a pure solid flat `#FFFFFF` background.
- **Layer 3 (Foreground Frame · `#FFFFFF` Background):**
  Using the `style` reference image, paint soft night-meadow grasses, dark overarching canopy leaves, and luminous firefly dots around the outer corners. Isolated on a pure solid flat `#FFFFFF` background.

---

## Audit Addendum: `4K` Background-Only Upgrades (for `Diorama.astro` + `cast/*.webp` Architecture)

Because `Diorama.astro` composites animated character sprites (`public/assets/pie-pequeno/cast/*.webp`) dynamically on Layer 2, **do not draw dinosaurs inside `layer-0.webp`**. Use these `4K` (`--background opaque`, `16:9`) background-only prompts with Nano Banana 3 (`layer_pipeline.mjs`) to upgrade the current `971x526` plates (`scene-01`, `scene-02`, `scene-04`..`scene-09`, `scene-11`) and the color-graded `scene-10` / `scene-12` plates:

- **Shared Style Anchor:** `16:9 children's picture-book watercolor and gouache environment with delicate dark-sepia ink outlines, mossy ancient forest textures, and textured cotton paper grain. Zero dinosaurs or animals in the scene — leave open grassy/rocky foreground stage for animated character sprites.`
- **`scene-01/layer-0.webp` (Dawn Valley River):** Open golden sunrise sky in the upper-left, gentle winding turquoise creek on the right, mossy sunlit meadow bank in the lower center-right.
- **`scene-02/layer-0.webp` (Dawn Glade):** Calm sunlit forest glade framed by soft ancient oaks, open luminous dawn sky in the upper-center, clean mossy floor across the lower third.
- **`scene-04/layer-0.webp` (Day Rushing Stream):** Deep forest creek with crisp white watercolor foam ripples across the lower center-left, shaded mossy bank on the left, calm pale misty canopy in the upper-left.
- **`scene-05/layer-0.webp` (Day Stone Bridge):** Same woodland stream now bridged by large flat stepping-stone boulders across the center water, sunlit dappled forest mist on the upper-right.
- **`scene-06/layer-0.webp` (Day Fallen Branches):** Narrow sunlit woodland trail partially blocked on the right by huge fallen mossy tree limbs with a newly opened gap in the center.
- **`scene-07/layer-0.webp` (Day Leaf Path):** Narrow muddy cliffside ledge overlooking a misty green ravine, paved across the foreground with a neat stepping trail of giant broad green leaves.
- **`scene-08/layer-0.webp` (Dusk Steep Hill & Wind):** Dramatic amber-and-violet twilight sky with wind-swept autumn grass along a steep rocky slope rising on the left.
- **`scene-09/layer-0.webp` (Dusk Cliffside Climb):** Steep rocky hillside glowing under warm sunset rim light with a prominent sunlit summit boulder on the upper-right cliff edge.
- **`scene-10/layer-0.webp` (Dusk Gran Árbol Dorado):** Breathtaking hilltop clearing at golden twilight with the glowing **Gran Árbol Dorado** slightly right of center, shimmering golden leaves and warm floating pollen motes, open mossy clearing in front for the five friends.
- **`scene-11/layer-0.webp` (Night Moonlit Return):** Peaceful deep-indigo starry night over Valle Verde, silver crescent moon reflected on the river, gentle golden fireflies drifting over the grassy bank.
- **`scene-12/layer-0.webp` (Night Starry Finale):** Cozy moonlit clearing in Valle Verde bathed in warm firefly glow and soft indigo starlight, open central meadow for the huddled friends.

