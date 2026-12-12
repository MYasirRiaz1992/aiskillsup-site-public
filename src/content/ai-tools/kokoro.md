---
id: AIT-1112
title: Kokoro
slug: kokoro
description: "Kokoro is a free open source text to speech model with 54 voices in 8 languages. Run it locally with Python under the Apache 2.0 licence."
category: ai-audio-tools
subcategory: AI Voice Generators
topics: [text to speech, voice generation, open source, local ai]
entities: [kokoro, hexgrad, hugging face]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Kokoro free to use?"
    a: "Yes. Kokoro is free to download and run. The model weights use the Apache 2.0 licence. You pay only for your own computer or server time."
  - q: "Can I use Kokoro for commercial work?"
    a: "Yes, in general. The Apache 2.0 licence allows commercial use, and the official model page welcomes deployment in real use cases and commercial services. Read the licence and keep its notices."
  - q: "How many voices and languages does Kokoro have?"
    a: "Version 1.0 has 54 voices across 8 languages. English includes American and British voices. The other languages are Spanish, French, Hindi, Italian, Japanese, Brazilian Portuguese and Mandarin Chinese."
  - q: "How large is the Kokoro model?"
    a: "Kokoro has 82 million parameters. A small model is easier to download, store and run on ordinary hardware. That is small for a modern speech model, so it can run on modest hardware compared with much larger models."
  - q: "Does Kokoro clone voices?"
    a: "No. Kokoro speaks with its built in preset voices. It does not copy a real person voice from a short sample."
  - q: "Do I need coding skill to use Kokoro?"
    a: "For local use, yes, some basic Python skill helps. You install a package, run a short script and save the audio file. A hosted demo on Hugging Face lets you listen first without local setup."
  - q: "Does Kokoro need a graphics card?"
    a: "A graphics card can help, but the model is small. The official example can run on a central processor when no graphics card is available, though long scripts will take more time."
  - q: "Can Kokoro run offline?"
    a: "Yes, after you download the model and voices, local generation can work without sending your text to a hosted service. That helps with private scripts."
  - q: "What audio does Kokoro produce?"
    a: "The official example produces audio at 24 kilohertz and saves it as a wav file. You can convert that file for video, podcast or app use."
  - q: "Where is the official Kokoro site?"
    a: "Use the hexgrad pages on GitHub and Hugging Face. The model page warns that sites with kokoro in the root domain are not owned by or linked to the author."
vendor: hexgrad
officialUrl: https://github.com/hexgrad/kokoro
pricing:
  free: true
  currency: USD
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [elevenlabs, bark, playht]
kind: tool
---

## Summary

Kokoro is a free open source model that turns written text into spoken audio. It has 82 million parameters, which is small for this kind of tool. Version 1.0 offers 54 preset voices across 8 languages. You can try a hosted demo on Hugging Face, or download the model and run it on your own computer with Python. The weights use the Apache 2.0 licence, so personal and commercial use are allowed under that licence. There is no Kokoro subscription to buy. Your main cost is your own hardware or server time. The trade off is setup. Kokoro is a model and a code library, not a polished studio app with buttons for every task.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Turns text into spoken audio with preset voices |
| Vendor | hexgrad |
| Licence | Apache 2.0 for the model weights |
| Free | Yes, free to download and run |
| Model size | 82 million parameters |
| Current main release | Version 1.0, published 27 January 2025 |
| Voices | 54 preset voices |
| Languages | 8 languages, with American and British English voices |
| Platforms | Web demo, plus local use on Linux, macOS and Windows with Python |
| Official site | https://github.com/hexgrad/kokoro |
| Model page | https://huggingface.co/hexgrad/Kokoro-82M |
| Facts checked on | 12 December 2026 |

## What is Kokoro?

Kokoro is an open weight text to speech model from hexgrad. Open weight means the trained model files are public. You can download them, inspect the licence, and run the model yourself. That is different from a hosted voice service where the model stays on a company server and you pay for each minute or character.

The model page claims quality comparable to larger models with faster and cheaper running. Treat that as a claim and judge with your own ears using your real script.

Version 1.0 was published on 27 January 2025 and trained on a few hundred hours of audio. The model page says training used permissive or non copyrighted audio and phoneme labels. The architecture is based on StyleTTS 2 and ISTFTNet.

Kokoro gives you a small free speech engine that you control. You choose the voice and text and where files live. You also handle setup, updates and support yourself.

One warning from the official page is worth repeating. Sites with kokoro in the root domain are not owned by the model author and are not linked to the model page. Download from the official GitHub and Hugging Face pages linked in this guide. Do not pay a lookalike site for the free model, and do not upload private scripts to a wrapper you cannot verify.

## Features

1. **Small open model.** Kokoro has 82 million parameters. A small model is easier to download, store and run on ordinary hardware.
2. **54 preset voices.** Version 1.0 includes 54 voices. Pick one voice for a series and keep it steady so listeners know your sound.
3. **8 languages.** The voice set covers English, Spanish, French, Hindi, Italian, Japanese, Brazilian Portuguese and Mandarin Chinese.
4. **Apache 2.0 licence.** The weights can be used in personal projects and production work under the Apache 2.0 terms. Keep licence notices and check extra parts you add.
5. **Python library.** You can install the library with pip and call it from a script. That makes batch work possible for many lesson or video scripts at once.
6. **Hosted demo and samples.** Hugging Face hosts a demo linked from the model page. Use it to hear voices before you install anything.

## Use cases

1. **Video narration.** A creator writes a script, generates a clean voice track, and edits it with screen recordings or slides.
2. **Course lessons.** A teacher can turn written lessons into audio for learners who prefer to listen.
3. **Audio versions of articles.** A blog can offer a listen option for long posts.
4. **App speech.** A developer can bundle or host Kokoro to read alerts, instructions or study cards inside an app.
5. **Accessibility drafts.** A team can make quick audio drafts of documents for review.
6. **Podcast segments.** A host can generate intros, sponsor reads for review, or short explainer parts.
7. **Language practice.** Learners can hear the same sentence in a target language voice, then repeat it.
8. **Private document reading.** A user can read private notes aloud on a local machine without sending the text to a hosted voice service.

## Best for

1. **Creators who publish often.** If you make many videos or lessons, free local generation can beat paying for every character.
2. **Developers.** Kokoro fits products that need speech without a large model bill.
3. **Privacy aware teams.** Local use keeps scripts on your machine after download.
4. **Experimenters.** Students and hobby users can study a real speech model, try voices, and learn how text becomes sound.

## How to use Kokoro

1. **Listen before you install.** Open the official model page on Hugging Face and follow the demo link.
2. **Set up Python.** Install a current Python version on Linux, macOS or Windows.
3. **Install the library and helpers.** The official example installs the kokoro package and soundfile with pip, and installs espeak-ng as a system helper for pronunciation.
4. **Run a short script.** The official example creates a pipeline with a language code, passes text and a voice name such as af_heart, and saves each audio chunk as a wav file at 24 kilohertz.
5. **Build your workflow.** Split long text into clear paragraphs or scenes.

## How to get the best results

1. **Write for the ear.** Short sentences sound better than dense written prose.
2. **Fix names and numbers in text.** Spell out tricky names the way they should sound when needed.
3. **Match language code and voice.** The pipeline language must match the voice you choose.
4. **Test one minute before one hour.** Generate a short sample with your hardest words.
5. **Edit the audio, not just the text.** Trim long silences, level the volume, and add music or pauses in your editor.

## Prompts to try

Kokoro reads the text you give it, so treat these as sample scripts. Replace the bracket parts with your own words, then listen and revise.

1. "Welcome to [channel name]. In this lesson, you will learn [topic] in simple steps. By the end, you will be able to [result]."
2. "This is [product name]. It helps [audience] solve [problem] without [pain point]. Visit [website] to learn more."
3. "Chapter [number]. [Title]. The story begins in [place], where [character] faces a choice that changes everything."
4. "Reminder for [team name]. The meeting starts at [time] on [day]. Please bring [item] and review [document] before you arrive."

## Pros and cons

Pros: Kokoro is free, small and open. The Apache 2.0 licence is friendly for commercial work, and the official page welcomes real deployment. You can run it locally for privacy and repeat use without character fees. The voice set is wide for a free model, with 54 voices across 8 languages. For creators and developers who can handle Python, that is a strong mix.

Cons: Kokoro is not a simple studio website. Local use needs Python, package installs and file management. There is no voice cloning, so you cannot copy your own voice or a brand voice from a sample. Voice quality and pronunciation vary by language, and long narration can sound flat. Support comes from public pages and community discussion, not a paid help desk. You must also watch for fake sites that use the Kokoro name.

## Pricing

Kokoro is free. There is no paid Kokoro plan from hexgrad in the official pages checked on 12 December 2026, so no starting price is listed here. You pay for your own computer, electricity, storage or server time. Some third party services may host Kokoro and charge for access. That charge is for their hosting and support, not for the model itself. If you use such a service, check who runs it, what licence terms they pass on, and how they handle your text.

## Responsible use

Tell your audience when a voice is synthetic. Do not use Kokoro to imitate a real person, and do not present generated speech as a recording of someone who never said those words. Kokoro uses preset voices, but a script can still mislead if it copies a known style or makes false claims. Get consent before you use any real voice, name or likeness in a project. Follow the Apache 2.0 licence, keep required notices, and check the licences of extra tools you add, such as pronunciation helpers. Review generated audio for errors before you publish, especially for health, legal, money or safety content.

## Kokoro vs alternatives

ElevenLabs is a hosted voice service with a polished studio and voice cloning options. It suits users who want a web app, support and custom voices, and who accept subscription and usage costs. Kokoro suits users who want free local generation with preset voices and who can manage setup.

Bark is another open model known for expressive speech and sound effects in generated audio. It can feel more playful and less predictable. Kokoro is smaller and more focused on clear preset narration voices. Test both with your script if expression matters more than steady reading.

PlayHT is a hosted text to speech service aimed at creators and teams who want a web workflow and a large voice library. It removes local setup. Kokoro removes the service bill and keeps text local, but adds technical work.

### Compare at a glance

| Tool | Best for | Free option | Paid price | Voice cloning |
| --- | --- | --- | --- | --- |
| Kokoro | Free local narration with preset voices | Yes, full model | No paid plan from hexgrad | No |
| ElevenLabs | Hosted studio and custom voices | Check official site | Check official site | Check official site |
| Bark | Open expressive speech experiments | Check official site | Check official site | Check official site |
| PlayHT | Hosted creator voice workflow | Check official site | Check official site | Check official site |

## Watch: Kokoro in action

No verified video is listed here. For official samples and the hosted demo, use the Kokoro model page on Hugging Face and the code library on GitHub. Listen to the samples there before you install the model.

## Frequently asked questions

Rendered from the frontmatter by the template. Topics covered: price, commercial use, voices and languages, model size, voice cloning, coding skill, hardware, offline use, audio format and the official site.

## Source

Facts were checked on 12 December 2026 against the official Kokoro pages: https://github.com/hexgrad/kokoro and https://huggingface.co/hexgrad/Kokoro-82M. The hosted demo is linked from the model page at https://hf.co/spaces/hexgrad/Kokoro-TTS.
