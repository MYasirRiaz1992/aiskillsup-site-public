---
id: TLS-0110
title: CSS Clip Path Generator
slug: css-clip-path-generator
description: Pick a shape, set its size and get the clip path CSS at once. A live preview shows the cut shape, all in your browser, with nothing sent anywhere.
category: web-development-tools
subcategory: ""
topics: [css, clip path, design, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-clip-path-generator
faq:
  - q: "What does the clip path generator do?"
    a: "It builds the CSS line that cuts a box or an image into a shape. You pick a circle, an ellipse, a polygon or an inset, set the size, and the tool gives you the clip path line and a live preview."
  - q: "What is a circle made of?"
    a: "A circle takes a radius and a centre point. The radius sets how big the circle is, and the centre sets where it sits in the box. A radius of 50 percent at 50 percent across and 50 percent down fills a square box."
  - q: "How do polygon points work?"
    a: "Each point is a spot on the box, written as a horizontal percent and a vertical percent. The tool joins the points in order, so three points give a triangle and four points give a four sided shape."
  - q: "What does an inset do?"
    a: "An inset cuts in from each edge of the box: top, right, bottom and left. A cut of 10 percent from each edge leaves a smaller box in the middle of the first one."
  - q: "Does the tool save or send my values?"
    a: "No. The CSS is built in your browser only. Nothing you type is sent anywhere or saved to a server."
---

A clip path cuts a box into a shape: a circle, an oval, a triangle or a box with the edges cut in. Writing the points by hand is fiddly, and one wrong number breaks the shape. This tool lets you pick a shape, set its size, and see the cut shape at once, with the CSS ready to copy.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0092}}

## How to use

Pick a shape from the list: circle, ellipse, polygon or inset. Then set the values: for a circle, the radius and the centre; for an ellipse, the two radii and the centre; for a polygon, the list of points; for an inset, the cut from each edge. The preview box changes shape at once, and the CSS appears in the box below. Press Copy result to copy the CSS, or Download result to save it. Press Try an example to fill in a circle with a radius of 50 percent at the centre of the box. The tool runs in your browser only, and nothing is sent anywhere.

## The logic

The tool reads the shape you picked and builds the matching clip path line. A circle takes a radius and a centre point, written as circle(50% at 50% 50%). An ellipse takes a horizontal radius, a vertical radius and a centre point. A polygon takes a list of points, each written as a horizontal and vertical percent, joined by commas; an empty list becomes a triangle with points at the top centre, the bottom right and the bottom left. An inset takes four cuts, one from each edge, in clockwise order from the top. All values are percents between 0 and 100, and the same values shape the preview box.

## Worked example

Pick circle, set the radius to 50, the centre across to 50 and the centre down to 50. The tool gives back exactly this:

```
clip-path: circle(50% at 50% 50%);
```

A radius of 50 percent with the centre at 50 percent across and 50 percent down cuts the square preview box into a full circle. The bars show the radius and the centre values. Try a smaller radius to see a smaller circle, or move the centre to slide the circle across the box.

## What the result means

One clip path line means you can paste it into any CSS rule for an image or a box. A circle value of 50 percent at the centre gives a full circle from a square box. An ellipse with different radii gives an oval. A polygon with three points gives a triangle. If the preview box looks unchanged, check that the shape is picked and the values are above zero. If part of the box is cut away, that is the clip path doing its job.
