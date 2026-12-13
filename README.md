# Same Film, Two Worlds?

TRAN3620 Translation Technology in the Age of AI — final project (CUHK, 2026R1)
Student ID: 1155212903 · Live site: https://1155212903.github.io/tran3620-final-project/

## About
Interactive explorer for a paired corpus of English–Chinese film titles:
250 English films × 2 regions (Hong Kong & Taiwan) = 500 entries, each coded into
one of five strategies (L / C / G / P / E) under Codebook v4.

## Data
- Source: Wikidata SPARQL endpoint, CC0 1.0 (public domain).
- Retrieved 2026-12-02 · sample seed 2026.
- Only short film titles are stored (no summaries or long texts).

## Key results
χ² = 40.47 (df = 4, p < 0.0001) · Cramér's V = 0.285 · 40.4% of pairs share a code.
50-entry human check: 84% agreement (8 errors + 1 noise) → 37 recodes.

## Tech
Pure static (HTML + CSS + vanilla JS), no build, no CDN: ECharts bundled locally;
data embedded in data/corpus.js (no fetch, file:// safe).

## Pages
- index.html — explorer (5 charts, filters, search, sorting, CSV export, URL state)
- codebook.html — Codebook v4 · report.html — 8-chapter report · ai.html — AI declaration

## Run locally
Open index.html, or run: python3 -m http.server

## 繁中摘要
英中電影譯名創譯比較：香港 vs. 台灣（250 部 × 2 地區 = 500 條）。語料取自
Wikidata（CC0）、種子 2026。純靜態網站，ECharts 本地打包、資料以 JS 內嵌。
