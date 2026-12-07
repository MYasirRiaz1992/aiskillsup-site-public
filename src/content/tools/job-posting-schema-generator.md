---
id: TLS-0079
title: Job Posting Schema Generator
slug: job-posting-schema-generator
description: Build valid JobPosting JSON-LD for a job advert in your browser. Fill in the title, company, city, job type and salary, then copy the ready to paste code.
category: seo-and-content-tools
subcategory: ""
topics: [seo, schema, job, json-ld, structured data]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: job-posting-schema-generator
faq:
  - q: "What is JobPosting schema?"
    a: "JobPosting schema is a small block of JSON-LD code that tells search engines about a job. It names the title, description, company, city, job type and salary in a form search engines can read."
  - q: "Do I have to give a salary?"
    a: "No. The salary is optional. If you leave it blank, the tool leaves the salary block out of the code and the rest of the job details stay complete."
  - q: "What salary currency should I use?"
    a: "Type the three letter code for the currency, such as PKR, USD or GBP. If you give a salary but leave the currency blank, the tool uses USD."
  - q: "Does the tool check my live page?"
    a: "No. The tool builds JSON-LD from the fields you fill in. It does not check a live page, and it does not read any page on your site."
  - q: "Does the tool save or send my job details?"
    a: "No. The JSON-LD is built in your browser only, and your text never leaves your device."
---

A job advert with plain text alone leaves search engines guessing about the role, the company and the pay. JobPosting schema turns those same details into structured data, so search engines can read each part of it clearly. This tool builds that JSON-LD code for you from the fields you fill in. The JSON-LD is the output. The tool does not check a live page.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Fill in the job title, a short description, the company name, the location city, the employment type, the salary amount, the salary currency and the date posted. The salary is optional. The JSON-LD updates with every keystroke, so there is no button to press. The result tells you how many fields you filled in and how many lines the output has. Press Clear form to empty all the fields and start again. Press Copy result to copy the full JSON-LD, which you can paste into your page. Press Download result to save the code as a JSON file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool builds a plain object with the context set to schema.org and the type set to JobPosting. The hiringOrganization block names the company as an Organization. The jobLocation block is a Place with the city stored as the address locality. The employment type is copied from the select box, and it falls back to Full-time when blank. When you give a salary, the tool adds a baseSalary block with the currency and the amount as a yearly value. The currency falls back to USD when you leave it blank. The date posted is added only when you fill it in. The output is written with JSON.stringify using a 2 space indent, so the code is easy to read.

## Worked example

Take a job for a Junior Web Developer. Fill in the title Junior Web Developer, the description "Build and maintain company websites using HTML, CSS and JavaScript.", the company Bright Tech, the city Karachi, the employment type Full-time, the salary amount 120000, the salary currency PKR and the date posted 2026-12-01. The tool builds JSON-LD with the @type JobPosting, a hiringOrganization named Bright Tech, a jobLocation in Karachi, an employmentType of Full-time and a baseSalary of 120000 PKR per year. All 8 fields are filled, and the output is ready to copy.

## What the result means

A ready result means the JSON-LD is complete and valid as text, and you can paste it into your page. A message that asks you to add a field means a required field is empty, so fill it in and the output will update. A message about the salary means the salary is below 0, so type 0 or more. The tool only builds the code. It does not promise that search engines will show your job in a special job listing, because that choice belongs to the search engine.
