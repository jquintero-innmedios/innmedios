# Active Theory -- Design Translation Instructions

## 1. Visual Theme & Atmosphere

### Brand Personality
- **Mood**: Cinematic, immersive, futuristic, dark, premium
- **Density**: Minimal content density -- large negative space with full-viewport experiences
- **Philosophy**: Technology as art; the website itself is the portfolio piece
- **Signature Details**: 3D WebGL environments, fractured glass parallax, neon light accents, cursor-reactive elements, AI-driven navigation
- **Tone**: Confident, experimental, cutting-edge without being cold

### Atmosphere Keywords
Dark cinema, spatial web, neon-accented void, interactive stage, immersive exploration

---

## 2. Color Palette & Roles

### Primary Colors

| Name              | Hex       | Role                                      |
|-------------------|-----------|-------------------------------------------|
| Void Black        | #000000   | Primary background, canvas, stage         |
| Deep Charcoal     | #121212   | Secondary background, card surfaces       |
| Dark Gray         | #222222   | Tertiary surfaces, UI containers          |
| Mid Gray          | #383838   | Borders, dividers, subtle separators      |
| Soft Gray         | #EDEDED   | Light mode text (if any), muted elements  |
| Off-White         | #F8F8F8   | Light accent surfaces                     |
| Pure White        | #FFFFFF   | Primary text, UI elements on dark bg      |

### Accent Colors

| Name              | Hex       | Role                                      |
|-------------------|-----------|-------------------------------------------|
| Neon Orange       | #FA5D29   | Primary accent, CTAs, active states       |

### Dynamic Colors (WebGL/3D Environments)

| Name              | Description                                   |
|-------------------|-----------------------------------------------|
| Neon Glow         | Emissive light effects from 3D neon tubes     |
| Gradient Lighting | Ambient 3D lighting creating depth perception |
| Environment Light | Contextual colors from 3D scene illumination  |

### Opacity System
- Text on dark: white at 100%, 80%, 60%, 40% opacity for hierarchy
- Scrollbar: `rgba(255, 255, 255, var(--baropacity, 0.9))` -- dynamic opacity
- Overlay gradients: `linear-gradient(0deg, rgba(0,0,0,0.5), transparent)`

---

## 3. Typography Rules

### Font Stack

| Role        | Font Family       | Weights Available | Formats         |
|-------------|-------------------|-------------------|-----------------|
| Primary     | NBArchitektStd    | 300, 400, 700     | WOFF2, WOFF, OTF|
| Fallback    | sans-serif        | --                 | System          |

### Typographic Character
- **NBArchitekt** is a geometric, modernist, slightly alien-feeling sans-serif
- Feels technical and architectural -- like engineering blueprints
- Clean letterforms with a slight coldness that suits the dark theme
- All-caps usage for navigation and labels reinforces the industrial aesthetic

### Hierarchy

| Level    | Weight | Usage                           | Style Notes                    |
|----------|--------|---------------------------------|--------------------------------|
| Display  | 700    | Hero titles, major headings     | Large scale, tight tracking    |
| Heading  | 400    | Section titles, project names   | Medium scale, regular weight   |
| Body     | 300    | Descriptions, paragraphs        | Light weight, airy feel        |
| Label    | 400    | Navigation, UI labels, tags     | Small scale, uppercase         |
| Caption  | 300    | Metadata, timestamps            | Smallest scale, reduced opacity|

### Sizing Strategy
- Use fluid typography with `clamp()` for responsive scaling
- Display: `clamp(42px, -3.07px + 9.01vw, 170px)` (reference from similar award-winning sites)
- Minimal text overall -- let visuals speak

---

## 4. Component Stylings

### Navigation
- **Type**: Hamburger menu (upper left) with slide-out panel
- **Logo**: Centered, with parallax cursor-tracking movement
- **Menu Panel**: Right-side sliding panel for portfolio navigation
- **Filter System**: Tag-based filtering in sidebar
- **Behavior**: Sticky header with conditional z-indexing
- **Mobile Breakpoint**: Hamburger visible below 1270px

### Buttons
- **Sizes**: Large (72px), Medium (60px), Small (42px)
- **Variants**: Solid, Outline, Tag
- **States**: Default, Hover, Active, Loading, Disabled
- **Transitions**: 0.3s ease for color, background, border, opacity
- **Loading State**: Spinner animation (rotate 360deg, 0.6s linear infinite)

### Portfolio Cards / Project Items
- Full-viewport image introductions
- Project name: bottom-left positioned, white text
- Minimal descriptive text beneath
- Grayscale filter on non-active items: `filter: grayscale(1)`
- Hover: Remove grayscale, scale subtle

### Scrollbar (Custom)
- Width: 8px
- Thumb: white with dynamic opacity via CSS variable
- Border-radius: 10px
- Track: transparent on dark background

---

## 5. Layout Principles

### Grid System
- **Columns**: 12-column grid
- **Max Width**: 1816px (--innerWidth)
- **Gutter**: 20px (--gutter)
- **Inner Padding**: 52px (--pad-inner)
- **Vertical Rhythm**: Fluid spacing via `clamp(50px, 20vw, 200px)`

### Page Structure
- `#Stage` as main container: 100% width/height, overflow hidden
- Full-viewport sections as primary layout unit
- Black background as persistent canvas
- Content floats over 3D environment

### Spacing Philosophy
- Generous whitespace -- content is sparse and intentional
- Large vertical gaps between sections
- Text positioned at edges (bottom-left for titles)
- Touch-action disabled for custom gesture handling

### Box Model
- Universal `box-sizing: border-box`
- User selection disabled globally (except inputs/textareas)

---

## 6. Depth & Elevation

### Shadow System
- Primary shadow: `box-shadow: 10px 10px 20px -10px rgba(0,0,0,0.5)`
- Used sparingly -- depth comes primarily from 3D environment lighting
- Gradient overlays for depth: `linear-gradient(0deg, rgba(0,0,0,0.5), transparent)`

### 3D Depth (WebGL)
- Real geometric depth via WebGL/Three.js scenes
- Parallax layers responding to cursor position
- Fractured glass effect on homepage
- Neon light emission creating volumetric depth
- Environment switching (LA, Amsterdam scenes)

### Z-Index Strategy
- 3D canvas: base layer (z-index: 0)
- Content overlay: z-index: 1-10
- Navigation: z-index: 100+
- Modals/overlays: z-index: 1000+

---

## 7. Animation & Interaction Patterns

### Core Principles
- Everything responds to the user (cursor, scroll, touch)
- Transitions feel physical and spatial, not decorative
- Standard transition duration: 0.3s
- Easing: ease or custom cubic-bezier for natural motion

### Cursor Interactions
- Cursor tracking: elements follow mouse position with parallax offset
- Logo parallax: subtle movement response to cursor
- 3D scene rotation: slight camera movement following cursor
- Colored tubes spawn from cursor position (networked with other visitors)

### Scroll Behaviors
- Full-viewport snap sections
- 3D environment transitions on scroll
- Scroll-triggered content reveals
- Custom scroll handling (native scroll suppressed)

### Page Transitions
- Environment switching via spacebar or navigation
- Smooth camera movements between 3D scenes
- Content fade/slide during transitions

### Keyframe Animations
- `aniCountPulse`: Pulsing counter animation
- `aniDropdownHideShow`: Dropdown reveal sequence
- `loadingSpinner`: 360deg rotation, 0.6s linear infinite

---

## 8. Visual Effects

### WebGL Effects
- Fractured glass parallax on homepage
- Real-time 3D environments (office recreations)
- Neon light tubes with glow/bloom effects
- Dynamic lighting and shadows
- Networked cursor visualization (multiplayer tubes)

### CSS Effects
- Grayscale filters: `filter: grayscale(1)` on inactive elements
- Object-fit cover for media: `object-fit: cover`
- Gradient overlays on hero blocks
- Custom scrollbar styling
- Webkit tap highlight removal: `-webkit-tap-highlight-color: rgba(0,0,0,0)`

### Image/Media Strategy
- Full-bleed video reels
- Full-viewport images with object-fit cover
- Async loading with cache-busting timestamps
- Dark gradient overlays for text legibility

---

## 9. Responsive Behavior

### Breakpoints

| Name       | Width    | Behavior                                    |
|------------|----------|---------------------------------------------|
| Mobile     | < 768px  | Single column, stacked layout, 100vh height |
| Tablet     | 768px    | Adjusted grid, reduced columns              |
| Desktop SM | 1000px   | Grid expansion begins                       |
| Desktop    | 1024px   | Standard desktop layout                     |
| Desktop MD | 1100px   | Full grid visible                           |
| Desktop LG | 1270px   | Full navigation visible (hamburger hides)   |
| Desktop XL | 1600px   | Maximum content width, luxury spacing       |

### Mobile Adaptations
- iOS-specific: `overflow: visible` with `position: relative; height: 100vh`
- Touch-action management for gesture handling
- Safe area insets for notched devices via CSS variables
- Simplified 3D scenes or fallback for lower-powered devices
- Flexbox direction shifts for stacked mobile layouts

---

## 10. Quick Color Reference

```
Void Black     -> #000000 -> Primary background
Deep Charcoal  -> #121212 -> Secondary surfaces
Dark Gray      -> #222222 -> Containers
Mid Gray       -> #383838 -> Borders/dividers
Soft Gray      -> #EDEDED -> Light accents
Off-White      -> #F8F8F8 -> Light surfaces
Pure White     -> #FFFFFF -> Primary text
Neon Orange    -> #FA5D29 -> Accent/CTA
```

---

## 11. Agent Prompt Guide

### For ui-designer Agent
"Design a dark, cinematic, immersive portfolio site inspired by Active Theory. Use a pure black (#000000) background as a void/stage. Typography should use a geometric, architectural sans-serif (NBArchitekt or similar like Space Grotesk, Archivo, or DM Sans for alternatives). Keep content extremely minimal -- large negative space, full-viewport sections. Navigation is a hamburger menu with a right-side slide panel. Project items should be full-bleed imagery with bottom-left positioned white text. Accent color is a vivid neon orange (#FA5D29) used sparingly for CTAs and active states."

### For frontend-developer Agent
"Implement a 12-column CSS Grid layout with max-width 1816px, 20px gutters, and 52px inner padding. Use fluid typography with clamp() -- display headings from 42px to 170px. Background is pure black (#000). Load NBArchitektStd (300, 400, 700) via @font-face in WOFF2/WOFF/OTF. Set universal box-sizing: border-box, disable user-select except on inputs. Custom scrollbar: 8px wide, white thumb with 10px border-radius and dynamic opacity via CSS variable --baropacity. All transitions default to 0.3s. Implement full-viewport sections with overflow hidden on the stage container. For 3D: use Three.js or similar for immersive background scenes with cursor-reactive camera movement."

### For prompt-engineer Agent
"The Active Theory aesthetic is 'dark cinema meets architectural precision.' Think of a black void where content and 3D elements float as if on a stage. Typography is cold and geometric, like engineering blueprints. Color is almost entirely monochrome -- white text on black -- with a single neon orange accent for emphasis. Interactions feel physical and spatial: elements track the cursor, environments respond to scroll, transitions feel like camera movements through space. The overall impression should be premium, experimental, and quietly confident."

---

## 12. Implementation Notes

### Technology Stack Reference
- Active Theory uses Hydra (proprietary WebGL framework)
- For replication, use: Three.js or React Three Fiber for 3D scenes
- GSAP or Framer Motion for UI animations
- CSS Grid + Flexbox for layout
- Intersection Observer for scroll-triggered effects

### Font Alternatives (if NBArchitekt unavailable)
1. Space Grotesk (Google Fonts) -- geometric, architectural feel
2. Archivo (Google Fonts) -- clean, slightly technical
3. DM Sans (Google Fonts) -- geometric, modern
4. Monument Extended (paid) -- closest to the bold display feel

### Critical Implementation Details
- The site is a WebGL-first experience: the 3D canvas IS the background
- HTML content overlays the 3D scene, not the other way around
- Performance is critical: lazy loading, async scripts, cache-busting
- Mobile must degrade gracefully: simplified or static backgrounds
- The AI chat integration is a differentiator but not a visual design element
