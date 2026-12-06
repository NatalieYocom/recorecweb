# GEMINI.md

Coding rules and project layout for Gemini. Follow these on every task unless the prompt says otherwise.

**Read `info.md` before doing any work.** It holds everything about what RecoRec is, the site structure, the design, the assets, and the legal text. This file only covers how to code and where things are.

@./info.md

## Where everything is

```
/GEMINI.md          coding rules and file map (this file)
/info.md            project info: what the site is, design, assets, legal
/index.html         the one and only page
/css/
  tokens.css        variables: colors, spacing, type
  base.css          reset, typography, layout primitives
  components.css    buttons, nav, footer
/js/
  main.js           nav toggle, small interactions only
/assets/            logo and GIFs listed in info.md
```

- Design values (colors, spacing, type) are defined as CSS custom properties in `css/tokens.css` and nowhere else. Everything else uses the variables.
- Assets live in `/assets`. Reference them with relative paths.
- Anything about content, links, branding, or the legal footer comes from `info.md`. If it conflicts with this file, `info.md` wins on content and design, this file wins on code.

## Stack

- Plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, no CDN dependencies, no external requests.
- It should open by double-clicking `index.html`.
- Static hosting (GitHub Pages / Netlify / similar). Relative paths only.

## Commands

```bash
# no build step. Open index.html directly, or serve locally:
python3 -m http.server 8000
```

Add test/lint commands here if tooling gets added.

## How to work

- **Read before writing.** Look at existing files and patterns before changing anything. Don't assume a file's contents.
- **Smallest change that solves the problem.** No drive-by rewrites or restyling of things that weren't mentioned.
- **Match what's already here.** Reuse existing CSS variables and components instead of adding one-offs.
- **Plan multi-file work.** Briefly outline the approach first, then build.
- **Ask when it matters.** If a request is ambiguous in a way that changes the result, ask one focused question. Otherwise state your assumption and continue.
- **Verify.** After changes, check the page renders without console errors, links resolve, and the layout holds at mobile (360px), tablet (768px), and desktop (1280px+).
- **Be honest.** If you couldn't test something or you're unsure, say so.

## Code standards

### HTML
- Semantic elements: `header`, `nav`, `main`, `section`, `footer`. One `h1`, logical heading order.
- `lang` attribute, a skip link, and basic SEO and social tags (`title`, `meta description`, Open Graph, Twitter card).
- Set `width` and `height` on images to prevent layout shift. Use `loading="lazy"` below the fold.

### CSS
- Mobile first. Responsive with grid, flexbox, and `clamp()`. No horizontal scrolling at any width.
- Custom properties for everything reusable. Spacing scale: 4 / 8 / 16 / 24 / 32 / 48 / 64 / 96.
- Avoid `!important` and deep selector nesting. Use a consistent class naming style (BEM or similar).
- No unused CSS.
- Honor `prefers-reduced-motion`: disable transitions and replace animated GIFs with a static fallback when it is set.
- Fonts: self-host or use system font stacks. No external font requests.

### JavaScript
- Small, vanilla, no libraries, nothing leaking into the global scope.
- The site must still work without JS (the nav degrades to a visible list).

### Accessibility
- Visible focus states (a green outline, never removed), keyboard-navigable nav, sufficient contrast.

### General
- Prefer clear, readable code over clever code.
- Comments explain why, not what.
- Don't add dependencies without asking.

## Safety rules

- Don't run destructive commands (`rm -rf`, `git reset --hard`, force push) without explicit confirmation.
- Don't delete or overwrite anything in `/assets`.
- Don't commit or push unless asked. Commit messages: imperative mood ("Add hero section").
- Don't add trackers, analytics, third-party scripts, or external requests of any kind without asking.
- Never put tokens, keys, or personal info in the repo.
- Never remove the not-affiliated-with-Rec-Room footer notice (see `info.md`).

## Communication

- Be concise. Lead with the result, then the details.
- When you change files, summarize what changed and why in a few lines.
- If you deviated from the plan or hit a problem, say so up front.
- No unnecessary praise, apologies, or restating the question.
