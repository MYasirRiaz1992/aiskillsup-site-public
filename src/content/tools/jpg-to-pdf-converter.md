---
id: TLS-0386
title: JPG to PDF Converter
slug: jpg-to-pdf-converter
description: Turn a JPG picture into a PDF file right in your browser. The picture is placed on one PDF page, and you can download the finished PDF, free.
category: text-and-writing-utilities
topics: [jpg, pdf, converter, image]
entities: []
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: jpg-to-pdf-converter
faq:
  - q: "How does the JPG to PDF converter work?"
    a: "Pick a JPG file and press Convert to PDF. The tool reads the picture size from the file, builds a one page PDF around the picture, and lets you download it."
  - q: "Is my picture uploaded anywhere?"
    a: "No. Your picture never leaves your browser. It is read and turned into a PDF on your own device."
  - q: "Does the tool change the quality of my picture?"
    a: "No. The picture is placed into the PDF exactly as it is, with no re-encoding, so the quality stays the same."
  - q: "How big is the PDF page?"
    a: "The PDF page is the same size as the picture in pixels, so the picture fills the whole page."
  - q: "Can I convert a PNG file with this tool?"
    a: "No, this tool takes JPG files only. For a PNG file, use the PNG to JPG converter first, then convert the JPG to a PDF."
---

A JPG picture is easy to share, but a PDF is easier to print and to attach to a form or an application. This tool turns your JPG into a one page PDF right in your browser. You pick the picture, press Convert to PDF, and download the finished PDF.

## Try next

- {{link:TLS-0275}}
- {{link:TLS-0287}}

## How to use

First, press Choose File and pick a JPG picture from your device. Your picture never leaves your browser. Then press Convert to PDF. The tool shows a preview of the picture and a line that says the PDF is ready, with the page count and the file size. Press Download result to save the PDF, or Copy result to copy the summary line. Press Clear to start again, or Try an example to test the tool with a sample picture.

## How it works

The tool reads the picture size from the SOF marker inside the JPG file, which stores the width and height in pixels. Then it builds a PDF by hand: a catalog, a page list with one page, a page the same size as the picture, and an image object that holds the JPG data with DCTDecode, which is the way a PDF stores a JPEG picture. The PDF ends with a cross reference table that lists the exact byte position of each part, so any PDF reader can open it. Nothing is uploaded at any point.

## Worked example

Take a JPG picture that is 400 pixels wide and 300 pixels tall. Pick the file and press Convert to PDF. The tool reads the size from the file, builds the PDF, and shows a preview of the picture. The result line says PDF created, 1 page, and the file size in KB, followed by Image 400 by 300. Press Download result to save the PDF file.

## What the result means

The result line tells you the PDF is ready, how many pages it has, and how big the file is. One page means the whole picture sits on a single PDF page, and the size in KB tells you how large the file is to share or print. The picture inside the PDF is the same picture you picked, at the same quality, because the tool never re-encodes it.
