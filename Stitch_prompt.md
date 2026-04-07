# Stitch Prompt — Ragdoll Cat Intro Website (Wireframe / High-Fidelity Prototype)

Copy everything below the line into Stitch as your generation prompt.

---

## Role & objective

You are an expert UI/UX designer and frontend-minded prototyper. Generate a **multi-section marketing + educational website prototype** that introduces the **Ragdoll cat breed**. The prototype must be **fully usable without any raster images**: **no photos, no cat pictures, no human avatars, no stock imagery, no illustrated character art.** Use **typography, layout, tonal surfaces, simple geometric shapes, and optional minimal line icons** (stroke-only, no pictorial scenes) for visual interest.

**Language:** Use **English** for all visible UI copy in the prototype, but preserve the **information architecture and facts** implied by the source outline (see “Content map”).

**Deliverable:** A cohesive **responsive** desktop-first layout that collapses gracefully to mobile. Prefer a **single long-scrolling page** with clear section anchors (optional sticky subnav). If Stitch works better with multiple artboards, split into: **Home (full scroll)** or **Home + Care + Health** — keep navigation consistent.

---

## Hard constraints (no images)

- **Do not** place image frames, avatars, hero photos, galleries, or “team” photos.
- **Do not** use Unsplash/placeholder URLs or embedded bitmaps.
- For “color/pattern guide” sections, use **swatches** (rounded squares/circles with hex labels) and **text lists**, not photos of cats.
- Decorative visuals = **blurred organic blobs**, **radial gradients**, **dividers**, and **MD3 cards only** — no figurative artwork.

---

## Content map (must cover every branch from `Ragdoll.md`)

Implement these sections **in order** (titles can be shortened but meaning must remain):

1. **Hero — “What is a Ragdoll?”**  
   - Headline + subcopy: large semi-longhair cat breed; striking **blue eyes**; colorpoint patterns; famous for gentle, people-oriented temperament; nicknames like **“puppy cat”** / **“gentle giant vibe.”**  
   - One-line etymology: name evokes going **limp/relaxed** when held (breed lore — note individual cats vary).  
   - Primary CTA: **Explore the breed** (scroll)  
   - Secondary CTA: **Care checklist** (jump to care)

2. **Nicknames & “personality positioning”**  
   - Chips/cards: *Fairy cat*, *Ragdoll (literal “rag doll”)*, *Puppy cat*  
   - Trait tags: *Gentle*, *Quiet*, *Affectionate*, *Tolerant*, *Not especially chatty*  
   - Warm bullets: often a **good-tempered family cat**; likes **being near you** in daily life.

3. **History & breed story (short)**  
   - Timeline or 3-step story: **1960s USA**; breeder **Ann Baker** and early development (high-level, no controversy essay).  
   - Mention **Josephine** only as *“often cited in breed lore”* (word carefully: *accounts vary*).  
   - Associations: early **IRCA** history (one line) → mainstream standards via **Dayton** group (one line).  
   - Today: **CFA** and **TICA** breed pages exist (cite as “major registries”).  
   - UK spread: **1970s exports** / **GCCF** mention as optional footnote card.

4. **Looks — “Recognize a Ragdoll”**  
   Subsections as cards or accordions:  
   - **Size & maturity:** large among house cats; typical weight ranges (**female ~3.6–6.8 kg**, **male often heavier ~5.4–9.1 kg** — label as *typical ranges, individual variation*); **slow maturation** — full coat/body **3–4 years**.  
   - **Head & eyes:** wedge-shaped head; medium–large ears; **vivid blue eyes** (show color swatch `#some blue` as decorative only, not photo).  
   - **Coat:** semi-long, silky; mostly guard hair; **lighter undercoat** (generalization); **ruff** and **plumed tail** copy.  
   - **Colors (6):** Seal, Blue, Chocolate, Lilac, Red, Cream — as **swatch row + names**.  
   - **Patterns:** **Colorpoint**, **Mitted**, **Bicolor** — each with 2–3 bullet descriptors matching the MD.  
   - **Extensions:** **Lynx**, **Tortie/tri-color combinations** — short note *depends on bloodline/registry*.

5. **Temperament & behavior**  
   - Bullets: calm, friendly, people-focused, **laid-back**.  
   - Behaviors: may **follow you**, **greet at door**, may tolerate **being held** (disclaimer callout: **not every cat enjoys prolonged lifting — respect the individual**).  
   - Trainability: some learn **simple cues** / **fetch-like play** (*varies*).  
   - Multi-pet/kids: generally **good with children and other pets** with **slow introductions**.  
   - Safety callout: trusting nature → **indoor-only recommended**; **secure windows**; prevent **escape/outdoor risk**.

6. **Daily care**  
   Group as **Care pillars** (cards):  
   - **Grooming:** brush **several times weekly**; more in shed season; focus areas: **armpits, behind ears, ruff, rear**; trim sanitary area if needed.  
   - **Bathing:** not frequent; cat-safe shampoo; **thorough drying**.  
   - **Nutrition:** high-quality diet per life stage/vet; watch **calories/obesity** (*food-motivated breed stereotype*); **7-day diet transition**; hydration encouragement (**fountain** note).  
   - **Avoid:** milk (many adults lactose intolerant), onion, grapes, chocolate; raw diet risks — *vet guidance*.  
   - **Litter & hygiene:** daily scooping; periodic full changes; clean bowls.  
   - **Enrichment:** wand toys, cat trees, puzzle feeders; moderate activity (**not extreme athlete** archetype).

7. **Health & lifespan (educational, non-diagnostic)**  
   - **Lifespan:** **12–17 years** (*typical range, individual variation*).  
   - **Talk to your vet** panel: **HCM** screening narrative (*some lines screened by breeders; owners may use cardiac checkups*); **urinary issues** vigilance in cats (especially males) — **litter box signals**; **obesity** risks.  
   - **Checkups:** kittens more frequent; adults **at least annual**; seniors more often.

8. **Is a Ragdoll right for you?** (self-check module)  
   - **Pros checklist:** wants **stable, affectionate** indoor companion; OK with **regular brushing** & seasonal shedding; commits to **indoor life** + **window safety**.  
   - **Considerations:** long hair + large cat = **space/time/cleaning**; **vet budget** / insurance.

9. **Adoption & responsible acquisition**  
   - Ethical stance: **adopt** when possible **or** **reputable registered breeder**; avoid **backyard mills** and **harmful transport**.  
   - Paperwork: **vaccination/deworming** records; health screenings as available.  
   - Homecoming: **small safe room first** → gradual space; **isolation introduction** to resident pets.

10. **Fun corner (no images)**  
   - **Did you know** cards: English word **Ragdoll = rag doll**; **blue eyes + colorpoint** = distinctive “ethereal” look (*photo-free*).  
   - **Tip of the day** carousel UI (3–5 slides) with **text only** — topics: brushing, hydration, indoor safety, vet schedule, enrichment.

**Footer:** short disclaimer — *Educational content compiled from public sources; not veterinary advice.*

---

## Visual & interaction style — Material You (Material Design 3), enhanced

Apply **Material You** with a **Purple/Violet seed** palette. Follow these rules precisely.

### Design philosophy

- **Personal, adaptive, spirited** — soft, rounded, colorful, tactile.  
- Use **tonal surfaces** instead of stark white backgrounds.  
- Add **layered depth**: blurred organic shapes, radial gradients, subtle shadows.  
- **Micro-interactions** on interactive elements: hover elevation, smooth transitions, **active press scale**.

### Color tokens (light mode)

- **Background / Surface:** `#FFFBFE`  
- **On Surface:** `#1C1B1F`  
- **Primary:** `#6750A4`  
- **On Primary:** `#FFFFFF`  
- **Secondary Container:** `#E8DEF8`  
- **On Secondary Container:** `#1D192B`  
- **Tertiary:** `#7D5260`  
- **Surface Container:** `#F3EDF7`  
- **Surface Container Low:** `#E7E0EC`  
- **Outline:** `#79747E`  
- **On Surface Variant:** `#49454F`  

**Rules:** Never use **pure `#FFFFFF`** as page background. Build depth: Background → Surface Container → Surface Container Low. Primary for CTAs/focus; Secondary Container for chips/pills; Tertiary for FAB/accent.

**State layers (opacity overlays, not hue shifts on solid buttons):**  
- Hover on solid: ~90% opacity of base; active ~80%.  
- Hover on transparent surfaces: primary `/10`; focus `/5`.

### Typography

- **Font:** **Roboto** (400 Regular body, **500 Medium default for headings**, 700 Bold sparingly).  
- **Scale (approx):** Display/Hero large; section titles **Headline Large/Medium**; card titles **Title Large**; lead **Body Large**; body **Body Medium**; meta **Label Small**.  
- Comfortable line height for body (**1.5–1.6**); tighter for headlines (**1.2–1.3**).

### Radii & shapes

- **Buttons / chips / badges:** **pill** (`fully rounded`).  
- **Cards:** **24px** radius default; hero/major shells **32–48px**.  
- **FAB:** tertiary fill, **rounded-2xl** or circular; **56×56** touch target.  
- **Inputs (M3 filled field):** **rounded top corners (~12px)**, **square bottom**, **2px bottom border**; muted fill **Surface Container Low**; focus bottom border **Primary**.

### Shadows & atmosphere

- Prefer **subtle elevation**: rest `shadow-sm`, hover `shadow-md`, key sections can start `shadow-lg`.  
- **Organic blobs** behind hero/major sections: large rounded shapes + **heavy blur** + **10–30% opacity** primary/secondary/tertiary; partially off-canvas.  
- Optional **glass** cards: `backdrop-blur` + `white/10` border — **no photos inside**.

### Components

- **Buttons:** pill-shaped; **300ms** transitions; easing **`cubic-bezier(0.2, 0, 0, 1)`**; **`active:scale-95`** on press.  
- **Cards:** Surface Container background; hover **lift** (slight scale **1.02**) + shadow step-up.  
- **Chips:** Secondary Container fills for tags.  
- **Focus rings:** visible **`focus-visible` ring** in **Primary** with offset.  
- **Motion:** respect **`prefers-reduced-motion`** (reduce transforms; keep essential color contrast).

### Layout

- Centered **container** with max width; generous vertical rhythm (**py-12–24** between sections).  
- **Grid:** 1 col mobile → 2 tablet → 3 desktop where appropriate; gaps **24–32px**.  
- Alternate section backgrounds between base surface and **Surface Container** for rhythm.  
- **Header:** sticky top bar with **blur + subtle bottom border**; links anchor to sections.

### Anti-patterns (do not do)

- No pure white page background; no non-pill primary buttons; no harsh black text (use On Surface); no heavy drop shadows without tonal context; no flat-only layout without MD3 softness.

---

## Prototype fidelity notes for Stitch

- Show **realistic text** (not Lorem ipsum), using the English copy implied above.  
- Use **numbered steps** and **swatches** instead of imagery.  
- Include **one FAB** (e.g., “Back to top” or “Care tips”) styled per Tertiary rules.  
- Ensure **accessible contrast** and **large enough tap targets** (≥44px).

---

## Output expectation

Return a **complete prototype** (all sections above) matching **Material You (MD3)** with the **purple seed** theme, **responsive**, **image-free**, faithful to the **Ragdoll.md** information architecture.
