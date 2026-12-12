---
id: AIT-0689
title: Deepgram
slug: deepgram
description: "Deepgram gives developers speech to text, text to speech and voice agent APIs. Start with $200 free credit, then pay only for the audio you use."
category: ai-audio-tools
subcategory: Speech APIs
topics: [speech to text, transcription, voice agents, api]
entities: [deepgram, nova, aura]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Deepgram free to start?
    a: Yes. Pay as you go starts with $200 of free credit, with no credit card required and no expiration. Deepgram says that covers roughly 43,000 minutes of Nova transcription.
  - q: How much does Deepgram cost after the free credit?
    a: You pay for usage. Nova monolingual streaming is $0.29 an hour on pay as you go at the checked promo rate, and pre recorded audio runs lower. Growth starts at $4,000 a year in prepaid credits.
  - q: What is Nova?
    a: Nova is Deepgram speech to text model family. Nova models support more than 60 languages, with speaker diarization, smart formatting and keyterm prompting.
  - q: Does Deepgram do text to speech?
    a: Yes. Deepgram text to speech voices bill per 1,000 characters of input text, across its Aura and Flux voice models.
  - q: What is the Voice Agent API?
    a: It combines listening, a language model and speech output in one connection, billed per minute of connection time. You can also bring your own language model or voice.
  - q: Does Deepgram round up billing?
    a: No. Billing is per second of processed audio with no minimum duration and no rounding up to the next block. Multichannel audio bills by total processed duration.
  - q: Can Deepgram run in my own cloud?
    a: Yes, on Enterprise. Self hosted containers run in your own VPC or on premise hardware and require Nvidia graphics processors.
  - q: Is Deepgram compliant for sensitive audio?
    a: Deepgram lists SOC 2 Type 1 and Type 2, GDPR readiness with an EU endpoint, CCPA and PCI. HIPAA business associate agreements are for Enterprise customers.
  - q: Who is Deepgram built for?
    a: Developers and product teams adding transcription, captions, call analytics or voice agents to software. It is an API platform, not a consumer recorder app.
  - q: How is Deepgram different from Whisper?
    a: Whisper is an open model you can run yourself or through hosts. Deepgram is a managed API with streaming, concurrency, add ons and support built in.
vendor: Deepgram
officialUrl: https://deepgram.com
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [whisper, elevenlabs, cartesia]
kind: tool
---

## Summary

Deepgram is a speech API platform for developers. It turns audio into text, turns text into speech, and powers live voice agents through one account. New users start with $200 of free credit and no credit card. After that, billing follows usage by the second, with no minimums on pay as you go.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Speech to text, text to speech and voice agent APIs |
| Vendor | Deepgram |
| Free plan | Yes, $200 free credit, no card, no expiration |
| Paid plans from | Pay as you go by usage after free credit |
| Growth plan | From $4,000 a year in prepaid credits |
| Platforms | Web platform and API |
| Official site | https://deepgram.com |
| Facts checked on | 12 December 2026 |

## What is Deepgram?

Deepgram sells speech intelligence as an API. Your software sends audio, and Deepgram returns transcripts, speaker labels, formatting and other structured results. Your software can also send text and receive spoken audio, or open a live voice agent session that listens, thinks and replies by voice. The product sits inside other products, so most end users never see the Deepgram name.

The core is speech to text with the Nova model family. Nova models support more than 60 languages, with speaker diarization to separate who spoke, smart formatting for readable output, and keyterm prompting to help with names and domain words. Flux models target voice agents that must judge when a speaker has finished. Streaming suits live captions and calls. Pre recorded transcription suits meetings, podcasts, media libraries and call recordings, and it runs at lower rates than streaming.

Around transcription sit text to speech voices and the Voice Agent API. Text to speech bills per 1,000 characters. The Voice Agent API bills per minute of connection time and can use Deepgram managed parts or your own language model and voice. Add ons such as redaction, entity detection and diarization bill on top of the base rate.

Deepgram fits teams who need scale and control. Pay as you go allows 150 concurrent streaming speech to text connections. Growth raises that to 225 with lower rates. Enterprise adds custom pricing, self hosting, business associate agreements and concurrency set to your peak.

## Features

1. **Nova speech to text.** Fast transcription for recorded and streaming audio across more than 60 languages.
2. **Speaker diarization.** Labels separate speakers, which matters for meetings, interviews and call analytics.
3. **Smart formatting and keyterms.** Readable punctuation and formatting, plus prompting for names and specialist words.
4. **Text to speech voices.** Aura and Flux voices turn text into spoken audio, billed per 1,000 characters.
5. **Voice Agent API.** One connection for listening, language model reasoning and spoken reply, with bring your own options.
6. **Redaction and entity detection.** Add ons find and hide sensitive details in transcripts for safer storage and sharing.

## Use cases

1. **Meeting transcription.** A product records calls and returns searchable notes with speaker labels.
2. **Live captions.** A streaming service captions speech in near real time for accessibility.
3. **Call analytics.** A support team transcribes calls to find reasons for contact and quality issues.
4. **Voice agent.** A developer builds a phone or in app assistant that listens and answers by voice.
5. **Podcast search.** A media library transcribes episodes so listeners can search inside audio.
6. **Medical dictation.** A health product tests transcription with the right compliance path before launch.
7. **Language learning.** An app checks spoken practice and returns text for feedback.
8. **Media monitoring.** A brand transcribes broadcasts and clips to track mentions at scale.

## Best for

1. **Developers shipping voice features.** The API, concurrency and free credit support a real prototype.
2. **Products with live audio.** Streaming transcription and voice agents are central, not side features.
3. **Teams with sensitive audio.** Compliance options, EU residency and Enterprise self hosting cover stricter needs.
4. **High volume transcription.** Per second billing with no rounding suits large and uneven audio libraries.

## How to use Deepgram

1. **Create an account.** Start on pay as you go and claim the $200 free credit with no card.
2. **Test with your own audio.** Use a real call, meeting or clip with your accents, names and noise.
3. **Pick streaming or pre recorded.** Choose streaming for live captions and agents, pre recorded for files.
4. **Turn on only needed add ons.** Diarization, redaction and entity detection help some products and add cost to all.
5. **Watch usage before launch.** Track minutes, channels and concurrency so the free credit lasts through testing.

## How to get the best results

1. **Send clean audio where you can.** A better microphone beats any model setting for accuracy.
2. **Use keyterms for names.** Product names, people and places transcribe better when you prompt for them.
3. **Mind channel billing.** Multichannel audio bills by total processed duration, so stereo files cost more than mono.
4. **Test accents and noise.** Your users will not speak like a demo. Test the hardest audio you expect.
5. **Plan redaction early.** If transcripts hold private data, design redaction and retention before storage grows.

## Prompts to try

Deepgram is an API, so these are test jobs rather than chat prompts. Replace the bracketed parts with your own material.

1. **Hard meeting test.** Transcribe a 10 minute meeting with three speakers and check speaker labels and names. Good for product fit.
2. **Keyterm test.** Send a clip that mentions [your product name] five times, with and without keyterm prompting. Good for accuracy checks.
3. **Live caption test.** Stream a spoken update and measure delay from voice to caption. Good for accessibility work.
4. **Voice agent test.** Ask the agent to book, change and cancel a simple appointment by voice. Good for flow design.

## Pros and cons

**Pros:** generous $200 free credit with no card or expiration, per second billing with no rounding, strong streaming and concurrency, useful add ons, and a clear path to Enterprise compliance and self hosting.

**Cons:** it is developer first, so there is no simple consumer app. Add ons stack cost on every hour. Growth needs $4,000 a year prepaid, which is a real commitment. Health and strict data needs may require Enterprise terms.

## Pricing

Deepgram pricing is usage based. Prices checked 12 December 2026 on the official pricing page.

- **Pay as you go, free to start.** $200 free credit, no credit card, no minimums and no expiration. Deepgram says the credit covers roughly 43,000 minutes, over 700 hours, of Nova transcription.
- **Speech to text rates.** Nova monolingual streaming is $0.29 an hour on pay as you go at the checked promo rate. Nova multilingual streaming is $0.35 an hour. Pre recorded audio runs lower. Flux streaming is $0.39 an hour in English and $0.47 multilingual.
- **Add ons.** Redaction and speaker diarization are $0.0020 a minute on pay as you go. Keyterm prompting is $0.0013 a minute. Entity detection is $0.0017 a minute. Smart formatting is included.
- **Text to speech.** Billed per 1,000 characters, with rates by voice model and plan.
- **Voice Agent API.** Billed per minute of connection time, with lower tiers when you bring your own language model or voice.
- **Growth, from $4,000 a year.** Prepaid annual credits with savings up to 20 percent and 225 concurrent streaming connections.
- **Enterprise, custom.** Volume pricing, self hosting, business associate agreements and custom concurrency.

Billing is per second of processed audio. A 14 second file bills as 14 seconds. Check current rates before launch, because promo pricing changes.

## Responsible use

Get consent before recording and transcribing people, and follow the recording laws where your users live. Redact private details before transcripts are stored or shared. Do not use voice agents to impersonate people or hide that a caller is speaking with AI. For health, finance or legal audio, confirm the compliance plan and retention settings before real data flows.

## Deepgram vs alternatives

**Whisper** is an open speech model from OpenAI that you can run yourself or through a host. Deepgram is a managed service with streaming scale, add ons and support, at usage prices.

**ElevenLabs** leads on creator voice generation, cloning and dubbing. Deepgram leads on transcription infrastructure and voice agent plumbing for products.

**Cartesia** offers fast voice models for developers, with strength in low delay speech generation. Deepgram covers a wider speech stack, from transcription to agents, in one account.

### Compare at a glance

| Feature | Deepgram | Whisper | ElevenLabs | Cartesia |
| --- | --- | --- | --- | --- |
| Free plan | Yes, $200 credit | Open model, host costs vary | Yes | Check official site |
| Paid plans from | Pay as you go by usage | Check official site | Check official site | Check official site |
| Best for | Speech APIs at scale | Self hosted transcription | Creator voices and dubbing | Fast developer voice |
| Live streaming | Yes | Depends on setup | Check official site | Yes |
| Voice agents | Yes | No | Check official site | Yes |

Prices checked 12 December 2026. Check the official site before you build a budget on promo rates.

## Watch: Deepgram in action

No verified video is listed here, because video length could not be confirmed from a reliable source. Start from the official pricing page, where the free credit and rates are listed: https://deepgram.com/pricing

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering free credit, cost after credit, Nova, text to speech, the Voice Agent API, billing, self hosting, compliance, audience and Whisper.

## Source

Facts and prices checked 12 December 2026 against the official Deepgram pricing page, including $200 free credit with no card or expiration, per second billing, Nova language support, add on rates, Growth from $4,000 a year and Enterprise self hosting and compliance terms. Re-check before building: https://deepgram.com/pricing
