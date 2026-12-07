---
id: AIT-0119
title: Resemble AI
slug: resemble-ai
description: "Resemble AI no longer sells voice generation. It now detects deepfakes in audio, video and images for security teams, with pay as you go pricing."
category: ai-audio-tools
subcategory: ""
topics: [deepfake-detection, ai-security, voice]
entities: [resemble-ai, resemble]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Resemble AI still a voice cloning tool?"
    a: "No. Resemble stopped offering voice generation as a commercial product and now sells deepfake detection, watermarking and identity matching."
  - q: "Can I still use Resemble to clone a voice?"
    a: "Not as a paid product. The voice models Resemble built remain open and free to use for research and development."
  - q: "What does Resemble Detect check?"
    a: "Audio, images, video and PDFs for synthetic or manipulated content, with a deterministic score and a human-readable verdict."
  - q: "How accurate is Resemble detection?"
    a: "Company figures are audio 99.5 percent, video 98.2 percent and image 95.8 percent. The audio figure comes from the Podonos benchmark in August 2026."
  - q: "Is there a free plan?"
    a: "Yes. The Flex plan costs $0 with pay-as-you-go credits that never expire. You only pay for the media you analyse."
  - q: "How much is the Team plan?"
    a: "Team costs $350 a month billed monthly, or $280 a month billed annually, with lower per-second rates than Flex."
  - q: "What is Resemble Identity?"
    a: "Identity enrolls a voice or likeness, then matches callers or media against it later, so you can check whether the person on the call is who they claim to be."
  - q: "Does it work in live meetings?"
    a: "Yes. Resemble Meetings covers Zoom, Microsoft Teams, Google Meet and Webex, with real-time audio and video analysis."
  - q: "Can I run it on my own servers?"
    a: "Yes. Enterprise offers on-premises and air-gapped deployment, where no media leaves your environment."
  - q: "Is a detection score proof that something is fake?"
    a: "No. Treat it as a strong signal. Have a person review high-stakes calls, and use the Intelligence breakdown to see why the model flagged the media."
vendor: Resemble AI
officialUrl: https://www.resemble.ai
pricing:
  free: true
  from: 350
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [elevenlabs, descript, murf-ai]
kind: tool
---

## Summary

Resemble AI used to sell voice cloning and text-to-speech. It does not anymore. The company stopped offering voice generation as a commercial product and now sells deepfake detection, watermarking and identity matching for security teams. If you need a voice that speaks, look elsewhere. If you need to check whether audio, video or an image is real, Resemble is built for that job.

## Key facts

| | |
|---|---|
| What it does | Deepfake detection and watermarking for audio, image and video, plus identity matching |
| Vendor | Resemble AI |
| Voice generation | Stopped as a commercial product. Old voice models stay open and free for research |
| Free plan | Yes, Flex $0, pay as you go, credits never expire |
| Paid plans from | $350 a month Team ($280 billed annually) |
| Detection accuracy | Audio 99.5%, video 98.2%, image 95.8% (company figures) |
| Platforms | Web, API, on-premises |
| Official site | https://www.resemble.ai |
| Facts checked on | 6 December 2026 |

## What is Resemble AI?

Resemble AI is now an AI security platform. It detects AI-generated audio, video and images, verifies identities and protects content. Its homepage says it plainly: detect AI-generated audio, video and images in real time with explainable results enterprises can trust.

The change is recent and total. The old product pages for voice cloning and text-to-speech now redirect to a notice that says the company stopped offering voice generation as a commercial product and is now focused on AI detection, watermarking and multimodal security. The team says it is applying what it learned building voice models to help organizations detect synthetic media, verify identities and identify fraud.

Resemble is not a tool for making voices anymore. It is a tool for catching fakes. Its detection models are built in-house for audio, image, video and text, and the company publishes third-party benchmark results rather than grading its own work.

> **Tip:** Start on the free Flex plan with a few known files, one real and one synthetic. Seeing how the scores differ on material you already know is the fastest way to learn what a flag means before you trust it on live calls.

## Features

1. **Resemble Detect.** Scores audio, images, video and PDFs for synthetic or manipulated content, with a deterministic score and verdict.
2. **DETECT-World.** The newest model, which combines pattern matching with a world model that spots deviations from physical reality.
3. **Resemble Intelligence.** A human-readable breakdown of why media was flagged, with the fraud type, liveness information and an audit trail.
4. **Resemble Identity.** Enrol a voice or likeness, then match callers or media against it later to check identity.
5. **Resemble Meetings.** Real-time detection inside Zoom, Microsoft Teams, Google Meet and Webex, with frame-by-frame forensic reporting.
6. **Resemble Signal.** Alerts a team when content matches a known fraud pattern, without recording anything.
7. **Resemble Watermarker.** Imperceptible multimodal watermarks, with SynthID checks and C2PA signing for EU AI Act compliance.
8. **Agent Detection.** Labels whether a web session came from a person or an AI agent, at $1 per 1,000 sessions.

## Use cases

1. **Contact center fraud.** A bank checks live call audio in under four seconds, flags a cloned voice, and holds the transaction before money moves.
2. **Meeting security.** A company watches video calls for synthetic faces and voices during sensitive discussions.
3. **KYC and onboarding.** A financial firm verifies a new account holder before letting them in.
4. **Law enforcement forensics.** Investigators get court-ready, reproducible reports on suspect media.
5. **Brand protection.** A brand team checks whether an ad or endorsement featuring its executives is real.
6. **Content moderation.** A platform screens uploads for synthetic media at scale through the API.
7. **Trust and safety.** A safety team checks reported CSAM and sexualized deepfakes with reproducible evidence.
8. **Executive protection.** A security team watches for impersonation attempts against senior leaders.

## Best for

1. **Fraud and security teams.** Media arriving in volume, with a need to justify each decision to someone else.
2. **Contact centers.** Live call screening with identity matching and fraud pattern alerts.
3. **Trust and safety teams.** Deepfake reports that need explainable, auditable verdicts.
4. **Enterprises with compliance needs.** GDPR, ISO 27001, SOC 2 Type II and HIPAA-aligned handling, plus on-premises deployment.

## How to use Resemble AI

1. **Create an account and get an API token.** Start on the free Flex plan, which needs no subscription fee.
2. **Submit a media file to the Detect API.** Send an audio, image, video or PDF file under 150 MB and save the detection UUID.
3. **Poll until the job finishes.** The API returns a terminal status when the analysis is done.
4. **Read the verdict and the Intelligence breakdown.** Check the score, the fraud type and the artefacts that triggered the flag.
5. **Act on the result.** Hold a transaction, escalate a call for verification, or clear the media. Do not treat a single score as final proof on high-stakes calls.

## How to get the best results

1. **Calibrate with known files first.** Run real and synthetic samples you already know through Detect, so you learn what scores look like in your own material.
2. **Enrol identities before you need them.** Identity matching only works when the real voice or face is already on file, so enrol staff and executives early.
3. **Read the Intelligence breakdown, not just the score.** It tells you which artefacts triggered the flag, and that is what makes a verdict defensible.
4. **Combine detection with process.** A flag should trigger a hold and a human check, not an automatic block. The best setups pair the score with a clear next step for the agent.
5. **Watch the per-second rates at volume.** Flex charges $0.035 a second for audio detection, while Team cuts it to $0.015. Above a few hours of audio a month, the Team plan pays for itself.

## Prompts to try

Resemble takes API calls, not text prompts. These three checks are ready to run from the official docs, with your own API token and test file.

1. **Check one audio file.** Submit a local file to the Detect API with curl, save the detection UUID from the response, then poll the detection endpoint until it reaches a terminal status and read the verdict. Good for a first test with a file you already know is real or fake.
2. **Check a live meeting.** Stream call audio over the WebSocket and read the per-window verdicts as the call runs, so a cloned voice is flagged while the caller is still on the line. Good for contact center trials.
3. **Enrol an identity, then test it.** Enrol a voice with Identity, then submit a new clip of the same person and a clip of an impersonator, and compare the match results. Good for learning how identity matching behaves before you rely on it.

## Pros and cons

**Pros:** detection across audio, image, video and PDF in one API; explainable verdicts with an audit trail; a free Flex tier with credits that never expire; on-premises and air-gapped deployment; zero retention mode for strict environments; strong published benchmarks.

**Cons:** voice generation is gone, so anyone who came for cloning or text-to-speech has to rebuild their shortlist. Per-second pricing adds up at volume. Zero retention mode is Enterprise only. Identity is a beta that needs admission. Signal and some features carry no public price.

## Pricing

Prices checked 6 December 2026 on the official pricing page, in US dollars.

- **Flex, $0 a month.** No subscription fee. Buy credits as you go; they never expire. Audio detection $0.035 a second, image detection $0.035 an image, video detection $0.07 a second, Intelligence $0.025 a second, Identity search $0.0005 a call, Agent Detection $1 per 1,000 sessions.
- **Team, $350 a month billed monthly, or $280 a month billed annually.** Everything on Flex, lower rates on select services (audio detection $0.015 a second), meetings intelligence, large file and batch uploads, 5 team seats.
- **Business, $1,000 a month billed monthly, or $800 a month billed annually.** Everything on Team, plus org-wide calendar integration, meetings security notifications, single sign-on, 20 team seats.
- **Enterprise, custom.** Volume pricing, enterprise SLAs, custom model training, on-premises deployment, dedicated support, SOC 2 documentation. Talk to sales if you spend more than $1,000 a month on Business.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Resemble AI monthly prices: Flex 0 dollars, Team 350 dollars, Business 1000 dollars, Enterprise custom">
<title>Resemble AI monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Flex</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Team</text>
<rect x="70" y="50" width="105" height="18" fill="#2563eb" />
<text x="181" y="62" font-size="14" fill="#0f1e3d">$350</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Business</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$1,000</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Enterprise</text>
<rect x="70" y="130" width="4" height="18" fill="#2563eb" />
<text x="80" y="142" font-size="14" fill="#0f1e3d">Custom</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Annual billing is $280 for Team and $800 for Business.</text>
</svg>

## Responsible use

> **Note:** A detection score is a signal, not proof. Resemble's own docs warn that results should not be treated as absolute proof of authenticity. Always have a person review high-stakes decisions.

Do not use detection results alone to accuse someone of fraud, fire an employee or block a customer. Keep the Intelligence breakdown and audit trail with every decision. Check your retention settings before analysing sensitive media, because zero retention mode is Enterprise only. Respect privacy law when enrolling voices and faces, and get consent where your jurisdiction requires it. For evidence in legal cases, use the reproducible forensic reports, not a screenshot of a score.

## Resemble AI vs alternatives

**ElevenLabs** is the tool to buy if you need a voice that speaks. Its Starter plan costs about $5 a month billed annually, it clones a voice from a short sample, and it covers 74 languages. Resemble no longer competes here at all: it stopped selling voice generation, so the comparison has collapsed to a single candidate.

**Descript** is the pick for podcast and video editors. Its Hobbyist plan costs $24 a month and includes Overdub, which clones your own voice from about ten minutes of clean audio. Resemble is the pick when the job is checking media, not making it.

**Murf AI** is the pick for corporate training voiceovers, with Creator at about $19 a month billed annually. It has no voice cloning on self-serve plans. Resemble is the pick when the risk is impersonation rather than narration.

### Compare at a glance

| | Resemble AI | ElevenLabs | Descript | Murf AI |
|---|---|---|---|---|
| Still sells voice generation | No, stopped, now detection only | Yes | Yes, Overdub for your own voice | Yes |
| Free plan | Yes, Flex $0 pay as you go | Yes, 10,000 credits a month | Yes | Yes, 10 minutes total |
| Paid plans from | $350 a month (Team) | $5 a month billed annually (Starter) | $24 a month (Hobbyist) | $19 a month billed annually (Creator) |
| How it charges | Per second of media analysed | Per character (credits) | Per transcription hour | Per hour of generated voice |
| Voice cloning | No longer sold | Yes, from Starter | Yes, own voice only | No, cloning is Enterprise only |
| Best for | Security teams checking media for fakes | Narration, cloning, dubbing | Podcast and video editing | Training and explainer voiceovers |

Prices for alternatives read from their official pricing pages in November 2026. Check the official site before you pay, because prices change.

## Watch: Resemble AI in action

One video, checked 6 December 2026:

- **Contact Center Fraud Detection: AI Voice Deepfake** (YouTube, Resemble AI, official channel). A simulated bank fraud call shows Resemble catching a cloned voice in under four seconds, checking the caller against an enrolled identity, and flagging the fraud pattern before the transfer goes through. [Watch on YouTube](https://www.youtube.com/watch?v=AJ2GBDkGKAs)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering voice cloning, research use of the old models, what Detect checks, accuracy, the free Flex plan, Team pricing, Identity, live meetings, on-premises deployment, and whether a score is proof.

## Source

Facts and prices checked 6 December 2026 against the official Resemble AI homepage, pricing page and the product notice at resemble.ai/voice-cloning, which states that voice generation stopped as a commercial product. Re-check on the official site before publishing: https://www.resemble.ai
