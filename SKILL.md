---
name: human-slides
description: Make or refine a slide deck so it looks like a person made it, not an AI. Use when building a .pptx from notes, a paper, an outline or a script, and when the user says a deck looks AI-made, has "AI 味", feels generic or over-designed, or asks to refine, restyle or polish existing slides (去 AI 味 / 像人做的 ppt / 改一版 ppt / 模仿这个模板). Works from side-by-side comparison with real human-made slides. Uses the user's template when given, otherwise the bundled CityU template.
---

# Human slides

## What this is for

Decks made by a model tend to look made by a model, even when every single choice seems reasonable. The model cannot see this in its own work. In the project this skill comes from, three rounds of rule-following ("remove shadows", "remove accent bars") did not fix it. What fixed it was rendering the slides, putting them next to slides a person had made, and naming the differences in concrete terms. So the skill is a loop of looking, and the notes below are what the looking turned up.

The `pptx` skill covers the mechanics: writing the file, rendering it to images, validating it. Use it for those. Do not follow its "Design Ideas" section here. Bold palettes, a visual on every slide, 60pt stat callouts and icons in circles are where the AI look comes from.

## The loop

1. **Agree on content first.** For a new deck, settle the outline and what each slide says with the user before any layout work. For a refine, the content stays as it is; change only how it looks, and save under a new version name so the old file is kept.
2. **Pick the frame.** Use the user's template if they give one: its cover, closing slide, navigation, colors and logo stay as they are. Without one, use `assets/cityu/` (logo, cover image, `starter.js`). Colors come from the template or the institution's own site, not from taste.
3. **Give each slide a structure before laying it out.** A deck of header-bar boxes is the plain way; the decks that skilled people make by hand use a different structure for each kind of content, and something visual on most pages. For each slide, say in one line which structure fits and what fills its lower half:
   - steps or periods in order: a timeline across the page, or a chain of cards
   - one figure and what it shows: figure on the left, numbered findings on the right
   - several parallel items: cards that run to the bottom, each with a figure or a small drawn diagram on top and text below
   - two sides of a contrast or a gap: two panels with the relation drawn between them
   - one idea and its parts: a hub with the parts around it
   - a takeaway that the whole slide leads to: a full-width bar at the bottom (on the slides that build to one point, not on every slide)
   Figures come first: paper figures, screenshots, photos, a chart of real numbers. If the notes have none, ask the user for them, or draw a small diagram from shapes that shows the actual example (the keyword sets, the overlap, the ranking), never a decorative icon.
4. **Render every slide to an image.**
5. **Look at your slides next to the references.** Open two or three images from `references/human/` and your own render. Write down what differs, in plain physical terms: fill, outline, how tall a box is against its text, where the empty space sits, alignment, line spacing, how many colors, and where the lowest object on the slide ends. `references/before-after/` shows the same slides before and after this was done, which helps you see what "wrong" looks like. If the user gives their own examples, those come first.
6. **Change only what you wrote down, render again, look again.** Check for text that overflows its box after each change.
7. **Show the user the rendered slides and let them judge.** Do not announce that the AI look is gone. If they say it is still there and cannot say where, go back to step 5 with fresh references rather than guessing.

## What the comparison has turned up so far

These came from comparing real decks. They explain what to look for; they do not replace looking.

- **The page runs to the bottom.** In human decks the content ends near the bottom margin. Content that sits in the top half with the lower third blank is the tell people notice first, even when every box is well made. Fill it with mass, not with taller boxes: a figure, a drawn example, a timeline that spans the height, a bottom bar, or larger text. Body text on a projected slide is 16 to 18 pt; 13 to 14 pt reads as a document pasted onto a slide.
- **Boxes follow their text.** A grid of equal boxes, each half empty, looks generated. Size a text box to what is in it. Where a block must reach the bottom (cards in a row, a panel beside a figure), the extra height goes to a figure or diagram inside it, not to blank space under the text.
- **White or pale fill, thin solid outline.** People draw a box with a white body, or a very pale tint of the main color, and a one-point line in the template color. Gray fills, dashed outlines, drop shadows and rounded "cards" read as generated.
- **Looser text.** Default line spacing and tight padding look machine-set. About 1.15 to 1.2 line spacing and a quarter inch of padding inside boxes is closer to what people do.
- **Labels sit left.** A header bar holds one short left-aligned label. A second line of small text squeezed into the same bar, or everything centered, looks templated. Put sub-labels in their own strip below.
- **Titles name the topic.** Human academic decks number their slides by section ("2.3 Work layer") and put the takeaway in the line under the title. A full-sentence conclusion as every title, plus a "Synthesis" bar at the bottom of every slide, is a model habit.
- **One color and grays.** The template's main color, at most one accent, and neutral grays. Charts use the same two. A different accent for each series or each card looks generated.
- **A small, consistent vocabulary.** Boxes with header bars, a label that fades out to the right, small square number tags (01, 02), tables, native charts, chevrons between steps, a label block beside a row of text, a bottom bar. Use the same few across the deck. No pill tags, no 60 pt numbers, no icon for its own sake.
- **Keep what the institution already has.** A deck that matches earlier decks from the same course or lab looks more human than a cleaner design made from scratch.
- **Vary by content.** When every slide is three equal columns, that sameness is itself a tell. Let a slide with one main point and two minor ones be uneven.

## Files

- `references/human/`: slides people made. `pku-template-*.jpg` are single pages of a Peking University group-meeting template, one per structure (figure cards, figure grid with numbered points, timeline, columns with figures and a bottom bar, figure and conclusions, two panels with chevrons, hub); the text in them is placeholder, look at the layout. Also a Zhejiang University thesis template and three phone shots of the PKU template in use. Read these as images before judging your own render.
- `references/before-after/`: pairs labeled with what was wrong on the left. 1 to 4 are about box style; 5 to 7 are about structure and the empty bottom (same content, box-only page against a page with a structure).
- `assets/cityu/`: `logo.png`, `cover_band.jpg`, and `starter.js`, a small pptxgenjs file with the CityU frame and a few helpers (content box that fits its text, label row, evidence columns, number tag, fading label, figure panel, numbered points, timeline, bottom bar, table and chart defaults). It is a starting point. Copy from it or ignore it; a deck built only from its helpers will look like every other deck built from them.
