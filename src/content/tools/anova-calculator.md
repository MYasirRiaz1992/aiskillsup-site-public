---
id: TLS-1300
title: ANOVA Calculator
slug: anova-calculator
description: "Compare three groups with a one-way ANOVA test. Enter three lists of numbers and get the group means, sums of squares, degrees of freedom and the F value."
category: all-mathematics-tools
topics: [anova, statistics, f-test, groups, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: anova-calculator
faq:
  - q: "What does ANOVA test?"
    a: "ANOVA tests whether the means of three or more groups are different from each other. A large F value means the groups differ more than you would expect from random spread inside the groups."
  - q: "How many numbers does each group need?"
    a: "Each group needs at least two numbers. With only one number in a group, there is no spread inside that group to compare against, so the test cannot run."
  - q: "What is the F value?"
    a: "The F value is the mean square between groups divided by the mean square within groups. It compares the spread between the group means with the spread inside the groups."
  - q: "What are the degrees of freedom?"
    a: "For three groups, the between groups degrees of freedom is 2, which is the number of groups minus 1. The within groups degrees of freedom is the total count of numbers minus the number of groups."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

When you have three groups of numbers and want to know whether their means really differ, a one-way ANOVA test gives the answer in one number, the F value. It compares how far apart the group means sit with how much the numbers spread inside each group. If the means sit far apart while the numbers inside each group stay close together, the F value is large and the groups are probably different. This calculator works out the group means, the grand mean, the sums of squares, the degrees of freedom and the F value from three lists of numbers.

## Try next

- {{link:TLS-0421}}
- {{link:TLS-0420}}

## How to use

Type the numbers for group 1 in the first box, separated by commas, then do the same for group 2 and group 3. Each group needs at least two numbers. Press Calculate F value and read the answer under the buttons. The answer lists each group mean, the grand mean, the between and within sums of squares with their degrees of freedom, and the F value. The bars below the answer compare the group means with the grand mean. Press Try an example to test the groups 1, 2, 3, then 4, 5, 6, then 7, 8, 9, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

First the tool works out the mean of each group and the grand mean, which is the mean of all the numbers together. The between groups sum of squares measures how far each group mean sits from the grand mean, with each group weighted by how many numbers it holds. The within groups sum of squares measures how far each number sits from its own group mean. The between degrees of freedom is the number of groups minus 1, and the within degrees of freedom is the total count of numbers minus the number of groups. Each sum of squares divided by its degrees of freedom gives a mean square, and the F value is the between mean square divided by the within mean square. If there is no spread inside the groups at all, the within mean square is zero and the F value cannot be worked out.

## Worked example

Enter 1, 2, 3 for group 1, 4, 5, 6 for group 2, and 7, 8, 9 for group 3, then press Calculate F value. The group means are 2, 5 and 8, and the grand mean is 5. The between sum of squares is 54, because each group of 3 numbers sits 3 away from the grand mean in each direction, so 3 times 9 plus 3 times 0 plus 3 times 9 is 54. The within sum of squares is 6, because each group spreads 2 around its own mean. The degrees of freedom are 2 between groups and 6 within groups, so the mean squares are 27 and 1, and the F value is 27.

## What the result means

A large F value means the group means differ much more than the spread inside the groups can explain, so the groups are likely different in a real way. A small F value, close to 1, means the group means sit about as far apart as you would expect from random spread alone, so there is little sign of a real difference. The group means and the bars show you which groups sit high and which sit low, and the sums of squares show how much of the total spread comes from differences between groups and how much comes from spread inside groups. The result is a plain guide based on the numbers you typed, and it assumes the numbers in each group are independent measurements.
