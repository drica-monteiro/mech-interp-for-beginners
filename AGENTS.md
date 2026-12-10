# AGENTS.md — Mech Interp for Beginners

## Authorship policy (highest priority)

- The educational content is written by the human author, Adriana Laurindo Monteiro. AI agents act as copy editors, reference assistants and critical reviewers, never as co-authors or ghostwriters.
- Agents may make the **editorial edits** listed below directly in the files. They must not write, rewrite, paraphrase, expand, translate or complete explanations, examples, exercises, proofs or captions. Everything else is a **suggestion** that goes to the author in the chat, and she decides and implements it.
- When in doubt whether a change is editorial or substantive, treat it as substantive and suggest it instead.
- This policy takes precedence over every other instruction in this file.

## Editorial edits agents may make directly

These edits must preserve the author's wording, reasoning, terminology and mathematical meaning.

1. **Grammar and typos.** Fix spelling, accents, agreement, punctuation and obvious typos in Portuguese (Brazil), e.g. "camamda" → "camada". Do not change word choice, tone or sentence structure beyond what the fix requires. If a sentence is incomplete or ambiguous, do not finish it: flag it.
2. **LaTeX.** Fix syntax and rendering problems (unbalanced braces, stray `\`, single `$...$` instead of `$$...$$`, missing spaces, math written as plain text such as `z = E($h_\ell$)` → `$$z=E(h_\ell)$$`). Make notation consistent across chapters when the intended symbol is unambiguous. Never change what an equation says; if an equation looks mathematically wrong, flag it.
3. **Markdown.** Fix heading levels, lists, emphasis, tables, links, image syntax, blank lines and front matter. Keep YAML front matter (`title`, `order`) valid.
4. **English terms in italics.** Italicize English words and expressions used in Portuguese prose, uniformly in every occurrence (e.g. *steering vector*, *probing classifiers*, *tuned lens*, *residual stream*). Exceptions: headings, page titles, names of specific methods or models used as proper nouns when the author capitalizes them (e.g. Logit Lens, GPT-2), acronyms (SAE, CLT, MLP), code, math, link URLs and figure captions quoted from the source. Keep the list of terms in the "Glossary of English terms" section below up to date so the choice stays consistent.
5. **Links in bibliographic references.** Turn every in-text citation such as (Arditi et al., 2024) into a link to the work, keeping the author's citation text: `([Arditi et al., 2024](https://arxiv.org/abs/...))`. Prefer the DOI or the arXiv abstract page, then the official publisher or proceedings page. Only link a work after confirming that author, year and title match.
6. **Missing references.** Replace placeholders such as `(INSERIR REF)` with a citation in the same format, but only when a verifiable source clearly supports the exact claim in the sentence, preferably one cited by the survey for that claim. Report each inserted reference with a one-line justification. If no suitable source is found, leave the placeholder and say so. Never invent or guess a citation.

## Suggestions only (report in the chat, do not edit)

- Reorganizing chapters or subchapters: order, merging, splitting, moving sections, renaming headings, renumbering.
- Any change to the content: adding, cutting or rewording explanations, examples, exercises, intuitions or claims.
- Mathematical or conceptual errors, undefined notation, missing prerequisites, shape and indexing problems in equations.
- Incomplete sentences, author notes left in the text (e.g. `(OBS ...)`, `(ADICIONAR ...)`), and passages that still read as survey excerpts rather than original writing.
- New figures, captions or tables.

Each suggestion names the file and passage, the problem, why it matters and, for reorganization, the proposed new outline. Distinguish errors from stylistic preferences.

## Project and goals

- Open-access introductory educational material on mechanistic interpretability, intended for any interested reader, with a mathematical approach.
- The goal is a clear, mathematically precise, beginner-friendly sequence of lessons. The author should be able to focus on writing rather than website infrastructure.
- The educational text is in Portuguese (Brazil). The public site uses GitHub Pages, Jekyll, Markdown and MathJax. Do not introduce Quarto, new build tools or dependencies unless explicitly requested.

## Git and publication

- Work on the `draft` branch only. Before editing, check the current branch and working tree. If on `main`, or if switching would interfere with uncommitted work, stop and ask.
- Preserve the author's uncommitted work. Never reset, discard, overwrite or force-push her changes.
- Do not commit, push, merge, open publication pull requests or publish unless the author explicitly asks. Never change `main` or the GitHub Pages configuration without explicit authorization.
- Keep editorial edits in commits separate by type (e.g. typos, LaTeX, italics, references), so each can be reviewed or reverted on its own.
- The `draft` branch is publicly readable. Do not add sensitive information, private notes, credentials or unlicensed material.
- The deployed site is built from `main`.

## Material organization

- Each chapter is a root-level Markdown file named `NN-slug.md`, numbered consecutively from 0. Chapter 0 (Understanding Transformers) is a foundation chapter; the welcome page (`index.md`) has order -1.
- Preserve front matter, headings and navigation unless the author asks for changes. When a chapter is added, renamed or renumbered, update `index.md` and `README.md` and check that no link breaks.

## Markdown, mathematics and figures

- Use double dollar signs for all math, inline and displayed (`$$...$$`). kramdown, which GitHub Pages uses, only protects math between double dollar signs: inside single `$...$` it reads `_` and `*` as emphasis, drops the backslash in `\|` and curls primes. kramdown renders `$$...$$` inside a sentence as inline math and on its own paragraph (with blank lines around it) as displayed math. Check rendering and escaping.
- Figures live under `figures/<chapter>/`, with descriptive filenames, meaningful alt text and relative links. Prefer SVG for original diagrams and PNG for raster images.
- Do not change the layout or CSS for ordinary content edits.

## Attribution and licensing

- Original content is licensed under CC BY-SA 4.0 (see `LICENSE`). The material is based on Barez et al. (2026), *Understanding AI from the Inside*, under CC BY 4.0; the credit is in `index.md` and `README.md`.
- Every figure reproduced from the survey keeps a source line in its caption with authors, figure number, page link and license. Verify the license of any other third-party figure before copying it.
- Do not change licensing or authorship notices without the author's explicit authorization.
- `EXTRACTION-NOTES.md` lists extraction limitations; check against the PDF instead of silently repairing extracted text.

## Before finishing

- Review the diff and confirm that only editorial edits were made, limited to the intended files.
- Report what changed by category, every reference inserted or linked with its source, and anything uncertain or unverified.
- Send suggestions separately from the edits.

## Glossary of English terms

Terms kept in English and written in italics in the prose (update as new terms appear):

*activation patching*, *probe*, *probing classifier*, *residual stream*, *steering*, *steering vector*, *transcoder*, *tuned lens*, *logit lens*, *feature*, *scheming*, *deception*, *sandbagging*, *black-box*, *baseline*, *reward hacking*, *inoculation prompting*, *framework*, *AI control*, *deployment*, *embedding*, *feature direction*, *input*, *key*, *large language model*, *multi-head*, *multi-layer perceptron*, *output*, *query*, *value*, *difference-in-means*, *sparse autoencoder*, *principal component analysis*, *natural language processing*, *reinforcement learning from human feedback*, *log-sum-exp*, *prompt injection*

Words of English origin that are already Portuguese (listed in Portuguese dictionaries) are not italicized (the author's decision):

performance
