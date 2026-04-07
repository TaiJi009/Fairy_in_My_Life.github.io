# Design System Specification: Tonal Etherealism

## 1. Overview & Creative North Star
**The Creative North Star: "The Living Canvas"**

This design system moves away from the rigid, boxed-in layouts of traditional Material Design. Instead, it adopts a philosophy of **Tonal Etherealism**. The UI is treated as a single, fluid environment where depth is created through organic shapes and light, rather than lines and grids. 

By leveraging intentional asymmetry, oversized radii, and "glass-on-silk" layering, we create an experience that feels tactile and spirited. We break the "template" look by treating typography as a structural element and using blurred, organic "blobs" as atmospheric depth markers.

---

## 2. Color & Surface Philosophy

### The "No-Line" Rule
**Lines are a failure of hierarchy.** Within this system, 1px solid borders are strictly prohibited for sectioning or containment. Boundaries must be defined through:
- **Tonal Shifts:** A `surface-container-low` section resting on a `surface` background.
- **Negative Space:** Using the Spacing Scale to let elements breathe.
- **Soft Shadows:** Using the ambient light properties defined in the Elevation section.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper and frosted glass.
- **Level 0 (Base):** `surface` (#fdf8fd) — The canvas.
- **Level 1 (Sections):** `surface-container-low` (#f7f2f9) — Used for large structural zones.
- **Level 2 (Containers):** `surface-container` (#f1ecf5) — Used for nested content cards.
- **Level 3 (Floating):** `surface-container-lowest` (#ffffff) — Used for the most interactive, "top-most" cards to create a natural pop against darker backgrounds.

### The Glass & Gradient Rule
To achieve "Visual Soul," primary CTAs and hero headers should utilize a **Signature Gradient**:
- **Direction:** 135° Linear.
- **From:** `primary` (#6750a5).
- **To:** `primary-container` (#bba2fd).
- **Glassmorphism:** Floating elements (Modals/Navigation) should use `surface` at 70% opacity with a `24px` backdrop-blur to soften the transition between layers.

---

## 3. Typography: Editorial Authority
We utilize **Plus Jakarta Sans** for its geometric clarity and modern spirit, replacing the standard Roboto for a more high-end, editorial feel.

| Role | Font Size | Weight | Intent |
| :--- | :--- | :--- | :--- |
| **Display-LG** | 3.5rem | 700 | Iconic statements; use with tight tracking. |
| **Headline-MD** | 1.75rem | 500 | Section entry points; provides structural rhythm. |
| **Title-SM** | 1.0rem | 700 | Actionable labels; high-contrast against body text. |
| **Body-LG** | 1.0rem | 400 | Long-form reading; maximum legibility. |
| **Label-MD** | 0.75rem | 500 | Metadata; always in `on-surface-variant`. |

**Typography as Shape:** Use `Display-LG` as a background element (low opacity) to act as a geometric texture behind content blocks.

---

## 4. Elevation & Depth: The Layering Principle

### Ambient Shadows
Forget the "Drop Shadow." We use **Ambient Gloom**.
- **Color:** Tinted with `on-surface` (#333139).
- **Value:** `0px 12px 32px rgba(51, 49, 57, 0.06)`.
- **Logic:** Shadows should only appear on `surface-container-lowest` elements when they are actively being hovered or dragged.

### The "Ghost Border" Fallback
If accessibility requirements demand a border (e.g., in high-contrast modes), use a **Ghost Border**:
- **Token:** `outline-variant` (#b4b0ba).
- **Opacity:** 15%.
- **Width:** 1.5px (softer than a hairline).

### Organic Depth
Scatter blurred geometric blobs using `tertiary-container` (#f4bdce) and `primary-fixed` (#bba2fd) at 20% opacity behind hero sections. These should be 400px–600px circles with a 100px Gaussian blur.

---

## 5. Components

### Buttons & Chips
- **Shape:** Pill-shaped (`full` radius).
- **Motion:** 300ms `cubic-bezier(0.2, 0, 0, 1)`.
- **Interaction:** On press, scale to `0.95`.
- **Primary:** Gradient fill (Primary to Primary-Container), `on-primary` text.
- **Tertiary:** No background; `primary` text weight 700.

### Cards & Lists
- **Radii:** `24px` (`lg`) for standard cards; `48px` (`xl`) for hero shells.
- **Rule:** Never use a divider line between list items. Use 16px of vertical white space or a subtle `surface-container-low` hover state to indicate rows.

### Input Fields
- **Style:** Filled, but with a `0px` bottom border.
- **Background:** `surface-container-high` (#ebe6f0).
- **Shape:** `md` (1.5rem) top-radius only, or fully pill-shaped for search bars.

### Progress & Status
- Use simple geometric shapes (Circles/Squares) in `tertiary` (#7e5361) to represent data. No complex icons; let color and typography scale convey meaning.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** overlap elements. Let a card sit 50% off a background container to create an intentional, non-template layout.
*   **Do** use asymmetrical padding (e.g., more padding on the top than the bottom of a hero shell) to drive the eye downward.
*   **Do** use `primary-fixed-dim` for inactive states to maintain a purple-tinted ecosystem.

### Don’t:
*   **Don't** use black (#000000) for text. Use `on-surface` (#333139) to maintain the soft, premium feel.
*   **Don't** use 90-degree corners. Everything must have a minimum radius of `sm` (0.5rem).
*   **Don't** use raster photography. Build visual interest with typography, color swatches, and the "blob" depth system.

### Interaction Timing
All transitions must feel "spirited."
- **Standard:** 300ms.
- **Easing:** `cubic-bezier(0.2, 0, 0, 1)` (The "Overshoot-Soft" curve).