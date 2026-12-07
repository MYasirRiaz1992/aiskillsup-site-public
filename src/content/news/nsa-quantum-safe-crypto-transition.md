---
id: NWS-0017
title: "NSA Urges Immediate Move to Quantum Safe Crypto"
slug: nsa-quantum-safe-crypto-transition
description: "The NSA told national security system owners on 2 December 2026 to speed up the move to quantum-safe cryptography after AI labs disclosed findings."
category: cybersecurity-news
subcategory: ""
topics: [post-quantum-cryptography, nsa, quantum-safe-crypto, encryption, national-security-systems]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: Ars Technica
sourceUrl: https://arstechnica.com/security/2026/12/nsa-advises-immediate-transition-to-quantum-safe-crypto-what-you-should-know/
newsCategory: Cybersecurity News
faq:
  - q: "Is my encryption broken now?"
    a: "No. The agencies judged the recent advances pose no immediate and widespread threat to the cryptography in use."
  - q: "What is post-quantum cryptography?"
    a: "Cryptography built to resist quantum computer attacks, such as NIST standards ML-KEM for key exchange and ML-DSA for signatures."
  - q: "What should I do?"
    a: "If you run systems, inventory your cryptography and move services to TLS 1.3. On your own devices, nothing needs to change today."
---

## Summary

On 2 December 2026, the US National Security Agency told the owners, operators and vendors of national security systems to speed up the move to post-quantum cryptography at once. The warning follows new findings about current encryption disclosed by frontier AI companies, though the agencies say there is no immediate and widespread threat.

## Key facts

| Item | Detail |
|---|---|
| What | NSA advisory urging an immediate move to post-quantum cryptography |
| When | 2 December 2026 |
| Who it covers | National security system owners, operators, vendors |
| Advisory | "Immediate Actions to Push Toward Post-Quantum", PP-26-4956 |
| Standard | CNSA 2.0: ML-KEM-1024 and ML-DSA-87 |
| Next deadline | New purchases must support quantum-safe crypto from 1 January 2027 |

## What happened

On 2 December 2026 the NSA published a press release and a seven page advisory, "Immediate Actions to Push Toward Post-Quantum", numbered PP-26-4956. It told national security system owners, operators and vendors to "immediately accelerate the transition to post-quantum cryptography (PQC)", in six actions ordered by quickest wins first.

The trigger was a disclosure, not a breach. The NSA said frontier SI companies, meaning superintelligence companies, had disclosed recent discoveries affecting some cryptographic systems now in use, without naming the companies, discoveries or algorithms. A joint statement the same day from the White House Office of the National Cyber Director, the NSA and CISA judged the advances "do not present an immediate and widespread threat" to the cryptography in use. The context is the recent OpenAI and Anthropic crypto findings, in a separate post.

First, inventory every system using TLS, IPsec, SSH, certificates, code signing, Wi-Fi or identity credentials. Next, move TLS services to TLS 1.3 with approved profiles and post-quantum settings where available. Then stand up post-quantum certificate authorities, reissue certificates, re-sign software and firmware, and apply updates switching on post-quantum support. Last, contain systems that cannot be upgraded and detect weak cryptography. No new deadline was set, but new purchases must support quantum-resistant algorithms from 1 January 2027, and all systems must be quantum-resistant by 2035. The NSA also warned adversaries already collect encrypted traffic to read later, a practice known as harvest now, decrypt later.

## What it means

For readers outside government, this is a timetable warning, not an emergency. Your bank logins, messages and shopping are not suddenly readable. The risk is to data that must stay secret for years: anything encrypted today could be stored and opened later, so systems guarding long lived secrets should move first.

The practical steps are the same for any organisation: find where cryptography is used, move web services to TLS 1.3, and ask vendors when post-quantum support arrives. CNSA 2.0 names ML-KEM-1024 and ML-DSA-87, both already NIST standards, so vendors have a fixed target.

> **Note:** The NSA named no affected algorithm and set no new deadline. Treat any claim that a specific system is broken as unconfirmed unless the agency or company involved says so.

## Frequently asked questions

### Is my encryption broken now?

No. The agencies judged the recent advances pose no immediate and widespread threat to the cryptography in use.

### What is post-quantum cryptography?

Cryptography built to resist quantum computer attacks, such as NIST standards ML-KEM for key exchange and ML-DSA for signatures.

### What should I do?

If you run systems, inventory your cryptography and move services to TLS 1.3. On your own devices, nothing needs to change today.

## Source

Ars Technica, NSA advisory report, December 2026, as published on [Ars Technica](https://arstechnica.com/security/2026/12/nsa-advises-immediate-transition-to-quantum-safe-crypto-what-you-should-know/).
