---
id: AIT-0937
title: MusicGen
slug: musicgen
description: "MusicGen is Meta AI open source text to music model that runs locally and creates instrumental tracks from a short written prompt."
category: ai-audio-tools
subcategory: AI Music Generators
topics: [music generation, text to music, open source]
entities: [musicgen, audiocraft, meta ai]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is MusicGen?"
    a: "MusicGen is a text to music model from Meta AI. It sits inside the AudioCraft library and turns a written description into instrumental music."
  - q: "Is MusicGen free?"
    a: "Yes. The code and model weights can be downloaded at no charge. The weights use CC BY NC 4.0, so use is limited to non commercial work."
  - q: "Can I use MusicGen music in a paid project?"
    a: "No. The model weights are licensed for non commercial use only under CC BY NC 4.0. A paid project needs a different tool or a separate licence."
  - q: "Does MusicGen create singing or lyrics?"
    a: "MusicGen is built for instrumental music. Vocals were removed from its training data, so it is not the right choice for songs with singing."
  - q: "What sizes does MusicGen come in?"
    a: "The published sizes are 300M, 1.5B and 3.3B. There are also melody variants that accept text plus a melody, and stereo variants."
  - q: "What computer do I need to run MusicGen?"
    a: "It runs locally with Python 3.9 and PyTorch 2.1. The docs say medium models need a GPU with at least 16 GB of memory."
  - q: "How was MusicGen trained?"
    a: "Meta trained it from April to May 2023 on about 20000 hours of licensed music. It uses the EnCodec tokenizer to represent audio."
  - q: "Can MusicGen follow a melody I give it?"
    a: "Yes. The melody variants accept a text prompt plus a melody, so the result can follow the tune you supply while changing the style around it."
  - q: "Is MusicGen still being developed?"
    a: "The repository has been quiet since 2025 and the last tagged release is v1.3.0 from May 2024. Treat it as a research release, not a maintained product."
  - q: "How is MusicGen different from Suno?"
    a: "MusicGen runs on your own computer and makes instrumental music for non commercial use. Suno is a hosted service built around full songs. Check official site for current terms."
vendor: Meta AI
officialUrl: https://github.com/facebookresearch/audiocraft
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [suno, udio, stable-audio]
kind: tool
---

## Summary

MusicGen is a text to music model from Meta AI. You write a short description of the music you want, and the model creates an instrumental track from those words. It is part of AudioCraft, the audio generation library published by Meta FAIR on GitHub. Unlike hosted music services, MusicGen runs on your own computer. There is no website account, no credit balance and no monthly plan. You download the code and the model weights, set up Python, and generate music locally.

That freedom comes with two limits. The model weights are CC BY NC 4.0, so use is non commercial only, and paid projects are out. It is also a research release: the repository has been quiet since 2025, with the last tagged release v1.3.0 in May 2024. Treat it as an open research model you run yourself, not a maintained product.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Creates instrumental music from a text prompt |
| Vendor | Meta AI, through Meta FAIR |
| Library | AudioCraft on GitHub |
| Model sizes | 300M, 1.5B and 3.3B |
| Variants | Melody variants and stereo variants |
| Training data | About 20000 hours of licensed music |
| Trained | April to May 2023 |
| Licence | Code MIT, model weights CC BY NC 4.0 |
| Price | Free to download, non commercial use only |
| Platforms | Windows, macOS, Linux |
| Official site | https://github.com/facebookresearch/audiocraft |
| Facts checked on | 12 December 2026 |

## What is MusicGen?

MusicGen is a music generation model built by Meta FAIR, the research team inside Meta. It was trained from April to May 2023 and released as part of AudioCraft, a library for audio generation research. The idea is simple to state and hard to do well. You describe a piece of music in words, such as a calm piano piece or an upbeat electronic track, and the model generates audio that matches the description.

Under the surface, MusicGen works with the EnCodec tokenizer. EnCodec turns audio into a compact set of codes, the model learns to predict those codes from text, and EnCodec turns new codes back into sound.

The model comes in three main sizes: 300M, 1.5B and 3.3B. Larger models generally follow prompts more closely and produce richer arrangements, but they need more memory and more time. There are also melody variants, which accept a text prompt plus a melody, so the output can keep a tune you supply while the style changes around it. Stereo variants exist as well, for output with a left and right channel instead of a single mono track.

MusicGen focuses on instrumental music by design. Vocals were removed from the training data, about 20000 hours of licensed music, so it learned instruments and arrangement, not singing. For backing tracks, loops and mood pieces it fits well. For songs with lyrics, it is the wrong tool.

Be plain about its status too. The repository has been quiet since 2025 and the last tagged release is v1.3.0 from May 2024. Expect no new features, quick fixes or support desk.

## Features

1. **Text to music generation.** Write a description of genre, mood, instruments and tempo, and MusicGen generates an instrumental track that follows it. Plain words are enough. You do not need music theory to get a usable result.
2. **Three model sizes.** Choose 300M for lighter hardware, 1.5B for a balance of quality and speed, or 3.3B for the strongest results on a capable GPU. The choice is yours, based on the machine you have.
3. **Melody conditioning.** The melody variants accept text plus a melody. Give the model a tune and a style description, and it builds music around your tune. This is useful when the notes matter and the arrangement is open.
4. **Stereo variants.** Stereo models produce output with separate left and right channels. That gives the music more width and space than a mono track, which matters for electronic and ambient styles.
5. **Local generation.** MusicGen runs on your own computer with Python 3.9 and PyTorch 2.1, as set out in the README. Your prompts and audio stay on your machine, and generation does not depend on a service staying online.
6. **Gradio demo included.** AudioCraft ships with a Gradio demo, so you can type prompts in a simple web page on your own machine instead of writing code for every generation. It is a gentle way to learn what the model does well.

## Use cases

1. **Sketching song ideas.** A songwriter types a mood and a chord feel, generates a few versions, and picks the one that suggests a real song. The output is a starting point, not a finished record.
2. **Backing tracks for practice.** A guitarist generates a slow blues or jazz backing track in a chosen key and tempo, then plays over it. New versions take minutes, so practice never gets stale.
3. **Background music for personal videos.** A hobby creator makes a calm instrumental bed for a travel video or a family film. The non commercial licence fits personal projects that earn no money.
4. **Game prototypes.** An indie developer building a prototype generates loop ideas for a menu screen or a level. The tracks help test mood early, before any decision about final music.
5. **Learning how music models work.** A student runs the model locally, changes one word in the prompt at a time, and hears how genre, tempo and instrument words change the result. Few lessons teach prompting faster.
6. **Melody experiments.** A composer feeds a simple melody into a melody variant with different style prompts, hearing the same tune as piano, strings or electronic music. It is a quick way to test arrangement ideas.
7. **Podcast and stream intros for personal use.** A hobby podcaster generates a short instrumental intro in a chosen style. Because the licence is non commercial, this suits shows with no sponsors and no income.
8. **Research and teaching.** A teacher or researcher studies the AudioCraft code, the EnCodec tokenizer and the model sizes to explain modern audio generation. The open code makes every step visible.

## Best for

1. **Hobby musicians and learners.** It costs nothing, runs at home and rewards experimentation. If the goal is to learn and play, the limits rarely get in the way.
2. **Developers and researchers.** The code is MIT licensed and the model is fully inspectable. You can read how it works, run it in your own scripts and build experiments on top of it.
3. **People who want privacy and control.** Generation happens on your machine. There is no account, no upload and no queue, and the model will still work years from now if your setup stays the same.
4. **Instrumental music fans.** If you want loops, beds and mood pieces without vocals, MusicGen was trained for exactly that. It does not waste effort trying to sing.

## How to use MusicGen

1. **Check your hardware first.** The docs say medium models need a GPU with at least 16 GB of memory. If your machine is weaker, plan to start with the 300M model and expect slower generation.
2. **Install AudioCraft.** Follow the README in the GitHub repository. It asks for Python 3.9 and PyTorch 2.1. Take the setup slowly and match the versions it names, because research code can be picky about its environment.
3. **Pick a model size.** Start with a smaller model to prove your setup works, then move to 1.5B or 3.3B when you want stronger results. Choose a melody variant if you plan to supply a tune, or a stereo variant if you want stereo output.
4. **Write a clear prompt.** Name the genre, the main instruments, the mood and the tempo. A prompt like calm piano and soft strings, slow tempo, hopeful mood gives the model far more to work with than the word relaxing alone.
5. **Generate, listen and adjust.** Make several versions, keep the best, and change one part of the prompt at a time. Small word changes often move the result more than a full rewrite.

## How to get the best results

1. **Describe instruments, not just feelings.** Mood words help, but instrument words steer the sound. Piano, brushed drums and upright bass tells the model what to build. Sad music alone leaves too much to chance.
2. **Keep prompts focused.** One genre, a short instrument list and one mood usually beat a long list of competing ideas. If everything is in the prompt, nothing stands out in the result.
3. **Use the melody variants when the tune matters.** If you already have notes you love, give them to a melody variant and let the prompt control style. That division of labour plays to the strength of each input.
4. **Generate more than you need.** Music generation is a numbers game. Make a batch of versions from the same prompt, listen with fresh ears, and keep the strongest. The best take is rarely the first.
5. **Match the model to the job.** Use the 300M model for fast sketches and prompt testing. Save the larger models for the versions you care about, where extra quality is worth extra time and memory.

## Prompts to try

Four prompts ready to paste into the Gradio demo or your script.

1. **Calm piano piece.** "Calm solo piano with soft strings, slow tempo, hopeful and warm mood, gentle melody." Good for study music, personal videos and quiet background beds.
2. **Upbeat electronic loop.** "Upbeat electronic dance music with bright synths, steady four on the floor beat, energetic and happy mood." Good for testing rhythm and energy in a prototype.
3. **Jazz trio.** "Smooth jazz trio with piano, upright bass and brushed drums, relaxed swing, late night mood." Good for practice backing tracks and mood sketches.
4. **Cinematic strings.** "Cinematic orchestral strings with deep cellos and rising violins, slow build, emotional and grand mood." Good for film style sketches and dramatic scenes.

## Pros and cons

**Pros:** MusicGen is free to download and runs entirely on your own computer, so there are no credits, queues or accounts. The code is open under the MIT licence, which makes it excellent for learning and research. Three model sizes let you match quality to your hardware. Melody variants give you real control over the tune, and stereo variants add width. The instrumental focus is honest and consistent, because vocals were removed from the training data on purpose.

**Cons:** The model weights are CC BY NC 4.0, so commercial use is not allowed. That single fact rules it out for paid work, monetised channels and client projects. Setup takes effort, because you install Python, PyTorch and AudioCraft yourself. Medium models need a GPU with at least 16 GB of memory, which many laptops do not have. There are no vocals and no lyrics. And the project is quiet, with the last tagged release in May 2024, so expect no new features or official support.

## Pricing

MusicGen is free. There are no paid plans or credits, because there is no hosted service. You download AudioCraft and the weights from GitHub and run them on your own hardware.

The licence needs care. Code is MIT. Model weights are CC BY NC 4.0, allowing sharing and adapting for non commercial purposes with credit. Personal projects, learning and research are fine. Selling the music, paid client work and monetised videos are not allowed. If your project earns money, choose a tool whose terms allow commercial use.

## Responsible use

Use MusicGen within its licence. Credit Meta AI and AudioCraft when you share work, and keep that work non commercial. Do not present generated tracks as human performances, or prompt it to copy a named living artist in a misleading way. Listen for anything too close to a known recording, and do not publish it if it is. Nobody reviews your prompts, so fair and honest use sits with you.

## MusicGen vs alternatives

**Suno** is a hosted service built around complete songs with vocals and lyrics, and it is far easier to start. MusicGen wins on openness, privacy and cost, and loses on vocals, ease and commercial rights. Check official site for current plans and terms.

**Udio** is another hosted song generator with a strong focus on full tracks and vocal performance. Like Suno, it removes setup and hardware worries. MusicGen suits people who want to run a model themselves and only need instrumental music. Check official site for current Udio plans and terms.

**Stable Audio** is a hosted service for creator music and sound, with a polished web experience. MusicGen is better for learning, local control and zero cost. A hosted service is better for speed and commercial projects. Check official site for current plans and terms.

### Compare at a glance

| Feature | MusicGen | Suno | Udio | Stable Audio |
| --- | --- | --- | --- | --- |
| Price | Free, non commercial only | Check official site | Check official site | Check official site |
| Runs where | Your own computer | Hosted service | Hosted service | Hosted service |
| Vocals and lyrics | No, instrumental focus | Check official site | Check official site | Check official site |
| Melody input | Yes, melody variants | Check official site | Check official site | Check official site |
| Open code | Yes, MIT code | No | No | No |
| Best for | Learning, research, personal projects | Full songs | Full songs | Creator audio |

Prices and terms change often. Check official site for each rival before you pay or publish.

## Watch: MusicGen in action

No verified video is listed for this page. The best way to hear MusicGen is to run the Gradio demo from the AudioCraft repository on your own machine and try the prompts above.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions covering the licence, vocals, sizes, hardware, training, melody input and status.

## Source

Facts checked 12 December 2026 against the AudioCraft repository and its README and model documentation. Re-check on the official site before you rely on licence or hardware details: https://github.com/facebookresearch/audiocraft
