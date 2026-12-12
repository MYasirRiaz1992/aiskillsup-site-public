---
id: AIT-1470
title: OWASP Dependency-Check
slug: owasp-dependency-check
description: "OWASP Dependency-Check is a free open source SCA tool that finds known flaws in project libraries and reports linked CVE entries for review."
category: ai-security-tools
subcategory: Dependency Security
topics: [dependency security, software composition analysis, vulnerability scanning]
entities: [owasp dependency-check, owasp, nvd, cve, cpe]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is OWASP Dependency-Check free?"
    a: "Yes. It is free open source software under the Apache 2.0 license, with no paid tier listed by the project."
  - q: "Is OWASP Dependency-Check an AI tool?"
    a: "No. It is a rules and database based software composition analysis tool. It has no prompt box and it does not generate text."
  - q: "What does OWASP Dependency-Check scan?"
    a: "It inspects project dependencies, collects evidence about them, and tries to match each one to a CPE identifier and linked CVE entries."
  - q: "Where does its vulnerability data come from?"
    a: "It updates from National Vulnerability Database data hosted by NIST, and it can also use sources such as the NPM Audit API, OSS Index, RetireJS and Bundler Audit for some technologies."
  - q: "How can I run OWASP Dependency-Check?"
    a: "You can use the command line interface, a Maven plugin, a Gradle plugin, an Ant task, or integrations with tools such as Jenkins, GitHub Actions and Azure DevOps."
  - q: "Does it need Java?"
    a: "Yes. The project states a minimum Java version of Java 11 for current releases, so check the release notes for the version you install."
  - q: "Why does a report show a wrong result?"
    a: "Matching depends on evidence and CPE identification, so false positives can occur. Review the CPE first and use a suppression file for a proven false positive."
  - q: "Can it miss a real vulnerability?"
    a: "Yes. False negatives can occur when evidence is weak, data is missing, or a flaw is not publicly disclosed. A clean report is not proof of safety."
  - q: "Does a listed CVE mean my app can be attacked?"
    a: "Not always. You still need to check whether the affected code is present, reachable and used in a way that makes the flaw exploitable in your setting."
  - q: "Should I scan code I do not own?"
    a: "Only scan projects you own or have clear written permission to test. Keep reports private because they can reveal weak points in a system."
vendor: OWASP Foundation
officialUrl: https://owasp.org/projects/dependency-check
pricing:
  free: true
  currency: USD
platforms: [cli, maven, gradle, ant, jenkins, github-actions, azure-devops]
factsCheckedOn: 2026-12-12
alternatives: [trivy, grype, snyk]
kind: tool
---

## Summary

OWASP Dependency-Check is a free open source tool that checks the libraries inside a project for known public flaws. It is a software composition analysis tool, often shortened to SCA. It looks at project dependencies, gathers evidence about each one, and tries to match that evidence to known vulnerability records. When a match is found, the report lists linked CVE entries for your team to review.

This is not generative AI. It has no prompt box. It follows rules and uses vulnerability data, so a person must review the results with care.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Finds known public flaws in project dependencies |
| Type | Software composition analysis, based on rules and data |
| Vendor | OWASP Foundation |
| Free plan | Yes, free open source under Apache 2.0 |
| Paid plans | No paid tier listed by the project |
| Main data source | National Vulnerability Database data hosted by NIST |
| Other data sources | NPM Audit API, OSS Index, RetireJS and Bundler Audit for some technologies |
| Ways to run it | Command line, Maven, Gradle, Ant, Jenkins, GitHub Actions and Azure DevOps |
| Java need | Java 11 or higher for current releases |
| Official site | https://owasp.org/projects/dependency-check |
| Facts checked on | 12 December 2026 |

## What is OWASP Dependency-Check?

OWASP Dependency-Check helps teams find known weak parts in software they did not write. Modern apps reuse many libraries. If one package has a public flaw, the app may carry that risk even when team code looks sound.

The tool followed the OWASP Top 10 list for 2013, which named use of components with known vulnerabilities as a key risk. OWASP says it was one of the earliest SCA tools made to scan apps and dependent libraries for known vulnerable components.

Its analyzers inspect dependencies and collect evidence about vendor, product and version. The tool then tries to identify a Common Platform Enumeration value, shortened to CPE. If a CPE is found, the report lists linked Common Vulnerability and Exposure entries, shortened to CVE entries.

Data updates come from the National Vulnerability Database, known as the NVD, hosted by NIST. OWASP warns that the first download may take ten minutes or more. Regular weekly runs need only a small update file. Some technologies also use the NPM Audit API, the OSS Index, RetireJS and Bundler Audit.

Matching depends on evidence and data quality. Wrong evidence can cause a false positive. Weak evidence or missing data can cause a false negative. A clean report is not proof that an app is safe.

## Features

1. **Dependency inspection.** Analyzers inspect project dependencies and collect evidence about vendor, product and version details.
2. **CPE and CVE matching.** Evidence is used to identify a CPE where possible, then linked CVE entries are listed in the report for review.
3. **NVD data updates.** The tool updates from NVD data hosted by NIST, with a longer first download and smaller updates when runs stay regular.
4. **Extra data sources.** For some technologies it can use the NPM Audit API, the OSS Index, RetireJS and Bundler Audit.
5. **Many ways to run it.** It offers a command line interface, Maven and Gradle plugins, an Ant task, and links with Jenkins, GitHub Actions and Azure DevOps.
6. **Suppression support.** Teams can record a proven false positive in a suppression file so future reports stay cleaner and easier to review.

## Use cases

1. **Checking a project before release.** A team reviews any library with a linked CVE before release.
2. **Adding a build gate.** A pipeline flags new known flaws early, while fixes are still cheap.
3. **Reviewing an old app.** A team uses the report to see which inherited parts need urgent updates.
4. **Planning updates.** A lead sorts findings by severity and effort, then plans small update steps.
5. **Supporting a security review.** A reviewer keeps the report as evidence, with notes on accepted findings.
6. **Teaching secure development.** Students see how one old library can bring a public flaw into a project.
7. **Checking many services.** A platform team runs the same scan across services and compares results.
8. **Preparing for an audit.** Dated reports and suppression notes show how findings were handled.

## Best for

1. **Teams that want a free SCA check.** The tool costs nothing to download and use, and the Apache 2.0 license allows broad use.
2. **Java and build tool users.** Maven, Gradle and Ant support make it a natural fit for many Java projects and older build setups.
3. **Teams with a CI pipeline.** Jenkins, GitHub Actions and Azure DevOps links help teams run the check as part of normal delivery work.
4. **Reviewers who will read results.** It suits teams willing to check CPE matches, judge real risk, and keep suppression notes up to date.

## How to use OWASP Dependency-Check

1. **Install Java and get the tool.** Use Java 11 or higher. Download the command line release, or add the Maven or Gradle plugin.
2. **Run a first scan on a project you own.** Point it at project files or build output. Expect the first NVD download to take time.
3. **Read the report with care.** Start with the list of vulnerable components. For each finding, check whether the CPE match is correct before you trust the CVE list.
4. **Fix, update or record each finding.** Update the library where you can. Where a finding is a proven false positive, add a clear suppression rule with a reason and a review date.
5. **Run it again on a schedule.** Add it to your pipeline or run it weekly, so data stays current.

## How to get the best results

1. **Scan the real build output.** Scan what will ship, not only source files. A library that enters through the build can still carry risk in production.
2. **Keep data and the tool current.** Old data can miss new flaws, and old tool versions can break when data services change. Check release notes before you upgrade.
3. **Review the CPE before the CVE.** A wrong CPE can create a long list of scary but false findings. Confirm the product and version match first.
4. **Write suppression rules with reasons.** Each rule should say why the finding does not apply, who checked it, and when the team should look again.
5. **Pair the scan with human review.** Check whether affected code is reachable, test updates before release, and use other security checks beside this one tool.

## Prompts to try

OWASP Dependency-Check has no prompt box. The prompts below are planning prompts for a separate chatbot. Paste a prompt into that chatbot, replace the bracketed parts, and check every answer against the report and official docs.

1. **Triage a report.** "Here is a dependency scan summary: [paste summary]. Group the findings by urgency, explain what to check first, and list questions for the team." Use it to plan review, not to replace review.
2. **Plan an update.** "Our project uses [library and version] and the report lists [CVE ID]. Draft an update plan with tests, risks and a rollback step for [app type]." Check the plan against release notes.
3. **Draft a suppression note.** "Write a short suppression reason for [finding] because [evidence]. Include who checked it and a review date of [date]." Only use it after a person proves the finding is false.
4. **Explain a finding to a manager.** "Explain in plain words what [CVE ID] in [library] could mean for [product], what we do not know yet, and what fix we propose." Keep private report details out of public chat tools.

## Pros and cons

**Pros:** It is free and open source, with a clear single job and a long OWASP history. It fits common build tools and pipelines. It uses NVD data and other sources for some technologies. Suppression files make proven false positives visible and manageable.

**Cons:** It is not AI and gives no plain language advice. Wrong CPE matches can cause false positives. Weak evidence or data can miss real flaws. The first data download can take ten minutes or more. Results need skilled review, and a clean report can give false comfort.

## Pricing

OWASP Dependency-Check is free open source software under the Apache 2.0 license. The project lists no paid tier, so there is no starting price to report.

Free does not mean cost free for a team. Staff time is needed to run scans, review findings, update libraries and maintain suppression rules. Build machines and pipeline time may also cost money. Those are your costs, not prices charged by the project. Check the official site for current license and release details.

## Responsible use

Only scan projects you own or have clear written permission to test. Treat reports as private security records, because they can reveal weak points and old libraries. Do not paste full reports into public tools.

Never hide a real finding with a suppression rule just to make a build pass. Each rule needs evidence, a reason and a review date. If a CVE looks serious and reachable, update the library or reduce exposure while you plan the fix.

Data can lag behind real flaws. Use this tool as one layer beside code review, testing, access control, patching and monitoring.

## OWASP Dependency-Check vs alternatives

**Trivy** is another scanner teams often compare. Test both on your project types and see which report your team can review with less noise. Check the official site for scope and prices.

**Grype** is another package vulnerability scanner. Test match quality on your real libraries, including false positives and missed findings, before you commit. Check the official site for scope and prices.

**Snyk** is a commercial security platform for teams that want vendor support and a hosted workflow. Compare total cost, data handling and report quality against the free OWASP tool. Check the official site for prices.

### Compare at a glance

| Feature | OWASP Dependency-Check | Trivy | Grype | Snyk |
| --- | --- | --- | --- | --- |
| Main job | Known flaws in project dependencies | Security scanning | Package vulnerability scanning | Security platform |
| Free to use | Yes, open source | Check official site | Check official site | Check official site |
| Paid plans from | No paid tier listed | Check official site | Check official site | Check official site |
| Best for | Free SCA in build pipelines | Teams testing a broad scanner | Teams testing package scanning | Teams wanting vendor support |
| Prompt box | No | No | No | Check official site |
| Data note | NVD data plus other sources for some technologies | Check official site | Check official site | Check official site |

Prices and scope checked for OWASP Dependency-Check on 12 December 2026. For rival tools, check the official site before you decide.

## Watch: OWASP Dependency-Check in action

No verified video is listed here. Start with the official project page at https://owasp.org/projects/dependency-check and follow its links to current docs and releases.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering cost, AI claims, data sources, Java needs, false positives, false negatives and authorised use.

## Source

Facts checked 12 December 2026 against the official OWASP project page and project documentation. Re-check on the official site before publishing or installing: https://owasp.org/projects/dependency-check
