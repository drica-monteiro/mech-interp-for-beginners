# AGENTS.md — Mech Interp for Beginners

## Project and goals

- This repository contains Adriana Laurindo Monteiro's introductory minicourse on mechanistic interpretability, planned for January 2027.
- The goal is a clear, mathematically precise, beginner-friendly sequence of lessons. The author should be able to focus on writing rather than website infrastructure.
- The public site uses GitHub Pages, Jekyll, Markdown, and MathJax. Do not introduce Quarto, new build tools, or dependencies unless explicitly requested.
- Keep the existing English headings and course text by default; follow the author's requested language for new content or discussion.

## Git and publication

- Work on the `draft` branch only. Before editing, check the current branch and working tree. If on `main`, or if switching would interfere with uncommitted work, stop and ask.
- Preserve the author's uncommitted work. Never reset, discard, overwrite, or force-push their changes.
- Do not commit, push, merge, open publication pull requests, or publish changes unless the author explicitly asks. Never change `main` or the GitHub Pages deployment configuration without explicit authorization.
- The `draft` branch is publicly readable because the repository is public; it is not a confidential workspace. Do not add sensitive information, private notes, credentials, or unlicensed material.
- The deployed site is built from `main`. Keep development changes separate from approved course material.

## Writing and collaboration

- Preserve the author's voice, reasoning, and terminology. Do not rewrite whole sections, add unsolicited content, or change the course structure when asked only to correct grammar or formatting.
- Offer substantive mathematical and pedagogical counterpoints when useful. Explain proposed changes and distinguish errors from stylistic preferences.
- Prioritize clarity and precision over verbosity. Define notation and prerequisites before relying on them. Introduce intuition before technical details where helpful, without sacrificing rigor.
- Maintain consistent notation across chapters. Check tensor and matrix shapes, axes, indexing, operations, and the assumptions behind equations. Flag uncertainty instead of inventing or silently correcting facts.
- Distinguish empirical evidence, hypotheses, intuitions, and established results. Do not invent citations or claim a paper supports something without checking it.
- When working from supplied source material, preserve the source's meaning; distinguish verbatim excerpts from paraphrases and original notes. Ask or flag ambiguity rather than filling gaps in a source.
- Unless explicitly requested, propose substantial pedagogical restructuring separately before making it.

## Course organization

- Chapter 0 (Understanding Transformers) is a preliminary foundation chapter written for the course.
- The remaining draft chapters initially follow the selected sections of the survey, including their original numbering and hierarchy. The gaps in numbering are intentional.
- The survey excerpts are a temporary writing scaffold, not the author's original lecture notes. The author intends to replace them progressively with original explanations.
- Each chapter is a separate root-level Markdown file. Preserve YAML front matter (`title`, `order`), section headings, and the existing navigation unless changes are requested. The welcome page has order -1; Chapter 0 has order 0.
- When adding or renaming a chapter, update the index and README links consistently; verify navigation and relative paths.

## Markdown, mathematics, and figures

- Use ordinary Markdown headings, paragraphs, lists, tables, links, and fenced code blocks.
- Use LaTeX math with single dollar signs for inline equations and double dollar signs for displayed equations. Check rendering and escape syntax as needed.
- Prefer accessible figures with meaningful alt text, descriptive filenames, and captions. Store new figures under `figures/<chapter>/` and reference them with relative Markdown links. Prefer SVG for original diagrams and PNG for raster images.
- Do not alter the site layout or CSS for ordinary content edits. Check for broken links and malformed front matter if relevant.
- No programming exercises or software deliverables are required unless the author asks.

## Attribution and licensing

- Original educational content is licensed under CC BY-SA 4.0; see `LICENSE`. No separate software license has been selected.
- Survey excerpts are identified in the chapter files as third-party source material under CC BY 4.0; preserve the original attribution, source link, license link, and indication of modifications for retained excerpts or adaptations.
- Do not present extracted survey text as the author's original writing. Do not remove source credit merely because a passage has been paraphrased or reorganized.
- Verify third-party figures and other independently licensed content before copying them. Figure 15 is linked to the source pending confirmation of its individual reuse rights.
- Consult `EXTRACTION-NOTES.md` for extraction limitations. Do not assume that the extracted Markdown is a flawless transcription or silently repair it without checking the PDF.
- Do not change licensing or authorship notices without the author's explicit authorization.

## Before finishing

- Review the diff, verify that the requested changes are limited to the intended files, and report what changed and what remains uncertain.
- Mention any mathematical, editorial, licensing, or rendering issues that could not be verified.
- Never publish the course on the author's behalf without explicit approval.
