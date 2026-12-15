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

## Round 2 (partial): HGT thesis page and About page — branch `content-v1`

**Request:** Replace placeholders with real content, starting with the HGT thesis page (Project A) and the About page.

**What I did**
- About page: real introduction, MBA and BBA background, Gies MSBA study dates, and contact links. "Outside of work" is a marked placeholder until you send interests.
- HGT thesis page (`work/project-1.html`): written from the repository's five notebooks. Covers the problem, data collection, LLM brand extraction, the graph, features, training and recommendation. Results and "what I would do next" are marked placeholders.
- Added a `.todo` style so placeholder text is visible.

**What I checked**
- Screenshots of all five page types (home, work, about, project 1 and 2) at 375px and 1280px. No horizontal scrolling and no text under 14px.
- Every image has alt text.
- Relative links and asset paths resolve.

**Problems found and fixed**
- The About lead said "I work where…", which overstated my role. Changed to "I am interested in where…".
- The HGT page first said brands were linked by industry or audience. The notebook links them by feature similarity, so I corrected it.

**Still open**
- HGT results: cross-validated AUC and AP, the baseline, the Samsung top-five example, and the next-steps paragraph. The notebooks save no results, so these numbers have to come from you.
- About: interests section.
- Contact block still uses placeholder links on 18 other pages (home, work, projects 2–8). To be replaced together in one commit.
- Remaining Round 2 pages: projects 2–8, the work page, and the home page.
- GitHub Pages: enabled by the owner. Live-site check not verified from this session (blocked by proxy).

### Round 2, batch 2: Dreaddit team project and home page

**Request:** Add the Dreaddit stress-detection project as the third analysis project, and feature HGT, campus-premium and Dreaddit on the home page.

**What I did**
- Dreaddit page (`work/project-2.html`): team project, four members. Teammates' names are not listed. It states that the project was a team effort and marks my three parts: community stress-rate comparison and EDA, integrating the team's parts into the final deck, and the business case for supporting human review. Problem, data, approach, findings and takeaway are placeholders until the deck and charts are provided.
- Home page: featured cards now show HGT (links to its page), campus-premium (links to its GitHub repository until its own page exists) and Dreaddit (links to its page). The essay card was removed from the home grid; it still appears on the work page.
- Added a `.todo-figure` style for chart placeholders.

**What I checked**
- Home and Dreaddit pages at 375px and 1280px: no horizontal scrolling, no text under 14px, every image has alt text.

**Still open**
- Dreaddit numbers, charts and approach text. Waiting for the deck and key charts.
- Confirm the sentence that the classifier and modelling were done by the team as a whole.
- Confirm the business takeaway wording.
- Home positioning line: two or three options to choose from.
- campus-premium page: the home card links to the repository for now.

### Round 2, batch 3: Dreaddit results

**Request:** Replace the Dreaddit placeholders with the results, limits and sources from the team's executive summary. Paraphrase; do not commit the report.

**What I did**
- Wrote problem, data, approach, findings, business takeaway, limitations and sources on `work/project-2.html`, paraphrased from the summary. The report PDF is not in the repo.
- Two charts drawn from the summary's numbers: Model A vs. Model B on the test set, and stressed segments caught per 1,000 reviewed (Model B vs. random). Each chart has a table with the same values, and the bars are hidden from screen readers.
- Stated plainly that Model B's advantage is not statistically significant (McNemar p = 0.25).
- Added limitations: the half-stressed dataset, labels describing text rather than people, and descriptive rather than causal word patterns.

**What I checked**
- Checked the arithmetic: 547 flagged of 1,000 is about 45% fewer segments read; 414 of 516 is about 80%; 282 of 516 is about 55% at random.
- 375px and 1280px: no horizontal scrolling and no text under 14px. Fixed a chart row that wrapped onto two lines.

**Still open**
- Confirm the sentence that the classifier and modelling were the team's work.
- Home positioning line (options sent earlier).
- Project D essay: slot 8 (Business essay) is a placeholder until the LinkedIn text is provided.
- campus-premium page.

### Round 2, batch 4: home line, campus-premium page, contact block

**Request:** Use option 2 as the home positioning line; write a standalone campus-premium page and link the home card to it; put the same contact block on every page.

**What I did**
- Home hero line: option 2. The supporting line is a short factual sentence (MS at Gies, after an MBA at NTPU).
- Campus-premium page (`work/project-3.html`): question, data, what the site does, a campus-median table, how it was checked, limits and sources. It links to the live site and the repository. Home and work cards now point to this page.
- Contact block on every page: email, LinkedIn and GitHub as given.

**Numbers on the campus-premium page**
- Recounted from `data/college_town_home_sales.csv` in the campus-premium repo: 35,442 rows; 35,371 valid sales ($10,000 to $5,000,000); 11 universities; 18 cities.
- Campus medians of valid sales: Davis $889,000 (941 sales); UNC Chapel Hill $725,000 (3,002); UVA $613,000 (2,759); UIUC $245,000 (3,663). Labelled as campus-wide medians, not controlled for size, type or distance.

**What I checked**
- 375px and 1280px on index, work, about, projects 1 to 4: no horizontal scrolling, no text under 14px, every image has alt text.

**Still open**
- HGT page: still has placeholder results. The HGT numbers have not been sent.
- Work page lead line is still a placeholder.
- Essay (Project D): its placeholder slot was reused for campus-premium. The essay needs a new slot.
- Live site for campus-premium is cited from its README and has not been checked from here.

### Round 2, batch 5: HGT thesis results, method, About wording, project chain, essay slot

**Request:** Use the thesis Chapter 4 numbers; make the HGT method follow the thesis; fix the Next-project chain; reword the About "Before that" paragraph; keep the DSRS summary off the site; give the Project D essay its own slot.

**What I did**
- HGT page: dataset counts, the six edge types, the 80/10/10 transductive split with 1:1 negatives, final five-fold results (AUC 0.8856 ± 0.0149, AP 0.7834 ± 0.0200), the baseline table and a bar chart of AUC, the ablation, and the Samsung top five. Stated that HGT has the highest AUC but XGBoost and Random Forest have higher AP, and that the baselines used a different split. Removed the brand-to-brand sentence and the popularity adjustment, which are not in the thesis.
- About page: the NSTC and NTPU assistant roles (September 2024 to June 2026) are described as during the MBA.
- Next-project links now run 1 → 2 → … → 8 → 1, and each label matches the target page's current title.
- Essay: the "Learning note" slot became the Business essay (Writing). The page is a placeholder until the LinkedIn text is provided.
- DSRS: not on the site or in the log. `project-5` is a neutral placeholder.

**What I checked**
- Chain and labels checked by parsing every page's Next-project link.
- Overflow, font size and alt text checked at 375px and 1280px on every page.

**Still open**
- Confirm the HGT "What I would do next" text, which is still a placeholder.
- The essay text.
- Work-page lead line placeholder.
- Campus-premium live link not checked from here.
- Home positioning line, supporting line.

### Round 3: home cover photo

**Request:** Use the attached photo as the home cover (`assets/img/cover.jpg`, under 300 KB), with a dark overlay that keeps white headline and nav text at WCAG AA.

**What I did**
- Saved the photo as `assets/img/cover.jpg` (676×1200, 133 KB).
- Wrapped the home header and hero in a `.cover` block so the photo sits behind the nav and headline.
- Overlay: a left-to-right gradient, 0.72 on the left to 0.6 on the right. The starting point of 0.3 failed contrast.
- Desktop crop: 72% 62%. Phone crop: 60% 40%, which keeps the light spots on the right.
- The photo has no visible credit, so no credit line is in the footer.

**What I checked**
- Contrast against the brightest pixel behind each text box (nav, headline, supporting line), with the text hidden: 4.65:1 minimum at 375px, 5.39:1 at 1280px. WCAG AA for normal text is 4.5:1.
- Screenshots at 375px and 1280px.

**Still open**
- The overlay makes the blue look darker than the original photo. The gradient can be lightened if AA is relaxed for large text only.
- Photo credit, if you have one.

### Round 3 revision: lighter cover, full cover design, featured work

**Request:** Lighten the cover so it reads light and airy; keep headline and small text readable; finish the cover design (nav, button, featured images); log the result; hold the merge.

**Contrast method and results**
- Method: the background behind each text block was captured with the text hidden, and the 95th-percentile luminance of that area was taken. The text shadows are included. White text was measured against it, using WCAG 2.x contrast.
- Headline (large text, needs 3:1): 5.5:1 at 375px and 4.7:1 at 1280px.
- Small text (needs 4.5:1, with soft text-shadows): subline 4.8:1 at 375px and 5.0:1 at 1280px; nav 6.6 to 9.7:1; button 7.6 to 8.6:1.
- Overlay: 0.4 uniform on desktop, 0.46 on phones. The phone value is above the 0.25–0.4 range you gave, because at 0.4 the subline measured 4.2:1 at 375px. The top band behind the nav is 0.6 fading to 0 over 9rem.
- Shadows: subline 0 1px 22px at 0.75 plus a 6px halo; nav 0 1px 18px at 0.7; button 0 1px 18px at 0.7 over a 0.36 dark fill.

**What changed**
- Headline: Cormorant Garamond at weight 300, 24ch on desktop (3 lines at 1280px), same size on phones.
- Nav: name centred; Work and About on the left; email and LinkedIn line icons (inline SVG, labelled) and Contact on the right; a white hairline below. On phones, the name is on row 1 and the links and icons on row 2.
- Button: outlined white "See my work" to work.html. On desktop it sits beside the subline, because the headline is too wide for the button to fit beside its last line without overlapping; on phones it sits below the subline.
- Featured work: the HGT thesis and campus premium images sit side by side, straddling the cover's bottom edge. Titles and one-line descriptions are dark text below. The Dreaddit project is one wide card below.
- Images: each featured image has a wide version (desktop) and a tall version (phones), chosen with `<picture>`. The HGT and Dreaddit images are rendered from the thesis and team-summary numbers already on their project pages. The campus-premium images are screenshots of the local copy of its published site, since its live URL could not be opened from this session.

**Checks**
- Screenshots at 375px and 1280px.
- No horizontal scroll; no text under 14px in the HTML; every image has alt text; internal links resolve.
- Fixed in this round: the first HGT chart was cropped to its bars on phones, and the headline ran to four lines on desktop. Both are fixed.

**Still open**
- Photo credit: held until you confirm whether the photo is yours, or give the credit.
- The campus-premium images are from a local copy, not from the live site. Please check they match the live site.
- The Dreaddit wide image keeps its own internal margin, so its left edge sits slightly right of the page's text column.
- Merge held for your review.

### Round 3 revision 2: phone stacking, Dreaddit wording, image alignment

**Request:** On phones, stack the two featured projects in one column, with only the first straddling the cover edge; fix "per 1,000 reviewed" to "per 1,000 segments" everywhere; remove the internal left margin of the Dreaddit wide image. Merge only after everything passes.

**What I did**
- Phones (under 640px): the two featured projects stack in one column. The cover edge falls about 60% of the way down the first image, and the second card is entirely below it. Phone images are rendered at phone width, so chart labels are about 14px on screen. The campus-premium phone image is a 2x screenshot of its own mobile layout.
- Dreaddit wording: the chart title inside the image and the project page's figure caption now read "per 1,000 segments". The 547 flagged segments are still stated as flagged, not reviewed.
- Dreaddit wide image: re-rendered without internal margins, so its left edge lines up with the text column on desktop and phones.
- Removed three unused tall image versions.

**What I checked**
- Screenshots at 375px and 1280px: no horizontal scroll, no text under 14px in the HTML, every image has alt text, internal links resolve.
- Measured the phone geometry: the first image spans 734–1030px, the cover edge sits at 914px, and the wide card starts at 914px with its image at 1602px, below both captions.

**Not merged**
- The photo credit is still unconfirmed. The merge was held until it is, as requested earlier.

**Still open**
- Photo credit (see above).
- Check the campus-premium images against the live site.

**Photo credit:** the owner confirmed the cover photo is their own. No credit line is needed.

### Round 3, HGT page: why it matters, limits and next steps

**Request:** Fill in "What I would do next", strengthen "Limits", and add a short "Why it matters for brands" section, paraphrased in first person from the thesis Chapter 5 (sections 5.3–5.5). The PDF is not committed.

**What I did**
- Added "Why it matters for brands" (three sentences) before Limits.
- Replaced the Limits list with seven one-line items: popularity bias, static snapshot, brand mentions from titles and descriptions only, keyword-based labels, missing edges treated as negatives, cold start, and scope.
- Replaced the placeholder with three next steps: transcribing audio to catch spoken sponsorships, adding timestamps for recent trends and emerging creators, and re-ranking for diversity.

**What I checked**
- The sentences were written from the text the owner supplied. The thesis itself is not in this session, so I did not check them against Chapter 5 directly.
- 375px and 1280px: no horizontal scroll, no text under 14px, no images added.

**Still open**
- Check the wording against thesis Chapter 5 before merging.
### Round 4: Photography project (branch photo-v1)

**Request:** Add a photography series as project slot 4 (was "Design project"), category Photography, with Photography in the work-page filters. Strip metadata from the three photos, export them at 2000px and 900px, and keep the total under about 1.5 MB.

**What I did**
- Exported three JPEGs from the owner's own photos at 2000px and 900px long edge, quality 82, with no EXIF, GPS or XMP metadata. The colour profile is kept. Total image weight is about 1.15 MB.
- New page work/project-4.html, "Held up to the place": one-line summary, a short intro in the owner's voice (draft, to be reworded), and three photos with place, month and year captions. Photos are never cropped. On desktop two sit side by side and the third sits on its own row; on phones they stack one per row.
- work.html: the Design filter is replaced by Photography, and card 4 is now the Photography card with the market photo as its image.
- project-3.html: the next-project link now points to "Held up to the place".
- style.css: a small `.photo-series` block at the end of the file.

**What I checked**
- Screenshots at 375px and 1280px: no horizontal scroll, no text under 14px, every image has alt text, the next-project chain resolves (project 3 to 4 to 5).
- Metadata: re-read the exported files and found no EXIF, GPS or XMP tags.

**Still open**
- The Design filter is removed, since no project is in that category now. Re-add it if a design project comes back.
- The intro sentence is a draft in the owner's voice and should be checked.

### Round 6: Dreaddit page, my community analysis (branch dreaddit-v2)

**Request:** Add my own community analysis to the Dreaddit page, with a chart and table, a line under My role about organising the analysis package and the Python check, and a line about AI use.

**What I did**
- work/project-2.html: new section under Findings, "My part: which communities post the most stress". It has a table (community, stressed, n, share, 95% interval) and a horizontal bar chart. Bars for communities above the overall 52.3% are accent-coloured; the rest are grey. Each row has a thin 95% Wilson interval line, a dashed line at 52.3%, and n on the right. Followed by the two takeaway paragraphs (concentration, and caution on small communities and text vs. people).
- My role: added the analysis-package and Python-check line, and the AI-use line, as written.
- The chart is generated from the counts you supplied. The table is the accessible version; the chart is hidden from screen readers.
- style.css: chart and table styles for this section. The table scrolls horizontally on phones.

**What I checked**
- Recomputed shares and the overall rate (1,857 of 3,553 = 52.3%) from the counts: they match. Recomputed Wilson intervals match your table to 0.1 points, except almost homeless lower bound, which recomputes to 49.7% against 49.8% in your table. The page shows 49.8%, as supplied.
- Screenshots at 375px and 1280px: no horizontal page scroll (the table scrolls within its own box on phones), no text under 14px, alt text on every image (none added), internal links resolve.
- No teammates' names, dataset files or team notebooks were added.

**Still open**
- The almost homeless lower bound (49.7 vs 49.8) should be confirmed against the source.
### Round 5: photography page trimmed, essay added (branch content-v3)

**Request:** Photography page: places only, no intro or summary, shorter alt text. Essay in slot 8, "Why Gies", with the owner's LinkedIn text as the body, a source line, and no placeholder image.

**What I did**
- work/project-4.html: removed the summary and intro paragraph. Captions are unchanged. Alt text is now the photo's subject plus the place. The page description is now "Photography: Osaka, Hallstatt, Melbourne."
- work.html: photography card description is "Osaka, Hallstatt, Melbourne". Slot 8 is now the "Why Gies" card, with a text-only card image (serif words on the surface colour, no placeholder box).
- work/project-8.html: rewritten as the essay. The body is the owner's text, unchanged, with no hashtags, emoji or tag. "my thesis" links to work/project-1.html. The last line reads "Originally posted on LinkedIn, November 2026.", with LinkedIn linking to the owner's profile, since the post's own URL is not known.
- work/project-7.html: the next-project link now reads "Why Gies".
- style.css: a text-card style and essay paragraph sizing.

**What I checked**
- The body text was checked against the request. No typos were found, so no words were changed.
- Screenshots at 375px and 1280px: no horizontal scroll, no text under 14px, alt text on every image, next-project links resolve.

**Still open**
- The LinkedIn source line links to the profile, not the post. Add the post URL if you want to link it.

### Round 7: Dreaddit interval fix, BADM 554 project in slot 5 (branch badm554-v1)

**Request:** Correct the almost homeless lower bound to 49.7% and merge PR #7. Replace project slot 5 ("Code project") with the BADM 554 final, "Where does U.S. grain move?", Data category, using the team deck as source without committing it or screenshots of it.

**Dreaddit (PR #7, merged)**
- Almost homeless lower bound is 49.7% in the table and the chart (the interval line position and width were recomputed to match).
- PR #7 had conflicts with main after PR #6. They were in appended sections of AGENT_LOG.md and style.css; both sides were kept.

**What I did**
- work/project-5.html: rewritten for the BADM 554 project. It has the question, team and role (no teammates named), a data model in HTML boxes (dim_state, dim_commodity, fact_state_year_commodity, fact_water_unassigned, with the water table marked as kept out of state totals), the reconciliation notes, the failed row-count check (52 to 50 states, 104 to 100 rows) and its fix, the 2022 results as a table and a horizontal bar chart, the takeaway, the AI-use line and sources.
- work.html: card 5 is a text-only card (no placeholder image), titled and described as in the summary.
- project-4.html: next-project link now reads "Where does U.S. grain move?".
- style.css: data-model box styles, and a value column for the results bars. Inline code in the diagram is set to the site's text size.

**What I checked**
- Results arithmetic: the 81% and 42% shares of 80.4 Mt, and 85% of $23.1 billion, match the figures given.
- Screenshots at 375px and 1280px: no page horizontal scroll, no text under 14px, alt text on every image (no image added on this page), internal links resolve.
- Only HTML, CSS and this log were committed. The team deck, its screenshots and the team's names are not in the repo.

**Assumptions to confirm**
- "Year 2026" in the project meta, and "2022" for the results year as given.
- Tools listed as "BigQuery" only (taken from the AI-use line).

### Round 8: ESL 510 streaming research in slot 6 (branch streaming-v1)

**Request:** Replace project slot 6 ("Making project one") with the ESL 510 research presentation, "What drives the choice of streaming platform?", Data category. Source: the team deck, not committed. No teammates named.

**What I did**
- work/project-6.html: rewritten. It has the question, method (Google Form, 10 questions, 29 participants and their age bands), the average-ranking results as a table and a horizontal bar chart (scale 0 to 5), the other findings, the discussion on ads, cancellations, age and recommendations, the takeaway, the limits (small convenience sample; the age comparison rests on groups of 11 and 18), the AI-use line and sources.
- work.html: card 6 is a text-only card in the Data category, with no placeholder image. The "Making" filter still has project 7.
- project-5.html: next-project link now reads "What drives the choice of streaming platform?".
- style.css: no new rules; the existing chart classes are reused.
- I kept the category as Data and did not add a Research filter.

**What I checked**
- Compared every number with the team deck: age bands (3, 15, 5, 6, total 29), ranking averages, Netflix (about 2 in 3), 72%, 69%, ads (48.3%, 31%, 13.8%), cancellations, 73% vs 33%, 62%. They match. The bar widths are value / 5.
- Screenshots at 375px and 1280px: no horizontal scroll, no text under 14px, alt text on every image (no image added on this page), and the next-project links resolve.
- The deck (PDF) and its slide images are not in the repo. Team members are not named.

**Still open**
- The "Limits" items and the AI-use line follow your wording.

### Round 9: About page, Outside of work (branch about-v2)

**Request:** Replace the "Outside of work" placeholder with the owner's text, linking "photo series" to work/project-4.html. If "What I'm learning now" still has placeholders, replace it with the four bullet points supplied.

**What I did**
- about.html: the "Outside of work" placeholder is replaced with the owner's text. "photo series" links to work/project-4.html.
- about.html: "What I'm learning now" was not changed. It is written paragraph text, not a placeholder, so the condition in the request was not met. The four bullets were not added.

**What I checked**
- Screenshots at 375px and 1280px: no horizontal scroll, no text under 14px, alt text on every image, and the photo-series link resolves.

**Still open**
- "What I'm learning now" is still the paragraph. Ask if the four bullets should replace it.
- The portrait is still the placeholder image, with alt text saying it is to be replaced.

### Round 10: About page portrait and current semester (branch about-v2)

**Request:** Keep "What I'm studying now" and add "This semester I'm working on:" with four bullets, keeping the Bosch item to one line. Use the owner's own portrait with the metadata stripped, at about 800px and 1600px, with the alt text "Portrait of Hsuan-Yu (Sabrina) Shih". Run the checks and merge PR #10.

**What I did**
- about.html: "What I'm studying now" is kept. The four bullets follow it under "This semester I'm working on:". The Bosch item is one line and is the only mention of that project on the site.
- Portrait: exported at 800px and 1600px long edge (600 × 800 and 1200 × 1600), quality 82, no EXIF, GPS or XMP metadata, colour profile kept. The page uses srcset and the alt text you gave.
- style.css: the photo frame is 3:4 instead of 4:5, so the whole portrait shows without cropping.
- portrait-placeholder.svg is no longer used by the page. It is still in the repo.

**What I checked**
- Screenshots at 375px and 1280px: no horizontal scroll, no text under 14px, the portrait has alt text, and the photo-series link resolves.
- Metadata: re-read both exports; no EXIF, GPS or XMP.
- Search: "Bosch" and "vehicle" appear only in the one bullet.

### Round 11: full-site check and cleanup (branch final-cleanup)

**Request:** Merge PR #4 (HGT limits and next steps); on this branch, replace the work-card placeholders for cards 1 to 3 with the home page's real images, update the work lead line, delete unused placeholder files, replace project slot 7 with the essay "Building this site with an AI agent", and grep the site for leftover placeholder text.

**PR #4 (merged to main first)**
- The HGT page has the PR #4 text: "Why it matters for brands", seven Limits items, and "What I would do next". No placeholder line remains. The one conflict was in AGENT_LOG.md; both sides were kept.

**What I did**
- work.html: cards 1 to 3 use the home page's images (wide, with the phone image on small screens) and the same alt text. Card 2 uses its taller phone version, so the chart is legible in a 4:3 card. Cards 1 and 3 show the whole image rather than a crop (object-fit: contain on this card style only).
- work.html: lead line is "Analysis, research, photography and writing, from my MBA thesis to this semester's coursework."
- Slot 7 is now the essay "Building this site with an AI agent" (Writing). It is text-only, with a text card on the work page. "my thesis" links to work/project-1.html and "AGENT_LOG.md" to the file on GitHub. The last sentence of the body, about the work card's image, is not in the essay, since it is a note on the site.
- The "Making" filter is removed, because no project is in that category now. Writing now lists slots 7 and 8.
- Next-project labels: project 6 now links to the essay title; project 7 links to "Why Gies".
- Deleted: all nine placeholder SVGs and portrait-placeholder.svg. No page referenced them. AGENT_LOG.md history still mentions them.

**Site-wide grep** for placeholder, Placeholder, todo, TBD and example.com:
- HTML: nothing left.
- style.css: a comment about "image placeholders" in the colour variables, a comment "no photo or placeholder" on the text-card rule, and two unused classes (.todo and .todo-figure). Those classes are left in place; they can be deleted.
- AGENT_LOG.md: history only.

**What I checked**
- Screenshots of the work grid at 1280px; the Dreaddit card is readable.
- At 375px and 1280px on work, HGT, project 6, project 7 and home: no horizontal scroll, no text under 14px, alt text on every image, and all local image and link references exist.

### Round 11 addendum: CSS cleanup before merge (branch final-cleanup)

- style.css: removed the unused .todo and .todo-figure rules with their comments, and the placeholder wording in two comments. No HTML page uses those classes.
- Checked at 375px and 1280px on work, project 7, home and About after the change: no horizontal scroll, no text under 14px, alt text on every image.
- Merged PR #11 into main after review.

### Round 12: cover images for the grain and Gies projects (branch covers-v1)

**What I did**
- Project 5 (Where does U.S. grain move?): page 2 of the team deck is rendered as an image at 1600px and 900px wide, JPEG quality 90. It is the card image on the work page and the top image of the project page. The alt text gives the 2022 port values. The deck PDF is not in the repo. Page 2 contains no team members' names, checked in the PDF text and in the rendered image.
- Project 8 (Why Gies): the photo of the owner in front of the Gies College of Business sign is exported with all metadata removed, at 1600px and 900px long edge. The essay page shows it whole above the first paragraph, using srcset. The card uses a separate 4:3 crop (900 × 675) that keeps the sign and the owner in frame. Alt text: "Hsuan-Yu Shih in front of the Gies College of Business sign".

**What I checked**
- Metadata: no EXIF or GPS tags in any exported JPEG.
- Screenshots at 375px and 1280px on the work page and both project pages: no horizontal scroll, no text under 14px, alt text on every image, and all local references exist.
- Rendered page 2 viewed at 900px: no names.
### Round 13: heavier type across the site (branch type-weight)

**What I did**
- Fonts: every page (11 HTML files) uses one Google Fonts link: Cormorant Garamond 400, 500, 600 (roman) and 400 italic; Inter 400 and 500. index.html previously also requested Cormorant 300, which no text uses now, so it is dropped. Google's CSS responds with 200, and every font file it lists responds with 200.
- Cover (index.html): headline 500 (was 300); name 600; cover nav links, subline and "See my work" button 500.
- Shared stylesheet: body text Inter 500; headings h1, h2, h3, card titles, the Next project link, the Work page title and the contact heading 600; nav links 500; table headers 500 (the browser default made them bold); filter buttons and the outline button 500.
- The light-page site name was already 600 and is unchanged.
- No font sizes were changed.

**Checks**
- Rendered weights: 702 text elements measured on all 11 pages. Every element has the weight set above; the cover headline is 500 as intended.
- No horizontal scroll at 375px or 1280px on any page; no text under 14px.
- Cover headline: 3 lines at 1280px.
- Cover contrast, with text hidden and the 95th-percentile method (white text):
  - 1280px: headline 4.70 (need 3), subline 4.97, button 7.82 (measured inside its border), name 8.70, nav 8.88 (need 4.5 for small text)
  - 375px: headline 5.50, subline 5.12, button 9.02, name 9.62, nav 7.68
  All pass. The button value first came out at 4.57 because the 1px white border was included; excluding it gives 7.82.
- Screenshots at 375px and 1280px of the home page, About and project 1 were reviewed; long text reads comfortably at the heavier weight.

### Round 13 addendum: space below project meta (branch type-weight)

- style.css: 1.5rem below the project meta block (Category, Year, Type, Role, Tools) on all project pages, so the team-project note no longer sits against a wrapped "Tools" row on the Dreaddit page. Measured gap on the Dreaddit page at 375px: 24px.
- Layout re-checked on all pages at 375px and 1280px: no horizontal scroll, no text under 14px.
- Merged PR #13 into main after review.

### Round 14: streaming project cover from the deck's introduction slide (branch cover-streaming)

- Page 2 of the ESL 510 deck is rendered at 1600px and 900px wide (JPEG, quality 90). It has no team members' names; checked in the PDF text.
- Work-page card 6 uses the slide instead of the text card. The project page shows it at the top, using srcset.
- Alt text: "Introduction slide: which factors decide young adults' choice of streaming platform: content, price, ease of use and recommendations".
- The deck PDF is not in the repo.
- Checked at 375px and 1280px on the work page and the project page: no horizontal scroll, no text under 14px. Both slide images load (checked in the browser).

### Round 15: Git-history diagram as the essay cover (branch cover-essay)

- The diagram is saved as assets/img/agent-card-900.jpg (900 × 675, the work-page card, shown whole in the 4:3 card) and assets/img/agent-card-1600.jpg (1600 × 1200, the essay's top image, uncropped).
- The source image is only 900 px wide, so the 1600 px file is an enlargement; it adds no detail. A larger original would be sharper.
- Metadata: none in either file.
- The caption's counts were checked against the repository: 14 merged pull requests, 71 commits, first commit 11 December and last 15 December 2026.
- Alt text as supplied. Checked at 375px and 1280px: no horizontal scroll, no text under 14px, both images load.

### Round 16: full-height fixed cover photo (branch cover-full)

- The cover now runs from the top of the page to 6rem below "See all projects", which is 100px above the cover's bottom edge when measured from the link's own box (96px below its paragraph). "Get in touch" and the footer are on the light background.
- The wide featured card and "See all projects" moved inside the cover.
- Fixed photo: the photo is a `position: fixed` layer (`.cover__photo`) inside the cover, and the cover has `clip-path: inset(0)`, so the photo stays still while the content scrolls and stops at the cover's bottom edge. `background-attachment: fixed` is not used, because iOS Safari ignores it.
- Text on the photo (featured titles, descriptions, "See all projects") is white with the subline's soft shadow. "See all projects" also has a wider soft shadow, because a single bright sparkle behind it failed 4.5:1 at one scroll position.
- Overlay: 0.4 → 0.46 on desktop (phones were already 0.46). An overlay of 0.5 was tried and was not enough for that link on its own.
- HGT card crop: the featured images are no longer forced into a fixed-height box. Each image keeps its own proportions, so the whole chart shows at every width. Measured at 1280 and 375: displayed ratio equals the natural ratio for the HGT, Campus premium and Dreaddit images.
- Contrast measured with text hidden (text-shadows kept), 95th-percentile method, at 8 scroll positions per width. Worst case:
  - 1280: headline 5.24, nav 9.57, subline 5.52, button 7.47, featured titles 5.21–5.96, descriptions 5.58, "See all projects" 4.54 (need 4.5 for links, 3 for the headline).
  - 375: headline 5.43, nav 8.02, subline 5.52, button 8.73, featured titles 4.56–6.07, descriptions 5.60, "See all projects" 6.04.
- Checked at 375px and 1280px: no horizontal scroll; no text under 14px; the photo layer is `position: fixed` and covers the viewport.
- Note: the cover photo is 676 px wide, so on wide screens it is enlarged and softer. This was already true before this round; a fixed full-screen photo makes it more visible.

### Round 17: 16:10 card images, no frames, card-only slide crops (branch cards-v2)

- Card image boxes are 16:10 on the work page and the home featured cards. The box takes the page background (`--bg`), so there is no surface colour, border or padding around images.
- Charts and slides use `object-fit: contain`; photos and the essay diagram use `cover`. Measured at 375px and 1280px: every chart shows whole, and no image is cropped.
- Phones keep the mobile chart versions (HGT, Campus premium) at their own proportion, so the labels stay readable. The wide Dreaddit card keeps its strip proportion (4.8:1), since a 16:10 box would be mostly empty.
- Slide cards (work page only; project pages keep the full slide):
  - Grain card: the slide title (full width) above the bar chart and its note. The question line and the stat boxes are left out.
  - Streaming card: the research-question box and the four factor tiles. The intro paragraph is left out, so the canvas has an empty area where it was.
  - Both are 16:10 with the slide's white changed to the page background, exported at 1600 × 1000 and 900 × 563.
- Agent essay: the 16:10 diagram is saved as agent-card-1600.jpg (1600 × 1000) and agent-card-960.jpg (960 × 600), used as the work card and at the top of the essay. Alt text as supplied. Metadata: none.
- Gies card: 16:10 crop of the full photo (gies-full-900.jpg), with `cover`.
- Home cover: the featured images are 16:10 at desktop widths. Text on the photo is measured again at eight scroll positions per width. "See all projects" on desktop needed one more soft shadow layer to pass 4.5:1 (lowest value now 4.70).
- Removed unused files: agent-card-900.jpg and gies-card-900.jpg.
- Checked at 375px and 1280px on index, work, about and projects 5–7: no horizontal scroll, no text under 14px, each card image loads.

### Round 18: chart presentation on the Dreaddit page and the other HTML charts (branch dreaddit-chart-v2)

- Community stress-rate chart (work/project-2.html): the numbers are unchanged; they are taken from the accessible table, and the bar lengths, intervals and dashed line use the same values.
  - Value labels (64.2%, 64.0%, 59.6%, 58.2%, 57.7%, 45.4%, 44.2%, 39.5%, 36.8%, 35.5%) sit just past each interval's right end.
  - The 95% Wilson interval is drawn on the bar: a dark line with short end caps, centred on the bar's tip, with a light halo so it reads on both the bar and the page.
  - The grey track is gone; bars sit on the page background.
  - The dashed line has the label "overall 52.3%" above it.
  - n is on the right in muted text. Accent colour is used for bars above 52.3%; muted grey for the rest. The axis (0, 20, 40, 60, 80%) has light vertical gridlines.
  - The note is one line: "Lines show 95% Wilson intervals. Small communities (n < 100) have wide intervals."
  - At 375px the name and n share the first line, and the plot takes the full width below, with a right margin for the labels. No horizontal scroll.
- Other HTML charts:
  - HGT baseline AUC (project 1): value labels added (0.756, 0.780, 0.852, 0.867, 0.886, the values shown in the chart), and the track removed.
  - Dreaddit Model A vs B table chart: value labels added (74.3%, 76.5%, and so on, from the table on the same page). Each model's value sits in its own cell.
  - Dreaddit "Model B flags" chart: labels "414 of 516" and "282 of 516", from the text. Track removed.
  - Grain and streaming bar charts: track removed; their value labels were already present.
- Checked at 375px and 1280px on projects 1, 2, 5 and 6: no horizontal scroll, no text under 14px, and no value label outside its figure.

### Round 19: project meta in a right-hand sidebar on desktop (branch meta-sidebar)

- All eight project pages (including the two essays and the photo page) now have the same layout rule. At 960px and wider, the page is two columns inside the page width: the body (back link, title, lead, team note, figures, prose and Next project) on the left, and a 230px sidebar on the right with the meta (Category, Year, Type, Role, Tools) stacked vertically.
- The sidebar has a thin left border in var(--line), starts level with the title, and is sticky (top 2rem). It sticks while reading and stops at the end of the article.
- Rule for images: everything, including the main top image, stays in the left column. No image or chart runs under the sidebar. This applies to every project page.
- Below 960px nothing changes: the meta sits under the lead, as before.
- Markup: each page's header and body share one wrapper (`project-layout`); the meta list has the class `project-side`. The About and Work pages are not changed.
- Checked at 375px, 960px, 1280px and 1600px on all eight pages: no horizontal scroll, no text under 14px, no overlap between the sidebar and the body, and the sidebar top matches the title top (0px difference). The sidebar sticks at 32px when scrolled (checked at 1280px).

### Round 20: wide Dreaddit card image and title spacing (branch dreaddit-wide-v2)

- The home page's wide Dreaddit card now uses the new chart: assets/img/featured-dreaddit-wide.jpg (1600 × 330) and assets/img/featured-dreaddit-wide-960.jpg (960 × 198), with srcset and sizes. The 960 version is the 1600 image resized with Lanczos; no other change.
- No padding, border or background around the image. object-fit is not needed, since the image is shown at its own proportion.
- Alt text: "Per 1,000 segments, Model B flags 414 of 516 stressed segments; the same number picked at random catches 282".
- At least 2rem between the image and the card title (measured: 32px at 375px and 1280px).
- Phones still use the 750 × 470 mobile version (`featured-dreaddit-mobile.jpg`). The 1600 × 330 strip would be too small to read at 331px.
- Checks at 375px and 1280px: no horizontal scroll, no text under 14px, and the cover's text contrast still passes at every scroll position (lowest: title 4.57, See all projects 5.09).

### Round 21: new phone version of the wide Dreaddit chart (branch dreaddit-mobile-v2)

- assets/img/featured-dreaddit-mobile.jpg is replaced by the new chart image (900 × 600), which has no padding, frame or grey tracks, and uses Cormorant Garamond for its title. The old 750 × 470 file had grey tracks and a fallback serif.
- Used on the home wide card (phone source) and the work-page Dreaddit card. Both now give width 900 and height 600 and the same alt text as the wide version. object-fit: contain on the work card; no crop.
- Audit of the other chart images (not changed in this round):
  - featured-hgt-wide.jpg and featured-hgt-mobile.jpg: fallback serif title and grey tracks behind the bars. Both need replacing.
  - featured-cp-wide.jpg: a screenshot of the Campus premium site, not a chart image; its title is the site's own serif. Its bars are not on a track.
  - featured-dreaddit-wide.jpg: no fallback serif, no tracks (round 20).
  - deck-grain-p2 and deck-streaming-p2 (team slides, used on the grain and streaming project pages): the team's own fonts, no grey tracks.
- Checked at 375px on the home and work pages: no horizontal scroll and no text under 14px.

### Round 22: new filenames for changed images; HGT chart replaced (branch image-renames-hgt)

- Naming rule from now on: whenever an image's content changes, it gets a new filename, so visitors do not keep an old cached copy.
- Renamed (content unchanged except the replacement in round 20 and 21):
  - featured-dreaddit-wide.jpg → featured-dreaddit-wide-v2.jpg (1600 × 330)
  - featured-dreaddit-wide-960.jpg → featured-dreaddit-wide-v2-960.jpg (960 × 198)
  - featured-dreaddit-mobile.jpg → featured-dreaddit-mobile-v2.jpg (900 × 600)
- HGT chart: the new image (featured-hgt-v2-960.jpg, 960 × 600, 16:10, Cormorant title, no grey tracks) is used on the home card and the work card at all widths, with srcset. featured-hgt-v2.jpg is 1600 × 1000, made by Lanczos upscaling of the 960 file; no 1600 × 1000 source was supplied, so it adds no detail.
- The separate HGT phone version is gone. featured-hgt-wide.jpg and featured-hgt-mobile.jpg are deleted.
- Alt text: "Test AUC by model: Logistic Regression 0.756, Bipartite-GraphSAGE 0.780, Random Forest 0.852, XGBoost 0.867, HGT 0.886".
- Cover contrast: the HGT title on phones measured 3.93:1 with the new image. The featured titles now have the wider soft shadow used on "See all projects", and the lowest value is 4.50:1 (phones, at one scroll position).
- Checks at 375px and 1280px on the home and work pages: all images load, no failed requests, no horizontal scroll, no text under 14px.

### Round 23: real 1600 × 1000 HGT chart (branch hgt-v3)

- The 1600px HGT image is now the original 1600 × 1000 file (assets/img/featured-hgt-v3-1600.jpg), with the new name under the naming rule. The upscaled featured-hgt-v2.jpg is deleted.
- srcset on the home and work pages: 960w → featured-hgt-v2-960.jpg (unchanged), 1600w → featured-hgt-v3-1600.jpg.
- Campus premium card image: no change, by decision. It is a real screenshot of the site, and its own fonts and colours are part of showing it as it is.
- Checks at 375px and 1280px on the home and work pages: all images load, no failed requests, no horizontal scroll, no text under 14px.

### Round 24: full slides on the grain and streaming cards (branch slide-cards-full)

- The crops are removed. Both work-page cards show the whole page 2 slide, with object-fit: contain in the 16:10 box. The slide's white background is changed to the page background (#FAFAF8), so there is no visible frame.
- New files, under the naming rule: deck-grain-p2-full-v2-900.jpg / -1600.jpg and deck-streaming-p2-full-v2-900.jpg / -1600.jpg (1600 × 900, 900 × 506). Deleted: card-grain-900/1600.jpg and card-streaming-900/1600.jpg.
- The grain crop had a blank right third where the stat boxes were removed, so it was not kept.
- Alt text: the full-slide descriptions. The project pages still use the original full slides (deck-grain-p2-*, deck-streaming-p2-*).
- Checks at 375px and 1280px on the work page: both slides load, no failed requests, no horizontal scroll, no text under 14px.

### Round 25: Live site and Source on separate lines (branch links-two-lines)

- Campus premium page (work/project-3.html): "Live site" and "Source" are now two paragraphs, each with a muted label, instead of one sentence.
- Other project pages: no other page has this link pair in one sentence. Their "Source" mentions are a section heading and the site footer, so they are unchanged.
- Checked at 375px and 1280px: the two lines are separate, the labels are muted (#6A6A64), no horizontal scroll, no text under 14px.

### Round 26: project order and next-project loop (branch reorder-projects)

- Work page: the "Held up to the place" card (Photography) moves to the end. Order is now: YouTube brand–creator collaboration recommendation, Detecting stress in Reddit posts, Campus premium, Where does U.S. grain move?, What drives the choice of streaming platform?, Building this site with an AI agent, Why Gies, Held up to the place. The filters still work.
- Next-project links changed on three pages: work/project-3.html → project-5.html, work/project-4.html → project-1.html, work/project-8.html → project-4.html. The chain is now 1 → 2 → 3 → 5 → 6 → 7 → 8 → 4 → 1. Each label matches its target's title.
- File names are unchanged, including work/project-4.html. The home page is unchanged.
- Checks at 375px and 1280px: all eight next-project labels match their targets, the Photography filter shows only its card, "All" shows eight cards, no horizontal scroll, no text under 14px, no failed requests. Images in the grid are lazy-loaded and all load on scroll.

### Round 27: four more photos on "Held up to the place" (branch photo-four-more)

- Four new photos, EXIF/GPS stripped, with new file names: photo-seligman-truck, photo-antelope-canyon, photo-daruma-taiwan-map, photo-daruma-victory, each at 2000px tall and 900px tall (-2000.jpg / -900.jpg).
- Seligman truck: the stranger's head in the bottom-right corner is cropped out (the crop keeps x 0–888 of 1125 px). The flag is cut at the right edge of the crop.
- Order on the page, newest trip first: Seligman, Antelope Canyon, Katsuo-ji ×2, Namba Yasaka Shrine, Melbourne, Hallstatt.
- Captions are place, month and year only. Alt text names the subject and place.
- Project meta Year changed to 2024–2026 and the meta description lists Arizona, Osaka, Melbourne, Hallstatt. The project title is unchanged.
- Work-page card description: "Arizona, Osaka, Melbourne, Hallstatt". The card image is unchanged.
- Checks at 375px and 1280px: all seven photos load, none cropped on the page (each displayed ratio equals its file ratio), no horizontal scroll, no text under 14px, no failed requests.
