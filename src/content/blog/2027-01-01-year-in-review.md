---
title: "The Claricle team wishes the community a happy New Year and summarizes the progress of 2026"
description: "The Claricle team wishes the community a happy New Year. In 2026 the Claricle site was published, the blog described rendering Mermaid and PlantUML diagrams with Sirena, and the suite's libraries shipped their release lines, including the pure-Ruby PDF library eikogram-pdf 0.8.19 with PDF/A, PDF/UA and WTPDF conformance profiles and a 180-of-180 veraPDF parity record. The 2027 programme, its definition of done and the recorded boundaries are stated in the open."
pubDate: 2027-01-01
author: Claricle team
tags:
  - announcement
  - claricle
---

As 2026 closes and 2027 begins, we thank you for using the libraries, reading the blog, trying the tools and reporting findings during the year, and we wish you a happy New Year. Whether you maintain a publication pipeline or are evaluating the suite for the first time, this post summarizes what changed in 2026 and where the work goes in 2027. The year published the Claricle site at claricle.org, described rendering Mermaid and PlantUML diagrams with Sirena, and carried the release lines of the suite's gems — the umbrella `claricle` gem, `pdfrb`, `svg_conform`, `vectory`, `elkrb`, `lens_core`, `emfsvg`, `emf` and `png_conform` — alongside `eikogram-pdf` 0.8.19, the pure-Ruby PDF library whose conformance profiles cover PDF/A, PDF/UA and WTPDF.

## The year 2026 published the Claricle site and the suite

Claricle is the open-source image suite for publication pipelines: a family of pure-Ruby libraries that validate, convert and render the formats a publication workflow encounters — PNG, SVG, EMF, EPS, PS, PDF and CGM. The suite's [website](/about/) was built and published during 2026, with a [projects catalogue](/projects/), a [documentation hub](/docs/) and this blog, and the umbrella `claricle` gem reached **0.3.11** on 2026-12-31 after 15 releases during the year. The 0.3 line made the umbrella a working hub rather than a name reservation: it detects the format from the bytes, inspects, validates and converts through one API, emits verifiable conversion receipts, and now applies deterministic, re-validated repair to agent-generated SVG. The release line of the specialised gems followed the same pattern: [pdfrb](https://rubygems.org/gems/pdfrb) 0.8.13 with 61 releases during the year, [svg_conform](https://rubygems.org/gems/svg_conform) 0.2.14 with 20, [vectory](https://rubygems.org/gems/vectory) 0.13.7 with 16, [png_conform](https://rubygems.org/gems/png_conform) 0.1.9, [emfsvg](https://rubygems.org/gems/emfsvg) 0.1.6, [emf](https://rubygems.org/gems/emf) 0.2.1, [elkrb](https://rubygems.org/gems/elkrb) 2.0.5 and [lens_core](https://rubygems.org/gems/lens_core) 0.1.2.

## Rendering Mermaid and PlantUML diagrams with Sirena

On 2026-10-13 the blog published [Rendering Mermaid and PlantUML diagrams with Sirena](/blog/2026-10-13-rendering-diagrams-with-sirena/). The post describes Sirena as a pure Ruby renderer that turns diagram source into SVG through a Ruby API or a command-line tool, without a browser or a Java toolchain in the rendering runtime. It covers Mermaid diagrams across the diagram types that publication workflows carry — flowcharts, sequence and class diagrams, state and entity-relationship diagrams, Gantt charts, timelines, pie and quadrant charts, mindmaps, Sankey and XY charts, C4 and architecture diagrams, and more — and a supported subset of PlantUML class and sequence diagrams loaded as a bundled notation. The post walks through a flowchart with a decision and two branches, a PlantUML sequence diagram with actors, activation bars, a loop and a spanning note, a PlantUML class diagram with members, packages and relationship multiplicity, the `default`, `light`, `dark` and `high_contrast` themes with custom YAML themes, and batch rendering that discovers diagrams recursively and preserves their relative paths. The full syntax and examples for each covered diagram type are in the diagram reference at [etassia.org](https://www.etassia.org/etassia/diagram_types/index/).

The Sirena repository now sits in the etassia organization as [etassia/etassia](https://github.com/etassia/etassia), where the gem was published under its current name on 2026-11-12, and the line continues at [etassia.org](https://www.etassia.org). The Etassia project's introduction, published on 2026-12-09, describes the four runtimes — a pure Ruby reference implementation, a Rust engine with a C ABI, and Python and TypeScript bindings over the same engine — held to byte-identical SVG on a golden corpus.

## The library line and eikogram-pdf 0.8.19

The pure-Ruby PDF library [eikogram-pdf](https://rubygems.org/gems/eikogram-pdf) is a byte-level PDF reader, an Arlington-model-driven typed domain model sourced from the ISO 32000-2:2020 model tables, and a serializer, with layout concerns deliberately left to the sibling [arrolio](https://www.arrolio.org) gem. Release **0.8.19** landed on 2026-12-31 and completed the conformance surface:

- **PDF/A across all 11 flavours.** The release added the PDF/A-2u and 3u Unicode-mapping rules, PDF/A-4e for 3D stream subtypes and PDF/A-4f for the EmbeddedFiles name tree, together with per-level XMP `pdfaid` identification checks and strict level validation.
- **PDF/UA leveled as `ua1` and `ua2`.** A new PDF/UA-2 rule set covers the accessibility and UA2 identification rules, and the PDF/UA-1 metadata, `DisplayDocTitle`, embedded-font and tagging checks are completed.
- **The WTPDF family.** The Well-Tagged PDF profiles `wt1a` (Accessibility) and `wt1r` (Reuse) carry `pdfd:declarations` and `pdfd:conformsTo` checks and the Reuse relaxations of accessibility-only rules.
- **A veraPDF 1.30.2 parity harness.** Across 12 flavours — 1b, 2b, 2u, 3b, 3u, 4, 4e, 4f, ua1, ua2, wt1a and wt1r — the harness records **180 of 180 verdicts agreeing** with veraPDF.

The gem's changelog also records the work that follows 0.8.19: the PDF conformance lens folded in from the retired `eikogram-pdf-conform` gem as `Eikogram::Pdf::Conform` and the `Context` architecture for Ractor safety are in the repository for the next release.

The umbrella gem's own last releases carried the same evidence theme. Release 0.3.10 added verifiable conversion receipts: `Claricle.convert(..., receipt:)` and `claricle convert --receipt FILE` write a deterministic `claricle.receipt` v1 JSON record with the source and target format, SHA-256 and byte size, lossiness entries and an optional Ed25519 signature, and `claricle verify-receipt` checks the hashes, format and signature offline. Release 0.3.11 added deterministic repair for agent-generated SVG, applying safe, re-validated fixes — illegal XML characters, XML declaration position, a missing root namespace, allowlisted SVG profile remediations — and reporting the applied fixes and remaining issues; conformance issues now carry remediation hints. Release 0.3.9 added CGM inspection, WebCGM 2.1 conformance and clear-text CGM detection, and PostScript and EPS conformance through the `eikogram-ps` lens, and bounded PDF decompression to 16 MiB per stream.

## The 2027 programme and its definition of done

The work ahead is recorded in the program's living backlog, which organises Claricle around four verbs: a typed, lossless **model** for each format; **lenses** that expose structure and verify conformance; **projections** that translate faithfully between formats; and, for vector formats, the ability to **access and manipulate** the format as a first-class tree. SVG is the interchange hub, EMF/WMF the Windows-origin ingestion spoke, PostScript the print projection and PNG the raster projection.

The 2027 work items, each tied to its issue, are the following:

- **Own the EMF→SVG projection.** Move off the `libemf2svg` C fork onto the model-driven projection over the `emf` model, with the `emfsvg` golden suites as the parity gate; `emf#15` is the active ticket.
- **A PostScript validator.** A grammar and level validator in the shape of `svg_conform` (`claricle/postscript#28`), and the native PostScript engine path (`claricle/postscript#4`) in parity with the Ruby lexer as a declared fallback.
- **An EMF conformance lens** for record validity per MS-EMF (`claricle/emf#37`), and **SVG→PNG raster output**.
- **Fidelity contracts per projection**: round-trip suites — SVG→PS→SVG, EMF→SVG→PS — as the contract every projection is held to.
- **The vector transform layer, phase 2** (`claricle/vectory#77`), a structured query and inspect surface for SVG geometry, and idempotence contracts on transform chains.
- **Profiles and diagnostics**: `svg_conform` spec-version profiles with unified diagnostics, and alignment of the `png_conform` report format with the shared report model.
- **Hosts consume the API**: metanorma-standoc's SVG cleanup becomes calls into the suite's manipulation API rather than its own transforms.

The definition of done for the programme is stated as six conditions: the coverage matrix is complete, with every format carrying a model, a lens and at least one projection, and SVG carrying full manipulation; every projection has a round-trip fidelity suite green in continuous integration; no hot path runs on code the project does not own; multi-engine byte-exact parity is pinned by conformance suites; speed is defended in CI benchmarks; and the host projects ride the float green.

## The boundaries that remain are recorded with the work

The project states what is outside the current releases. The umbrella gem's own README records that version 0.1.0 was a name reservation whose commands printed "coming soon"; those commands were removed rather than left in place, and compression, rendering, editing and WMF conversion are outside the scope of the current line. Not every format supports every operation — `claricle formats` lists which — and the coverage matrix marks the gaps plainly: SVG has no raster projection to PNG, SVG→PostScript is partial, the EMF→SVG projection still runs through the `libemf2svg` C library, and the EMF conformance lens, the PostScript grammar and level validator and the PDF conformance lens in the umbrella are not yet shipped.

For the diagram line, the Claricle post describes a supported subset of PlantUML class and sequence diagrams rather than every PlantUML diagram language, and the Sirena repository's continuation as Etassia is a separate project with its own release and conformance record. `eikogram-pdf` is deliberately scoped to the PDF byte format: it does not lay out pages, which is Arrolio's model, and the folded conformance lens and the Ractor-safe `Context` architecture are in the repository for the next release rather than in 0.8.19.

## The Claricle team thanks the community and wishes a happy New Year

We are grateful to everyone who installed the gems, tried the tools on their own files, reported format defects and contributed fixes during 2026 — your reports and patches shaped this year's releases. We wish you a happy New Year and a productive 2027. The project enters the year with the same rule that guided its first release: measured evidence and complete sentences about limits come before claims.

## Where to start

- Website and documentation: [claricle.org](https://www.claricle.org), the [projects catalogue](/projects/), the [documentation hub](/docs/), the [about page](/about/) and the [blog](/blog/).
- Install the umbrella gem or a member of the suite:

```sh
gem install claricle
gem install eikogram-pdf
```

- Read [Rendering Mermaid and PlantUML diagrams with Sirena](/blog/2026-10-13-rendering-diagrams-with-sirena/), and follow the diagram line at [etassia.org](https://www.etassia.org).
- Source: the umbrella at [claricle/claricle](https://github.com/claricle/claricle), the suite's gems in the [claricle GitHub organization](https://github.com/claricle), and `eikogram-pdf` at [eikogram/eikogram-pdf-ruby](https://github.com/eikogram/eikogram-pdf-ruby).
