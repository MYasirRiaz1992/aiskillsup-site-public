---
id: GLS-0106
title: CI/CD
slug: ci-cd
description: "CI/CD is short for continuous integration and continuous delivery. Learn how it tests and ships code automatically, and why teams rely on it every day."
category: devops-and-cloud
topics: [ci-cd, devops, deployment]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: CI/CD
shortDefinition: "A practice that builds, tests and ships software automatically every time code changes."
related: [devops, deployment, version-control, pull-request]
faq:
  - q: "What is the difference between CI and CD?"
    a: "CI builds and tests code every time it changes. CD takes the tested code and ships it to users, either by hand or fully automatically."
  - q: "Does CI/CD replace testing by people?"
    a: "No. It runs fast automatic checks on every change. People still test new features and review how the product feels."
---

## What it means

CI/CD is short for continuous integration and continuous delivery. It is a way to move code from a developer's computer to the users quickly and safely, with machines doing most of the steps.

CI, continuous integration, means developers merge small changes into the shared code often, sometimes several times a day. Every merge starts an automatic build. The build checks that the code fits together and runs the tests. If a test fails, the team knows at once, while the change is still fresh in mind.

CD, continuous delivery, means the tested code is always ready to ship. A pipeline can deploy it to staging for a final check, and then to the live servers. In continuous deployment, the last step is automatic too, so every good change reaches users without waiting for a release day.

A pipeline has clear stages: build, test, deploy. Each stage must pass before the next one starts. That catches bugs early, when they are cheap to fix. It also makes releases small, so a bad change is easy to find and undo.

## Example

A developer fixes a spelling mistake on a website and pushes the change. The pipeline builds the site, runs the tests, and in a few minutes the fix is live. Without CI/CD, the same fix might wait days for a manual release, and the manual steps could introduce a new mistake.

## Common confusion

People mix up continuous delivery and continuous deployment. Delivery means the code is tested and ready to ship, but a person still presses the button. Deployment means the tested code ships by itself, with no person in the loop. Both use the same pipeline; the difference is only who decides when code goes live.

## Learn more

To learn how GitHub runs checks on your code, take {{link:CRS-0015}}.

## Related terms

- {{link:GLS-0105}}
- {{link:GLS-0118}}
- {{link:GLS-0048}}
- {{link:GLS-0049}}
