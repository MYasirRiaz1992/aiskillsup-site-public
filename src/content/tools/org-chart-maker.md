---
id: TLS-0601
title: Org Chart Maker
slug: org-chart-maker
description: "Build an organisation chart for your team. Add roles with their managers to show who reports to whom in a clear chart for everyone to see."
category: finance-and-everyday-calculators
topics: [org chart, organisation chart, team structure, management, roles]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: org-chart-maker
faq:
  - q: "What is an org chart?"
    a: "An org chart is a picture of how a team is organised. It shows each role and who that role reports to, from the top of the team down to the newest roles."
  - q: "How do I show the top role?"
    a: "Type the top role with nothing after the equals sign, for example CEO= . That role has no manager, so it sits at the top of the chart."
  - q: "What if a manager name is typed wrong?"
    a: "A role whose manager is not in the list is shown as a top level role. Check the spelling of the manager name so the role sits under the right person."
  - q: "Can a role have more than one manager?"
    a: "No. Each line has one role and one manager, so each role sits in one place in the chart. If a person reports to two people, pick the main manager for the chart."
  - q: "Can I download the result?"
    a: "Yes. Press Download result after you generate the chart and the tool saves the result as a plain text file you can keep or print."
---

Build an organisation chart for your team. Add each role with its manager and the tool shows who reports to whom in a clear indented chart, with a bar chart of how many people sit at each level.

## Try next

- {{link:TLS-0585}}
- {{link:TLS-0555}}

## How to use

Type your roles one per line in the form role=manager, for example Designer=CTO. Give the top role an empty manager, for example CEO= . Press Generate and the tool shows the reporting structure as an indented tree, with a bar chart of the headcount at each level. Press Try an example to check the tool with a small team of five roles. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool reads each line and links every role to its manager. Roles with no manager sit at the top level. Every other role sits one level below its manager, so the tree shows the full chain from the top down. The tool then counts how many roles sit at each level and draws one bar per level.

## Worked example

Use the example: CEO=, CTO=CEO, Designer=CTO, Developer=CTO, Marketing Manager=CEO. The chart shows CEO at level 1, CTO and Marketing Manager at level 2, and Designer and Developer at level 3. The headcount is 1 at level 1, 2 at level 2 and 2 at level 3, for a total of 5 roles.

## What the result means

The chart shows the shape of your team at a glance. A wide level means many people report to one manager, which can mean that manager has too much to handle. A very deep chart means many layers between the top and the newest roles, which can slow decisions down. Use the chart to spot gaps, such as a role with no manager or a team that needs a new layer.
