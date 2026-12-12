# AI Design Prompt for AegisPay

Copy and paste this prompt into your favorite AI design tool (Midjourney, Figma AI, Claude, ChatGPT with vision, etc.) to generate design concepts for AegisPay.

---

## 📋 Full Prompt

```
DESIGN BRIEF:
Create a premium fintech payment platform UI called "AegisPay" with autonomous payment routing. 

STYLE DIRECTIVE:
- DO NOT generate typical AI-designed UIs with gradients everywhere, glowing neons, or generic stock photos
- Instead: DESIGN HAND-CRAFTED, intentional aesthetic with deep dark sophistication
- Think: Figma premium templates, Notion-style minimalism, high-end fintech apps (Revolut, Chime, Stripe dashboard)
- Elegant, professional, trustworthy, not playful or cartoonish

COLOR PALETTE (must include):
- Primary: Indigo #6366f1 (used primary calls-to-action)
- Secondary: Purple #8b5cf6 (secondary accents, badges)
- Accent: Pink #ec4899 (highlight elements)
- Background: Deep dark #0f0f23 (base), #1a1a2e (elevated), #16162a (cards)
- Text: Off-white #f8f9fa, muted #9aa0a6
- Success: Green #10b981 (positive feedback)
- Warning: Orange #f59e0b (caution states)

TYPOGRAPHY:
- Font: Inter (Google Font)
- Scale: Display 4.5rem, Section heading 2.8rem, Feature 1.3rem, Body 1.1rem, Caption 0.85rem
- Weight: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-bold), 700 (Bold), 800 (Extra-bold)
- Line-height: 1.6-1.8 for body, 1.1-1.3 for headlines

LAYOUT REQUIREMENTS:
1. FIXED HEADER with logo on left, navigation on right
2. HERO SECTION:
   - Full viewport height (100vh minimum)
   - Badge component: "🚢 Autonomous Payments" or similar
   - Main headline: "AegisPay" with potential secondary tag
   - Subheadline: 2-3 sentence value proposition
   - Primary CTA button: "Get Started Now" or similar
   - Secondary CTA: "Watch Demo" or similar
   - Stats row: 3-4 key metrics (transactions, savings, approval rate)
   - Payment form card: input field for amount, currency display, gateway selection, "Route Payment" button
   - Visual element: Abstract payment-related graphic (not generic abstract shapes)

3. FEATURES SECTION:
   - Grid of 3 feature cards in desktop
   - Single column on mobile
   - Each card: icon (SVG or illustrative), heading, description
   - Hover state: lift + border color change + background highlight
   - Consistent card styling: rounded corners (20px), soft shadow, elevated feel

4. HOW IT WORKS SECTION:
   - Numbered steps (1-4)
   - Step number: circular, colored (indigo/purple gradient), with number inside
   - Step title and short description beneath each
   - Maximum width container, centered

5. CTA SECTION:
   - Background with subtle radial gradient
   - Heading + subhead
   - Form: email input + monthly volume number
   - Primary CTA: "Get My Optimization Analysis"
   - Secondary: "Contact Sales"

6. FOOTER:
   - Three-column or compact layout
   - Brand description
   - Quick links (Features, Pricing, Documentation, Status)
   - Copyright notice

INTERACTION ANIMATIONS (CSS, not JavaScript-dependent in prompt):
- Header: sticky, backdrop-filter blur, subtle border
- Hero buttons: hover lift + shadow + color transition (0.3s ease)
- Feature cards: hover lift (12px), border gradient reveal, icon color swap
- Step numbers: appear/animate as user scrolls
- Form inputs: focus border color change, shadow on focus
- Payment card: hover lift, subtle border animation
- CTA buttons: active state (scale down 4%), disabled state styling

RESPONSIVE BREAKPOINTS (must design for):
- Desktop: 1440px or 1600px wide
- Tablet: 768px - 1024px (single column layout, stacked features)
- Mobile: 320px - 767px (full-width buttons, single column everything)

SPECIFIC STYLE NOTES:
- Glassmorphism: subtle frosted glass effect on cards (backdrop-filter: blur(10px))
- Border radius: 10px for inputs, 20px for cards, 50% for pill buttons and step numbers
- Shadows: soft elevated shadows (0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06))
- Dividers: 1px lines with rgba opacity, gradient accents on hover
- Hover states: always have transition, never instant
- Focus states: visible, not just color change (include shadow or outline)
- Disable states: 0.5 opacity, not just gray text

DELIVERABLES:
- UI concept visual (mobile + desktop mockups)
- Color palette with HEX codes
- Typography scale specification
- Component library (header, hero card, button, form input, feature card, step indicator)
- CSS variable definitions
- Responsive breakpoint map

OUTPUT FORMAT:
Provide the design as:
1. A Figma-like design spec with measurements
2. CSS custom properties variables block
3. Component HTML structure snippets
4. Interaction timeline/animation descriptions
```

---

## 🎯 How to Use This Prompt

### With Midjourney:
```
/imagine prompt: [paste the full prompt above] --ar 16:9 --style raw --v 6.0 --stylize 250
```

### With Figma AI / Uizard:
Paste the prompt directly into the AI design generator.

### With ChatGPT (with Canvas or code interpreter):
Ask it to "convert this design brief into HTML/CSS/JS code" following the specifications.

### With Claude:
Paste the prompt and ask "Can you generate the HTML/CSS structure for this design brief?"

---

## 📝 Prompt Customization Tips

### If you want lighter mode:
Replace all `--bg: #0f0f23` with `--bg: #f8f9fa` and adjust accordingly.

### If you want different primary color:
Change `--primary: #6366f1` to your hex color in the prompt.

### If you want different industry:
Replace "fintech payment platform" with "healthcare dashboard" or "e-commerce platform" etc.

### If you want specific visual style:
Add to the prompt: "in the style of [designer name]", "minimalist geometric", "brutalist", "neo-brutalist", etc.

---

## ✅ What NOT to Include

- No "neon glowing gradients" everywhere
- No "cartoonish illustrations"
- No "generic stock photo backgrounds"
- No "clip art icons"
- No "excessive drop shadows"
- No "hardcoded AI-generated text"

---

## 🛠️ Output Verification

After AI generates designs from this prompt, verify:

1. Color palette matches the HEX codes specified
2. Typography uses Inter font family
3. Responsiveness at mobile/tablet/desktop
4. No generic/clip-art quality elements
5. Professional fintech aesthetic (not consumer app style)
6. All required sections present (header, hero, features, how-it-works, cta, footer)
7. CSS variables defined and usable
8. Hover/focus/active states included