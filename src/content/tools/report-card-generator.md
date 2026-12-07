---
id: TLS-0971
title: Report Card Generator
slug: report-card-generator
description: "Build a report card from subjects and grades, and work out the GPA on a 4.0 scale, to sum up a term in one clear page for students."
category: student-tools
topics: [report card, grades, gpa, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: report-card-generator
faq:
  - q: "What is a GPA?"
    a: "It is a grade point average. Each letter grade becomes a number, and the average shows how well a student did overall."
  - q: "What does 4.0 mean?"
    a: "It is the top of the scale. A GPA of 4.0 means every grade was an A."
  - q: "What grades does the tool accept?"
    a: "A, B, C, D and F. Lower case letters work too, since the tool reads them as capitals."
  - q: "What if a subject has no grade yet?"
    a: "Leave it out until the grade is ready. A missing grade would pull the GPA down by mistake."
  - q: "Is GPA the same everywhere?"
    a: "No. Some schools use a 5.0 scale or weight hard subjects more. This tool uses the common 4.0 scale."
---

Build a report card. Type the subjects and the grades, and the tool works out the GPA on a 4.0 scale.

## Try next

- {{link:TLS-0936}}
- {{link:TLS-0935}}

## How to use

Type the subjects separated by commas and the grades separated by commas, using A, B, C, D or F. Press Work out report card GPA. The tool shows the subjects and the GPA. Press Try an example to work out the example for grades of A, B, A and C. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool turns each grade into points: A is 4, B is 3, C is 2, D is 1 and F is 0. Grades of A, B, A and C give a GPA of 3.25.

## Worked example

Take grades of A, B, A and C. Add the points 4 plus 3 plus 4 plus 2 to get 13, then divide by 4 subjects to get a GPA of 3.25.

## What the result means

The result sums up the term in one number. A GPA near 4.0 is excellent, near 3.0 is good, and below 2.0 means the student needs support.
