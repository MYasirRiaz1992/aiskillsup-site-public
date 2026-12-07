---
id: GLS-0118
title: Deployment
slug: deployment
description: "Deployment is the act of putting new code live so users can use it. Learn the steps, what can go wrong, and how teams deploy safely every day."
category: devops-and-cloud
topics: [deployment, devops, ci-cd]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Deployment
shortDefinition: "The act of putting new or changed code live so users can use it."
related: [devops, ci-cd, staging-environment, hosting]
faq:
  - q: "What is the difference between deployment and release?"
    a: "Deployment puts the code on the servers. Release makes it visible to users. Teams often deploy first, check the code, and then release it to users when they are ready."
  - q: "What is a rollback?"
    a: "A rollback returns the live app to the last good version. If a new deploy breaks something, the team rolls back fast instead of fixing the bug while users wait."
---

## What it means

Deployment is the act of putting new or changed code live so users can use it. It is the last step in getting software out of the developer's computer and onto the servers where it runs.

A deploy has a few clear steps. First the code is built, which turns the source files into the form the server runs. Then the tests run, to catch mistakes before users see them. Then the built code is copied to the servers and started. Finally the team watches the logs and the key numbers, to make sure the new version behaves well.

Deploys used to be rare and scary, done by hand late at night. Today most teams deploy often, sometimes many times a day, and a pipeline does the steps for them. Small deploys are safer than big ones, because a small change is easy to check and easy to undo.

Good teams deploy to staging first, a copy of the live site, and only deploy to the live servers after staging looks good. If a deploy still breaks something, they roll back to the last good version in minutes.

## Example

A team fixes a bug in their app. The pipeline builds the fix, runs the tests, deploys it to staging, and after a quick check, deploys it to the live servers. Users get the fix within the hour, and nobody had to work late.

## Common confusion

People mix deployment up with release. Deployment puts new code on the servers, while release makes the new code visible to users. You can deploy code and keep it switched off, then release it later with a feature flag. That split lets teams deploy often while they control exactly when users see a change.

## Learn more

To learn how code is stored and shared before it is deployed, take {{link:CRS-0015}}.

## Related terms

- {{link:GLS-0105}}
- {{link:GLS-0106}}
- {{link:GLS-0119}}
- {{link:GLS-0006}}
