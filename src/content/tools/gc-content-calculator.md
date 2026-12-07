---
id: TLS-0894
title: GC Content Calculator
slug: gc-content-calculator
description: "Work out the GC content of a DNA sequence, as a percent, to check how stable it is and to plan primers for PCR and other lab work."
category: calculator-tools
topics: [gc content, dna, biology, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: gc-content-calculator
faq:
  - q: "What is GC content?"
    a: "It is the percent of G and C bases in a DNA sequence. It is worked out by dividing the count of G and C by the total length and multiplying by 100."
  - q: "Why does GC content matter for PCR?"
    a: "Primers with a GC content of about 40 to 60 percent usually work best. Very high GC makes the DNA hard to separate, and very low GC makes primers bind weakly."
  - q: "What letters can I type?"
    a: "Only A, T, G and C. Any other letter gives an error, since those are the four bases in DNA."
  - q: "Does the tool accept small letters?"
    a: "Yes. Small letters are changed to capitals before the count, so atgcgc works the same as ATGCGC."
  - q: "What is a typical GC content?"
    a: "Human DNA is about 41 percent GC. Some bacteria reach 70 percent, while others drop below 30 percent."
---

Work out the GC content of a DNA sequence. Type the sequence using the letters A, T, G and C, and the tool shows the GC percent.

## Try next

- {{link:TLS-0892}}
- {{link:TLS-0885}}

## How to use

Type the DNA sequence using only the letters A, T, G and C. Press Work out GC content. The tool shows the sequence, its length, the count of G and C bases and the GC percent. Press Try an example to work out the example for ATGCGC. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool counts the G and C bases, divides by the total length and multiplies by 100. The sequence ATGCGC has 2 G and 2 C out of 6 bases, which gives a GC content of 66.67 percent.

## Worked example

Take the sequence ATGCGC. Count the G and C bases: G appears twice and C appears twice, so 4 in total. Divide 4 by 6 and multiply by 100 to get 66.67 percent.

## What the result means

The result tells you how much of the DNA is G and C. A high GC content means the two strands hold together more tightly, since G and C pair with three bonds while A and T pair with two.
