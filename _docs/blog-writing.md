# Writing a blog post

Use **Markdown** for the article body and **YAML front matter** for its metadata. You do not need HTML.

## Start a post

1. Copy `_templates/blog-post.md` into `_posts/`.
2. Name it `YYYY-MM-DD-short-title.md`, for example `2026-11-08-reading-notes.md`. Use the publication date; future-dated posts stay hidden until that date by default.
3. Change the title and tags, then write below the closing `---`.
4. Run `bundle exec jekyll serve` from the repository root and open http://127.0.0.1:4000/blog/. Refresh after saving.

## Automatic update date

Article pages show “Last updated on …” below the body. `_plugins/git_last_updated.rb` reads the most recent Git commit affecting that file, following renames. No front-matter date needs maintenance. Untracked new files have no update line until committed; uncommitted local edits do not change the date. Formatting and typo commits count as updates; unrelated files and repeat deployments do not.

The production workflow `.github/workflows/pages.yml` fetches full history and builds Jekyll with the plugin enabled. For initial setup, set **Settings → Pages → Build and deployment → Source → GitHub Actions** in the main `JankinShaw.github.io` repository. The branch-based default Pages builder disables custom plugins and cannot provide this automatic date. Afterwards, pushing `master` builds and deploys automatically. Normal local `bundle exec jekyll serve` also computes dates from committed history. Historical standalone snapshots remain unchanged.

## Metadata

Every article automatically displays the author Yingjie Xiao beside its date. Dates use the format `8 November 2026`. No author field is required.

```yaml
---
title: "Reading notes"
tags: [Reading, Notes]
lang: en
---
```

- `title`: article title. Keep quotation marks, especially if the title includes a colon.
- `tags`: a list of keywords, for example `[German, Writing]`. A post can have several tags and can be filtered by each tag on `/blog/writing/` or `/blog/tags/`. Reuse the same spelling and capitalization. Link anchors are generated automatically; no `topic_id` is needed.
- `lang`: article language, such as `en` or `de`.
- The filename supplies the date and URL slug; `2026-11-08-reading-notes.md` becomes `/blog/reading-notes/`.

## Japanese readings

For posts with `lang: ja` (or the existing `lang: jp`), write readings as `母語（ぼご）`, `書（か）きたい`, or `漢字(カンジ)`. The article automatically displays the kana above the immediately preceding continuous group of kanji. Both hiragana and katakana are supported, including long-vowel marks and spaces within a reading. Ordinary explanations containing kanji or Latin letters stay in parentheses. Kana-only parentheses after kanji are always treated as readings; this is a writing convention, not a semantic guess. Code blocks, inline code, and existing ruby annotations are skipped. With JavaScript disabled, the original parenthesized text remains readable.

## Images and headings
Use ordinary Markdown images and `##` / `###` headings. Posts with more than five headings in the body, counting all levels together, have an “On this page” outline that links to each heading and nests subheadings. The outline starts expanded. Select “On this page” to collapse or expand it.

## Math

Post pages automatically render LaTeX math with MathJax. Use one dollar sign on each side for inline math, as in `$F$`. Use two dollar signs on each side for a display equation, as in `$$x^2 + y^2$$`. Each `$$…$$` pair renders as its own equation block, even when it shares a Markdown line with prose or another equation.

You can also put the delimiters on their own lines:

```text
$$
P(A \mid B) = \frac{P(B \mid A)P(A)}{P(B)}
$$
```

Do not put equations inside backticks or a code fence when you want them rendered. Use `\$` for a literal dollar sign. MathJax is loaded from a pinned CDN URL, so the first load requires internet access. Set `math: false` in front matter to disable it on an individual post. Historical design snapshots remain unchanged.

## Markdown syntax


````markdown
A paragraph is ordinary text. Leave a blank line between paragraphs.

## Section heading

### Smaller heading

**Bold text**, *italic text*, and `inline code`.

[Link text](https://example.com)

- First bullet
- Second bullet

1. First step
2. Second step

> A quotation.

![Description of the image](/assets/images/example.jpg)

```python
print("Hello")
```

| Column A | Column B |
| --- | --- |
| Item | Value |
````

The post title is already rendered as the main heading; start body headings at `##`. A single line break usually continues the same paragraph. Image paths refer to actual files inside `assets/blog/`; use `/assets/blog/…` for their URLs.

Templates remain under `_templates/`, outside the published post collection. Historical articles are in `_blog_archive/` and appear at `/blog/archive/`. Complete earlier designs remain in `_archive/blog/`. The former `_previews/preview-1/` is retained as a pre-publication copy; edit `_posts/` for the live blog.

Live blog styles: `assets/blog/minimal.css`. Shared shell: `_layouts/journal.html`. Preserved experiments: `_previews/preview-1/` and `_previews/preview-2/`.
