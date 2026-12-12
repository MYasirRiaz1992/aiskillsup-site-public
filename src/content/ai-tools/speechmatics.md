---
id: AIT-0862
title: Speechmatics
slug: speechmatics
description: "Speechmatics is a speech to text API for recorded and live audio in 55 plus languages. New accounts get $100 in credit, then pay per audio hour."
category: ai-audio-tools
subcategory: Speech to Text APIs
topics: [transcription, speech recognition, voice agents]
entities: [speechmatics]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Speechmatics free?"
    a: "New accounts get $100 in credit with no card required in current readings. Credits were reported as valid for 12 months, and access pauses when they run out unless you add funds."
  - q: "How much does Speechmatics cost?"
    a: "It is priced per audio hour by model. Melia 1 batch list price was $0.24 an hour, or $0.16 with model training opt in, in late 2026 readings. Real time and higher accuracy models cost more."
  - q: "What languages does Speechmatics support?"
    a: "Speechmatics supports 55 plus languages. Its Melia 1 model handles code switching across supported languages in one pass, so speakers can mix languages mid conversation."
  - q: "Does Speechmatics work in real time?"
    a: "Yes. Real time transcription is available for live captions, call analytics and voice agents, with models priced per audio hour."
  - q: "Does Speechmatics label speakers?"
    a: "Yes. Speaker diarisation is included, including in real time in current product pages, so transcripts can show who spoke when."
  - q: "What is Melia 1?"
    a: "Melia 1 is the multilingual Speechmatics model for batch and real time transcription across 55 plus languages, with native code switching and the lowest list price in the range."
  - q: "Does Speechmatics offer text to speech?"
    a: "Yes. Text to speech is metered per character in current pricing readings, with the first 1 million characters free."
  - q: "Can Speechmatics run on my own servers?"
    a: "Enterprise deployment options include private cloud and on premises setups in product material. Terms and pricing are handled with the sales team."
  - q: "Is Speechmatics good for beginners?"
    a: "It is a developer API, so it suits people building a product. If you only need meeting notes in an app, a finished transcription app is easier."
  - q: "What are good Speechmatics alternatives?"
    a: "AssemblyAI and Deepgram are speech APIs with free credits, and Whisper is the open model route for running transcription yourself."
vendor: Speechmatics
officialUrl: https://www.speechmatics.com
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [assemblyai, deepgram, whisper]
kind: tool
---

## Summary

Speechmatics is a speech to text API for recorded files, live streams and voice agents. It covers 55 plus languages, handles speakers who mix languages mid conversation, labels who spoke when and can also synthesise speech. New accounts get $100 in credit with no card in current readings, then usage is priced per audio hour by model.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Speech to text API for batch and real time audio, plus text to speech |
| Vendor | Speechmatics |
| Free access | $100 in sign up credit, no card, reported valid for 12 months |
| Paid pricing | Per audio hour by model, Melia 1 batch list $0.24 an hour in late 2026 readings |
| Languages | 55 plus, with code switching in the Melia 1 model |
| Platforms | Web API and portal |
| Official site | https://www.speechmatics.com |
| Facts checked on | 12 December 2026 |

## What is Speechmatics?

Speechmatics turns speech into text for products that need transcripts, captions, search over audio or voice control. You send recorded audio to the batch API or stream live audio to the real time API, and you receive words with timings, speaker labels and confidence information your app can display or store. It is infrastructure, not a meeting notes app. The value is that your own product gets transcription without your team training or hosting a speech model.

The model range is the main choice. Melia 1 is the multilingual model, built for 55 plus languages with native code switching, which means a speaker can move between languages in one conversation without your app picking a language first. That matters for global support calls, multilingual meetings and media with mixed speech. Enhanced is positioned as the highest accuracy single language option. Standard balances speed and cost. Oak 1 targets clinical audio. Linden 1 targets real time voice agents where low delay matters as much as accuracy.

Pricing follows the model and the mode. Late 2026 readings of the official pricing page list Melia 1 batch at $0.24 an hour, with a lower $0.16 rate when model training opt in applies. Real time costs more than batch for most models. Speaker diarisation is included rather than sold as an add on in current product pages, and custom vocabulary is supported on some models. Melia 1 custom dictionary support was reported as not yet available, so check model documentation if your audio is full of product names or medical terms.

The free starting point is generous for evaluation. Current readings report $100 in credit for new accounts with no card, valid for 12 months, plus the first 1 million text to speech characters free. At list rates that credit covers hundreds of hours on the cheapest batch model, enough to test real audio rather than a demo clip. When credit runs out, access pauses until you add funds, so a production app needs billing, usage alerts and a fallback plan before launch.

## Features

1. **Batch transcription.** Send recorded meetings, calls, podcasts and videos, then receive timed transcripts your app can search, caption or summarise.
2. **Real time transcription.** Stream live audio for captions, call analytics and voice agents, with speaker labels available during the conversation.
3. **Multilingual code switching.** Melia 1 handles 55 plus languages in one pass, including speakers who mix languages mid sentence.
4. **Speaker diarisation.** Transcripts separate speakers, which makes meeting notes, interviews and call review far easier to read.
5. **Model choice by job.** Pick multilingual, high accuracy, clinical or voice agent models instead of forcing every use case through one setting.
6. **Text to speech.** Generate spoken replies for voice products, metered per character, with a free first allowance in current readings.

## Use cases

1. **Meeting transcription in a product.** A software team adds searchable transcripts and speaker labels to its meeting tool without building speech models.
2. **Call centre analytics.** A support leader transcribes calls in several languages and searches for refund requests, complaints and compliance phrases.
3. **Live captions.** An events platform captions talks in real time so attendees can follow in a noisy room or a second language.
4. **Voice agents.** A booking service listens to callers, transcribes with low delay and passes text to an agent that answers or books.
5. **Media archives.** A publisher transcribes years of interviews and video so editors can search quotes by keyword and speaker.
6. **Clinical dictation.** A health product evaluates the clinical model on medical vocabulary, with strict consent and data handling rules.
7. **Podcast production.** A producer generates timed transcripts for show notes, chapters, quotes and accessibility.
8. **Language learning.** An app transcribes learner speech, compares it with target phrases and shows where pronunciation drifted.

## Best for

1. **Developers building voice features.** A documented API, model choice and free credit make evaluation fast before production billing starts.
2. **Multilingual products.** Code switching across 55 plus languages is the clearest reason to pick Speechmatics over a single language setup.
3. **Teams needing speaker labels.** Included diarisation, including real time, saves bolting on a second service.
4. **Regulated or private deployments.** Enterprise private cloud and on premises options suit organisations that cannot send audio to a shared cloud.

## How to use Speechmatics

1. **Create an account.** Open the official site and sign up. Current readings report $100 in credit with no card required.
2. **Get an API key.** Use the portal to create keys and keep them in server side secrets, never in browser code or public repositories.
3. **Test with real audio.** Send a batch file with accents, background noise and your hardest vocabulary. Compare models on the same clip.
4. **Choose batch or real time.** Use batch for recordings and archives. Use real time only when live text changes what the user sees or hears.
5. **Add billing guardrails.** Set usage alerts, monitor hours by model and decide what your app does if credit or budget runs out.

## How to get the best results

1. **Test on your worst audio.** Clean studio speech tells you little. Use phone calls, overlapping speakers and room echo from real users.
2. **Pick the model for the job.** Melia 1 suits mixed languages, Enhanced suits accuracy first work and Linden 1 suits voice agents. Do not default blindly.
3. **Send clean audio where you can.** A close microphone and sensible volume beat any model upgrade. Remove long silence before batch jobs to save cost.
4. **Handle names and terms.** Check custom vocabulary support for your model and test product names, places and medical or legal terms explicitly.
5. **Design for errors.** Show confidence where it matters, let users correct transcripts and never automate payments or medical decisions from raw speech alone.

## Prompts to try

Speechmatics is an API rather than a chat tool. These four test briefs help you evaluate it with your own audio.

1. **Mixed language test.** "Transcribe a support call where the caller switches between English and [second language]. Check speaker labels and every price or date mentioned." Good for Melia 1 evaluation.
2. **Noisy meeting test.** "Transcribe a meeting recorded on a laptop microphone with three speakers and one interruption. Compare Melia 1 and Enhanced word by word." Good for model choice.
3. **Voice agent test.** "Stream a booking request with a name, date and phone number. Measure delay from end of speech to final text and check number accuracy." Good for Linden 1 evaluation.
4. **Archive search test.** "Transcribe ten podcast episodes, index the text and search for [topic]. Check that timestamps land on the right sentence." Good for media workflows.

## Pros and cons

**Pros:** strong multilingual and code switching story, batch and real time in one API, speaker diarisation included, clear per hour model pricing and a large free credit for real evaluation. Enterprise deployment options help where audio cannot leave your environment.

**Cons:** it is a developer API, not a finished app for non technical users. The cheapest rates depend on model choice and training opt in, so headline prices need careful reading. Custom dictionary support varies by model. When free credit ends, access pauses unless billing is in place.

## Pricing

Speechmatics is usage priced. The figures below come from late 2026 readings of the official pricing page and product pages, checked on 12 December 2026. There is no single monthly starting price, so this page does not invent one in the pricing field above.

- **Free credit.** New accounts get $100 in credit with no card in current readings, reported valid for 12 months, with 2 concurrent real time sessions. The first 1 million text to speech characters were reported free.
- **Batch transcription.** Melia 1 list $0.24 an hour, Oak 1 $0.30, Standard $0.45 and Enhanced $0.75 in late 2026 readings. Lower rates apply with model training opt in, including Melia 1 at $0.16.
- **Real time transcription.** Linden 1 list $0.30 an hour, Melia 1 $0.40, Standard $0.45, Oak 1 $0.46 and Enhanced $0.80 in late 2026 readings, with opt in discounts on some models.
- **Text to speech.** Metered per character, reported at $0.011 per 1,000 characters after the free first allowance.
- **Enterprise.** Volume pricing, higher concurrency and private deployment are handled by quote.

Discounts for prepaid credits, annual commitments and training opt in can change the effective rate a lot. Model the cost with your real hours, language mix and accuracy needs before committing.

## Responsible use

Get consent before recording and transcribing people, and follow local recording and privacy law. Speech transcripts can contain health, financial and identity details, so encrypt storage, limit access and set retention rules. Decide carefully before opting in to model training discounts with sensitive audio. Review transcripts before using them for discipline, medical, legal or financial decisions, because speech recognition still makes errors.

## Speechmatics vs alternatives

**AssemblyAI** is a speech API with recorded and live transcription, speaker labels and audio intelligence features, plus free credit for evaluation. Speechmatics stands out for multilingual code switching and included diarisation.

**Deepgram** is a speech API known for fast transcription and voice agent tooling. Compare both on your own accented and noisy audio rather than on headline accuracy claims.

**Whisper** is the open model route. Running it yourself gives control and no per hour API bill, but your team owns hosting, scaling, updates and support.

### Compare at a glance

| Feature | Speechmatics | AssemblyAI | Deepgram | Whisper |
|---|---|---|---|---|
| Free access | $100 credit reported | Free credit | Free credit | Free model, your hosting |
| Paid pricing | Per audio hour by model | Per audio hour | Per audio hour | Hosting cost |
| Best for | Multilingual and code switching | Audio intelligence features | Fast voice products | Self hosting control |
| Real time | Yes | Yes | Yes | Depends on your setup |
| Speaker labels | Yes, included | Yes | Yes | Depends on your setup |
| Finished app | No, API | No, API | No, API | No, model |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Speechmatics in action

No video with a verified length was available when this page was checked, so no video is embedded here. Start from the official site at https://www.speechmatics.com and use the free credit to test the models on your own audio.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering free credit, per hour pricing, languages, real time use, speaker labels, Melia 1, text to speech, private deployment, beginners and alternatives.

## Source

Facts and prices checked 12 December 2026 against Speechmatics official product and comparison pages, with late 2026 readings of the official pricing page for per hour rates and free credit terms. Re-check on the official site before publishing: https://www.speechmatics.com
