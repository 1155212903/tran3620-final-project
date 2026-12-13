# Same Film, Two Worlds?

**TRAN3620 Translation Technology in the Age of AI** — final project (CUHK, 2026R1)
Student ID: 1155212903

Live site: <https://1155212903.github.io/tran3620-final-project/>

## What this is

An interactive explorer for a paired corpus of English–Chinese film titles:
**250 English films × 2 regions (Hong Kong & Taiwan) = 500 entries**. Every title is
coded into one of five translation strategies (L / C / G / P / E) under Codebook v4.

Key result: χ² = 40.47 (df = 4, p < 0.0001), Cramér's V = 0.285, 40.4% of pairs share
the same code. A 50-entry human check reached 84% agreement (8 category errors,
1 source-data noise), and a consistency audit re-coded 37 entries in total.

## Data

- Source: Wikidata SPARQL endpoint, CC0 1.0 (public domain).
- Retrieved: 2026-12-02 · sample seed: 2026.
- Only short film titles are stored — no plot summaries, subtitles or long texts.

## Tech

- Pure static: HTML + CSS + vanilla JS. No build step, no framework, no npm.
- ECharts is bundled locally (`vendor/echarts.min.js`) — **no CDN**.
- Data is embedded as `data/corpus.js` (`window.CORPUS`) — **no fetch()**, so
  double-clicking `index.html` works offline and is `file://` safe.

## Pages

- `index.html` — explorer: 5 charts, filters, search, sorting, CSV export, URL state
- `codebook.html` — Codebook v4 (5 categories × 6 elements)
- `report.html` — 8-chapter learning report
- `ai.html` — AI Use Declaration

## Run locally

Open `index.html` in a browser, or:

    python3 -m http.server

## 繁中摘要

英中電影譯名創譯比較：香港 vs. 台灣（250 部 × 2 地區 = 500 條）。語料取自
Wikidata（CC0），抽樣種子 2026。純靜態網站（無框架、無建置），ECharts 本地打包、
資料以 JS 內嵌，可直接開啟。
