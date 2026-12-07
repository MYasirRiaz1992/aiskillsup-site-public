---
id: TLS-1447
title: JWT Encoder
slug: jwt-encoder
description: "Build a JSON Web Token in your browser, free and private. Enter a header and a payload, add a secret, and get a signed token."
category: web-development-tools
topics: [jwt encoder, json web token, create jwt, developer tools, authentication]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: jwt-encoder
faq:
  - q: "What is a JWT?"
    a: "A JWT, or JSON Web Token, is a compact token with three parts joined by dots: a header, a payload and a signature."
  - q: "What do I put in the header?"
    a: "The header is a small JSON object, usually with alg set to HS256 and typ set to JWT."
  - q: "What do I put in the payload?"
    a: "The payload is a JSON object with the claims, such as the user id, the name and the time the token was made."
  - q: "Is my secret sent to a server?"
    a: "No. The secret never leaves the browser. The signature is computed in your browser with HMAC-SHA256."
  - q: "Should I use this token in a real app?"
    a: "Use it for learning and testing only. A real app should build its tokens on a server, where the secret stays safe."
---

A JWT encoder builds a JSON Web Token from a header and a payload. Developers use it to make a test token while they build a login system, or to learn how a token is put together. This tool builds the token in your browser, and your secret never leaves the browser.

## Try next

- {{link:TLS-1392}}
- {{link:TLS-0406}}

## How to use

Type the header as JSON, for example {"alg":"HS256","typ":"JWT"}. Type the payload as JSON, for example {"sub":"1234567890","name":"John Doe","iat":1516239022}. Type your secret, then press Build token and read the token under the buttons. Press Try an example to build a token from the classic header and payload, or press Clear to start again. Press Copy result to copy the token, or Download result to save it as a text file.

## The logic

A JWT has three parts joined by dots: header, payload and signature. The tool turns the header and the payload into base64url text, which is a way to write data using only safe letters, numbers, a hyphen and an underscore. Then it signs the first two parts with your secret using HMAC-SHA256, and turns the signature into base64url text too. The signature is computed in the browser with the crypto tools built into the browser, and the secret never leaves the browser. If the header or payload is not valid JSON, the tool says so in plain words.

## Worked example

Use the header {"alg":"HS256","typ":"JWT"} and the payload {"sub":"1234567890","name":"John Doe","iat":1516239022}. The tool builds the first two parts as eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9 and eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ. With the secret your-256-bit-secret, the third part is the HMAC-SHA256 signature of those two parts, and the full token has three parts joined by dots.

## What the result means

The result is a complete JWT with three parts joined by dots. The first part is your header, the second part is your payload, and the third part is the signature made with your secret. A server that knows the secret can check the signature and trust the claims inside the token. Keep your secret safe, and use tokens built here for learning and testing only.
