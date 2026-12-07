---
id: AIT-0270
title: Inworld AI
slug: inworld-ai
description: "Inworld AI sells realtime voice, speech and language model APIs for game characters, with voice cloning, low latency and Unity and Unreal SDKs."
category: ai-image-tools
subcategory: ""
topics: [npc, voice-ai, game-development]
entities: [inworld-ai]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: What is Inworld AI?
    a: "Inworld AI is a realtime voice AI platform for developers. It sells speech and language model APIs, including first-party text to speech and speech to text, for games, agents and apps."
  - q: Is Inworld AI free?
    a: "Yes, the On-Demand tier costs $0 and is pay as you go. It includes up to 70 minutes of text to speech, 100 custom voices and 2 professional voice clones."
  - q: What happened to Inworld Character Studio?
    a: "Character Studio, the no-code character builder, is retired. Characters are now built in code with the Agent Runtime, using the Unity AI Runtime SDK, the Unreal Agent Runtime SDK or a Node.js voice agent template."
  - q: How much does Inworld AI cost?
    a: "On-Demand is $0 pay as you go. Monthly plans run from Creator at $25 a month to Builder at $100, Developer at $300 and Growth at $1,500, with Enterprise custom priced."
  - q: What is Inworld TTS-2?
    a: "TTS-2 is Inworld's own text to speech model, built for realtime conversations. It costs from $25 per million characters on On-Demand down to $12.50 on Growth, and as low as $5 on Enterprise."
  - q: Does Inworld AI work with Unity and Unreal?
    a: "Yes. Inworld ships a Unity AI Runtime SDK and an Unreal Agent Runtime SDK, plus templates and character examples, so characters run inside your game build."
  - q: Can Inworld AI clone my voice?
    a: "Yes. Inworld supports professional voice clones and up to 30,000 custom voices on higher plans, plus voice design so you can create a voice from a description."
  - q: Does Inworld AI support other languages?
    a: "Yes, its voice and language models cover more than 200 languages, so one character can talk to players around the world."
  - q: Do Inworld credits roll over?
    a: "Yes. Credits included in a monthly plan roll over for up to 3 months, so an unused balance is not lost at the end of the month."
  - q: Is Inworld AI safe for production use?
    a: "Inworld lists SOC 2 Type II and GDPR compliance on every plan, with zero data retention on Developer and up, and HIPAA and BAA add-ons on Growth."
vendor: Inworld AI
officialUrl: https://inworld.ai
pricing:
  free: true
  from: 25
  currency: USD
platforms: [web, unity, unreal, api]
factsCheckedOn: 2026-12-06
alternatives: [convai, elevenlabs, murf-ai]
kind: tool
---

## Summary

Inworld AI is a realtime voice AI platform for developers. It sells speech and language model APIs that give game characters, agents and apps a voice: text to speech, speech to text, voice cloning and low latency responses. On-Demand pricing starts at $0, with monthly plans from $25.

## Key facts

| | |
|---|---|
| What it does | Realtime voice AI APIs for game characters, agents and apps |
| Vendor | Inworld AI |
| Free plan | Yes, On-Demand $0 pay as you go, 70 minutes of TTS included |
| Paid plans from | $25 a month (Creator), Builder $100, Developer $300, Growth $1,500 |
| Current focus | Voice AI APIs: TTS, STT, voice cloning, LLM routing |
| Platforms | Web, Unity, Unreal, API |
| Official site | https://inworld.ai |
| Facts checked on | 6 December 2026 |

## What is Inworld AI?

Inworld AI started in 2021 in Mountain View, California, as a platform for intelligent game characters. Its best-known early work was the NPC engine behind the NEO NPC prototype that Ubisoft showed at GDC 2024 with NVIDIA ACE. In 2026 the company changed direction: it is now a research lab and inference provider for realtime AI, and it sells the building blocks instead of a finished character product.

The platform is a set of APIs. The core products are TTS-2 and TTS-2 Flash, Inworld's own text to speech models, STT 1 for speech to text, a realtime API, and an LLM Router that routes prompts across more than 100 language models. On top of the models sit voice cloning, voice design, voice steering and long-term memory for agents.

The big change to know about: Character Studio, the no-code tool for building characters, is retired. Characters are now built in code with the Agent Runtime. Inworld ships a Unity AI Runtime SDK, an Unreal Agent Runtime SDK and a Node.js voice agent template, with character templates to start from. If you were looking for a drag-and-drop character builder, that product no longer exists, and you should plan for engineering time instead.

> **Tip:** Start on On-Demand and measure your real usage before picking a monthly plan. The free tier includes up to 70 minutes of TTS, which is enough to test a character end to end before you spend anything.

## Features

1. **TTS-2 and TTS-2 Flash.** Inworld's own text to speech models, built for realtime conversations with natural pacing. TTS-2 Flash is the faster, cheaper option for high-volume use.
2. **STT 1 speech to text.** Fast transcription for voice input, so a player can talk to a character and the character hears them in near real time.
3. **Voice cloning and voice design.** Professional voice clones from a recording, up to 30,000 custom voices on higher plans, and voice design to create a voice from a written description.
4. **LLM Router.** Routes prompts across more than 100 language models from one interface, so you can pick the right model per task and swap models without rewriting your code.
5. **Agent Runtime SDKs.** Unity AI Runtime SDK and Unreal Agent Runtime SDK, plus a Node.js voice agent template, put the character inside your game build instead of a separate web tool.
6. **Long-term memory and steering.** Agents can remember past conversations and sessions, and voice steering lets you control tone, pacing and delivery in the moment.

## Use cases

1. **Talking NPCs in a game.** A studio wires Inworld's realtime API into Unity so a quest giver answers the player's spoken questions instead of playing a canned line.
2. **Voice agents for customer support.** A company builds an agent that talks through a support call, transcribes the caller with STT 1 and answers with TTS-2.
3. **Language learning apps.** A learning app gives each learner a conversation partner that speaks in more than 200 languages and corrects them in real time.
4. **Wellness and companion apps.** A wellness app runs a low-latency voice companion that remembers earlier sessions and keeps a consistent tone.
5. **Game prototyping.** A small team prototypes NPC dialogue with the Node.js voice agent template before committing to a full build.
6. **Live event hosts.** A virtual event uses a voice agent to greet attendees, answer questions and hand off to a human host.
7. **Audio content at scale.** A publisher generates narration and character voices across many languages from one set of scripts.
8. **Robotics and smart devices.** A hardware team gives a device a voice interface using Inworld's low-latency speech models.

## Best for

1. **Game studios.** The Unity and Unreal SDKs and the realtime API are built for characters that live inside a game.
2. **Voice agent builders.** Teams building phone agents, support bots and companions get speech, language and memory in one stack.
3. **Apps that need many voices.** Voice design and large custom voice libraries suit products that give each user or character a distinct voice.
4. **High-volume products.** TTS-2 pricing falls as you commit, from $25 per million characters on On-Demand down to $5 on Enterprise, which suits products with heavy usage.

## How to use Inworld AI

1. **Create a free account at inworld.ai.** The On-Demand tier costs nothing and includes up to 70 minutes of TTS, 100 custom voices and 2 professional voice clones.
2. **Pick a model in the playground.** Try TTS-2 and TTS-2 Flash on your own text, test a voice clone or design a voice from a description, and check the latency and quality.
3. **Choose your stack.** For a game, install the Unity AI Runtime SDK or the Unreal Agent Runtime SDK. For a web or phone agent, start from the Node.js voice agent template.
4. **Wire up the realtime API.** Connect your game or app to the realtime API, add the LLM Router for the character's reasoning, and enable long-term memory if the character should remember past sessions.
5. **Test with real players.** Run the character through real conversations, watch the usage and cost in the dashboard, and tune the voice, the steering and the model routing before you ship.

## How to get the best results

1. **Pick the right voice model for the job.** Use TTS-2 for the main character voice and TTS-2 Flash for high-volume or background voices, where the lower per-character cost matters more than the last bit of quality.
2. **Design voices from a description first.** Voice design is faster than recording and cloning, so use it to audition many voices, then clone the winner for production.
3. **Keep prompts short and grounded.** A character that answers from a short, clear instruction and a small knowledge set stays in character better than one with a long, vague system prompt.
4. **Use memory on purpose.** Turn long-term memory on for companions and recurring characters, and leave it off for one-off NPCs, so you do not pay for memory you never use.
5. **Watch your usage early.** Costs scale with how much players talk, so set a monthly plan that matches your traffic, and check the dashboard in the first week to catch runaway usage.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Quest giver character.** "You are [name], a [role] in [setting]. You speak in [tone], you know [three facts], and you never break character or mention that you are an AI system. Answer in two sentences or fewer." Good for an NPC that stays in the world.
2. **Support voice agent.** "You are a support agent for [product]. Greet the caller by name, ask one question at a time, and confirm the [order number] before you look anything up." Good for a phone agent that sounds organised.
3. **Language tutor.** "You are a [language] tutor for a [level] learner. Speak slowly, correct one mistake per reply, and praise the learner once before you correct them." Good for a learning app that keeps the learner talking.

## Pros and cons

**Pros:** first-party TTS and STT models built for realtime use, voice pricing that falls with commitment, more than 200 languages, Unity and Unreal SDKs for characters inside a game, credits that roll over for up to 3 months, and SOC 2 Type II and GDPR on every plan.

**Cons:** Character Studio is retired, so there is no no-code character builder any more and you need engineering time. Costs scale with how much players talk, so a popular character can get expensive. The 2026 pivot means older tutorials and docs about Studio no longer match the product. Self-serve support is community only on the free tier.

## Pricing

Inworld AI uses On-Demand pay as you go plus four monthly plans, in US dollars. Prices checked 6 December 2026 on inworld.ai/pricing.

- **On-Demand, $0.** Pay as you go, no monthly fee. Includes up to 70 minutes of TTS, 100 custom voices, 2 professional voice clones, 100 plus LLM models, a commercial licence and community support. TTS-2 costs $25 per million characters, TTS-2 Flash $15, STT 1 $0.15 an hour, and LLM inference from $0.07 per million input tokens on open models.
- **Creator, $25 a month.** $25 of credits a month, up to 500 custom voices, 4 professional voice clones, 200 plus language models, priority over On-Demand. TTS-2 costs $20 per million characters, TTS-2 Flash $10, STT 1 $0.10 an hour.
- **Builder, $100 a month.** $100 of credits a month, up to 3,000 custom voices, 10 professional voice clones, priority email support. TTS-2 costs $17.50 per million characters, TTS-2 Flash $9, STT 1 $0.08 an hour.
- **Developer, $300 a month.** $300 of credits a month, up to 10,000 custom voices, 25 professional voice clones, zero data retention, dedicated support engineer, priority email support. TTS-2 costs $15 per million characters, TTS-2 Flash $8, STT 1 $0.07 an hour.
- **Growth, $1,500 a month.** $1,500 of credits a month, up to 30,000 custom voices, 40 professional voice clones, priority phone support, EU and India data residency, HIPAA and BAA add-ons, dedicated customer success. TTS-2 costs $12.50 per million characters, TTS-2 Flash $7, STT 1 $0.06 an hour.
- **Enterprise, custom.** TTS-2 as low as $5 per million characters, custom STT rates, SLA and DPA, EU and India data residency, dedicated account manager, Slack support and dedicated customer success.

Credits included in a monthly plan roll over for up to 3 months. On-Demand and monthly plans both carry a commercial licence, GDPR and SOC 2 Type II compliance.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Inworld AI monthly prices: On-Demand 0 dollars, Creator 25 dollars, Builder 100 dollars, Developer 300 dollars, Growth 1500 dollars">
<title>Inworld AI monthly prices</title>
<text x="0" y="20" font-size="13" fill="#0f1e3d">On-Demand</text>
<rect x="110" y="8" width="4" height="16" fill="#2563eb" />
<text x="120" y="20" font-size="13" fill="#0f1e3d">$0</text>
<text x="0" y="50" font-size="13" fill="#0f1e3d">Creator</text>
<rect x="110" y="38" width="5" height="16" fill="#2563eb" />
<text x="121" y="50" font-size="13" fill="#0f1e3d">$25</text>
<text x="0" y="80" font-size="13" fill="#0f1e3d">Builder</text>
<rect x="110" y="68" width="20" height="16" fill="#2563eb" />
<text x="136" y="80" font-size="13" fill="#0f1e3d">$100</text>
<text x="0" y="110" font-size="13" fill="#0f1e3d">Developer</text>
<rect x="110" y="98" width="60" height="16" fill="#2563eb" />
<text x="176" y="110" font-size="13" fill="#0f1e3d">$300</text>
<text x="0" y="140" font-size="13" fill="#0f1e3d">Growth</text>
<rect x="110" y="128" width="300" height="16" fill="#7c3aed" />
<text x="416" y="140" font-size="13" fill="#0f1e3d">$1,500</text>
<text x="0" y="168" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. On-Demand is $0 pay as you go.</text>
</svg>

## Responsible use

> **Note:** Voice cloning is powerful and easy to misuse. Clone only voices you have a clear right to use, with the speaker's consent, and label cloned voices in your product so players know who they are talking to.

Get consent in writing before you clone a real person's voice, and keep that record. Do not build a character that impersonates a real person without permission, and do not use a cloned voice for scams, pranks or deceptive calls. Test your character for harmful or biased replies before it talks to players, and give players a way to report bad output. If your product serves children, check the age rules for voice data in your region first.

## Inworld AI vs alternatives

**Convai** is the closest rival. It is a hosted platform with a no-code character builder, built-in memory, vision and actions, and plugins for Unity, Unreal and WebGL. Inworld is the better pick if you want to own the stack and pay per use for first-party speech models, while Convai is the better pick if you want a finished character product with less engineering.

**ElevenLabs** is the best-known voice platform, with the widest voice library and strong dubbing tools. Inworld is the better pick for game characters, because of the Unity and Unreal SDKs and the LLM Router, while ElevenLabs is the better pick for narration, dubbing and audiobooks.

**Murf AI** is a simpler voiceover studio with a free plan and paid plans from $29 a month, aimed at video and presentation narration. Inworld is the better pick for realtime, interactive characters, while Murf is the better pick for one-off voiceovers.

### Compare at a glance

| | Inworld AI | Convai | ElevenLabs | Murf AI |
|---|---|---|---|---|
| Free plan | Yes, $0 On-Demand | Yes, 100 interactions a month | Yes | Yes |
| Paid plans from | $25 a month (Creator) | $29 a month (Indie Dev) | $6 a month (Starter) | $29 a month (Creator) |
| Best for | Realtime game characters | Hosted NPC platform | Voice library and dubbing | Simple voiceovers |
| Voice cloning | Yes | Yes, voice cloning | Yes | Yes, voice cloning |
| Unity and Unreal SDKs | Yes | Yes | API only | No |
| No-code character builder | No, Studio retired | Yes | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Inworld AI in action

Two videos, both checked 6 December 2026:

- **Unity Tutorial: Give NPCs a Voice and Memory** (YouTube, Binary Lunar). A hands-on walkthrough that connects Inworld to Unity so an NPC can talk and remember the player. Note that it covers the earlier Unity integration, so check the current docs for the Agent Runtime setup. [Watch on YouTube](https://www.youtube.com/watch?v=gUCahPSAut4)
- **Inworld AI SDK Tutorial** (YouTube, Inworld AI). An official tutorial that sets up the Inworld SDK and builds a first talking character. [Watch on YouTube](https://www.youtube.com/watch?v=jqNttRE3nD4)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what Inworld AI is, the free tier, the retired Character Studio, pricing, TTS-2, Unity and Unreal, voice cloning, languages, credit rollover and production safety.

## Source

Facts and prices checked 6 December 2026 on inworld.ai/pricing and inworld.ai, with the Character Studio retirement corroborated by independent reads dated 29 November to 6 December 2026. Re-check on the official site before publishing: https://inworld.ai
