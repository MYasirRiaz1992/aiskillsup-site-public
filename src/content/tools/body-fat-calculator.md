---
id: TLS-0696
title: Body Fat Calculator
slug: body-fat-calculator
description: "Work out your body fat percentage with the US Navy formula from waist, neck, hip and height, and see what the number says about body fat."
category: calculator-tools
topics: [body fat, health, weight, fitness, navy]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: body-fat-calculator
faq:
  - q: "What is the US Navy formula?"
    a: "The US Navy formula works out body fat from tape measurements. For men it uses waist, neck and height. For women it also uses hip. It was made as a quick field test, not a lab test."
  - q: "Why does the tool turn cm into inches?"
    a: "The US Navy formula was made for inches, so cm numbers must be turned into inches first by dividing by 2.54. If you put cm numbers straight into the formula, the answer is wrong."
  - q: "How do I measure my waist and neck?"
    a: "Measure your waist at the navel with the tape level and snug but not tight. Measure your neck just under the voice box. Measure your hip at the widest point. Stand relaxed and breathe out normally."
  - q: "Why do women need a hip number?"
    a: "The women version of the formula uses waist plus hip minus neck, because body fat sits in different places for women. Men do not need a hip number, so men can leave that box blank."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after you work out your body fat and the tool saves your inputs and your body fat percent as a plain text file."
---

Work out your body fat percentage with the US Navy formula, from your waist, neck, hip and height. The formula uses inches, so the tool turns your cm numbers into inches first. Women also need a hip number. This tool gives an estimate for general information only. It is not medical advice. Talk to a doctor for personal health decisions.

## Try next

- {{link:TLS-0689}}
- {{link:TLS-0700}}

## How to use

Pick male or female, then type your waist in cm, your neck in cm and your height in cm. Women also type their hip in cm, and men can leave hip blank. Press Calculate body fat. The tool shows your body fat as a percent, with a bar chart of body fat and lean body percent. Measure your waist at the navel, your neck just under the voice box, and your hip at the widest point. Press Try an example to work out the example for a man with a 90 cm waist, a 40 cm neck and a height of 175 cm. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the US Navy formula, and it states plainly that it uses the US Navy formula. The formula works in inches, so the tool divides each cm number by 2.54 to turn it into inches first. For a man, the formula is 86.010 times log base 10 of waist minus neck, minus 70.041 times log base 10 of height, plus 36.76. For a woman, the formula is 163.205 times log base 10 of waist plus hip minus neck, minus 97.684 times log base 10 of height, minus 78.387.

## Worked example

Take a man with a waist of 90 cm, a neck of 40 cm and a height of 175 cm. In inches that is a waist of 35.43, a neck of 15.75 and a height of 68.90. Waist minus neck is 19.69 inches. Put the numbers in the formula and you get about 19.3 percent body fat. Take a woman with a waist of 75 cm, a hip of 95 cm, a neck of 35 cm and a height of 165 cm. In inches that is a waist of 29.53, a hip of 37.40, a neck of 13.78 and a height of 64.96. Put the numbers in the formula and you get about 26.2 percent body fat.

## What the result means

The result is the share of your body weight that is fat, as a percent. The rest is lean body, which is muscle, bone, water and organs. For men, a common healthy range is about 10 to 20 percent, and for women about 20 to 30 percent, but healthy ranges differ by age and by sport. The number is an estimate, because a tape measure is less exact than a lab test, so use it to track change over time rather than as an exact fact.
