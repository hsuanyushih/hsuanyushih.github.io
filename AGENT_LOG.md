# Agent log

How this site was built with a coding agent (Claude). Each round has the request, what the agent did, what was checked, and what is still open.

---

## Round 0 — Setup (2026-12-11)

**Request.** Start a new portfolio site from the planning notes (assignment requirements, site structure, 8-project plan, minimal light design direction, first-round prompt).

**Decisions.**
- New public repository for the site; GitHub Pages serves `main`.
- `main` gets only this setup commit; the first design round happens on a `design-v1` branch and is merged by pull request.
- Plain HTML/CSS/JS, no build step, as the assignment requires.
- Private files (resume Word file) stay out of the repository.

**Open questions noted for later rounds.**
- The notes list the "college-town home sales website" and "campus-premium" as two separate projects, but they are the same project. The MBA thesis is the HGT YouTube project, which is already on the list. One more analysis/business project is still needed to reach 3 distinct ones without double counting.

---

## Round 1 — Overall design, placeholder content (2026-12-11, branch `design-v1`)

**Request (first-round prompt from the planning notes).** Minimal light style; design only, no real content yet. Background #FAFAF8, text #222, one accent colour; serif headings and sans-serif body; generous white space; simple navigation (name on the left; Work, About, Contact on the right). Home: positioning headline and 3 featured cards. Work: card grid. Project page: title on top, large image, then description and outcome. About: optional photo, short text, contact. Must work at 375px without zoom or horizontal scroll. Do not copy any template. Check at 375px and 1280px and fix what is found. Work on a new branch.

**What the agent did.**
- Design tokens in `assets/css/style.css`: background #FAFAF8, surface #F0EFEB, text #222, muted #6A6A64, lines #E3E2DD, one accent (ink blue #2C4A78) used only for links, focus outlines and the active filter.
- Type: Cormorant Garamond for headings, Inter for body text at 17px, 1.25 type scale, text columns capped at about 66 characters.
- Pages: `index.html`, `work.html` (8 placeholder cards with Data / Design / Writing / Making filters), `work/project-1.html` to `project-8.html` (shared detail template), `about.html`. Contact block at the bottom of every page, which the Contact link jumps to.
- The filter works without JavaScript too: buttons only appear when the script runs; otherwise all projects are shown.
- Accessibility basics: skip link, visible keyboard focus, `aria-current` on the active nav link, `aria-pressed` on filters, reduced-motion respected (the only animation is the home headline fading in).

**Check at 375px and 1280px (plus 320px).** Headless Chromium screenshots of all page types; script also checked for horizontal overflow and text smaller than 14px.

Problems found and fixed:
1. Project page: the main image was narrower than the text column because browsers give `<figure>` a default side margin. Reset `figure { margin: 0 }` so the image runs the full content width.
2. Project page: the "Next project" link sat directly on the contact section's top border. Added bottom padding.
3. Card titles in Cormorant at 21px looked thin and small next to the images on desktop. Raised to about 25px, weight 500.
4. At 320px the name and three nav links were close to touching. Added a rule under 360px that slightly shrinks the name and the link gap.

Result: no horizontal scrolling at 320, 375 or 1280px; no text under 14px; nav stays on one line at all three widths.

**Still open for later rounds.**
- Replace placeholders with real content (positioning line, About text, 8 projects, contact email and LinkedIn).
- Decide the third analysis/business project (see Round 0 note).
- Test on a real phone.
