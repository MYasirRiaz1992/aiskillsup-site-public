---
id: AIT-0687
title: SadTalker
slug: sadtalker
description: "SadTalker turns one portrait photo and a speech audio file into a talking head video. It is free and open source software you run yourself."
category: ai-video-tools
subcategory: Talking Head Video
topics: [talking head, lip sync, open source, portrait animation]
entities: [sadtalker, opentalker]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is SadTalker free?
    a: Yes. SadTalker is free open source software under the Apache 2.0 licence, with listed third party component exceptions. There is no paid plan from the project.
  - q: What does SadTalker need as input?
    a: One portrait image and one speech audio file. It generates a video where the person in the photo appears to speak the audio.
  - q: Does SadTalker run offline?
    a: Yes. The open source code runs on your own machine and the project says it collects no personal information or other data.
  - q: What resolution does SadTalker output?
    a: Output is 720p or lower, with no watermark. A 512 by 512 face model was released in beta for sharper faces.
  - q: Is SadTalker easy to install?
    a: It needs Python, PyTorch, FFmpeg and model files. A Gradio web interface and a Stable Diffusion WebUI extension make daily use easier after setup.
  - q: Can I use SadTalker commercially?
    a: The code licence moved to Apache 2.0 and the non commercial restriction was removed. Check bundled third party components and portrait rights before commercial use.
  - q: Is SadTalker still actively developed?
    a: Development has slowed. The repository shows little recent change, so expect a stable research tool rather than a polished product with fast updates.
  - q: How is SadTalker different from HeyGen?
    a: HeyGen is a hosted avatar service with templates and support. SadTalker is free code you run yourself from one photo and one audio file.
  - q: Can SadTalker animate a full body image?
    a: It has a full image mode for upper body style clips, plus still, reference and resize modes for different framing needs.
  - q: Is it legal to animate someone else photo?
    a: Only with clear consent and a lawful purpose. Never use SadTalker for fraud, deception or impersonation.
vendor: OpenTalker
officialUrl: https://github.com/OpenTalker/SadTalker
pricing:
  free: true
  currency: USD
platforms: [windows, linux, macos]
factsCheckedOn: 2026-12-12
alternatives: [heygen, d-id, synthesia]
kind: tool
---

## Summary

SadTalker turns one portrait photo and a speech audio file into a talking head video. The face moves, blinks and forms speech shapes in time with the voice. It is free and open source, and it runs on your own computer. Setup takes technical work, and output quality belongs to an earlier generation of talking head tools.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Talking head video from one portrait image and speech audio |
| Vendor | OpenTalker research project |
| Free plan | Yes, fully free open source software |
| Paid plans from | None from the project |
| Output | 720p or lower, no watermark |
| Platforms | Windows, Linux, macOS |
| Official site | https://github.com/OpenTalker/SadTalker |
| Facts checked on | 12 December 2026 |

## What is SadTalker?

SadTalker is a research project from OpenTalker, presented at CVPR 2023, that animates a single portrait image with speech audio. Instead of only moving the lips, it learns three dimensional head pose and expression movement from the audio. The result is a face that nods, tilts and changes expression while it speaks, which looks more alive than a flat mouth overlay.

You give it two files. The first is a portrait image with a clear face. The second is a speech recording, which can be your own voice or audio you made with a text to speech tool. SadTalker returns a video file. Modes such as still, reference, resize and full image change how much of the picture moves and how the frame is handled. A face enhancer option can sharpen the generated face.

SadTalker is not a hosted avatar studio. There is no account, no template library and no support desk. You install Python dependencies and model files, then run the command line tool, a Gradio web interface, or an extension inside Stable Diffusion WebUI. Linked demos on Hugging Face and Colab can help you test before a full install.

Development has slowed since its active period. That does not make it useless. For a free local talking photo, it remains a known and simple option. Just expect rough edges, older dependencies and output that newer hosted services can beat for polish.

## Features

1. **One photo talking head.** A single portrait image plus speech audio becomes a speaking video with head motion and expression.
2. **Audio driven movement.** The model derives head pose and expression movement from the voice, not only lip shape.
3. **Several framing modes.** Still, reference, resize and full image modes cover tight faces and wider upper body shots.
4. **Face enhancer option.** The GFPGAN enhancer can improve face sharpness in the final video.
5. **Local and offline running.** The code runs on your machine, with no upload of your photo or voice to a project server.
6. **Web interface options.** A Gradio demo interface and a Stable Diffusion WebUI extension sit beside the command line tool.

## Use cases

1. **Talking profile photo.** A creator makes a short spoken intro from a headshot and a recorded line.
2. **Lesson narrator.** A teacher animates a portrait to read a short explanation for a class video.
3. **Audiobook teaser.** An author pairs a character portrait with a sample reading for social posts.
4. **Prototype avatar.** A developer tests a talking face idea before paying for a hosted avatar service.
5. **Family keepsake.** With consent, a family animates an old portrait to speak a short message.
6. **Language practice.** A learner records phrases and watches a face speak them back for rhythm practice.
7. **Research demo.** A student studies audio driven face animation with open code and papers.
8. **Offline production.** A small studio makes talking clips on a local machine with no per minute fees.

## Best for

1. **Technical hobbyists.** People comfortable with Python setup get a free talking head tool with full local control.
2. **Privacy minded users.** Photos and voices stay on the machine, which suits sensitive or personal material.
3. **Budget prototypes.** Teams can prove a talking face concept before buying hosted avatar minutes.
4. **Researchers and students.** Open code and a published method make it useful for learning and comparison.

## How to use SadTalker

1. **Get the code from GitHub.** Clone the OpenTalker SadTalker repository and read the install notes for your system.
2. **Install dependencies and models.** Set up Python, PyTorch and FFmpeg, then download the pretrained model files the readme links to.
3. **Prepare clean inputs.** Use a clear front facing portrait and a clean speech recording with little background noise.
4. **Run generation.** Use the command line example or the Gradio interface, and add the face enhancer if quality needs help.
5. **Review before sharing.** Check lip timing, blinking and edges. Regenerate with a better photo or audio if the face warps.

## How to get the best results

1. **Start with a sharp portrait.** A clear, well lit face with no sunglasses or heavy shadows gives the model the best chance.
2. **Record clean speech.** Quiet room audio with steady volume produces steadier mouth movement than noisy clips.
3. **Keep clips short.** Short lines hide drift and render faster while you learn the settings.
4. **Try still mode for calm delivery.** Less head movement can look more natural for formal narration.
5. **Compare enhancer on and off.** Enhancement can sharpen a face, but it can also change identity details. Pick the honest result.

## Prompts to try

SadTalker takes audio, not text prompts. These four short scripts work well as test recordings.

1. **Friendly intro.** "Hello, I am Maya. In this short video I will show you three simple ways to save time every morning." Good for a profile clip.
2. **Lesson opening.** "Today we will learn how plants make food from sunlight, water and air. Let us start with a leaf." Good for teaching.
3. **Product line.** "This small lamp charges in daylight and gives warm light all evening. Tap once to turn it on." Good for a demo.
4. **Story teaser.** "The old lighthouse keeper heard a bell where no bell should ring. That night, he climbed the stairs alone." Good for fiction posts.

## Pros and cons

**Pros:** fully free, open source, runs offline with no watermark, needs only one photo and one audio file, and offers framing modes plus a face enhancer.

**Cons:** setup is technical, dependencies are dated, development has slowed, and output caps at 720p or lower. Head movement is simpler than newer diffusion based tools. Bundled third party components need licence checks before commercial use.

## Pricing

SadTalker is free. There is no paid plan, subscription or per minute fee from the project.

- **Free, $0.** Full open source software to download and run on your own Windows, Linux or macOS machine.
- **Paid plans.** None. Hosted demos linked by the project may have their own limits, and any paid site using the SadTalker name is not the project itself.

Your costs are hardware and time. A graphics card makes rendering far faster than a processor alone. Before commercial use, check the Apache 2.0 licence, the listed third party exceptions and the rights in the portrait and voice you use.

## Responsible use

Only animate a face with clear consent from the person shown, or where you hold the rights and the use is lawful and honest. Never use SadTalker to impersonate someone, fake a statement, commit fraud or deceive viewers. Label synthetic talking videos where your platform or audience needs that context. Keep original photos and voices private, especially when they belong to other people.

## SadTalker vs alternatives

**HeyGen** is a hosted avatar platform with ready presenters, templates, translation and support. SadTalker is free and local, but you handle setup and quality yourself.

**D-ID** turns photos into talking videos in the cloud with a simple studio flow. SadTalker avoids uploads and fees, while D-ID is easier for non technical users.

**Synthesia** focuses on business training and corporate video with stock avatars and team tools. SadTalker suits a single personal portrait, not a company video library.

### Compare at a glance

| Feature | SadTalker | HeyGen | D-ID | Synthesia |
| --- | --- | --- | --- | --- |
| Free plan | Yes, fully free | Check official site | Check official site | Check official site |
| Paid plans from | None | Check official site | Check official site | Check official site |
| Best for | Local talking photo | Hosted avatars | Cloud talking photos | Business avatar video |
| Runs offline | Yes | No | No | No |
| Input | One photo plus audio | Avatar or photo plus script | Photo plus script or audio | Avatar plus script |

Prices checked 12 December 2026. Check the official site before you rely on a demo or licence detail.

## Watch: SadTalker in action

No verified video is listed here, because video length could not be confirmed from a reliable source. Start from the official repository, where examples and install guides are linked: https://github.com/OpenTalker/SadTalker

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering price, inputs, offline use, resolution, install difficulty, commercial use, development status, HeyGen, full image mode and consent.

## Source

Facts checked 12 December 2026 against the official OpenTalker SadTalker GitHub repository and current listings of its readme, including the single image plus audio design, Apache 2.0 licence with third party exceptions, offline running, framing modes, face enhancer and 720p or lower output. Re-check before installing: https://github.com/OpenTalker/SadTalker
