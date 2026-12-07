---
id: TLS-1333
title: Law of Sines and Cosines Solver
slug: law-of-sines-law-of-cosines-solver
description: "Solve a triangle from SAS, SSS or ASA. Enter the known sides and angles, and see all three sides and all three angles of the triangle."
category: all-mathematics-tools
topics: [law of sines, law of cosines, triangle solver, geometry, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: law-of-sines-law-of-cosines-solver
faq:
  - q: "What do SAS, SSS and ASA mean?"
    a: "SAS means two sides and the angle between them. SSS means all three sides. ASA means two angles and the side between them. Any one of these sets is enough to fix the whole triangle."
  - q: "What is the law of cosines?"
    a: "The law of cosines says c squared equals a squared plus b squared minus 2ab times cos C, where C is the angle opposite side c. It finds a missing side from SAS, or a missing angle from SSS."
  - q: "What is the law of sines?"
    a: "The law of sines says a over sin A equals b over sin B equals c over sin C. It finds a missing side or angle when you know one side and its opposite angle, as in ASA."
  - q: "Why do the angles add to 180 degrees?"
    a: "The three angles of any flat triangle always add to 180 degrees. The tool uses that fact to find the third angle once two angles are known."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A triangle is fixed once you know three of its parts, as long as at least one of them is a side. The law of cosines finds a missing side from two sides and the angle between them, or a missing angle from three sides. The law of sines finds a missing side from two angles and a side. This tool solves the triangle from SAS, SSS or ASA and shows all three sides and all three angles, so you can check geometry homework or plan a real measurement.

## Try next

- {{link:TLS-0438}}
- {{link:TLS-0420}}

## How to use

Pick what you know: SAS, SSS or ASA. Type the three values in the boxes, using degrees for angles. Press Solve triangle and read the answer under the buttons. The answer lists all three sides and all three angles. Press Try an example to test sides 5 and 7 with an included angle of 60 degrees, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For SAS, the tool first finds the third side with the law of cosines, then finds one more angle with the law of cosines, and the last angle is 180 degrees minus the other two. For SSS, it finds two angles with the law of cosines and the third from the 180 degree sum. For ASA, the third angle is 180 degrees minus the two known angles, and the two missing sides come from the law of sines, using the known side and its opposite angle. Side a sits opposite angle A, side b sits opposite angle B, and side c sits opposite angle C.

## Worked example

Pick SAS, type 5 for side a, 7 for side b and 60 for the included angle C, then press Solve triangle. The law of cosines gives c squared as 25 plus 49 minus 2 times 5 times 7 times cos 60 degrees, which is 39, so side c is about 6.24. The angles come out as about 43.9 degrees for A, 76.1 degrees for B, and 60 degrees for C, and the three angles add to 180 degrees.

## What the result means

The result is the full triangle: every side and every angle. Check that the angles add to 180 degrees and that the largest side sits opposite the largest angle, which is a good quick check that the answer makes sense. If the tool reports an error, the values cannot make a real triangle, for example when one side is longer than the other two together, or when two angles already add to 180 degrees or more.
