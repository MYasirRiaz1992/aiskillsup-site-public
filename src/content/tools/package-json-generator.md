---
id: TLS-0174
title: package.json Generator
slug: package-json-generator
description: "Build a package.json file from a name, version, scripts and dependencies you fill in. The output is real JSON, and the tool does not run or test the file."
category: web-development-tools
subcategory: ""
topics: [package.json, npm, node, config, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: package-json-generator
faq:
  - q: "What is a package.json file?"
    a: "It is the file that describes a JavaScript project: its name, version, scripts and the packages it needs. Node and npm read it when you run or install the project."
  - q: "Does this tool run or test my package.json file?"
    a: "No. It only builds the file text from the values you fill in. It does not run your project and does not check whether the packages exist. You test the file in your own project."
  - q: "How do I write a script line?"
    a: "Write one script per line, in the form name: command, like start: node index.js. The name goes before the colon and the command goes after it."
  - q: "How do I write a dependency line?"
    a: "Write one package per line, in the form name@version, like express@4.18.2. If you leave the version out, the tool writes a star, which means any version."
  - q: "Is the output real JSON?"
    a: "Yes. The tool builds the file with JSON rules, so it parses as real JSON. If a line is wrong, it shows a plain error instead of a broken file."
---

Every JavaScript project starts with a package.json file. It holds the project name, the version, the scripts you run and the packages the project needs. Writing it by hand is easy to get wrong, because one missing comma breaks the whole file. This tool builds it for you from the values you fill in, and the output parses as real JSON. It does not run or test the file.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0101}}

## How to use

Type the package name, version, description and author, pick a license, then add scripts and dependencies in the two boxes below. Write one script per line in the form name: command, like start: node index.js. Write one dependency per line in the form name@version, like express@4.18.2. The package.json text appears below as you type. Press Try an example to see a small demo project. Press Copy result to copy the file text, or Download result to save it as package.json. Press Clear to start again.

## The logic

The tool checks the name first: it must not be empty and must have no spaces. The version must look like 1.0.0, with an optional prerelease part after a dash. Each script line is split at the first colon into a name and a command, and each dependency line is split at the last @ sign into a name and a version. A line that does not fit its form gives a plain error and no file is built. The finished data is written as JSON with two space indents, so it parses as real JSON. The visual shows two bars: the number of scripts and the number of dependencies.

## Worked example

Press Try an example. The tool builds this file:

{
  "name": "my-app",
  "version": "1.0.0",
  "description": "A small demo app",
  "scripts": {
    "start": "node index.js"
  },
  "author": "Muhammad Yasir",
  "license": "MIT",
  "dependencies": {
    "express": "4.18.2"
  }
}

The name is my-app, the version is 1.0.0, the start script runs node index.js, and the project needs express version 4.18.2. The text parses as real JSON, so you can save it straight into your project folder.

## What the result means

The result is the full package.json text for your project. Save it as package.json in your project folder, then run npm install to get the dependencies. The name and version tell npm what the project is, the scripts are the commands you run with npm run, and the dependencies are the packages npm must install. If the result shows an error instead, fix the line it names and the file text will appear.
