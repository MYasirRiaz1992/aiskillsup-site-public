---
id: AIT-1188
title: Piper TTS
slug: piper-tts
description: "Piper TTS is a free local text to speech engine with more than 100 voices. It runs offline on modest hardware for home and app use."
category: ai-audio-tools
subcategory: AI Voice Generators
topics: [text to speech, local voice, open source, offline speech, home automation]
entities: [piper tts, open home foundation, home assistant, nvda]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Piper TTS free?"
    a: "Yes. Piper TTS is free to download and use, and there is no paid tier. You pay for your own hardware and your own time."
  - q: "Does Piper TTS work offline?"
    a: "Yes. Piper runs on your own computer after you download a voice, so speech can be made without an internet connection."
  - q: "How do I install Piper TTS?"
    a: "The official project gives the command pip install piper-tts for Python users. Other routes are linked from the project page for the command line, a web server and program libraries."
  - q: "How many voices does Piper TTS have?"
    a: "Readings in December 2026 put the choice at more than 100 voices across more than 30 languages. Each voice is its own model file that you download and load."
  - q: "Can I use Piper TTS for commercial work?"
    a: "Check two licences first. The maintained code is under GPL 3.0 or later, and each voice has its own licence from its training data. Read the licence for the exact voice before commercial use."
  - q: "What licence does Piper TTS use now?"
    a: "The maintained project at OHF Voice uses GPL 3.0 or later. The older rhasspy piper project was archived on 6 October 2025 under the MIT licence, and development moved to the new home."
  - q: "Can Piper TTS clone my voice?"
    a: "No. Piper does not offer voice cloning. You choose from ready made voices, or you train a new voice with the training tools and suitable recordings."
  - q: "What hardware does Piper TTS need?"
    a: "Piper is made to run fast on modest processor hardware, including devices in the Raspberry Pi class. A normal laptop or desktop computer is enough for everyday use."
  - q: "Who uses Piper TTS?"
    a: "The project page lists users that include Home Assistant and NVDA. It suits home automation, screen reading, apps and devices that need speech without a cloud service."
  - q: "Who maintains Piper TTS?"
    a: "The Open Home Foundation hosts the maintained project and says it is looking for maintainers. Contact details are given in the project readme."
vendor: Open Home Foundation
officialUrl: https://github.com/OHF-Voice/piper1-gpl
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [elevenlabs, kokoro, playht]
kind: tool
---

## Summary

Piper TTS is a free neural text to speech engine that runs on your own computer. You give it text, pick a voice, and it speaks the words aloud or saves them as audio. It works offline, it runs on modest hardware, and it has no paid tier. The maintained project is hosted by the Open Home Foundation, and the code is now under the GPL 3.0 licence or later. Voices are separate downloads, and each voice carries its own licence, so commercial users must check the voice as well as the code.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Turns written text into spoken audio on your own device |
| Vendor | Open Home Foundation |
| Free plan | Yes, fully free with no paid tier |
| Paid plans | None, you pay for your own hardware and time |
| Voices | More than 100 voices across more than 30 languages in December 2026 readings |
| Voice format | Each voice is an individual ONNX model file |
| Code licence | GPL 3.0 or later on the maintained project |
| Voice licences | Each voice licence comes from its training data |
| Platforms | Windows, macOS, Linux |
| Install command | `pip install piper-tts` |
| Official site | https://github.com/OHF-Voice/piper1-gpl |
| Facts checked on | 12 December 2026 |

## What is Piper TTS?

Piper TTS is a fast and local neural text to speech engine. Neural means the voice is produced by a trained model rather than by stitching together recorded fragments. Local means the work happens on your machine. Your text does not need to travel to a cloud service, and no account stands between you and the speech.

Many voice services charge by the character and need an internet connection for every request. Piper takes the other path. You download the engine and a voice once, then speak as much text as your hardware can handle.

The engine embeds `espeak-ng` for phonemization. Phonemization is the step that turns written words into the sounds that make them up, so the model knows how a word should be pronounced. Handling that step inside the package keeps setup simpler than asking every user to wire together separate tools.

Piper has a history that users should understand. The original project lived at rhasspy piper under the MIT licence. That repository was archived on 6 October 2025. Development moved to the Open Home Foundation project, and the maintained code there is under GPL 3.0 or later. The latest release noted in December 2026 readings was version 1.8.0, dated 4 September 2026. If you find old guides that describe Piper as MIT licensed, they describe the archived project, not the maintained one.

The voices need the same care. A Piper voice is an individual ONNX model, which is a portable file format for trained models. Readings in December 2026 counted more than 100 voices across more than 30 languages. Each voice was trained on its own recordings, and the licence for that voice comes from its training data. Two voices can sit side by side in the catalogue with different terms. The code licence alone does not settle what you may do with a voice.

The project page lists Home Assistant and NVDA among its users. Both need speech that is quick, private and dependable. The Open Home Foundation also says it is looking for maintainers, with contact details in the readme.

## Features

1. **Local neural speech.** Piper turns text into natural sounding speech on your own device. No cloud account is needed, and your words stay on your machine.
2. **More than 100 voices.** December 2026 readings counted more than 100 voices across more than 30 languages. Each voice is a separate ONNX model, so you download only the voices you need.
3. **Simple Python install.** The official route starts with `pip install piper-tts`. From there, Python users can call the engine inside their own programs.
4. **Several ways to run it.** The project links guides for the command line, a web server, a Python interface and a C and C++ interface. You can speak a line by hand or build speech into an app.
5. **Built in pronunciation help.** Piper embeds `espeak-ng` to turn words into sounds before the voice model speaks them. This helps with names and unusual words, though it cannot guess every pronunciation.
6. **Training for new voices.** The project links documentation for training new voices from recordings. There is no voice cloning button, so a new voice is a training project with its own data and licence questions.

## Use cases

1. **A speaking smart home.** A family runs Home Assistant and wants the house to announce that the washing is done. Piper speaks the message locally, even if the internet line is down.
2. **Screen reading support.** A blind user needs fast speech for menus, messages and documents. Piper is listed among the tools used with NVDA, where speed and privacy both count.
3. **Offline learning tools.** A teacher in a school with weak internet prepares spoken lessons on a laptop. The voices keep working in the classroom without a connection.
4. **App speech without per use fees.** A small team adds spoken alerts to a desktop app. With Piper, a million spoken lines cost hardware time, not a growing cloud bill.
5. **Reading long documents aloud.** A writer listens to a draft chapter to catch clumsy sentences. Local speech makes long listening sessions free and private.
6. **Devices with small processors.** A maker builds a talking clock or a farm sensor box on a Raspberry Pi class board. Piper is made for modest hardware of that kind.
7. **Private notes and records.** A clinic worker or lawyer needs text read aloud without sending sensitive words to a cloud service. Local speech keeps the text on the device.
8. **Language practice.** A learner downloads voices in the language they study and hears phrases spoken on demand. Trying many phrases costs nothing beyond time.

## Best for

1. **Home automation users.** People who run Home Assistant or similar systems and want private speech that works during an internet outage.
2. **Developers building speech into apps.** The command line, web server and program interfaces make Piper easy to place inside other software, under the GPL terms.
3. **Users who need offline speech.** Schools, clinics, workshops and rural homes where a connection is slow, costly or absent.
4. **Anyone who speaks a lot of text.** Heavy daily use is free after setup, so cost does not grow with every sentence.

## How to use Piper TTS

1. **Open the official project page.** Start at https://github.com/OHF-Voice/piper1-gpl and read the readme. It links the install guides, voice samples, voice licensing notes and training documents.
2. **Install the engine.** For Python, run `pip install piper-tts`. If you prefer another route, follow the linked guide for the command line or the web server.
3. **Listen to voice samples.** Use the demo samples linked from the project to hear voices in your language. Pick a voice that is clear at the speed you need, not only pleasant in a short clip.
4. **Download your chosen voice.** Each voice is its own ONNX model file. Save it where your program or command can find it, and note the licence that comes with that voice.
5. **Speak your first line.** Send a short sentence through the command line or your program and listen with care. Then try names, numbers and long sentences before you trust it with real work.

## How to get the best results

1. **Choose the voice for the job.** A warm voice for stories may be too slow for screen reading. Test voices with the kind of text you will really speak, at real length.
2. **Write text the way it should sound.** Spell out numbers, dates and short forms when the reading matters. A line that reads well on screen can still trip a voice model.
3. **Break long text into sentences.** Shorter chunks are easier to check, easier to redo and kinder to small hardware. Keep one idea in each spoken line where you can.
4. **Check names and places by ear.** Pronunciation tools help, but names from other languages can still come out wrong. Listen once, adjust the spelling for speech, and keep a small list of fixes.
5. **Record your licence notes.** Write down the code licence and the licence of every voice you ship. That one habit prevents painful surprises when a hobby project turns into paid work.

## Prompts to try

Piper takes lines to speak rather than chat prompts. Try these four lines with your chosen voice.

1. **A home announcement.** "The washing machine has finished. Please move the clothes to the dryer when you have a moment." Good for testing clarity at a distance.
2. **A numbers test.** "Your train leaves at half past nine, and the ticket costs forty two dollars." Good for checking how numbers and times are spoken.
3. **A names test.** "Muhammad will meet Priya and Tomasz near the library at noon." Good for hearing how the voice handles names from different languages.
4. **A long sentence test.** "When the rain stopped, we opened the windows, made tea, and read the letter together in the quiet room." Good for judging rhythm over a full breath.

## Pros and cons

**Pros:** Piper is fully free with no paid tier and no per use charge. It runs offline on modest hardware, including Raspberry Pi class devices, so speech stays private and dependable. The voice choice is wide, with more than 100 voices across more than 30 languages in December 2026 readings. Developers get several routes in, from the command line to program interfaces, and real projects such as Home Assistant and NVDA already use it.

**Cons:** Setup takes more skill than opening a website, and there is no voice cloning. The maintained code moved from the MIT licence of the archived project to GPL 3.0 or later, which some product teams cannot accept. Each voice has its own licence from its training data, so commercial use needs a check for every voice. Voice quality varies by language and by voice, and the foundation is still looking for maintainers, so support depends on the community.

## Pricing

Piper TTS has no paid tier. The engine is free to download, the voices are free to download, and speaking more text does not raise a bill. Prices were checked on 12 December 2026.

**Free, 0 dollars.** The full engine, the command line, the web server route and the program interfaces, under GPL 3.0 or later. Voices are separate downloads, each under the licence that comes from its training data.

Your real costs are your own hardware and time. A computer you already own is usually enough. Training a new voice also costs recording, cleaning and computing time. There is no subscription to cancel.

## Responsible use

Tell people when a voice is made by a machine. Do not imitate a real person without clear permission, and remember that training a voice on recordings raises consent and licence questions. Check each voice licence before commercial use, and respect the GPL terms when you share software that includes Piper. Take care with spoken output in shared spaces, since speech can be overheard.

## Piper TTS vs alternatives

**ElevenLabs** is a cloud voice service with polished voices and voice cloning. Paid plans were listed from 6 dollars a month in recent readings of its official pricing, with a free plan for light use. It is easier for a beginner and stronger for expressive narration, but every request needs the internet and heavy use costs real money. Piper wins on privacy, offline use and cost at scale.

**Kokoro** is another free voice model that runs on your own hardware. Piper offers a wider voice catalogue across many languages and deep roots in home automation and screen reading. Try both with your own text before you choose.

**PlayHT** is a cloud service for creators who want ready made voices in a browser studio, with cloning routes Piper does not offer. You depend on a connection, an account and a subscription. Check the official site for current prices.

### Compare at a glance

| Feature | Piper TTS | ElevenLabs | Kokoro | PlayHT |
| --- | --- | --- | --- | --- |
| Free option | Yes, fully free | Yes, free plan | Yes, free model | Check official site |
| Paid plans from | No paid tier | 6 dollars a month | No paid tier for the model | Check official site |
| Runs offline | Yes | No | Yes | No |
| Voice cloning | No | Yes | No | Yes |
| Best for | Private local speech and devices | Expressive cloud narration | Local speech with its voice set | Browser based creator voices |
| Licence care | GPL code and per voice licences | Service terms | Model licence terms | Service terms |

Rival prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Piper TTS in action

No verified video is listed here. Hear voice samples and read the guides on the official project page at https://github.com/OHF-Voice/piper1-gpl before you install.

## Frequently asked questions

Ten questions and answers are held in the page data above. They cover the free price, offline use, install steps, voice counts, commercial use, the licence change, voice cloning, hardware needs, known users and who maintains the project.

## Source

Facts checked 12 December 2026 against the official project page at https://github.com/OHF-Voice/piper1-gpl and December 2026 readings of the project history, releases and voice catalogue. Rival prices were checked against official pricing where stated. Check licences again and prices on the official sites before commercial use.
