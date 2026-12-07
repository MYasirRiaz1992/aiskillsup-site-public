---
id: NWS-0027
title: "OpenSSH Adds Quantum-Safe ML-DSA 87 Hybrid Keys"
slug: openssh-mldsa87-p384-hybrid-keys
description: "OpenSSH added composite ML-DSA 87 and ECDSA P-384 hybrid keys, its strongest quantum-safe SSH keys yet, with ssh-keygen, ssh-keyscan and ssh-add support."
category: cybersecurity-news
subcategory: ""
topics: [openssh, post-quantum-crypto, ml-dsa, ssh, cybersecurity]
entities: [openssh]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: OpenSSH
sourceUrl: https://github.com/openssh/openssh-portable/commit/fc6f265302adcbf88c5b4273e9cc9f4e5f81ab94
newsCategory: Cybersecurity News
faq:
  - q: "What is a hybrid key?"
    a: "A key that signs with two algorithms at once, so a signature is valid only when both parts verify."
  - q: "Why ML-DSA 87 and P-384?"
    a: "ML-DSA 87 is the strongest ML-DSA level and P-384 is a high-security classical curve, making this the strongest hybrid OpenSSH offers."
  - q: "When can I use these keys?"
    a: "The support landed in the development tree, so it will reach users in a future OpenSSH release, and no release version was named in the commit."
---


## Summary

OpenSSH has added support for composite ML-DSA 87 and ECDSA P-384 hybrid keys, its strongest quantum-safe SSH keys yet. A hybrid key signs with both a post-quantum algorithm and a classical one, so a signature is valid only when both parts verify. The change landed in the development tree on 5 December 2026, committed by Damien Miller.
## Key facts

| Item | Detail |
|---|---|
| What | Composite ML-DSA 87 / ECDSA P-384 hybrid keys in OpenSSH |
| Key type | mldsa87-p384, with mldsa87-p384-cert certificates |
| Committed | 5 Dec 2026 by Damien Miller |
| Generate | ssh-keygen -t mldsa87-p384 |
| Default host key | ssh_host_mldsa87_p384_key |
| Default user key | id_mldsa87_p384 |
| Tools updated | ssh-keygen, ssh-keyscan, ssh-add |
| Earlier hybrid | ML-DSA 44 / Ed25519 (mldsa44-ed25519) |
## What happened

OpenSSH now supports a second hybrid key type. ML-DSA 87 is the NIST post-quantum signature at its highest security level, and ECDSA P-384 is a classical elliptic-curve signature. A composite key pairs the two, so a signature counts only when both parts verify. If one scheme breaks, the other still holds.

The commit wires the new key type through the codebase: a new implementation file, key type constants for the key and its certificate form, and support in the familiar tools. ssh-keygen accepts `-t mldsa87-p384` and can generate the new host keys. The new host key is a default, ssh_host_mldsa87_p384_key, and the new user key is a default identity file, id_mldsa87_p384. ssh-keyscan can fetch the new host key type, and ssh-add can load it.

The ML-DSA 87 code was already in the tree but switched off; the commit turns it on and connects it to the ECDSA P-384 side. This builds on the earlier hybrid, mldsa44-ed25519, which pairs the smaller ML-DSA 44 with Ed25519.

The commit names no release version. The support landed in the development tree, so users on released versions will get it in a future release.
## What it means

Quantum computers threaten the public-key cryptography SSH relies on today, and hybrid keys are the practical bridge. An administrator can move to quantum-safe keys now without betting everything on one new algorithm, because the classical half still protects the connection if the post-quantum half has a flaw.

The timing fits a wider push. The NSA urged an immediate move to quantum-safe cryptography this same week, covered in our NWS-0017 post on 6 December 2026. OpenSSH adding its strongest hybrid key is part of that shift from planning to deployment.

For server operators, the change is mostly automatic once it ships: the new host key becomes a default, and generation, scanning and loading all understand the new type. The main work is deciding when to adopt it.

> **Note:** This support is in the development tree, not a numbered release. Most users should wait for the next OpenSSH release rather than building from source.
## Frequently asked questions

### What is a hybrid key?

A key that signs with two algorithms at once, so a signature is valid only when both parts verify.

### Why ML-DSA 87 and P-384?

ML-DSA 87 is the strongest ML-DSA level and P-384 is a high-security classical curve, making this the strongest hybrid OpenSSH offers.

### When can I use these keys?

The support landed in the development tree, so it will reach users in a future OpenSSH release, and no release version was named in the commit.

## Source

OpenSSH, "upstream: Add support for composite ML-DSA 87 / ECDSA p384", as published on [OpenSSH](https://github.com/openssh/openssh-portable/commit/fc6f265302adcbf88c5b4273e9cc9f4e5f81ab94).
