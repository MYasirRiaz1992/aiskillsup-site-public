---
id: AIT-1940
title: Sanity
slug: sanity
description: "Sanity is a hosted headless CMS with a code defined Studio, real time editing and GROQ queries. Free plan available, Growth from $15 per seat a month."
category: ai-coding-tools
subcategory: Headless CMS Platforms
topics: [headless-cms, content-management, developer-tools]
entities: [sanity, groq, portable-text]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
factsCheckedOn: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Sanity free?"
    a: "Yes. The Free plan allows up to 20 seats, 10,000 documents and 2 public datasets, with 100 GB of assets and 100 GB of monthly bandwidth."
  - q: "How much does Sanity Growth cost?"
    a: "Growth costs $15 per seat a month for up to 50 seats. Viewer seats are free, and usage above the included quotas is billed as you go."
  - q: "What is Sanity Studio?"
    a: "Sanity Studio is the editing interface for your content. Developers define the content model in code, and editors work in the Studio that code produces."
  - q: "What is GROQ?"
    a: "GROQ is Sanity query language for fetching content. It lets a developer ask for exactly the fields a page needs, and GraphQL is also supported."
  - q: "Are Sanity datasets private on the free plan?"
    a: "No. Free datasets are public only. Private datasets need the Growth plan or Enterprise."
  - q: "Does Sanity have AI features?"
    a: "Yes. The pricing page lists Content Agent on Free and AI Assist on Growth, with 1,000 AI credits a month on both plans."
  - q: "Can I self host Sanity?"
    a: "No. Sanity is a hosted service. The Studio is open source and built with React, but the content database runs on Sanity infrastructure."
  - q: "What are the free plan limits?"
    a: "Free includes 20 seats with 2 roles, 10,000 documents, 1 million API CDN requests and 250,000 API requests a month, plus 100 GB of assets and bandwidth."
  - q: "How is Sanity different from WordPress?"
    a: "WordPress couples content with a theme and plugins on one site. Sanity stores content on its own and sends it by API to any website or app you build."
  - q: "When do I need Sanity Enterprise?"
    a: "Enterprise adds custom seats, roles and datasets, single sign on with SAML, dedicated support and an uptime SLA. Pricing is custom."
vendor: Sanity
officialUrl: https://www.sanity.io
pricing:
  free: true
  from: 15
  currency: USD
platforms: [web]
alternatives: [directus, strapi, wordpress]
kind: tool
---

## Summary

Sanity is a hosted headless CMS. Your content lives in a hosted database, and your website or app fetches it through an API. Developers define the content model in code. Editors work in Sanity Studio, a real time editing interface built from that code. The free plan is generous for a small site. Paid Growth starts at $15 per seat a month.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Hosted headless CMS with a code defined Studio and API delivery |
| Vendor | Sanity |
| Free plan | Yes, up to 20 seats and 10,000 documents, public datasets only |
| Paid plans from | $15 per seat a month on Growth |
| Query languages | GROQ and GraphQL |
| Platforms | Web, with content delivered to any site or app by API |
| Official site | https://www.sanity.io |
| Facts checked on | 13 December 2026 |

## What is Sanity?

Sanity splits content work into two parts. The first part is the Content Lake, a hosted real time database where documents, images and files are stored. The second part is Sanity Studio, the editing tool your team opens in a browser. A developer writes the content types in code, for example a post with a title, author, body and image. The Studio then shows editors exactly those fields, with validation rules the developer set.

Your public website is separate. It asks Sanity for content through an API, using GROQ or GraphQL, and renders pages in whatever framework you chose. The same content can feed a website, a mobile app and a newsletter tool at once, because none of them own the content. This is what headless means in practice.

Sanity also adds AI features on top. The pricing page lists Content Agent on the free plan and AI Assist on Growth, with 1,000 AI credits a month on both plans. These help with drafting and editing content inside the Studio. They do not replace editorial judgement, and AI output still needs a human check before it goes live.

## Features

1. **Code defined content model.** Developers describe content types in code and keep them in version control. The Studio forms, validation and previews follow from that code.
2. **Real time editing.** Several editors can work on the same document at once, with presence shown in the Studio. Changes save as you type.
3. **GROQ and GraphQL queries.** Your front end asks for exactly the fields a page needs. GROQ is the Sanity query language, and GraphQL is available if your team prefers it.
4. **Live preview and visual editing.** Editors can see a page as it will look while they edit, instead of guessing from form fields alone.
5. **Portable Text.** Rich text is stored as structured data, not as a block of HTML. The same article body can render cleanly on web, mobile and email.
6. **AI help in the Studio.** Content Agent is listed on Free and AI Assist on Growth, with 1,000 AI credits a month on each plan at the time of checking.

## Use cases

1. **Marketing website.** A company site with landing pages, a blog and case studies, edited by a small team and built by developers in their chosen framework.
2. **Blog or publication.** Posts, authors and categories modelled once, then reused across the site, an app and a newsletter.
3. **Ecommerce content.** Product stories, buying guides and help pages kept in Sanity while prices and stock stay in the shop system.
4. **Documentation site.** Guides and reference pages with structured fields, so search and navigation can be built from the data.
5. **Multi channel publishing.** One product launch announcement written once and delivered to web, app and partner feeds by API.
6. **Agency client sites.** An agency reuses its Studio setup across clients, with each client editing only the fields that matter to them.
7. **App content.** Onboarding screens, help text and release notes updated in the Studio without shipping a new app release.
8. **Knowledge base for AI tools.** Sanity Context knowledge bases are listed on the pricing page, starting with one knowledge base on the free plan.

## Best for

1. **Developer led teams.** The content model lives in code, so developers who like version control and typed schemas feel at home.
2. **Small editorial teams.** The free plan allows up to 20 seats, which covers many small teams outright if public datasets are acceptable.
3. **Sites that outgrow a page builder.** Structured content stays tidy as pages, locales and channels multiply.
4. **Teams publishing to several places.** One source of content feeding web and app is where a headless setup earns its keep.

## How to use Sanity

1. **Create a project.** Sign up at sanity.io and create a project. You get a dataset and access to the Studio setup.
2. **Define your content types.** A developer writes schemas in code, for example post, author and category, with the fields and validation each one needs.
3. **Run and deploy the Studio.** Start the Studio locally to check the editing experience, then deploy it so editors can open it in a browser.
4. **Add content.** Editors create documents in the Studio, add images and preview pages before publishing.
5. **Fetch content in your site.** Query the API with GROQ or GraphQL from your front end, using the CDN for fast public reads.

## How to get the best results

1. **Model content, not pages.** Store a testimonial as its own document with a quote and a name. You can then reuse it on ten pages and fix a typo in one place.
2. **Keep validation strict.** Require alt text on images and limit headline length in the schema. Editors get clear errors early instead of broken pages later.
3. **Use the CDN for public content.** The free plan includes 1 million API CDN requests a month. Cached reads are faster and protect your request quota.
4. **Plan roles before you grow.** Free has only Administrator and Viewer roles, so every editor is an admin. If that worries you, budget for Growth and its five roles.
5. **Watch the document count.** Free stops at 10,000 documents and Growth at 25,000. Count drafts, media and settings documents, not just published posts.

## Prompts to try

These prompts are for the AI help inside the Studio and for planning your setup. Replace the bracketed parts with your own details.

1. **Draft a summary.** "Write a two sentence summary of this article for a listing page, plain English, no marketing claims: [paste article]." Good for consistent listing text.
2. **Tighten a headline.** "Give five shorter versions of this headline, each under 60 characters, keeping the main keyword: [paste headline]." Good for editors who write long titles.
3. **Plan a schema.** "I run a [type of site]. List the content types and fields I should model in a headless CMS, and say which fields should be required." Good before a developer starts coding.
4. **Write alt text.** "Write alt text under 125 characters for an image showing [describe image], for readers who cannot see it." Good for accessibility checks.

## Pros and cons

**Pros:** a generous free plan with 20 seats, a content model kept in code, real time editing with live preview, structured Portable Text, and fast API delivery through a CDN. Viewer seats are free, so stakeholders can look without adding cost.

**Cons:** there is no self hosting, so you rent Sanity infrastructure for as long as you use it. Free datasets are public only, and free roles are just Administrator and Viewer. Growth is billed per seat plus usage overages, and extra datasets are expensive at $999 per dataset as an add on. A developer is needed for setup, so it is not a no code website builder.

## Pricing

Sanity has three plans. Prices below were checked on the official pricing page on 13 December 2026, in US dollars, per month.

| Plan | Price | Seats | Documents | Datasets |
| --- | --- | --- | --- | --- |
| Free | $0 | Up to 20 | 10,000 | 2, public only |
| Growth | $15 per seat | Up to 50 | 25,000 | 2, private or public |
| Enterprise | Custom | Custom | Custom | Custom |

Free includes 2 roles, unlimited content types and locales, live preview and visual editing, 1 million API CDN requests and 250,000 API requests a month, 100 GB of assets and 100 GB of bandwidth. It also lists Content Agent and 1,000 AI credits a month. There are no overages on Free. When you hit a limit, you upgrade.

Growth adds 5 roles including Editor, Developer and Contributor, private datasets, comments, tasks, scheduled drafts and AI Assist. Included usage stays at 1 million CDN requests, 250,000 API requests, 100 GB of assets and 100 GB of bandwidth. Above that you pay as you go: $1 per extra 250,000 CDN requests, $1 per extra 25,000 API requests, $0.30 per extra GB of bandwidth and $0.50 per extra GB of assets. An extra dataset costs $999 as an add on, and a documents add on is $299 for 50,000 documents in total.

Enterprise is custom priced. It adds custom seats, roles and datasets, single sign on with SAML, dedicated support, an uptime SLA and invoicing. Check the official pricing page before you commit, because quotas and add on prices can change.

## Responsible use

Treat a public dataset as public. On the free plan, anyone who knows the project details can read published content through the API, so never store private customer data, draft prices or internal notes there. Use Growth private datasets or a separate system for sensitive material.

Give people the lowest role that lets them do their job. On Free that choice is limited, which is a real risk for larger teams. Review AI drafted text before publishing, check facts and names yourself, and keep a human editor responsible for what goes live. Export your content regularly so you always hold a copy outside Sanity.

## Sanity vs alternatives

**Directus** can be self hosted, which suits teams that must keep data on their own servers. Sanity is fully hosted, so there is no server to run, but also no option to take the database in house.

**Strapi** is an open source headless CMS you can host yourself or run on its cloud. Sanity Studio is open source too, but the Content Lake is a hosted service, so the running cost model is different.

**WordPress** is the familiar all in one option, with themes and plugins on a single site. It is easier for a non developer to start alone. Sanity suits teams with a developer who want structured content delivered to more than one front end.

### Compare at a glance

| Feature | Sanity | Directus | Strapi | WordPress |
| --- | --- | --- | --- | --- |
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans from | $15 per seat a month | Check official site | Check official site | Check official site |
| Hosting | Hosted only | Check official site | Check official site | Check official site |
| Best for | Developer led teams, multi channel content | Check official site | Check official site | Check official site |
| Content model | Defined in code | Check official site | Check official site | Check official site |

Sanity prices checked 13 December 2026. Check the official site for each rival before you decide, because plans change.

## Watch: Sanity in action

No verified video is listed here, because we could not confirm a current official video length at the time of checking. Start with the official site and its documentation and demos instead: [Sanity official site](https://www.sanity.io)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, Growth pricing, the Studio, GROQ, private datasets, AI features, self hosting, free limits, WordPress and Enterprise.

## Source

Facts and prices checked 13 December 2026 against the official Sanity pricing page. Re-check on the official site before publishing: https://www.sanity.io/pricing
