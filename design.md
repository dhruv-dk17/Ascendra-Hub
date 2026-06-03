# Design System: Ascendra Hub
**Visual Theme & Interaction Guide (UI/UX Pro Max Edition)**

This document serves as the source of truth for the Ascendra Hub interface. It pairs high-performance **OLED Dark Mode** with **Refractive Glassmorphism** and a precise **Geometric Typography System** to deliver a premium, modern, and highly accessible user experience.

---

## 1. Visual Theme & Atmosphere

*   **Creative North Star:** *"The Illuminated Void"*
*   **Atmosphere:** Deep, sophisticated, and immersive. The interface leverages absolute blacks and deep indigo shadows contrasted with electric violet and cyan light trails.
*   **Philosophy:** Visual containment is achieved through shifts in background tonal value rather than solid 1px borders (the "No-Line Rule"). Surfaces behave like physical sheets of dark frosted glass catching light reflections.
*   **Performance & A11y:** Highly optimized for low power consumption, minimized eye strain, and optimized for speed (150-250ms ease-in-out animations). 100% WCAG AAA contrast ratio compliance.

---

## 2. Color Palette & Roles

The system uses a dark base with vibrant hotspots of neon violet and cyan, and high-contrast, readable typography.

| Token | Hex Value | Role | Contrast vs. Base |
| :--- | :--- | :--- | :--- |
| **Base Background** | `#030712` | Absolute space black. Used for the main canvas. | — |
| **Surface (Low)** | `#0B0F19` | Deep midnight blue. Used for sidebar, header, and backdrops. | 1.1:1 |
| **Surface (High / Card)**| `#111827` | Slate grey. Used for interactive cards and modals. | 1.3:1 |
| **Primary Accent** | `#6366F1` | Electric Indigo. Used for active navigation, main accents. | 4.8:1 (AAA) |
| **Secondary Accent** | `#06B6D4` | Neon Cyan. Used for active badges, metrics, and highlights. | 5.2:1 (AAA) |
| **CTA / Hotspot** | `#F97316` | Amber Orange. Used sparingly for critical notifications. | 6.1:1 (AAA) |
| **Text (Body)** | `#E5E7EB` | Muted cool white (slate-200). Used for all body text. | 14.5:1 (AAA) |
| **Text (Dim / Label)** | `#9CA3AF` | Medium grey (slate-400). Used for secondary metadata. | 7.1:1 (AAA) |
| **Border (Translucent)** | `rgba(255, 255, 255, 0.06)` | Translucent white stroke for frosted glass container outlines. | — |

---

## 3. Typography Rules

We use a high-contrast geometric font system that balances brand character with readability:

*   **Headings:** `Outfit` (or `Geist` as fallback). A modern geometric sans-serif characterized by sharp vertexes and elegant curves.
    *   *Usage:* Bold (700) or Semibold (600) with letter-spacing tracking (`tracking-tight`, -0.02em).
*   **Body Text:** `Work Sans` (or `Inter` as fallback). A highly legible, structurally balanced neo-grotesque font optimized for readability at small sizes.
    *   *Usage:* Regular (400) or Medium (500) with a comfortable line-height of 1.5–1.625.
*   **Monospace Data:** `Fira Code`. Used for stipends, dates, duration counters, and tag labels to convey data precision.
    *   *Usage:* Semibold (500), uppercase, tracked out (+0.05em).

---

## 4. Component Stylings

### Frosted Glass Panels (`.glass-panel`)
*   **CSS Properties:** `background: rgba(11, 15, 25, 0.65); backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.06);`
*   **Usage:** Sidebar, header, detailed viewing drawer, and modal sheets.

### Interactive Cards (`.glass-card`)
*   **CSS Properties:** `background: rgba(17, 24, 39, 0.45); border: 1px solid rgba(255, 255, 255, 0.05); cursor: pointer;`
*   **Hover Behavior:** `background: rgba(99, 102, 241, 0.05); border-color: rgba(99, 102, 241, 0.35); box-shadow: 0 12px 40px -12px rgba(99, 102, 241, 0.2); transition: all 250ms cubic-bezier(0.4, 0, 0.2, 1);`
*   *Constraint:* Hover states must not apply scale transforms that cause layout shifts in neighboring cards.

### Buttons & Call-to-Actions (CTAs)
*   **Primary CTA:** Solid gradient background from Electric Indigo (`#6366F1`) to Neon Cyan (`#06B6D4`). Bold (700) white text, rounded corners (`rounded-xl`), cursor pointer. Hover state adds a subtle drop shadow glow (indigo).
*   **Secondary/Applied:** Translucent emerald badge (`bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`). Gives immediate confirmation without cluttering the screen.
*   **Sign-Out / Dangerous:** Text-only or border-only transitioning to soft red (`#EF4444`) on hover.

### Inputs & Search Bars
*   **Style:** Background `rgba(3, 7, 18, 0.6)` (dark inset shadow look), rounded corners (`rounded-xl`), 1px solid `rgba(255, 255, 255, 0.05)`.
*   **Focus State:** Border changes to `#6366F1` with a subtle cyan ambient glow (`shadow-[0_0_12px_rgba(6,182,212,0.1)]`).

## 5. Interaction & Navigation Principles

1.  **Touch Target Size:** Interactive elements, including nav links, chips, and close actions, have a minimum clickable area of 44x44px to accommodate touch-first devices.
2.  **Cursor Rule:** Add `cursor-pointer` explicitly to every button, filter tab, interactive card, input, and selector.
3.  **Floating Navigation:** The top navbar is detached from screen boundaries (`top-4 left-4 right-4`), floating with glassmorphic transparency to expose the rich, blurred layout behind it.
4.  **No Emoji Icons:** Every UI icon is a clean, scalable vector SVG (Lucide / Heroicons). Emojis are strictly banned from navigational interfaces.
5.  **Page Transitions:** Loading states utilize custom skeleton cards (`.shimmer`) instead of plain spinning loading icons, creating a smoother content insertion transition.

---

## 6. Theme Modes & Responsive Adaptation

The system fully supports both Light and Dark themes dynamically. Visual structure in Light Mode shifts from glassmorphism to solid cards with crisp shadows to maintain high contrast and prevent visual muddying.

### Light Mode Colors & Tokens
- **Base Background**: `#f8fafc` (slate-50)
- **Surfaces & Cards**: `#ffffff` (solid white)
- **Border Outline**: `#cbd5e1` (slate-300)
- **Primary Text**: `#0f172a` (slate-900)
- **Muted Text**: `#64748b` (slate-500)

### Theme Toggle Implementation
Theme toggle is placed in **Settings > Appearance** via `next-themes` using `class` attribute sync. All components use responsive tokens like `bg-background`, `text-on-surface`, `border-outline-variant/30`, and `bg-surface-container-low` rather than static colors.

---

## 7. Trust Engineering & Engagement Guidelines

To bridge student confidence gaps (legitimacy, benevolence, timeline predictability), we enforce these UX rules:

1. **Verification Seals**: Any verified company or stipend MUST display a cyan `verified` badge overlay directly on its visual identifier.
2. **Social Bandwagon Cues**: Job cards must show real-time applicant volume (`X applied`) to validate popularity and build reassurance.
3. **Timeline Transparency**: Drawer panels must display the recruiter's verified name, role, and historical response rate (`98% response rate`, `Usually replies in 24 hours`).
4. **Credential Autonomy**: The CTA footer must state the verification status (`Your credentials are 100% verified`) to reduce application friction and eliminate document uploading barriers.
