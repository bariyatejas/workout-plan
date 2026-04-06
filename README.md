# Cali-Systems — Elite Calisthenics Roadmap

A structured four-phase calisthenics roadmap — foundation to elite skills.

---

## Project Structure

```
cali-systems/
├── public/
│   └── index.html              # Entry point — markup only, no inline styles/scripts
├── src/
│   ├── styles/
│   │   ├── tokens.css          # Design tokens: colours, typography, spacing
│   │   ├── base.css            # Reset + global typography
│   │   ├── layout.css          # Nav, hero, section wrappers, footer
│   │   ├── components.css      # Reusable UI components (pills, badges, strips)
│   │   ├── sections.css        # Section-specific styles
│   │   └── responsive.css      # All media queries
│   ├── scripts/
│   │   ├── nav.js              # Scroll behaviour, mobile menu, active link
│   │   └── main.js             # Fade-in animations, macro bar animation
│   └── components/             # (Reserved for future JS components or templates)
├── assets/
│   ├── fonts/                  # Self-hosted fonts (if moving off Google Fonts)
│   └── images/                 # Static images / OG image
└── README.md
```

---

## Deployment

### Static hosting (Netlify / Vercel / GitHub Pages)

1. Set the **publish directory** to `public/`
2. No build step required — pure HTML/CSS/JS

#### Netlify
```toml
# netlify.toml
[build]
  publish = "public"
```

#### Vercel
```json
// vercel.json
{
  "outputDirectory": "public"
}
```

#### GitHub Pages
Push to `main` and set source to the `public/` folder in repo Settings → Pages.

---

### Local development

No build tool needed. Open directly in browser:

```bash
# Option A — just open the file
open public/index.html

# Option B — simple dev server (Python)
python3 -m http.server 3000 --directory public

# Option C — Node (http-server)
npx http-server public -p 3000
```

---

## CSS Architecture

Stylesheets load in dependency order:

| File             | Purpose                                      |
|------------------|----------------------------------------------|
| `tokens.css`     | All CSS custom properties — edit here first  |
| `base.css`       | Reset and root typography                    |
| `layout.css`     | Page-level structural containers             |
| `components.css` | Shared UI atoms (pills, badges, stats strip) |
| `sections.css`   | Section-specific rules                       |
| `responsive.css` | All `@media` breakpoints                     |

### Breakpoints

| Token    | Width   | Target                  |
|----------|---------|-------------------------|
| Desktop  | > 1024px| Full two-column layout  |
| Tablet L | ≤ 1200px| Phases 2-column         |
| Tablet   | ≤ 1024px| Single-column, nav full |
| Mobile L | ≤ 768px | Hamburger menu          |
| Mobile   | ≤ 480px | Minimal grid            |

---

## Customisation

- **Colours** — edit `src/styles/tokens.css` → `--color-*` variables
- **Fonts** — swap Google Fonts `<link>` in `public/index.html` and update `--font-*` tokens
- **Content** — all content lives in `public/index.html` with BEM class names
- **Animations** — `src/scripts/main.js` controls fade-in timing and macro bar animation

---

## Browser Support

Chrome 90+, Firefox 88+, Safari 14+, Edge 90+  
No build step, no dependencies, no frameworks.
