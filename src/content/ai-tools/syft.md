---
id: AIT-1022
title: Syft
slug: syft
description: "Syft is a free open source tool from Anchore that creates a software bill of materials for container images, folders and archives from the command line."
category: ai-security-tools
subcategory: Software Supply Chain Security
topics: [sbom, software supply chain security, container security, devsecops]
entities: [syft, anchore, grype]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Syft free?
    a: "Yes. Syft is free open source software under the Apache License 2.0, sponsored by Anchore, with no paid tier for the tool itself."
  - q: What does Syft do?
    a: Syft scans container images, folders, filesystems and archives, lists the packages it finds, and writes that list as a software bill of materials.
  - q: What is an SBOM?
    a: An SBOM is a software bill of materials. It is a structured list of the packages and versions inside a piece of software.
  - q: Does Syft use AI?
    a: No. Syft reads package records and files on disk. It has no AI features and makes no model calls.
  - q: Which SBOM formats does Syft write?
    a: "Syft writes CycloneDX, SPDX and its own Syft JSON format, and it can convert between SBOM formats."
  - q: Does Syft find vulnerabilities?
    a: No. Syft lists packages. A scanner such as Grype reads that list and matches packages against known vulnerabilities.
  - q: How do I install Syft?
    a: "Use the install script from Anchore, or Homebrew, Docker, Scoop, Chocolatey or Nix, as listed in the official installation docs."
  - q: Which operating systems does Syft run on?
    a: Linux, macOS and Windows. Syft is a command line tool and also a Go library for developers.
  - q: Can Syft run in a CI pipeline?
    a: Yes. Syft is a single command line program, so it fits build pipelines that need an SBOM for each release.
  - q: What is the difference between Syft and Grype?
    a: Syft creates the package list. Grype reads the list, or scans an image itself, and reports known vulnerabilities in those packages.
vendor: Anchore
officialUrl: https://github.com/anchore/syft
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [trivy, grype, socket-dev]
kind: tool
---

## Summary

Syft is a free open source tool from Anchore that creates a software bill of materials, also called an SBOM. Point it at a container image, a folder or an archive and it lists the packages inside, with their versions. Save that list in standard formats such as CycloneDX and SPDX, then hand it to a scanner, an auditor or a customer. Syft is not AI. It reads package records in a plain, repeatable way on your own machine or in your pipeline.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Creates a software bill of materials for container images, filesystems and archives |
| Vendor | Anchore sponsors development |
| Licence | Apache License 2.0, free open source software |
| Free plan | Yes, the full tool is free |
| Paid plans | No paid Syft tier. Anchore offers commercial support by contact |
| AI features | None. Syft reads package records and files, with no model calls |
| Output formats | CycloneDX, SPDX, Syft JSON and more, with conversion between formats |
| Platforms | Linux, macOS and Windows, command line and Go library |
| Official site | https://github.com/anchore/syft |

## What is Syft?

Syft is a command line tool and a Go library for generating a software bill of materials. An SBOM is an inventory. It records which packages sit inside a container image or a project folder, and which version of each package is present. When a flaw is announced in a common library, the first question is simple. Do we ship that library, and where? An SBOM lets you answer in minutes.

Syft does the listing work. It opens the image, filesystem or archive you give it, looks for package evidence, and builds the inventory. It supports dozens of packaging ecosystems, including Alpine, Debian, RPM, Go, Python, Java, JavaScript, Ruby, Rust, PHP and .NET. It also supports OCI, Docker and Singularity image formats. The result can be a table on screen or a file other tools can read.

Syft does not judge risk on its own. It does not tell you which packages have known flaws. That is the job of a scanner such as Grype, which Anchore also makes. The two tools are designed to work together. Syft writes the SBOM once, and Grype checks it against vulnerability data. You can also keep the SBOM as a release record or share it with customers.

Syft is not an AI tool. There is no model, no chat and no generated advice. Its value is accuracy and repeatability, which is what you want from a record other people will rely on.

## Features

1. **SBOM generation for many targets.** Syft creates SBOMs for container images, filesystems and archives.
2. **Wide ecosystem support.** It recognises packages from dozens of ecosystems, from Alpine and Debian system packages to Go, Python, Java, JavaScript, Ruby, Rust, PHP and .NET libraries.
3. **Standard output formats.** Syft writes CycloneDX, SPDX and its own Syft JSON format, among others, so other tools can read your SBOM.
4. **Format conversion.** Syft can convert between SBOM formats. If a customer asks for SPDX and your pipeline produces CycloneDX, you can convert the file instead of scanning again.
5. **Signed attestations.** Syft can create signed SBOM attestations using the in-toto specification. That helps prove which SBOM belongs to which release.
6. **Library and pipeline use.** Syft is a command line tool and a Go library, so teams can run it in pipelines or embed it in Go programs.

## Use cases

1. **Answer flaw questions fast.** When a library flaw makes the news, search your saved SBOMs to see which products contain that library and version.
2. **Feed a vulnerability scanner.** Generate an SBOM with Syft and pass it to Grype for a check against known vulnerabilities.
3. **Meet customer requests.** Many buyers now ask suppliers for an SBOM. Syft produces one in a standard format you can send as a file.
4. **Record each release.** Save an SBOM with every build so you can prove later exactly what shipped in that version.
5. **Support licence reviews.** The package list gives legal and compliance teams a clear starting point for checking open source licences.
6. **Compare two images.** Generate SBOMs for an old and a new image and compare the package lists to see what changed.
7. **Audit a folder or archive.** Scan a project directory or a release archive when you do not have a container image to inspect.
8. **Check a base image.** Before you build on a public base image, list its packages so you know what you are adding to your product.

## Best for

1. **DevOps and platform teams** that ship container images and need an SBOM in every build without a paid platform.
2. **Security teams** that want a package inventory they can scan, search and keep as evidence.
3. **Open source maintainers** who want to publish an SBOM with each release for their users.
4. **Small teams and solo developers** who need a free, local tool with no account and no dashboard to manage.

## How to use Syft

1. **Install Syft.** The official docs give a quick install script: `curl -sSfL https://get.anchore.io/syft | sudo sh -s -- -b /usr/local/bin`. Homebrew, Docker, Scoop, Chocolatey and Nix are also listed in the installation docs.
2. **List packages in an image.** Run `syft alpine:latest` and Syft prints a table of the packages it finds in that container image.
3. **List packages in a folder.** Run `syft ./my-project` to scan a directory instead of an image. The same command shape works for both.
4. **Save an SBOM file.** Add an output format, for example `syft <image> -o cyclonedx-json` to print CycloneDX, or write files with `syft <image> -o spdx-json=./spdx.json -o cyclonedx-json=./cdx.json`.
5. **Use the SBOM.** Keep the file with your release records, send it to a customer, or pass it to Grype to check the listed packages for known vulnerabilities.

## How to get the best results

1. **Scan the exact artifact you ship.** An SBOM of your source folder and an SBOM of your final image can differ. For release records, scan the image or archive that customers receive.
2. **Pick the format your audience needs.** CycloneDX and SPDX are both widely read. Ask the receiving team which one they use, and use conversion when you need the other.
3. **Generate the SBOM in the pipeline.** Run Syft on every build rather than by hand. A habit in the pipeline beats a scramble during an incident.
4. **Keep old SBOMs.** Store the SBOM beside each release. When a flaw appears months later, the saved file tells you whether that release was affected.
5. **Pair listing with scanning.** Syft alone does not report flaws. Run Grype or another scanner on the SBOM so the inventory turns into action.

## Prompts to try

Syft has no chat box, so use these prompts with your usual AI assistant to plan and explain your Syft work.

1. "Explain what an SBOM is to a [audience] in plain words, and why our team should generate one for [product] with Syft."
2. "Write a short runbook for adding Syft to our [CI system] pipeline so every build of [image name] saves a CycloneDX SBOM file."
3. "Here is a package list from Syft for [image name]. Group the packages by ecosystem and flag any that look old or unusual: [paste list]."
4. "Draft an email to [customer] that sends our SBOM for [product and version] and explains the format and how often we update it."

## Pros and cons

**Pros:** Syft is fully free and open source under the Apache License 2.0, with no account and no paid tier. It covers images, filesystems and archives in one command and recognises packages from dozens of ecosystems. CycloneDX, SPDX and Syft JSON output keeps you free of lock in, and it pairs directly with Grype.

**Cons:** Syft only lists packages. It does not report vulnerabilities or risk, so you need another tool for those answers. There is no graphical interface or hosted dashboard, so storing many SBOMs is your own job. Software copied in by hand with no records can be missed.

## Pricing

Syft is free open source software under the Apache License 2.0, sponsored by Anchore, with no paid tier for the tool itself. You can use it in commercial pipelines at no cost. Anchore offers commercial support for Syft and Grype by contact, with no public price listed. Check the official site for current support details.

## Responsible use

An SBOM is a map of your software, and maps can help attackers as well as defenders. Share SBOM files with customers and auditors who need them, but think before you publish one for a private product. Also remember what an SBOM cannot do. It lists what Syft could find, so a clean looking list is not proof that an image is safe. Keep scanning, update packages, and regenerate the SBOM after each change.

## Syft vs alternatives

Trivy is a free open source scanner that also generates SBOMs. Its strength is breadth, since it checks images and filesystems for vulnerabilities, configuration problems and secrets as well. If you want one program that lists packages and judges risk, Trivy is a strong option. Syft is narrower and deeper on the inventory step, and pairs with Grype for risk. Check the official site for current Trivy details.

Grype is the closest relative, since Anchore makes both tools. Syft creates the package list and writes the SBOM. Grype matches packages against known vulnerabilities and reports severity and fixes. They are partners more than rivals. If you only need flaw reports and no SBOM record, Grype alone can scan an image directly. Check the official site for current Grype details.

Socket, listed here as Socket.dev, focuses on the packages your project depends on and watches for risky behaviour in open source dependencies, with alerts inside developer workflows. That suits teams worried about compromised packages entering through their dependency tree. Syft answers a plainer question: what is inside this image or folder right now, in a standard file anyone can read? Check the official site for current Socket pricing, since this page does not guess rival prices.

### Compare at a glance

| Tool | Main job | Free option | SBOM output | Best fit |
|---|---|---|---|---|
| Syft | Creates a package inventory | Yes, fully free open source | CycloneDX, SPDX, Syft JSON | Release records and scanner input |
| Trivy | Scans for flaws, config issues and secrets | Yes, open source | Yes | One tool for several checks |
| Grype | Reports known vulnerabilities | Yes, fully free open source | Reads SBOMs, scans images | Flaw reports with Syft |
| Socket | Watches dependency risk | Check official site | Check official site | Dependency alerts in workflows |

## Watch: Syft in action

There is no verified video linked on this page. For a guided start, use the official getting started guide and documentation linked from https://github.com/anchore/syft and the Anchore open source docs.

## Frequently asked questions

Answers to common questions about Syft are rendered from the frontmatter of this page.

## Source

Official project page: https://github.com/anchore/syft, checked 12 December 2026. Facts on this page come from the official Syft repository and Anchore documentation.
