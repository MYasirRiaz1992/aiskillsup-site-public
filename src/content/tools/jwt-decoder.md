---
id: TLS-1446
title: JWT Decoder
slug: jwt-decoder
description: "Decode a JSON Web Token in your browser, free and private. Read its header and payload, with no sign up and no server involved."
category: web-development-tools
topics: [jwt decoder, json web token, decode jwt, developer tools, authentication]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: jwt-decoder
faq:
  - q: "What is a JWT?"
    a: "A JWT, or JSON Web Token, is a compact token with three parts joined by dots: a header, a payload and a signature."
  - q: "What does the header tell me?"
    a: "The header tells you the signing method, such as HS256, and the token type, which is usually JWT."
  - q: "What does the payload tell me?"
    a: "The payload holds the claims, such as the user id, the name and the time the token was made."
  - q: "Does decoding a token check that it is real?"
    a: "No. Decoding does NOT verify the signature, it only reads the token. A changed token can still decode, so always check the signature on your server."
  - q: "Is my token sent to a server?"
    a: "No. The token is decoded in your browser only and is never sent anywhere."
---

A JWT decoder reads a JSON Web Token and shows what is inside it. Developers use it to check a token while they build a login system or fix a bug. This tool decodes the token in your browser, so the token never leaves your computer.

## Try next

- {{link:TLS-1392}}
- {{link:TLS-1390}}

## How to use

Paste your token in the box. Press Decode token and read the header and payload under the buttons. Press Try an example to decode the classic example token, or press Clear to start again. Press Copy result to copy the decoded parts, or Download result to save them as a text file.

## The logic

A JWT has three parts joined by dots: header, payload and signature. The first two parts are base64url text, which is a way to write data using only safe letters, numbers, a hyphen and an underscore. The tool changes each part back to plain text and reads it as JSON. The signature is shown as it is, because decoding does NOT verify the signature, it only reads the token. If the token has the wrong shape or the first two parts are not valid JSON, the tool says so in plain words.

## Worked example

Paste the token eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c and press Decode token. The header is {"alg":"HS256","typ":"JWT"} and the payload is {"sub":"1234567890","name":"John Doe","iat":1516239022}. The header says the token uses HS256, and the payload says the user id is 1234567890 and the name is John Doe.

## What the result means

The result shows the header and the payload of your token in plain JSON. The header tells you how the token was signed, and the payload tells you the claims inside it, such as who the token is for and when it was made. The result does not say the token is real, because decoding does NOT verify the signature. Only your server can check the signature with the secret.
