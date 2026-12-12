---
id: AIT-0722
title: 42Crunch
slug: 42crunch
description: "42Crunch audits, scans and protects APIs and MCP servers from the IDE to runtime. Free tools are open to all, individual plans start at $9 a month."
category: ai-security-tools
subcategory: "API Security"
topics: [api security, openapi, mcp security]
entities: [42crunch]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is 42Crunch free?"
    a: "Yes. API Audit, API Scan and the OpenAPI editor run free against a single API definition with no platform sign up required."
  - q: "How much does 42Crunch cost?"
    a: "Individual is $9 a month with 1,000 security tokens and Individual Pro is $20 a month with 3,000 tokens. Enterprise pricing is scoped to your organisation by quote."
  - q: "What does 42Crunch do?"
    a: "It audits OpenAPI definitions, scans running APIs for conformance and OWASP API Top 10 flaws, protects runtime traffic from the contract, and governs MCP servers."
  - q: "What is API Audit?"
    a: "Static analysis of your API definition. It checks contract quality and security and returns a score with remediation guidance before the API ships."
  - q: "What is API Scan?"
    a: "Dynamic testing against a running API. It checks conformance to the definition and vulnerabilities such as broken object level authorisation."
  - q: "Does 42Crunch secure MCP servers?"
    a: "Yes. Enterprise governance covers MCP contract, audit, scan and protect steps alongside APIs, for teams rolling out AI agents."
  - q: "Which IDEs does 42Crunch support?"
    a: "The OpenAPI editor and plugins work in VS Code, JetBrains IDEs and Eclipse, with plugins for AI coding agents such as Claude Code and Copilot."
  - q: "What are security tokens?"
    a: "Individual plans meter scanning in security tokens. Individual includes 1,000 a month and Pro includes 3,000, with extra tokens billed per token."
  - q: "Can 42Crunch run on premises?"
    a: "Enterprise deployment can be cloud, on premises or hybrid, with gateway and SIEM integrations and a dedicated encrypted tenant."
  - q: "Who is 42Crunch best for?"
    a: "API first teams and enterprises governing APIs and MCP servers, plus individual developers who want agent written APIs scanned inside the IDE from $9 a month."
vendor: 42Crunch
officialUrl: https://42crunch.com
pricing:
  free: true
  from: 9
  currency: USD
platforms: [web, vscode, jetbrains, eclipse]
factsCheckedOn: 2026-12-12
alternatives: [semgrep, snyk, socket]
kind: tool
---

## Summary

42Crunch secures APIs from the design file to live traffic. It audits your OpenAPI definition for quality and security flaws, scans the running API for conformance and OWASP API Top 10 problems such as broken object level authorisation, and protects runtime traffic with controls built from the same contract.

Free tools run today with no platform sign up. Individual plans for developers using the AI coding agent plugins start at $9 a month. Enterprise pricing is scoped to your organisation, covering APIs, MCP servers and AI agent security at scale.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Audits, scans and protects APIs and MCP servers |
| Vendor | 42Crunch |
| Free plan | Yes, free audit, scan and editor tools with no sign up |
| Paid plans | Individual $9 a month, Individual Pro $20 a month, enterprise by quote |
| Works in | IDE, CI CD pipelines, gateways and runtime |
| Platforms | Web, VS Code, JetBrains, Eclipse |
| Official site | https://42crunch.com |
| Facts checked on | 12 December 2026 |

## What is 42Crunch?

The centre of 42Crunch is the API contract. If the OpenAPI definition is weak, every later check inherits the weakness. API Audit performs static analysis of the definition and returns a score with remediation guidance. API Scan tests the running API against the definition and for known vulnerability classes. API Protection deploys a micro firewall built from the contract, so undeclared behaviour can be blocked and policy updates when the contract changes.

The platform has grown with AI development. 42Crunch governs MCP servers that AI agents call, with contract, audit, scan and protect steps for MCP alongside the same lifecycle for APIs. Plugins for AI coding agents such as Claude Code and Copilot let developers scan and secure APIs their agent writes, inside the IDE, with a default security quality gate.

Pricing splits by audience. Individual developers get self serve plans priced in security tokens. Enterprises get a scoped plan with a dedicated encrypted tenant, single sign on, gateway and SIEM integrations, and deployment in cloud, on premises or hybrid. The free tools are the honest way to judge the audit and scan engines before either conversation.

## Features

1. **API Audit.** Static analysis of your OpenAPI definition checks contract quality and security, then returns an instant score with remediation guidance. Fixing the contract early prevents whole classes of runtime flaws that scanners find late.
2. **API Scan.** Dynamic testing runs against the live API, checking conformance to the definition and OWASP API Top 10 issues such as broken object level authorisation. Findings point back to the contract, so fixes land in design and code together.
3. **Runtime protection.** API Protection builds a micro firewall from the OpenAPI contract and reconfigures when the contract changes. A positive security model blocks undeclared behaviour instead of chasing known attack patterns one by one.
4. **MCP security governance.** 42Crunch extends the same lifecycle to MCP servers used by AI agents, with contract, audit, scan and protect steps. That gives security teams one control plane for APIs and the tools agents call.
5. **AI coding agent plugins.** Plugins for Claude Code and Copilot scan APIs as the agent writes them in the IDE. A default security quality gate keeps insecure endpoints from passing quietly into a pull request.
6. **OpenAPI editor.** The free OpenAPI editor adds intellisense, a live tester against real endpoints and instant preview in popular IDEs. Better definitions make every audit, scan and protection rule more accurate.

## Use cases

1. **Score an API before release.** A developer runs API Audit on a new OpenAPI file and fixes the highest scoring issues before the endpoint ships. The score gives the team a shared bar for design quality.
2. **Test a running API.** A QA engineer runs API Scan against staging and finds authorisation flaws that unit tests missed. Conformance checks also catch drift between the contract and the real responses.
3. **Secure agent written code.** A team using AI coding agents adds the 42Crunch plugin so generated APIs are scanned in the IDE. The quality gate stops insecure patterns at the moment they are written.
4. **Govern MCP servers.** A platform team inventories MCP servers, audits their contracts and protects agent calls. One policy pattern covers APIs and MCP instead of two separate governance projects.
5. **Protect production traffic.** A security team deploys contract based runtime protection in front of a public API. Undeclared parameters and paths are blocked, and policy follows contract changes automatically.
6. **Standardise API quality.** An architecture group sets a minimum audit score in CI CD. Teams see the same gate, the same guidance and the same score, which ends arguments about what good looks like.
7. **Try before a platform deal.** A small team runs the free audit and scan tools on one API definition with no sign up. Real findings on their own contract make the enterprise conversation concrete.
8. **Support compliance evidence.** Audit scores, scan results and protection policies form evidence for security reviews. One platform across design, testing and runtime is easier to explain to auditors.

## Best for

1. **API first development teams.** If OpenAPI files drive your design, 42Crunch checks the contract, the running API and live traffic as one lifecycle. That fits teams tired of separate tools that disagree.
2. **Developers using AI coding agents.** The $9 Individual plan and IDE plugins meet developers where agent written code appears. Scanning inside the editor is faster than waiting for a pipeline failure.
3. **Enterprises governing MCP.** Organisations rolling out AI agents need control over MCP servers as well as APIs. 42Crunch scopes enterprise plans to APIs, MCP servers and users together.
4. **Security teams with compliance duties.** Quality gates, scores and runtime policy from one contract give repeatable evidence. Cloud, on premises and hybrid deployment fit estates with strict data rules.

## How to use 42Crunch

1. **Run the free audit.** Open the free tools page and run API Audit against a single OpenAPI definition. No platform sign up is required. Read the score and the remediation guidance first.
2. **Scan the running API.** Run API Scan against a staging endpoint to test conformance and OWASP API Top 10 issues. Fix authorisation findings before anything else, because they expose real data.
3. **Add the IDE plugin.** Install the OpenAPI editor and agent plugins in VS Code, JetBrains or Eclipse. Turn on the default security quality gate so new endpoints are checked as they are written.
4. **Pick an individual plan.** Choose Individual at $9 a month for 1,000 security tokens, or Individual Pro at $20 for 3,000 tokens. Extra tokens are billed per token on both plans.
5. **Scope the enterprise platform.** For runtime protection, MCP governance and SIEM integration, ask for an enterprise plan scoped to your APIs, MCP servers and users, with deployment that fits your estate.

## How to get the best results

1. **Fix the contract first.** A weak OpenAPI definition makes scans noisy and runtime rules loose. Raise the audit score before you argue about scan findings, and many problems disappear at the source.
2. **Gate in CI CD.** Put the audit score and scan into the pipeline with a minimum bar. A gate that runs every build beats a heroic review before a major release.
3. **Test authorisation hard.** Broken object level authorisation is the classic API breach. Scan with real user roles and real object IDs so the test proves one user cannot read another user's data.
4. **Keep contract and code in step.** Runtime protection follows the contract. When endpoints change, update the definition in the same pull request, or protection will block good traffic or miss new paths.
5. **Govern MCP like APIs.** Agents calling MCP servers need the same contract discipline as public APIs. Inventory servers, audit them and protect calls before agent use spreads across teams.

## Prompts to try

These four prompts are ready to paste into your team notes or your AI assistant. Replace the bracketed parts with your own details.

1. **Improve an OpenAPI file.** "Review this OpenAPI definition for security gaps: [paste]. List missing authentication, authorisation and input limits per endpoint, with fixes." Good before an audit.
2. **Plan API tests.** "Write a test plan for these API endpoints: [list]. Cover authorisation between users, rate limits and error responses." Good before a scan.
3. **Explain a finding.** "Explain this API scan finding in plain words and give a code level fix: [paste finding]." Good for a developer new to API security.
4. **Draft an MCP policy.** "Our agents call these MCP servers: [list]. Draft a governance policy covering inventory, approval, logging and blocked actions." Good for a platform team.

## Pros and cons

**Pros:** free audit, scan and editor tools with no sign up, a contract centred lifecycle from IDE to runtime, MCP governance for AI agents, cheap individual plans at $9 and $20 a month, and enterprise deployment in cloud, on premises or hybrid.

**Cons:** individual plans meter security tokens, so heavy scanning needs top ups or a higher tier. Enterprise pricing is scoped by sales with no public figure. Runtime protection and full governance sit in the enterprise platform, not the free tools.

## Pricing

42Crunch splits pricing between individual developers and enterprises. Prices checked 12 December 2026 on the official pricing pages.

- **Free tools, $0.** API Audit, API Scan and the OpenAPI editor run free against a single API definition, with no platform sign up required.
- **Individual, $9 a month.** One user, 1,000 security tokens a month, coding agent plugins, conformance and vulnerability scans, default quality gate, IDE integration and email support. Extra tokens cost $0.03 each.
- **Individual Pro, $20 a month.** One user, 3,000 security tokens a month and the same core scans, with extra tokens at $0.025 each.
- **Enterprise, scoped by quote.** Priced to your APIs, MCP servers and users, with a dedicated encrypted tenant, single sign on, gateway and SIEM integrations, and cloud, on premises or hybrid deployment.

Start with the free tools on your own contract. If token limits pinch, the jump from Individual to Pro is small, and enterprise scope should be quoted against a counted estate.

## Responsible use

Scanning a running API sends test traffic that can create data, trigger emails or hit rate limits. Scan staging first, get permission for production tests, and never scan APIs you do not own or have written approval to test.

API definitions and scan results reveal your attack surface. Treat audit reports and contracts as sensitive documents, limit who can read them, and keep tokens for IDE and platform access in a secrets manager.

## 42Crunch vs alternatives

**Semgrep** is a strong code scanning platform with AI triage and custom rules. It reads source code. 42Crunch starts from the API contract and follows it into runtime protection and MCP governance.

**Snyk** covers code, dependencies, containers and infrastructure for developers, with a free tier. It is broader across the build. 42Crunch is deeper on the API lifecycle itself.

**Socket** protects the software supply chain by detecting malicious dependencies. That is a different risk from API design flaws. Teams often need both kinds of cover, and neither replaces the other.

### Compare at a glance

| Feature | 42Crunch | Semgrep | Snyk | Socket |
| --- | --- | --- | --- | --- |
| Free plan | Yes, free tools no sign up | Yes | Yes | Yes |
| Paid plans from | $9 a month Individual | Published tiers | Published tiers | Published tiers |
| Focus | API contract to runtime, MCP | Code scanning | Developer security | Dependency security |
| Runtime protection | Yes, contract based | No | No | Install time blocking |
| Best for | API and MCP governance | Code flaws and rules | Broad developer security | Malicious packages |

Prices and plan details checked 12 December 2026. Check the official site before you pay, because prices and limits change.

## Watch: 42Crunch in action

No verified video length was available when this page was checked, so no video is embedded here. See the product on the official site instead: [https://42crunch.com](https://42crunch.com)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, setup, limits, safety and the main alternatives.

## Source

Facts and prices checked 12 December 2026 on the official 42Crunch free tools, pricing and individual pricing pages. Individual is $9 a month and Individual Pro is $20 a month, enterprise is scoped by quote. Re-check before you buy: https://42crunch.com/pricing.html
