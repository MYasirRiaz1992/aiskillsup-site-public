---
id: TLS-0739
title: QTc Calculator
slug: qtc-calculator
description: "Work out the QTc interval with Bazett formula from the QT interval and heart rate, and see if the result is in the usual range."
category: calculator-tools
topics: [qtc, heart, ecg, health, medical]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: qtc-calculator
faq:
  - q: "What is the QTc interval?"
    a: "The QT interval is the time the heart takes to recharge between beats, seen on an ECG. QTc is the QT interval corrected for heart rate, so it can be compared fairly at fast and slow heart rates."
  - q: "Which formula does this tool use?"
    a: "It uses Bazett's formula. First it works out the RR interval in seconds, which is 60 divided by the heart rate. Then it divides the QT interval by the square root of the RR interval."
  - q: "What is a normal QTc?"
    a: "A QTc under 450 ms is often called usual, 450 to 500 ms is borderline long, and over 500 ms is long. The exact cut off can differ a little between men and women, and a doctor reads it with the whole ECG."
  - q: "Why does a long QTc matter?"
    a: "A long QTc can raise the risk of a dangerous heart rhythm. Some medicines, low potassium or magnesium, and some heart conditions can make the QTc longer. A long QTc needs a doctor's review."
  - q: "Can I use this tool to check my own ECG?"
    a: "No. This tool is for general information and education only, is not medical advice, and does not replace a doctor or other health professional. Only a doctor should read an ECG and act on a long QTc."
---

The QTc interval is the QT interval from an ECG, corrected for heart rate. The QT interval is the time the heart takes to recharge between beats, and it changes with heart rate, so doctors correct it to compare results fairly. This tool uses Bazett's formula to work it out from the QT interval and the heart rate. This page is for general information and education only, is not medical advice, and does not replace a doctor or other health professional. A long QTc needs a doctor's review.

## Try next

- {{link:TLS-0689}}
- {{link:TLS-0691}}

## How to use

Type the QT interval in ms and the heart rate in beats per minute, then press Calculate QTc. The tool shows the RR interval, the QTc in ms, and the band: usual range, borderline long, or long. Press Try an example to work out the example for a QT of 400 ms at a heart rate of 75. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

Bazett's formula works out the RR interval first, the time between heartbeats in seconds: RR equals 60 divided by the heart rate. Then QTc equals QT divided by the square root of RR. At a heart rate of 60, RR is 1.0 seconds, so QTc equals QT. At a faster heart rate, RR is shorter, so QTc is larger than QT.

## Worked example

Take a QT of 400 ms at a heart rate of 60 beats per minute. The RR interval is 60 divided by 60, which is 1.0 seconds. The square root of 1.0 is 1.0, so the QTc is 400 ms. Now take the same QT of 400 ms at a heart rate of 75. The RR interval is 60 divided by 75, which is 0.8 seconds. The square root of 0.8 is about 0.894, so the QTc is about 447 ms.

## What the result means

The result shows the QTc in ms and the band it falls in. Under 450 ms is often called usual, 450 to 500 ms is borderline long, and over 500 ms is long. A long QTc can raise the risk of a dangerous heart rhythm, and some medicines and low potassium or magnesium can make it longer. A long QTc needs a doctor's review, so talk to a doctor if the result is borderline or long, and never stop a medicine on your own because of a QTc number.
