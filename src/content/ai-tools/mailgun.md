---
id: AIT-2144
title: Mailgun
slug: mailgun
description: "Mailgun sends transactional email by API and SMTP, with inbound routing, templates, and logs. Free plan available, paid plans start at $15 a month."
category: ai-marketing-tools
subcategory: Email Delivery Tools
topics: [email delivery, transactional email, smtp relay, email api]
entities: [mailgun, sinch]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Mailgun free?"
    a: "Yes. The Free plan costs $0 and allows 100 emails a day with a hard cap. It includes 1 custom domain, 1 user, and 1 day of logs."
  - q: "How much does Mailgun cost?"
    a: "Basic costs $15 a month for 10,000 emails. Foundation starts at $35 a month for 50,000 emails. Scale starts at $90 a month for 100,000 emails."
  - q: "What does Mailgun do?"
    a: "Mailgun sends transactional email through an API and an SMTP relay. It also handles inbound routing, templates, logs, and email validation as an add on."
  - q: "What is transactional email?"
    a: "Transactional email is mail your app sends because a user did something. Examples are password resets, receipts, order updates, and account alerts."
  - q: "Can I send through SMTP with Mailgun?"
    a: "Yes. Mailgun offers an SMTP relay as well as an API. SMTP suits apps that already send mail that way, while the API gives more control."
  - q: "What happens if I pass my email limit?"
    a: "On the Free plan the cap is hard, so sending stops at 100 emails a day. Paid plans charge overage, such as $1.80 per 1,000 extra emails on Basic."
  - q: "How long does Mailgun keep logs?"
    a: "Logs last 1 day on Free and Basic, 5 days on Foundation, and 30 days on Scale. Short logs make old delivery problems hard to check."
  - q: "Does Mailgun check email addresses?"
    a: "Yes. Email validation is an add on on lower plans and is included on Scale. It helps you catch bad addresses before you send."
  - q: "Will Mailgun fix my deliverability?"
    a: "No tool can promise inbox placement. Results depend on your sender reputation and correct DNS records for SPF, DKIM, and DMARC."
  - q: "Should I confirm Mailgun prices before I pay?"
    a: "Yes. One official page snippet showed 3,000 emails a month while readings consistently showed 100 a day on Free. Confirm the limit and price at signup."
vendor: Sinch
officialUrl: https://www.mailgun.com
pricing:
  free: true
  from: 15
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [sendgrid, postmark, resend]
kind: tool
---

## Summary

Mailgun is an email delivery service for apps and websites. Your software sends mail through its API or SMTP relay, and Mailgun delivers it and records what happened. It suits password resets, receipts, alerts, and other mail your product must send on time. A free plan exists, but it is very small. Paid plans start at $15 a month.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Transactional email API, SMTP relay, inbound routing, templates, and logs |
| Vendor | Sinch |
| Free plan | Yes, $0 with a hard cap of 100 emails a day |
| Free limits | 1 custom domain, 1 user, 1 day of logs |
| Paid plans from | $15 a month for Basic with 10,000 emails |
| Platforms | Web |
| Official site | https://www.mailgun.com |
| Facts checked on | 13 December 2026 |

## What is Mailgun?

Mailgun sits between your app and your users inboxes. When a user asks for a password reset, your app calls Mailgun instead of running its own mail server. Mailgun sends the message, tracks delivery, and stores a log you can check later. That saves you from running mail servers, queues, and bounce handling on your own.

You can connect in two ways. The API suits modern apps because you send structured data and get clear responses. The SMTP relay suits older apps and tools that already know how to send through SMTP. Many teams start with SMTP for speed, then move key mail to the API for better control and tracking.

Mailgun also handles mail coming in. Inbound routing can receive messages at your domain and pass them to your app. That helps with replies, support mail, and workflows where an email triggers an action. Templates let you keep message design in one place, so your code sends data and Mailgun fills in the layout.

The service is part of Sinch. You use it through the web dashboard and through code. There is no desktop app to install. Your main work is account setup, domain setup, DNS records, and the code that triggers each message.

## Features

1. **Transactional email API.** Your app sends mail with an API call. You control the sender, subject, body, and template data for each message.
2. **SMTP relay.** Apps that already send by SMTP can point at Mailgun. This is often the fastest way to move off a weak local mail server.
3. **Inbound routing.** Mail sent to your domain can be routed into your app. Replies and support messages can start a workflow without manual sorting.
4. **Templates.** You can store reusable message layouts. Your code then sends only the values that change, such as a name, a code, or a receipt total.
5. **Logs and tracking.** Logs show what was sent and what happened next. Retention is short on lower plans, so check problems while the records still exist.
6. **Email validation.** Validation checks addresses before you send. It is an add on on lower plans and is included on Scale.

## Use cases

1. **Password resets.** A user clicks forgot password and needs a link at once. Mailgun sends it fast and logs the result if the user says it never arrived.
2. **Order receipts.** A shop sends a receipt and shipping updates after each order. Templates keep every receipt clear and consistent.
3. **Account alerts.** A product warns users about a new sign in or a changed setting. Fast, reliable delivery matters because these messages protect the account.
4. **Welcome mail.** A new user signs up and gets a welcome message with next steps. The API lets your app personalise it with the users name and plan.
5. **Support replies by email.** Inbound routing passes replies into your help system. Your team answers in one place instead of watching a shared inbox.
6. **Billing notices.** Failed payment and renewal messages go out on schedule. Logs help your team answer questions about whether a notice was sent.
7. **App notifications.** A booking app sends confirmations and reminders. If delivery fails, the log shows the problem while there is still time to act.
8. **Cleaning a mailing list.** Validation checks addresses before a campaign or a migration. Removing bad addresses protects your sender reputation.

## Best for

1. **Developers building a product.** The API and SMTP options fit most stacks. You can start free, test real flows, and pay when volume grows.
2. **Small apps with steady mail.** Basic covers 10,000 emails a month for $15. That suits a small product with resets, receipts, and alerts.
3. **Teams that need inbound mail too.** Routing inbound messages into your app saves extra tools and manual inbox work.
4. **Larger senders who need longer logs.** Scale keeps logs for 30 days and includes validations. That helps teams that must investigate delivery questions weeks later.

## How to use Mailgun

1. **Create an account.** Go to the official site and sign up. Start on the Free plan to test, and note the hard cap of 100 emails a day.
2. **Add your domain.** Add 1 custom domain on Free or Basic, or many more on higher plans. Sending from your own domain looks better and builds your own reputation.
3. **Set your DNS records.** Add the SPF, DKIM, and DMARC records Mailgun gives you. Skipping this step hurts deliverability more than almost anything else.
4. **Connect your app.** Choose the API for new code or the SMTP relay for an app that already sends by SMTP. Keep your keys in secure config, never in public code.
5. **Send a test and read the log.** Send mail to yourself, open the log, and confirm delivery. Then test a bad address so you know what a failure looks like.

## How to get the best results

1. **Finish DNS before you judge results.** SPF, DKIM, and DMARC tell inbox providers your mail is real. Without them, good mail can land in spam.
2. **Protect your sender reputation.** Send only mail people asked for or expect. Cold mail and bought lists damage reputation and can get your account in trouble.
3. **Watch bounces and complaints.** Remove addresses that bounce and honour every unsubscribe. A clean list delivers better than a big dirty one.
4. **Use templates with care.** Test each template with real names, long words, and missing values. A broken receipt makes your whole product look careless.
5. **Plan for log limits.** Free and Basic keep logs for 1 day only. If you may need proof later, export what matters or choose a plan with longer retention.

## Prompts to try

Mailgun is a delivery service, not a chatbot. These prompts work in your AI assistant while you build and debug your email flows. Remove private data and keys first.

1. **Draft a reset email.** "Write a short password reset email for [product]. Use a clear subject, one button, and a note that the link expires in [time]." Good for a first draft you then review.
2. **Explain a bounce.** "Explain this email bounce message in plain words and list the first checks to run: [paste bounce text]." Good for fast debugging.
3. **Plan DNS checks.** "List the SPF, DKIM, and DMARC checks I should run after adding a sending domain, in order." Good for a setup checklist.
4. **Write a receipt template.** "Draft a plain receipt email with fields for [items], [total], and [order number]. Keep it short and clear." Good for template work.

## Pros and cons

**Pros:** The API and SMTP relay cover most apps, so setup is flexible. Inbound routing and templates add real value beyond sending. Basic is cheap at $15 a month for 10,000 emails. Foundation gives 1,000 domains and a free first month. Scale adds 30 days of logs, included validations, and phone and chat support.

**Cons:** The free cap is tiny at 100 emails a day, and it is a hard cap. Logs last only 1 day on Free and Basic, which is too short for many support questions. Overage adds cost when you pass your plan volume. Validations cost extra on lower plans. Deliverability still depends on your reputation and DNS setup, so Mailgun cannot save a sender who mails people without permission.

## Pricing

Prices below come from the official pricing page, checked on 13 December 2026. Readings consistently showed 100 emails a day on the Free plan, while one official page snippet showed 3,000 a month. Confirm the free limit and the final price at signup before you rely on either figure. Readings showed no card needed for Free.

| Plan | Price | What you get |
| --- | --- | --- |
| Free | $0 | 100 emails a day with a hard cap, 1 custom domain, 1 user, 1 day of logs |
| Basic | $15 a month | 10,000 emails, 1 domain, 1 day of logs, overage $1.80 per 1,000 emails |
| Foundation | $35 a month for 50,000 emails, or $75 for 100,000 | First month free, 1,000 domains, 5 days of logs, overage from $1.30 per 1,000, dedicated IP at 100,000 |
| Scale | From $90 a month | 100,000 emails, first month free, 30 days of logs, validations included, phone and chat support |

Pick by volume and by log needs, not by volume alone. A team that sends 8,000 emails a month but answers delivery questions weeks later will outgrow Basic fast because logs vanish after 1 day. Also watch overage. A busy month can cost more than the plan price suggests, so set alerts before volume spikes.

## Responsible use

Send mail only to people who asked for it or who expect it from your product. Mailgun is not for cold outreach or spam, and that kind of sending harms your reputation and may break the rules of the service. Keep API keys secret and rotate them if they leak. Store only the email data you need, protect logs that hold addresses and message details, and give users a clear way to stop marketing mail. Transactional mail should stay honest and plain, with a real sender name and a subject that matches the content.

## Mailgun vs alternatives

**SendGrid** is a large rival with sending tools for both transactional mail and marketing campaigns. It suits teams that want one platform for many kinds of email. Mailgun feels more focused on developer sending and routing. Compare current plan limits on the official sites before you choose.

**Postmark** focuses on fast transactional delivery and clear logs. It suits teams whose mail is mostly resets, receipts, and alerts. Mailgun offers inbound routing and a wider plan range. Your log needs and inbound needs should drive the choice.

**Resend** is a newer developer focused service with a simple API. It suits small teams that value clean setup. Mailgun has a longer track record and broader features such as inbound routing. Test both with your real flows before you commit.

### Compare at a glance

| Feature | Mailgun | SendGrid | Postmark | Resend |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 100 emails a day | Check official site | Check official site | Check official site |
| Paid plans from | $15 a month | Check official site | Check official site | Check official site |
| Best for | API and SMTP sending with inbound routing | Transactional and marketing mail together | Fast transactional mail | Simple developer setup |
| Inbound routing | Yes | Check official site | Check official site | Check official site |
| Log retention | 1 to 30 days by plan | Check official site | Check official site | Check official site |

Rival prices and limits change often. Check the official site for each rival before you compare final costs.

## Watch

No verified video is listed here. For current product tours and setup guides, use the official site at https://www.mailgun.com and follow the links from there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, paid prices, SMTP, limits, logs, validation, deliverability, and confirming prices before you pay.

## Source

Facts and prices checked on 13 December 2026 against the official Mailgun pricing page. One official snippet showed 3,000 emails a month on Free while readings consistently showed 100 a day, so confirm the limit at signup. Official site: https://www.mailgun.com
