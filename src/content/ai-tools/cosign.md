---
id: AIT-1247
title: Cosign
slug: cosign
description: "Cosign is a free open source command line tool from Sigstore for signing software artifacts and verifying signatures on containers and files."
category: ai-security-tools
subcategory: Software Signing
topics: [software signing, supply chain security, containers]
entities: [cosign, sigstore]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is Cosign?"
    a: "Cosign is a command line utility from Sigstore. It signs software artifacts and verifies their signatures. Sigstore describes it as the recommended tool for signing and verifying."
  - q: "Is Cosign free?"
    a: "Yes. Cosign is free and open source. There is no paid tier for the tool itself."
  - q: "Is Cosign an AI chatbot?"
    a: "No. Cosign is not an AI chatbot and it does not answer questions in chat. It is a command line tool for signing and verifying software."
  - q: "What can Cosign sign?"
    a: "Cosign can sign blobs and containers. A blob can be a file or another software artifact. Container images should be signed by digest, not by tag."
  - q: "What is keyless signing in Cosign?"
    a: "Keyless signing lets you sign by authenticating with a Google, GitHub or Microsoft identity. You do not need to manage a long lived signing key yourself."
  - q: "What are Fulcio and Rekor?"
    a: "Fulcio is the Sigstore certificate authority. It grants a short lived certificate for keyless signing. Rekor is the transparency log that records signing events."
  - q: "What is a Cosign bundle?"
    a: "A bundle contains the signature, the certificate, a timestamp and proof that the signing event was included in the transparency log."
  - q: "Can Cosign use my own keys?"
    a: "Yes. Cosign also supports key pair signing, signing with a key management service and signing with a hardware token."
  - q: "Why sign a container by digest and not by tag?"
    a: "A tag can point to a different image later. A digest identifies one exact image. Signing by digest ties the signature to the exact artifact you checked."
  - q: "Does a Cosign signature prove software is safe?"
    a: "No. A valid signature helps prove who signed an artifact and that it has not changed since signing. It does not prove the software has no flaws."
vendor: Sigstore
officialUrl: https://docs.sigstore.dev/quickstart/quickstart-cosign/
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [snyk, trivy, semgrep]
kind: tool
---

## Summary

Cosign is a command line utility from Sigstore for signing software artifacts and verifying signatures. It is the recommended Sigstore tool for this work. You can sign and verify blobs and containers. The best known path is keyless signing, where you authenticate with a Google, GitHub or Microsoft identity instead of managing a long lived key. Cosign also supports key pair signing, key management services and hardware tokens. It is free and open source, with no paid tier. Cosign is not an AI chatbot. It does not hold a conversation or write text for you. It is a security tool that runs in a terminal or in a build pipeline.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Signs software artifacts and verifies signatures |
| Vendor | Sigstore |
| Signs | Blobs and containers |
| Keyless signing | Authenticate with a Google, GitHub or Microsoft identity |
| Certificate authority | Fulcio grants a short lived certificate |
| Transparency log | Rekor records signing events |
| Bundle | Signature, certificate, timestamp and proof of log inclusion |
| Other signing options | Key pair, key management service and hardware token |
| Price | Free and open source, no paid tier |
| Official site | https://docs.sigstore.dev/quickstart/quickstart-cosign/ |
| Facts checked on | 12 December 2026 |

## What is Cosign?

Cosign answers a simple question. Did this artifact really come from the signer it claims, and has it changed since signing? A signature lets other people check both points before they run or deploy it.

The tool is part of Sigstore. In the keyless flow, you authenticate with a Google, GitHub or Microsoft identity. Fulcio, the Sigstore certificate authority, then grants a short lived certificate tied to that identity. Cosign uses that certificate to sign the artifact. The signing event is recorded in Rekor, the Sigstore transparency log. A bundle can hold the signature, the certificate, a timestamp and proof that the event was included in the log. A verifier can check the bundle later, even after the short lived certificate has expired, because the timestamp and log proof show when signing happened.

Keyless signing is only one option. Cosign can also sign with a key pair, a key in a key management service, or a hardware token. The right choice depends on how your team protects keys.

Cosign signs blobs and containers. A blob is a file or another artifact treated as a block of data. For containers, sign the image by digest and not by tag. A tag is a label that can move to a new image. A digest names one exact image, so the signature stays tied to the artifact you meant to sign.

A valid signature is not a safety certificate. It supports trust in origin and integrity. It does not scan code, find flaws or judge whether the software should be trusted. Teams still need code review, testing and vulnerability checks beside signing.

## Features

1. **Artifact signing.** Sign blobs and containers so users and deployment systems can check origin and integrity before use.
2. **Signature verification.** Verify signatures on artifacts you receive, using the bundle and the identity or key you expect.
3. **Keyless signing.** Authenticate with a Google, GitHub or Microsoft identity and sign without managing a long lived key.
4. **Fulcio certificates.** Fulcio grants a short lived certificate for the keyless flow, tied to the identity that signed.
5. **Rekor transparency log.** Signing events are recorded in Rekor, and the bundle carries proof of inclusion in the log.
6. **Flexible key options.** Use a key pair, a key management service or a hardware token when keyless signing does not fit your rules.

## Use cases

1. **Publishing a container image.** A team signs the image by digest after the build, so users can verify the exact image before they pull it.
2. **Releasing a software file.** A maintainer signs a release file as a blob and shares the bundle with the download.
3. **Checking a download.** A user verifies a file before running it and stops if the signature or the expected identity does not match.
4. **Guarding a deployment.** A platform team checks signatures in the deployment path and blocks images with no valid signature.
5. **Signing in automation.** A build pipeline signs each release as part of the normal build, with no manual step for a developer to forget.
6. **Meeting a customer requirement.** A vendor signs artifacts because a customer asks for proof of origin in the software supply chain.
7. **Tracing a release.** The Rekor log entry and timestamp help a team show when an artifact was signed and by which identity.
8. **Using an existing key setup.** An organisation that already protects keys in a key management service or on hardware tokens signs with those keys through Cosign.

## Best for

1. **Teams that publish containers.** Signing by digest gives users a clear way to verify the exact image they deploy.
2. **Open source maintainers.** Keyless signing with a GitHub identity fits public releases without the burden of guarding a long lived key.
3. **Platform and security teams.** Verification can sit in the deployment path, where unsigned or changed artifacts can be blocked.
4. **Organisations with strict key rules.** Key pair, key management service and hardware token options fit teams that must control their own keys.

## How to use Cosign

1. **Install Cosign and open the official quickstart.** Follow the Sigstore guide at the official site so your first commands match the current version.
2. **Choose how you will sign.** Pick keyless signing with a Google, GitHub or Microsoft identity, or choose a key pair, a key management service or a hardware token.
3. **Sign the artifact.** Sign a blob file, or sign a container image by its digest. Never rely on a tag alone, because a tag can move.
4. **Keep the bundle with the artifact.** Store or publish the bundle so verifiers get the signature, certificate, timestamp and proof of log inclusion together.
5. **Verify before use.** Check the signature and confirm the signer identity or key is the one you expect. Treat a failed check as a stop sign, not a warning to ignore.

## How to get the best results

1. **Sign by digest.** For containers, always sign and verify the digest. A tag tells you a name. A digest tells you the exact image.
2. **Verify the identity, not only the signature.** A valid signature from the wrong identity is not the trust you wanted. Check who signed.
3. **Put verification in the path.** Check signatures in automation before deployment. A manual check that people can skip will be skipped one day.
4. **Protect the signing identity.** Keyless signing ties trust to your Google, GitHub or Microsoft account. Guard that account with strong sign in controls.
5. **Pair signing with other checks.** Signing proves origin and integrity. Keep testing, code review and vulnerability scanning in place beside it.

## Prompts to try

Cosign is not an AI chatbot, so these are planning prompts. Use them with an AI assistant or in a team discussion to plan your signing setup. Replace the bracketed parts with your own details.

1. **Plan a rollout.** "We publish [type of artifact] from [build system]. Make a step by step plan to sign releases with Cosign and verify them before deployment." Good for a first signing project.
2. **Choose a signing method.** "Compare keyless signing, key pair signing, a key management service and a hardware token for a team of [size] with [rules]. List the trade offs." Good for a design decision.
3. **Write a verification policy.** "Draft a short policy that says which signer identities we accept for [artifact], what happens when verification fails and who can grant an exception." Good for platform teams.
4. **Prepare an incident checklist.** "Our signing identity may be compromised. List the first steps to stop new signatures, check the Rekor log and tell users which artifacts to trust." Good for rehearsal before a real incident.

## Pros and cons

**Pros:** free and open source with no paid tier. Keyless signing removes the burden of guarding a long lived key. Fulcio certificates and the Rekor log give verifiers strong evidence about who signed and when. The bundle keeps the signature, certificate, timestamp and log proof together. Key pair, key management service and hardware token options cover stricter setups.

**Cons:** Cosign is a command line tool, so teams must learn the commands and wire them into their build and deployment steps. Signing alone does not make software safe. Verification only helps if people and systems actually check, and check the expected identity. Teams must still protect the accounts or keys that can sign.

## Pricing

Cosign is free and open source, with no paid tier and no monthly price. Your costs are setup time, plus any key management service or hardware tokens you choose to use. Facts checked on 12 December 2026.

## Responsible use

Only sign artifacts you built or have the right to sign. Signing someone else's work under your identity misleads every verifier who trusts you. Protect the account, key pair or hardware token that can sign in your name. When verification fails, stop and investigate. Tell users plainly what a signature does and does not prove.

## Cosign vs alternatives

**Snyk** focuses on finding and fixing security problems in code, dependencies and containers. Cosign focuses on signing artifacts and verifying signatures. A team can scan with Snyk and sign the checked release with Cosign. The two tools answer different questions.

**Trivy** is known for scanning containers and other targets for known flaws and misconfigurations. Cosign does not scan. It proves origin and integrity. Scanning before signing and verifying before deployment work well together.

**Semgrep** checks source code against rules to find bugs and security patterns. Cosign works later in the chain, on the built artifact. Semgrep helps you trust the code you wrote. Cosign helps users trust the artifact you shipped.

### Compare at a glance

| Feature | Cosign | Snyk | Trivy | Semgrep |
| --- | --- | --- | --- | --- |
| Main job | Sign artifacts and verify signatures | Find and fix security problems | Scan containers and targets for flaws | Check source code against rules |
| Signs containers | Yes, by digest | No, scanning is the focus | No, scanning is the focus | No, code checking is the focus |
| Keyless signing | Yes, with Google, GitHub or Microsoft identity | Not applicable | Not applicable | Not applicable |
| Transparency log | Yes, Rekor | Not applicable | Not applicable | Not applicable |
| Price | Free and open source, no paid tier | Check official site | Check official site | Check official site |
| Best for | Proof of origin and integrity | Dependency and code security | Container scanning | Code rules and bug patterns |

Rival prices change, so check the official site before you pay.

## Watch

No verified video is listed for Cosign on this page. Use the official Sigstore quickstart linked in the source below for current commands and examples.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what Cosign is, the free price, keyless signing, Fulcio, Rekor, bundles, key options, signing by digest and what a signature proves.

## Source

Facts checked on 12 December 2026 against the official Sigstore Cosign quickstart: https://docs.sigstore.dev/quickstart/quickstart-cosign/
