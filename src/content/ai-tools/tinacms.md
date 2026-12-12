---
id: AIT-2041
title: TinaCMS
slug: tinacms
description: "TinaCMS is an open source Git backed headless CMS with visual editing. Free for two users, Team from 29 dollars a project a month."
category: ai-coding-tools
subcategory: Headless CMS Platforms
topics: [tinacms, ai tools]
entities: [tinacms]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is TinaCMS free?"
    a: "Yes. TinaCMS is open source under the Apache 2.0 licence, and December 2026 readings show a free TinaCloud plan at 0 dollars with two users and two roles."
  - q: "How much is TinaCMS Team?"
    a: "Team is 29 dollars a project a month, or 290 dollars a year, in December 2026 readings after the November 2026 plan merge."
  - q: "What happened to Team Plus?"
    a: "Readings say Team and Team Plus merged in November 2026. Older pages that list Team Plus at 49 dollars are stale, so check the official pricing page."
  - q: "Where is TinaCMS content stored?"
    a: "Content is stored as Markdown, MDX or JSON files in your Git repository, so your content history lives with your code."
  - q: "Does TinaCloud work with GitLab or Bitbucket?"
    a: "December 2026 readings say TinaCloud works with GitHub only. Teams on another Git host should plan to self host the backend or move the repository."
  - q: "Can I self host TinaCMS?"
    a: "Yes. You can run the backend yourself, but you then own authentication, the database, indexing and updates, so it is real operations work."
  - q: "Does TinaCMS have AI features?"
    a: "December 2026 readings describe AI features as coming soon. This page does not claim live AI writing or editing features."
  - q: "Does TinaCMS host my website?"
    a: "No. TinaCMS manages content, and website hosting is separate. You still deploy your site to your own host."
  - q: "How many users does each plan include?"
    a: "Readings show two users on Free, three users included on Team with room for up to ten, and twenty users included on Business with no stated limit."
  - q: "TinaCMS or Strapi?"
    a: "TinaCMS suits teams that want content files in Git with visual editing. Strapi suits teams that want a database backed CMS they run themselves. Compare the workflow on each official site."
vendor: TinaCMS
officialUrl: https://tina.io
pricing:
  free: true
  from: 29
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [strapi, sanity, storyblok]
kind: tool
---

## Summary

TinaCMS is an open source Git backed headless content management system with visual editing. Content lives as Markdown, MDX or JSON files in your Git repository, and editors work in a friendly interface instead of raw files. The free plan covers two users, and Team starts at 29 dollars a project a month in December 2026 readings.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Git backed headless CMS with visual editing |
| Vendor | TinaCMS |
| Licence | Open source under Apache 2.0 |
| Free plan | Yes, two users and two roles |
| Paid plans from | 29 dollars a project a month |
| Best known for | Content files in Git with an editor interface |
| Platforms | Web |
| Official site | https://tina.io |
| Facts checked on | 13 December 2026 |

## What is TinaCMS?

TinaCMS is a headless content management system that keeps content in Git. Instead of storing pages in a vendor database, TinaCMS stores them as Markdown, MDX or JSON files inside your own repository. Every edit becomes part of your normal Git history, so you can review changes, roll back mistakes and move the content to another tool without an export project. For developer led teams, that ownership is the main reason to choose it.

Editors do not have to touch raw files. TinaCMS adds a visual editing experience on top of your site, so an editor can click content on the page and change it in place, with a live preview while they type. December 2026 readings describe support across modern front end frameworks, including React based sites and Astro. Developers define the content model in code, which means fields, collections and validation live beside the site code and move through the same review process.

Under the hood, a GraphQL API serves the content to your front end. You have two ways to run the backend that powers editing, search and user access. TinaCloud is the hosted backend run by the vendor, and it is the easy path for most teams. The other path is to self host the backend yourself. That gives full control, but you then own authentication, the database, indexing and upgrades. Readings note that older versions needed an upgrade after an October 2026 authentication change, which is a fair example of the maintenance self hosting brings.

The honest limits matter. Pricing is per project, so an agency running many client sites pays the plan price again for each project, and the bill multiplies fast. December 2026 readings say TinaCloud works with GitHub only, so teams on GitLab or Bitbucket face a move or a self hosted backend. Roles are thin compared with larger platforms, with two roles on Free and Team and three roles in beta on Business in current readings. Website hosting is separate, so you still need your own host and deploy pipeline.

One more point needs care. Readings describe AI features as coming soon, not live. This page does not claim AI writing, AI editing or AI search inside TinaCMS today. If AI help matters to your team, use your own assistant beside the editor and check the official site for news before you plan around a launch date.

Start with the free plan on one real project, invite the second user, and let a non developer edit a real page. That single test tells you more than any feature list, because the whole promise of TinaCMS is that Git storage and friendly editing can live together.

## Features

1. **Git backed content.** Pages and posts are Markdown, MDX or JSON files in your repository, with full version history.
2. **Visual editing.** Editors click content on the page and edit it with a live preview, instead of hunting through files.
3. **Content model in code.** Developers define collections and fields in the project, so the model is reviewed like code.
4. **GraphQL API.** The front end queries content through GraphQL, with types that help catch mistakes early.
5. **TinaCloud backend.** A hosted backend handles editing access and indexing, so small teams skip server work.
6. **Self host option.** Teams that need full control can run the backend with their own authentication and database.

## Use cases

1. **Marketing site.** Editors update pages visually while developers keep the content in Git with the code.
2. **Documentation site.** Writers edit Markdown based docs in a friendly interface, and changes arrive as commits.
3. **Blog with MDX.** Posts mix writing with components, and authors preview the real page while they write.
4. **Agency client site.** A client gets simple editing, and the agency keeps content portable in the repository.
5. **Open source project site.** Contributors propose content changes through normal Git review.
6. **Landing pages.** A small team ships campaign pages from defined fields without touching layout code.
7. **Portfolio site.** Projects and case studies are edited as structured entries with image fields.
8. **Knowledge base.** Help articles live beside the product code and update in the same release.

## Best for

1. **Developer led teams.** Content in Git and a model in code fit teams that already live in repositories.
2. **Editors who fear raw files.** Visual editing gives non developers a safe way to change real pages.
3. **Teams that want ownership.** Files in your repository mean no lock in to a vendor database.
4. **Small sites on GitHub.** The free plan and hosted backend cover a small team with little setup.

## How to use TinaCMS

1. **Connect a GitHub repository.** Create a TinaCloud project and link the repository that holds your site.
2. **Add TinaCMS to your site.** Install the packages in your React or Astro project and follow the official setup guide.
3. **Define your content model.** Describe collections and fields in code, such as posts, pages and authors.
4. **Invite your editors.** Add users within your plan limit and let them edit pages with the visual editor.
5. **Publish through Git.** Edits land in the repository, your host rebuilds the site, and history stays complete.

## How to get the best results

1. **Model around real pages.** Start from the pages editors change most, not from a perfect abstract structure.
2. **Keep fields simple.** Fewer, clearer fields stop editors putting content in the wrong place.
3. **Count projects before you commit.** Per project pricing means agencies should total every client site first.
4. **Confirm your Git host.** TinaCloud readings say GitHub only, so check this before you promise it to a client.
5. **Plan upgrades if you self host.** Authentication, database and indexing are yours, so schedule update time.

## Prompts to try

These prompts work in any AI assistant beside TinaCMS. Replace the bracketed parts with your own details, and check the output before you use it.

1. "Draft a hero headline and two short paragraphs for a landing page about [product], friendly tone, for [audience]."
2. "Rewrite this documentation section in plain English under 100 words: [paste text]."
3. "Suggest a content model for a blog with authors, tags and featured posts, listed as fields."
4. "Turn these notes into a clear FAQ with five questions: [paste notes]."

## Pros and cons

**Pros:** content files live in your own Git repository, so ownership and history are clear and lock in is low. Visual editing makes Git based content usable for non developers. The open source core under Apache 2.0 means you can inspect the code and self host if you must. The free plan covers a small team, and Team at 29 dollars a project a month is a fair entry price for one site.

**Cons:** pricing is per project, so agencies with many client sites pay again and again. TinaCloud works with GitHub only in December 2026 readings, which excludes teams on other Git hosts. Roles are thin, with two roles on Free and Team and a third role only in beta on Business. The free plan has no editorial workflow, website hosting is separate, and self hosting is real operations work with your own authentication, database and indexing. AI features were described as coming soon in readings, not live.

## Pricing

Prices below are December 2026 readings of official pricing after the November 2026 merge of Team and Team Plus. Confirm the current figure on the official site before you pay, because plans and limits change. Older readings that list a Team Plus plan at 49 dollars are stale and should be ignored.

- **Free, 0 dollars.** Two users, two roles, community support and 100 GB of bandwidth a month in December 2026 readings, with no editorial workflow.
- **Team, 29 dollars a project a month, or 290 dollars a year.** Three users included with room for up to ten, extra seats at 9 dollars each, editorial workflow included and 500 GB of bandwidth a month in current readings.
- **Business, 299 dollars a project a month, or 2,990 dollars a year.** Twenty users included with no stated limit, extra seats at 18 dollars each, three roles in beta and business support in current readings.
- **Enterprise, Custom.** Quoted by sales, with single sign on named in December 2026 readings.

Read the per project wording twice before you budget. One site on Team is 29 dollars a month, but ten client sites on Team are ten projects, and the seat charges come on top. For a single company site the maths is simple and fair. For an agency, compare the total across every project against platforms that price by organisation, and check whether each client should hold their own project and pay directly.

### Monthly price at a glance

| Plan | Price |
|---|---|
| Free | 0 dollars |
| Team | 29 dollars a project a month |
| Business | 299 dollars a project a month |
| Enterprise | Custom |

## Responsible use

Give editor accounts only to people who need them, and remember that every edit lands in Git history, so never commit passwords, keys or private customer data as content. Review AI drafted text before publishing, because an assistant can draft a page in minutes while claims about your product and prices still need a human check. If you self host, keep authentication and the database patched, since that security work is yours.

Never paste passwords or payment details into AI features. Keep customer and client data to the minimum needed, and review automated output before it reaches another person.

## TinaCMS vs alternatives

**Strapi.** Strapi is an open source headless CMS that stores content in a database you run. It suits teams that want a full admin panel and database control, while TinaCMS suits teams that want content files in Git with visual editing.

**Sanity.** Sanity is a hosted headless CMS with a real time content store and a customisable studio. It suits teams that want hosted scale and rich editing tools, while TinaCMS suits teams that want plain files in their own repository.

**Storyblok.** Storyblok is a hosted headless CMS built around visual block editing. It suits teams that want editors composing pages from blocks, while TinaCMS suits developer led teams that want Git ownership first.

### Compare at a glance

| Feature | TinaCMS | Strapi | Sanity | Storyblok |
|---|---|---|---|---|
| Free plan | Yes, two users | Check official site | Check official site | Check official site |
| Paid plans from | 29 dollars a project a month | Check official site | Check official site | Check official site |
| Content storage | Files in your Git repository | Check official site | Check official site | Check official site |
| Visual editing | Yes | Check official site | Check official site | Check official site |

Rival prices change often, so check the official site for each alternative before you decide.

## Watch: TinaCMS in action

The official site has product tours, documentation and setup guides for TinaCMS. Start there rather than with a random video, because plan names changed in November 2026 and older videos may show the stale Team Plus plan. Official site: https://tina.io

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, Git storage and the main alternatives.

## Source

Facts and prices checked 13 December 2026 against the official site and December 2026 readings of official pricing. Check again before you pay: https://tina.io
