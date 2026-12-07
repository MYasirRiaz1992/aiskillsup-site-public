---
id: TLS-0635
title: UTM Link Builder
slug: utm-link-builder
description: Build a tracking link with UTM parameters in your browser. Add your base URL and campaign details, and get a clean link ready to share.
category: seo-and-content-tools
topics: [utm, links, marketing, seo]
entities: []
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: utm-link-builder
faq:
  - q: "What are UTM parameters?"
    a: "UTM parameters are small labels added to a link, such as the source, medium and campaign. They tell analytics tools where a visitor came from when they click the link."
  - q: "Which UTM parameters should I fill in?"
    a: "Source, medium and campaign are the three main ones. Term and content are optional and are useful for ads and for telling two links in the same campaign apart."
  - q: "Do I need to fill in all five parameters?"
    a: "No. Fill in the ones you need and leave the rest empty. The tool only adds the parameters you filled in."
  - q: "What if my link already has a question mark in it?"
    a: "The tool checks for that. If the link already has a question mark, the UTM parameters are joined with an ampersand instead."
  - q: "Is my link sent anywhere?"
    a: "No. The link is built in your browser on your own device, and nothing you type is sent anywhere."
---

A UTM link is a normal link with extra labels that tell you where a click came from. When you share a link in an ad, an email or a social post, the labels show up in your analytics so you can see which campaign brought the visitor. This tool builds that link for you, with the labels encoded correctly.

## Try next

- {{link:TLS-0143}}
- {{link:TLS-0054}}

## How to use

First, paste your base URL, such as the page you want people to visit. Next, fill in the UTM parameters: source is where the click comes from, medium is the type of traffic, campaign is the name of your campaign, term is the search keyword for ads, and content is a label for telling two links apart. Press Build link to see the full URL in a preview card and a line that says how many UTM parameters were added. Press Copy result to copy the link, or Download result to save it as a text file. Press Try an example to test the tool with a sample link, or Clear to start again.

## How it works

The tool takes the five UTM values in a fixed order: source, medium, campaign, term and content. It leaves out any value you left empty. Each value is encoded with URL encoding, so spaces and special characters become safe codes a link can carry. Then it joins the parameters to the base URL with a question mark, or with an ampersand if the base URL already has a question mark. The preview card shows the final link wrapped across lines.

## Worked example

Set the base URL to https://example.com/page, the source to google, the medium to cpc and the campaign to spring_sale. Leave term and content empty. Press Build link. The result is https://example.com/page?utm_source=google&utm_medium=cpc&utm_campaign=spring_sale, and the text line reads 3 UTM parameters added. If the campaign name had a space, such as spring sale, the tool would encode it as spring%20sale.

## What the result means

The text line tells you how many UTM parameters were added to the link. Three parameters added means the link carries a source, a medium and a campaign label, which is enough to track a basic campaign. The preview card shows the full link exactly as it will look when you share it, so check it once before you copy it. If the link looks wrong, check the base URL and the parameter values and build it again.
