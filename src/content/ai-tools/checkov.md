---
id: AIT-0997
title: Checkov
slug: checkov
description: "Checkov is a free open source scanner that checks infrastructure as code for cloud security and compliance misconfigurations before deployment."
category: ai-security-tools
subcategory: Infrastructure Security
topics: [infrastructure security, cloud security, static analysis]
entities: [checkov, prisma cloud]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Checkov free?
    a: "Yes. Checkov is free and open source. You can install it with pip, Homebrew or Docker and run scans on your own machine or in your build pipeline."
  - q: What does Checkov scan?
    a: "It scans infrastructure as code files such as Terraform, CloudFormation, Kubernetes, Helm, Bicep, ARM templates, Serverless files and Dockerfiles. It can also scan some workflow files."
  - q: Does Checkov use AI?
    a: "No. The open source tool uses written policies and graph based checks. It is a rule based scanner, not an AI chatbot and not a model that learns from your code."
  - q: Who maintains Checkov?
    a: "Prisma Cloud maintains Checkov. Checkov also powers Prisma Cloud Application Security, which is a separate commercial platform."
  - q: How do I install Checkov?
    a: "The common routes are pip install checkov, brew install checkov on macOS or Linux, or the bridgecrew/checkov Docker image. Check the official docs for current requirements."
  - q: Can Checkov run in a build pipeline?
    a: "Yes. Teams run it locally, in pre commit checks and in build pipelines. It can return a failing exit code, and it can also use soft fail settings while a team fixes old findings."
  - q: Can I write my own Checkov policies?
    a: "Yes. You can write custom policies in Python for attribute checks. You can write YAML policies for attribute checks and for checks about how resources connect to each other."
  - q: Does Checkov find secrets?
    a: "Yes. The official feature list says it identifies secrets with regular expressions, keywords and entropy based detection. It can also detect some AWS credentials in certain places."
  - q: What output formats does Checkov support?
    a: "The official feature list includes command line output, CycloneDX, JSON, JUnit XML, CSV, SARIF and GitHub markdown. Results can link to remediation guides."
  - q: Is Checkov enough on its own for cloud security?
    a: "No. It checks code and configuration before deployment. It does not watch running cloud resources by itself, and it cannot prove that a live system is safe."
vendor: Prisma Cloud
officialUrl: https://www.checkov.io/
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows, docker]
factsCheckedOn: 2026-12-12
alternatives: [semgrep, snyk, trivy]
kind: tool
---

## Summary

Checkov is a free open source scanner for infrastructure as code. It reads files that describe cloud resources and reports security and compliance misconfigurations before deployment. Prisma Cloud maintains it. It is not an AI assistant. It applies written policies to Terraform, Kubernetes and similar files and shows which settings look unsafe.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Scans infrastructure as code for security and compliance misconfigurations |
| Vendor | Prisma Cloud |
| Free plan | Yes. The open source command line tool is free to install and run |
| Paid plans from | No public starting price verified for the separate Prisma Cloud platform |
| AI features | None in the scanner. It uses written policies and graph based checks |
| Platforms | Linux, macOS, Windows and Docker |
| Official site | https://www.checkov.io/ |
| Facts checked on | 12 December 2026 |

## What is Checkov?

Checkov is a static code analysis tool. Static means it reads files without running the cloud system they describe. Infrastructure as code means the cloud setup is written in files, such as Terraform files for storage and networks, or Kubernetes files for containers. A wrong setting can create real risk. A storage bucket can be made public. A database can be left without encryption. A container can get more power than it needs.

Checkov checks those files against policies. A policy is a written rule about a safe setting. The official project page says Checkov has over 1000 built in policies for AWS, Azure and Google Cloud. A documentation page says more than 750 predefined policies, so counts differ by page. Either way, a team does not start from an empty page.

It also uses graph based scanning. It can look at how resources connect, not only at one setting in one file. Risk often sits in that link. A policy can ask whether a resource is attached to the right protection.

Checkov also powers Prisma Cloud Application Security, a separate commercial platform. The free tool works on its own from the command line. Its limit is clear. It checks code before deployment. It does not watch a live cloud account by itself.

## Features

1. **Wide file support.** Terraform, Terraform plan, CloudFormation, AWS SAM, Kubernetes, Helm, Kustomize, Dockerfile, Serverless, Ansible, Bicep, ARM, OpenTofu and some workflow files.
2. **Built in policies.** A large policy set covers common cloud mistakes for AWS, Azure and Google Cloud.
3. **Graph based checks.** Policies can reason about links between resources, such as logging, encryption or network access.
4. **Custom policies.** Teams can add rules in Python or YAML. YAML can cover attribute checks and composite checks about connected resources.
5. **Secrets and packages.** It identifies secrets with regular expressions, keywords and entropy based detection. It also scans images and open source packages for known vulnerabilities.
6. **Pipeline output.** Results can be terminal text, JSON, JUnit XML, CSV, SARIF, CycloneDX or GitHub markdown. Teams can fail a build, use soft fail, skip named checks or suppress one accepted risk.

## Use cases

1. **Check Terraform before apply.** Fix public storage, weak encryption or open network rules while the change is still a file.
2. **Guard Kubernetes manifests.** Check Kubernetes and Helm files for containers with too much privilege.
3. **Review CloudFormation templates.** Scan CloudFormation and SAM templates against AWS cloud standards.
4. **Gate pull requests.** Run Checkov in the build pipeline so new serious findings fail the job.
5. **Teach safe cloud habits.** A junior engineer reads the guide link for a failed check and learns why the setting matters.
6. **Enforce company rules.** Write custom policies for tagging, regions or services the company does not allow.
7. **Scan Dockerfiles and workflows.** Check build files as part of the same review as cloud files.
8. **Prepare for an audit.** Export structured results as evidence that files were checked against written policies.

## Best for

1. **DevOps and platform teams.** They own the files that create cloud resources, so early feedback saves later fixes.
2. **Cloud security teams.** They can turn standards into policies and run the same checks across repositories.
3. **Small teams with cloud code.** It is free, runs locally and needs no account for a basic scan.
4. **Teams that want readable rules.** Policies can be reviewed, so a failed build can be explained.

## How to use Checkov

1. **Install it.** Use pip install checkov, brew install checkov on macOS or Linux, or the bridgecrew/checkov Docker image. Check current Python requirements in the official docs.
2. **Start small.** Pick one repository or service. A first scan of a large estate can produce a list that is hard to sort.
3. **Run a scan.** Use the directory option with the path to your code, or the file option for one file.
4. **Fix by risk.** Deal with public access, exposed secrets and missing encryption first.
5. **Add it to the pipeline.** Run the same command in your build system. Use soft fail while the backlog is large, then hard fail for new serious findings.

## How to get the best results

1. **Fix code before suppressing.** A suppression should carry a clear reason. Silent skips hide real problems.
2. **Scan plan files with care.** A Terraform plan can show values plain files do not. Plan files may contain secrets, so scan them in a secure pipeline.
3. **Keep custom policies small.** Test each rule on a good example and a bad example.
4. **Use structured output.** SARIF, JSON or JUnit XML lets other tools track findings over time.
5. **Update on a schedule.** Pin a version for stable builds, then upgrade in a planned change and review new findings.

## Prompts to try

Checkov has no chat box. These prompts are for an AI assistant helping you read a report. Never paste secrets or private keys.

1. **Explain a finding.** "Explain this Checkov finding in plain English. Say what could go wrong and what setting I should check first: [paste finding]."
2. **Draft a fix.** "Here is a Terraform resource and a Checkov failure. Show a safer version and explain each changed line: [paste code and finding]."
3. **Sort a report.** "Group these Checkov failures by theme. Put public access and secrets first. Give a fix order for one afternoon: [paste summary]."
4. **Brief a custom policy.** "Describe a Checkov policy that requires versioning and encryption on every storage bucket. List pass and fail test cases."

## Pros and cons

**Pros:** free and open source, wide file support, a large policy set, custom policies, and a good fit for local work and pipelines. Graph based checks can catch problems a single file check would miss.

**Cons:** it is not an AI tool and will not review your whole system like a person. A first scan can be noisy, and some findings need human judgement. It checks files before deployment and does not watch live resources by itself. Managed platform features sit in the separate Prisma Cloud product.

## Pricing

Checkov itself is free. You can install the open source tool and run it on your own machine or pipeline without paying for the scanner.

Prisma Cloud Application Security is the related commercial platform. No public starting price for it was verified on the official pages checked on 12 December 2026, so no paid starting price is listed here. Ask Prisma Cloud for current pricing if you need the platform.

## Responsible use

Treat results as evidence, not proof of safety. A clean scan means checked files passed checked policies. It does not prove a live account is safe, because settings can change outside code.

Reports and plan files can contain resource names, network details and secret values. Store them as sensitive records. If a real secret is found in code, rotate it. Deleting the line is not enough, because it may remain in version history. Do not suppress findings just to make a pipeline green. Record who accepted the risk and why.

## Checkov vs alternatives

**Semgrep** is best known for scanning application code with written rules. Checkov focuses on infrastructure files and cloud configuration. Many teams use both.

**Snyk** is a broader commercial platform for code, dependencies, containers and infrastructure. Checkov is a free scanner with a narrower job that a team controls itself.

**Trivy** is a free scanner known for container images, packages and vulnerabilities, and it also checks configuration. Checkov is deeper in infrastructure policy checks. Image focused teams may start with Trivy. Terraform and Kubernetes teams may start with Checkov.

### Compare at a glance

| Feature | Checkov | Semgrep | Snyk | Trivy |
| --- | --- | --- | --- | --- |
| Main focus | Infrastructure as code | Application code rules | Broad security platform | Images, packages, configuration |
| Free option | Yes, open source | Yes | Yes, with paid plans | Yes, open source |
| Custom rules | Python and YAML | Written rules | Platform policies | Policy support |
| Best first use | Terraform and Kubernetes | Code review rules | One vendor platform | Container scans |
| AI chat | No | No | No | No |

## Watch

No video is listed because no current official video was verified for this page. Start with the official documentation at https://www.checkov.io/ and run a small scan on a test folder.

## Frequently asked questions

### Is Checkov free?

Yes. Checkov is free and open source. You can install it with pip, Homebrew or Docker and run scans on your own machine or in your build pipeline.

### What does Checkov scan?

It scans infrastructure as code files such as Terraform, CloudFormation, Kubernetes, Helm, Bicep, ARM templates, Serverless files and Dockerfiles. It can also scan some workflow files.

### Does Checkov use AI?

No. The open source tool uses written policies and graph based checks. It is a rule based scanner, not an AI chatbot and not a model that learns from your code.

### Who maintains Checkov?

Prisma Cloud maintains Checkov. Checkov also powers Prisma Cloud Application Security, which is a separate commercial platform.

### How do I install Checkov?

The common routes are pip install checkov, brew install checkov on macOS or Linux, or the bridgecrew/checkov Docker image. Check the official docs for current requirements.

### Can Checkov run in a build pipeline?

Yes. Teams run it locally, in pre commit checks and in build pipelines. It can return a failing exit code, and it can also use soft fail settings while a team fixes old findings.

### Can I write my own Checkov policies?

Yes. You can write custom policies in Python for attribute checks. You can write YAML policies for attribute checks and for checks about how resources connect to each other.

### Does Checkov find secrets?

Yes. The official feature list says it identifies secrets with regular expressions, keywords and entropy based detection. It can also detect some AWS credentials in certain places.

### What output formats does Checkov support?

The official feature list includes command line output, CycloneDX, JSON, JUnit XML, CSV, SARIF and GitHub markdown. Results can link to remediation guides.

### Is Checkov enough on its own for cloud security?

No. It checks code and configuration before deployment. It does not watch running cloud resources by itself, and it cannot prove that a live system is safe.

## Source

Facts checked on 12 December 2026 against the official Checkov site at https://www.checkov.io/ and the official project page at https://pypi.org/project/checkov/ . No public starting price for the separate Prisma Cloud platform was verified, so no paid price is stated.
