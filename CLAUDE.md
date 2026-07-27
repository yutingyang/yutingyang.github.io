# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository overview

This is `yutingyang.github.io` — a GitHub Pages user site, served directly from the repository root at `https://yutingyang.github.io`. There is no build system, package manager, or test suite. The site is currently a single static `index.html` placeholder page (Traditional Chinese content).

## Development

- Edit `index.html` (and any additional static assets) directly; there is no compilation or bundling step.
- Preview locally by opening `index.html` in a browser, or serving the directory with any static file server (e.g. `python -m http.server`).
- Publishing is automatic: GitHub Pages serves whatever is committed to the deployed branch, so pushing to the repo's Pages branch is equivalent to deploying.

## Notes

- `reference.txt` lists candidate site frameworks/themes the author was evaluating (Nextra, Docusaurus, Themefisher Focus Bootstrap) — not dependencies currently in use.
