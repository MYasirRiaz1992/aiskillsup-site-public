---
id: NWS-0014
title: "DeepMind CellGemma Predicts How Cells React to Drugs"
slug: deepmind-cellgemma-predicts-cell-drug-responses
description: "Google DeepMind released CellGemma, an open model that predicts how cells react to drugs. Lab tests show it can help tumors respond to CAR T therapy."
category: ai-research-news
subcategory: ""
topics: [cellgemma, drug-discovery, cancer-research, open-models, gemma]
entities: [cellgemma, gemini]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: Google DeepMind
sourceUrl: https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/
newsCategory: AI Research News
faq:
  - q: "Is CellGemma free to use?"
    a: "Yes. It is open under an Apache 2.0 license, with weights on Hugging Face."
  - q: "What kinds of treatments can it model?"
    a: "Chemical drugs, immune signals, CRISPR edits and patient treatments."
  - q: "Does it replace lab experiments?"
    a: "No. It ranks candidates on a computer so researchers test the best ones first."
---


## Summary

Google DeepMind released CellGemma, an open model that predicts how a cell reacts to a drug, an immune signal or a gene edit. Trained on more than 564 million cell states, it helps researchers screen thousands of treatments on a computer first, and lab tests show it can point to drugs that make resistant tumors respond to CAR T therapy.

## Key facts

| Item | Detail |
|---|---|
| What | CellGemma, an open DeepMind model that predicts how cells react to treatments |
| When | Announced 1 December 2026 |
| Training | More than 564 million cell states |
| Size | Built on Gemma 4 E4B, one sixth the size of last year's 27B model |
| Lab result | Drugs it picked made resistant thyroid tumor cells respond to CAR T cells |
| Access | Open weights under Apache 2.0, on Hugging Face, Colab and AI Studio |

## What happened

A drug rarely does one thing inside a cell. Hitting one target can set off a chain reaction across many pathways, and the response also depends on the cell type. There is often no reliable way to choose which drugs to try, so researchers test a few candidates, which is slow and expensive.

CellGemma was built to change those odds. It is a lightweight Gemma 4 E4B model that runs large virtual screens on one workstation GPU, with no need for cloud clusters. Trained on more than 564 million cell states, it predicts how cells react to chemical medicines, immune signals, CRISPR gene edits, and real treatments from patient tumors.

CellGemma treats each human gene as a single whole unit, with nearly 20,000 dedicated tokens, and represents any cell as a "cell sentence". It lists only the genes that shift against the expected average response. At one sixth the size of the 27B model, it captures nearly 50 percent more true biological signal than a simple average, and it beats the population average across all 32 benchmark evaluations.

The team tested the predictions in the lab, with a challenge to sensitize tumor cells with low or no antigen to CAR T cells. CellGemma ran over a million virtual simulations across a screen of nearly 20,000 human genes and 15,000 drugs, looking to raise expression of an antigen called GPNMB. Several drugs it picked raised GPNMB in thyroid cancer cells, and pretreating the tumor cells with them before adding CAR T cells eliminated them, while CAR T alone could not.

## What it means

For researchers, CellGemma turns drug screening into a compute problem first and a bench problem second. Thousands of treatments can be ranked on a computer before anyone picks up a pipette, so the best candidates reach the lab sooner. Because the model runs locally, even small labs can screen privately.

The limits matter too. A prediction is only a starting point, and the lab proof so far covers one challenge in thyroid cancer cells.

> **Note:** The lab result is a proof of concept in thyroid cancer cell lines, not a clinical result. Every candidate still needs lab and clinical testing.

## Frequently asked questions

### Is CellGemma free to use?

Yes. It is open under an Apache 2.0 license, with weights on Hugging Face.

### What kinds of treatments can it model?

Chemical drugs, immune signals, CRISPR edits and patient treatments.

### Does it replace lab experiments?

No. It ranks candidates on a computer so researchers test the best ones first.

## Source

Google DeepMind, CellGemma launch post, 1 December 2026, as published on [Google DeepMind](https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/).
