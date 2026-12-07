---
id: TLS-1325
title: Fourier Series Visualizer
slug: fourier-series-visualizer
description: "See how a square wave builds from sine waves. Pick the number of terms, read the coefficient table and check the partial sum at sample points."
category: all-mathematics-tools
topics: [fourier series, square wave, sine waves, harmonics, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: fourier-series-visualizer
faq:
  - q: "What is a Fourier series?"
    a: "A Fourier series writes a repeating wave as a sum of sine waves. Each sine wave is a term, and adding more terms makes the sum look more like the original wave."
  - q: "Why does a square wave use only odd harmonics?"
    a: "A square wave is symmetric in a way that cancels out every even harmonic. Only the odd harmonics, 1, 3, 5 and so on, are left with coefficients that are not zero."
  - q: "What is the first harmonic of a square wave?"
    a: "The first harmonic is (4 divided by pi) times sin(x), which is about 1.2732 times sin(x). It is the biggest term in the series."
  - q: "Why does the partial sum overshoot near the corners?"
    a: "Near a sharp corner, a sum of smooth sine waves always overshoots a little. This is called the Gibbs effect, and the overshoot stays even when you add more terms, though it moves closer to the corner."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A square wave jumps between 1 and minus 1, but it can still be built from smooth sine waves. A Fourier series does exactly that: it adds sine waves of higher and higher frequency, each with a smaller coefficient, until the sum looks like the square wave. This visualizer shows the partial sum with the number of terms you pick, the coefficient of each term, and the value of the partial sum at five sample points, so you can watch the shape improve as you add terms.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0438}}

## How to use

Pick the number of terms N from 1 to 10, then press Calculate partial sum. The answer lists the coefficient of each term and the partial sum at the sample points x equals 0, pi over 4, pi over 2, 3 pi over 4 and pi. The bars below the answer show the partial sum at those same points. Press Try an example to test 3 terms, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For a square wave with amplitude 1 and period 2 pi, the Fourier series is (4 divided by pi) times the sum of sin(x) plus sin(3x) over 3 plus sin(5x) over 5, and so on. Term k uses the odd harmonic 2k minus 1, and its coefficient is 4 divided by (pi times that harmonic). The first term is (4 divided by pi) times sin(x), about 1.2732 times sin(x). The second term is (4 divided by 3 pi) times sin(3x), about 0.4244 times sin(3x), and each later term gets smaller in the same way. The partial sum with N terms is the sum of the first N of these terms, worked out at each sample point.

## Worked example

Pick 3 terms and press Calculate partial sum. The coefficients are about 1.2732 for term 1, 0.4244 for term 2 and 0.2546 for term 3. At x equals pi over 2, sin(x) is 1, sin(3x) is minus 1 and sin(5x) is 1, so the partial sum is 1.2732 minus 0.4244 plus 0.2546, which is about 1.1034. At x equals 0 every sine term is 0, so the partial sum is 0. The true square wave has the value 1 at pi over 2, so 3 terms already get close, and more terms get closer still.

## What the result means

The coefficient table shows how much each sine wave adds to the total. The first term does most of the work, and later terms only adjust the shape. The sample values show where the partial sum is close to the square wave and where it still differs. At the middle of each flat part, the sum is close to 1, while near the corners at 0 and pi it lags behind, because smooth sine waves cannot make a sharp jump at once. Adding terms improves the flat parts and pushes the overshoot closer to the corners, but it never fully removes it.
