---
id: GLS-0131
title: Penetration Test
slug: penetration-test
description: "A penetration test is a planned, legal attack on your own systems to find weak spots. Learn what it covers and how the report helps you fix them."
category: security
topics: [penetration-test, security, zero-day]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Penetration Test
shortDefinition: A planned and legal attack on your own systems to find security weak spots before criminals do.
related: [zero-day, sql-injection, xss, firewall]
faq:
  - q: "Is a penetration test the same as hacking?"
    a: "The methods are similar, but a penetration test is legal and agreed in advance. The tester has written permission, works inside set limits, and reports every flaw so it can be fixed."
  - q: "How often should a company test its systems?"
    a: "At least once a year, and again after any big change, such as a new app, a new server, or a move to the cloud. Regulated industries often test more often."
---

## What it means

A penetration test, often called a pen test, is a planned and legal attack on your own systems. A security expert tries to break in the same way a criminal would, to find weak spots before a real attacker finds them.

A pen test usually covers the website, the network, and the people. The tester looks for weak passwords, old software, open ports, and forms that accept harmful input. Some tests also try phishing, to see whether staff click fake links.

The result is a report that lists each flaw, how serious it is, and how to fix it. The value is not the break in itself, but the list of fixes. A company that fixes the report has a much stronger system than one that never tested at all.

## Example

A small shop hires a tester to check its website. The tester finds that the search box accepts database commands, an old admin account still works, and staff passwords are weak. The shop fixes all three, and a second test finds nothing serious left.

## Common confusion

People often mix up a penetration test with a vulnerability scan, but a scan only lists possible weak spots. A penetration test goes further. The tester actually tries to break in, to prove which weak spots can really be used and how much damage they would cause. The report then shows what to fix first.

## Related terms

- {{link:GLS-0130}}
- {{link:GLS-0127}}
- {{link:GLS-0128}}
- {{link:GLS-0125}}
