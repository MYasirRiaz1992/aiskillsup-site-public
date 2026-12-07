---
id: TLS-0728
title: eGFR Calculator
slug: egfr-calculator
description: "Work out your kidney function with the CKD-EPI 2021 eGFR equation, from creatinine, age and sex, and see your kidney function stage."
category: calculator-tools
topics: [egfr, kidney function, creatinine, health, medical calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: egfr-calculator
faq:
  - q: "What is eGFR?"
    a: "eGFR is the estimated glomerular filtration rate. It is a number that shows how well the kidneys are filtering waste from the blood. A higher number usually means the kidneys are filtering better."
  - q: "Which equation does this tool use?"
    a: "It uses the CKD-EPI 2021 race-free equation. The result comes from serum creatinine in mg per dL, age in years and sex, with different numbers for men and women in the formula."
  - q: "What do I need to use this tool?"
    a: "You need a serum creatinine result from a blood test, in mg per dL, plus your age in years and your sex. The tool does not take a blood sample, it only works out the number from values you type in."
  - q: "What does the kidney function stage mean?"
    a: "The stage groups the eGFR into bands. An eGFR of 90 or above is stage 1, 60 to 89 is stage 2, 45 to 59 is stage 3a, 30 to 44 is stage 3b, 15 to 29 is stage 4 and below 15 is stage 5. A doctor looks at the stage with other test results."
  - q: "Is this tool medical advice?"
    a: "No. This tool is for general information and education only. It is not medical advice and does not replace a doctor or other health professional. Always talk to a doctor about your kidney health."
---

Work out your estimated glomerular filtration rate, or eGFR, with the CKD-EPI 2021 equation. This tool is for general information and education only, it is not medical advice, and it does not replace a doctor or other health professional. It gives a guide to kidney function from a serum creatinine result, your age and your sex.

## Try next

- {{link:TLS-0690}}
- {{link:TLS-0700}}

## How to use

Type your serum creatinine in mg per dL and your age in years, pick male or female, then press Calculate eGFR. The tool shows your eGFR in mL per min per 1.73 square metres, with your kidney function stage and a bar chart. Press Try an example to work out the example for a man of 60 years with serum creatinine 1.0. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

This tool uses the CKD-EPI 2021 race-free equation. The eGFR equals 142 times min(Scr divided by kappa, 1) to the power alpha, times max(Scr divided by kappa, 1) to the power minus 1.200, times 0.9938 to the power Age, times 1.012 if female. Here Scr is serum creatinine in mg per dL, kappa is 0.7 for female and 0.9 for male, and alpha is minus 0.241 for female and minus 0.302 for male. The result falls as creatinine rises and as age rises.

## Worked example

Take a man of 60 years with serum creatinine 1.0 mg per dL. His kappa is 0.9, so Scr divided by kappa is about 1.11, and his alpha is minus 0.302. The sum gives an eGFR of about 86.2 mL per min per 1.73 square metres, which is stage 2. Take a woman of 60 years with serum creatinine 0.8 mg per dL. Her kappa is 0.7 and her alpha is minus 0.241, and the female factor 1.012 applies. That gives an eGFR of about 84.3 mL per min per 1.73 square metres, which is also stage 2.

## What the result means

The result is your estimated kidney filtration rate, with a stage from 1 to 5. An eGFR of 90 or above is stage 1, 60 to 89 is stage 2, 45 to 59 is stage 3a, 30 to 44 is stage 3b, 15 to 29 is stage 4 and below 15 is stage 5. A single eGFR does not tell the whole story, because creatinine can change with muscle, diet and illness, and doctors read it with urine tests, blood pressure and other checks. If your result is low, or it keeps falling, talk to a doctor.
