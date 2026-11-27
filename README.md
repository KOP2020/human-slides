# human-slides

A skill for Claude Code that helps make slide decks look like a person made them.

Decks made by a model tend to share a look: gray boxes with dashed outlines, boxes taller than their text, a conclusion sentence as every title. The model cannot see this in its own slides. This skill gets around that by rendering the slides and comparing them with slides people made, then fixing the differences it finds.

It was written while making a literature review deck for a PhD course at CityU. The deck went through five rounds of "still looks AI-made" before the cause was found, and the notes in `SKILL.md` are what those rounds turned up.

## Install

```
git clone https://github.com/KOP2020/human-slides.git ~/.claude/skills/human-slides
```

Without git: download the ZIP from the green Code button, unzip it, and put the folder at `~/.claude/skills/human-slides`.

To update, run `git pull` inside that folder.

## Use

Ask Claude Code to make a deck from your notes, or to refine one you already have. Phrases like "make this look less AI-made" or "restyle this deck" bring the skill in. If you have a template, say so. Without one it uses the CityU template in `assets/cityu/`.

When refining, the content stays as it is and the result is saved as a new version, so the old file is kept.

The skill needs the `pptx` skill for writing and rendering the file.

## What is inside

| Path | What it is |
|---|---|
| `SKILL.md` | The loop (render, compare, change, look again) and the differences found so far |
| `references/human/` | Slides people made: a Zhejiang University thesis template and pages of a Peking University group-meeting template, one per layout structure |
| `references/before-after/` | Seven pairs, each with what was wrong on the left: box style in the first four, page structure and empty space in the rest |
| `assets/cityu/` | CityU logo, cover image, and `starter.js`, a small pptxgenjs file with the CityU frame and a few helpers |

![before and after](references/before-after/2-boxes-follow-text.jpg)

## Adding your own examples

The references are mostly Chinese academic templates. For another setting, such as a conference talk or a company deck, put a few screenshots of slides you like into `references/human/`. The skill treats examples you provide as more important than the bundled ones.
