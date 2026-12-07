---
id: TLS-0231
title: File Checksum Calculator
slug: file-checksum-calculator
description: "Pick any file and see its MD5, SHA-1 and SHA-256 checksums at once, worked out in your browser. The file never leaves your computer."
category: web-development-tools
subcategory: ""
topics: [checksum, hash, file, md5, sha]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: file-checksum-calculator
faq:
  - q: "What is a checksum?"
    a: "A checksum is a short string of letters and numbers made from a file. If even one byte of the file changes, the checksum changes too, so you can use it to check that a file is the same as the original."
  - q: "What is the difference between MD5, SHA-1 and SHA-256?"
    a: "They are three ways to make a checksum. MD5 makes a 32 character string, SHA-1 makes a 40 character string, and SHA-256 makes a 64 character string. SHA-256 is the strongest of the three, and it is the one most people trust today."
  - q: "How do I check a file I downloaded?"
    a: "Pick the file with this tool and copy the SHA-256 value. Then compare it with the checksum shown on the site you downloaded the file from. If the two match exactly, the file is the same as the original."
  - q: "Does my file leave my browser?"
    a: "No. The file is read and worked out inside your own browser. It is never sent to a server and never saved anywhere."
  - q: "What do the bars under the result show?"
    a: "They show how long each checksum is in hex characters: MD5 has 32, SHA-1 has 40, and SHA-256 has 64. A longer checksum means a bigger space of possible values."
---

A checksum is a short string made from a file, like a fingerprint for that file. This tool works out three checksums for any file you pick: MD5, SHA-1 and SHA-256. The file never leaves your browser, so it stays private.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0012}}

## How to use

Press the file button and pick any file from your computer. The tool reads the file in your browser and shows all three checksums at once. Press Try an example to see the checksums of the word hello. Press Copy result to copy the checksums, or Download result to save them as a text file. Press Clear to start again. Pressing Enter while the file box is active runs the check again, and Escape clears everything.

## The logic

The tool reads the file as bytes and runs three hash steps over those bytes. SHA-1 and SHA-256 use the built in crypto tools of the browser. MD5 uses a plain JavaScript version of the MD5 steps written in this tool, because browsers do not offer MD5 in their built in crypto tools. Each step turns the bytes into a fixed length string of hex characters: 32 for MD5, 40 for SHA-1 and 64 for SHA-256. The same file always gives the same checksums, and a different file gives different ones.

## Worked example

Press Try an example. The example uses the text hello, which is 5 bytes. The tool shows:

MD5: 5d41402abc4b2a76b9719d911017c592
SHA-1: aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d
SHA-256: 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824

You can check these values against any other checksum tool. They are the known checksums of the word hello.

## What the result means

The three lines are the checksums of your file. To check a download, compare the SHA-256 line with the checksum the download site shows. If every character matches, the file arrived whole and unchanged. If even one character is different, the file is not the same, and you should download it again. MD5 and SHA-1 are shown too because many older sites still list them, but SHA-256 is the one to trust when you have a choice.
