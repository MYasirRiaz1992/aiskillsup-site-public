---
id: AIT-0936
title: Demucs
slug: demucs
description: "Demucs is a free open source tool from Meta AI that splits a song into vocals, drums, bass and other stems on your own computer."
category: ai-audio-tools
subcategory: AI Stem Separation
topics: [stem separation, vocals, music production]
entities: [demucs, meta ai, htdemucs]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Demucs free?"
    a: "Yes. Demucs is free open source software and the code is under the MIT licence. Reports conflict on the model weights terms, so commercial users should check the terms before use."
  - q: "What stems does Demucs create?"
    a: "The main htdemucs model splits a song into four stems: vocals, drums, bass and other. The experimental htdemucs_6s model adds guitar and piano."
  - q: "What is htdemucs?"
    a: "htdemucs is the Hybrid Transformer Demucs v4 model. It is the main model most people should start with for separating a song into stems."
  - q: "What is htdemucs_ft?"
    a: "htdemucs_ft is a fine tuned bundle of models. It can give cleaner results on some songs, but it runs slower than the standard htdemucs model."
  - q: "Does Demucs run on my own computer?"
    a: "Yes. Demucs runs locally with Python and PyTorch. You install it with pip and run it from the command line, so your audio files stay on your machine."
  - q: "Do I need a graphics card to use Demucs?"
    a: "No. A graphics card helps and makes separation much faster, but Demucs also works on a normal processor. Expect it to take longer on processor only machines."
  - q: "Is Demucs still maintained?"
    a: "The original facebookresearch repository is archived. The project continues through author and community versions, and version 4.1.0 was reported in July 2026."
  - q: "Can I use Demucs for commercial work?"
    a: "Check the terms first. The code is MIT licensed, but reports conflict on the weights. One maintainer note says the weights are not covered by MIT and are provided for scientific purposes."
  - q: "Can I publish a song after separating it with Demucs?"
    a: "No, not by itself. Separating a song does not give you rights to publish it. You still need permission from the rights holders for the recording and the song."
  - q: "Which systems does Demucs support?"
    a: "Demucs runs on Windows, macOS and Linux, as long as Python and PyTorch work on the machine. It is a command line tool, not a phone app or a website."
vendor: Meta AI
officialUrl: https://github.com/facebookresearch/demucs
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [lalal-ai, moises, fadr]
kind: tool
---

## Summary

Demucs is a free open source music source separation tool from Meta AI. It takes a finished song and splits it into separate parts, called stems. The main model, htdemucs, gives you vocals, drums, bass and other as separate audio files. It runs on your own computer with Python and PyTorch, so there is no website upload, no account and no monthly fee. You install it yourself and use it from the command line.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Splits a song into vocals, drums, bass and other stems |
| Vendor | Meta AI |
| Main model | Hybrid Transformer Demucs v4, called htdemucs |
| Other models | htdemucs_ft fine tuned bundle, htdemucs_6s experimental with guitar and piano |
| Price | Free and open source |
| Code licence | MIT licence for the code |
| Weights terms | Reports conflict, so check the terms before commercial use |
| Platforms | Windows, macOS and Linux |
| How you run it | Locally with Python and PyTorch, installed with pip, used from the command line |
| Graphics card | Helps a lot, but a normal processor works more slowly |
| Project status | Original facebookresearch repository archived, project continues through author and community versions |
| Version noted | Version 4.1.0 reported in July 2026 |
| Official site | https://github.com/facebookresearch/demucs |
| Facts checked on | 12 December 2026 |

## What is Demucs?

Demucs is software for music source separation: taking one mixed recording and pulling it apart into its parts. A normal song file blends the singer, drums, bass and other instruments into two channels. Demucs uses a trained AI model to estimate what each part sounds like on its own, then writes each part as its own audio file.

The main model is Hybrid Transformer Demucs v4, known as htdemucs. It separates a song into vocals, drums, bass and other. The other stem holds everything else, such as guitars, keys and synths. htdemucs_ft is a fine tuned bundle that can sound cleaner but runs slower. htdemucs_6s is experimental and tries to add guitar and piano, so treat those extra stems as a bonus.

Demucs comes from Meta AI and the code is open source under the MIT licence. The original facebookresearch repository is archived, so it is no longer the active home of the project. The work continues through author and community versions, and version 4.1.0 was reported in July 2026. Check which version you install, because old guides may point to old instructions.

Reports conflict on the terms for the model weights, the trained files the software needs to work. Some say the weights are MIT licensed like the code. One maintainer note says they are not covered by MIT and are provided for scientific purposes. For commercial use, read the current terms and get advice if they are not clear.

Separation is an estimate. Quiet parts, heavy effects and crowded mixes can leave traces of one part inside another. For practice, remixing your own work and learning how a song is built, the results are often very useful. For a clean professional master, you may still need the original multitrack files.

## Features

1. **Four stem separation.** The htdemucs model splits a song into vocals, drums, bass and other.
2. **Fine tuned model bundle.** htdemucs_ft runs a bundle of fine tuned models. It is slower than the standard model, but it can reduce errors on some songs, so it is worth trying when quality matters more than speed.
3. **Experimental six stem model.** htdemucs_6s adds guitar and piano to the usual four stems. It is experimental, so results vary by song, but it can help when you need to hear those parts on their own.
4. **Runs locally.** Demucs works on your own Windows, macOS or Linux computer. Your files do not need to be uploaded to a website, which is good for private demos and unreleased work.
5. **Open source code.** The code is under the MIT licence, so developers can read it, change it and build it into their own tools, subject to the separate question of the weights terms noted above.
6. **Command line control.** You run Demucs from the command line and choose the model and options for each job.

## Use cases

1. **Making a practice track.** A singer removes the lead vocal from a song and practises over the remaining music, or keeps only the vocal to study phrasing and timing.
2. **Learning an instrument part.** A bass player isolates the bass stem to hear the line clearly, then plays along with the drums and bass together.
3. **Remixing your own songs.** A producer who lost the original project files separates an old mix to rebalance the vocal against the music for a new version.
4. **Preparing a DJ edit.** A DJ pulls the vocal from one track and the drums from another to build a mashup for a live set, where the rights position allows it.
5. **Studying music production.** A student separates a reference song to hear how loud the drums are, how the bass sits under the vocal and what the other stem contains.
6. **Cleaning up a demo.** A songwriter separates a rough phone recording of a band rehearsal to lift the vocal a little and make the words easier to judge.
7. **Building a karaoke version.** A teacher makes an instrumental version of a song for a class performance, using music the school has permission to use.
8. **Research and development.** A developer tests separation quality on a set of songs, compares models and builds the results into a larger audio workflow.

## Best for

1. **Producers and engineers.** People who already work with audio files and a command line get strong separation with full control and no per song fee.
2. **Musicians who practise with stems.** Singers, drummers and bass players can make practice versions of songs at home, as many times as they like, at no cost.
3. **Developers and researchers.** Open source code and local running make Demucs a practical base for experiments, teaching and building new audio tools.
4. **Owners of private recordings.** Anyone working with unreleased demos can keep the files on their own machine instead of uploading them to a third party service.

## How to use Demucs

1. **Install Python.** Demucs needs Python and PyTorch on your computer. Install a current Python version for Windows, macOS or Linux, then open a terminal or command prompt to check that Python runs.
2. **Install Demucs with pip.** Run the pip install command for Demucs from the terminal. This downloads the package and its needs, which can take a while the first time because PyTorch is large.
3. **Prepare your audio file.** Put the song you want to separate in a folder you can find easily. Use the best quality file you have, because a poor quality source gives the model less to work with.
4. **Run the separation.** Run the demucs command with your file name. The first run also downloads the model weights. Add the model option if you want htdemucs_ft or htdemucs_6s instead of the standard htdemucs model.
5. **Open the stems.** Demucs writes the separated files into an output folder, one file per stem. Import them into your music software, check each stem on its own, then mute, mix or export the version you need.

## How to get the best results

1. **Start with the best source file.** A clean, high quality recording separates better than a heavily compressed copy. If you have a choice of files, use the least compressed one.
2. **Try htdemucs first, then compare.** Run the standard model for a fast result. If you hear errors that matter, run htdemucs_ft on the same song and compare the two outputs side by side.
3. **Use a graphics card if you have one.** A suitable graphics card makes separation much faster, which matters when you process many songs or use the slower fine tuned bundle.
4. **Listen to each stem alone.** Check the vocal for traces of music and the music stems for traces of voice. Knowing where the errors are helps you hide them in a mix with level and effects.
5. **Keep expectations realistic.** Crowded mixes, heavy reverb and quiet backing parts are hard for any separation model. Judge Demucs on whether the stems are useful for your purpose, not on whether they match the original studio tracks.

## Prompts to try

Demucs has no chat box, so these are commands and settings to try instead of prompts. Type them in your terminal, and replace the file name with your own song file.

1. **Basic four stem split.** `demucs song.mp3` runs the standard htdemucs model and writes vocals, drums, bass and other. Start here for most songs.
2. **Fine tuned quality run.** `demucs -n htdemucs_ft song.mp3` uses the fine tuned bundle. Use it when the basic result has errors you can hear and you can wait longer.
3. **Six stem experiment.** `demucs -n htdemucs_6s song.mp3` adds guitar and piano stems. Use it to study those parts, and expect mixed results because the model is experimental.
4. **Batch a whole folder.** Run the demucs command with several file names listed one after another to process a set of songs with the same settings in one go. This suits practice tracks for a whole album you own.

## Pros and cons

**Pros:** Demucs is free, open source and runs on your own computer, so private files stay private. htdemucs gives clean four stem separation for many songs, the fine tuned bundle offers a slower quality option, and there is no limit on how many songs you process.

**Cons:** There is no website or phone app, so beginners must install Python and PyTorch and learn a few commands. Separation on a normal processor can be slow. Results are estimates, so stems can carry traces of other parts. The archived original repository can confuse new users, and the conflicting weights terms are a real problem for commercial users.

## Pricing

Demucs is free, with no paid plans, credits or per song charges. You install it with pip and run it on your own hardware. Your only costs are your computer, electricity and time.

Free software still comes with terms. The code is MIT licensed, but reports conflict on the weights: some say MIT, one maintainer note says they are not covered by MIT and are for scientific purposes. Read the terms in your version, and get advice before commercial use.

## Responsible use

Separating a song does not give you rights to publish it. The recording and song still belong to their rights holders. Publishing a remix, karaoke version or isolated vocal can break copyright without permission or a clear legal basis. The same care applies to selling stems or paid work.

Use Demucs freely on your own recordings and material you have permission to use. For other music, keep stems for private practice and study unless you have checked your rights. Do not present separated stems as original studio tracks.

## Demucs vs alternatives

**LALAL.AI** is a web service for stem separation. Its appeal is ease: you upload a file in the browser and download the stems, with no Python install and no command line. Demucs suits people who prefer local processing, batch work and no per use cost, and who are comfortable installing software. Check official site for current LALAL.AI prices.

**Moises** is aimed at musicians who want practice tools around separation, such as working with stems in an app made for learning songs. It is a friendlier starting point for a singer or player who does not want a terminal window. Demucs gives more control to technical users and keeps files on their own machine. Check official site for current Moises prices.

**Fadr** focuses on separation for DJs and remix work through a web service, so the path from upload to stems is short. Demucs is the better fit when you process many files, work offline or need to script the job. Check official site for current Fadr prices.

### Compare at a glance

| Feature | Demucs | LALAL.AI | Moises | Fadr |
|---|---|---|---|---|
| Price | Free and open source | Check official site | Check official site | Check official site |
| How you use it | Command line on your computer | Web service | App and web service | Web service |
| Main stems | Vocals, drums, bass, other | Check official site | Check official site | Check official site |
| Files stay local | Yes | No, upload based | No, upload based | No, upload based |
| Best for | Producers, developers, batch work | Quick browser separation | Musicians practising songs | DJs and remix work |
| Setup needed | Python and PyTorch install | Browser only | Account and app | Browser only |

Rival prices and features change, so check the official site for each alternative before you pay.

## Watch: Demucs in action

No verified video is listed on this page yet. Search the official project pages for current demos before you install, and check the date on any video you find, because older videos may show older models and old install steps.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free price, the stems, the htdemucs models, local running, graphics cards, project status, commercial use, publishing rights and supported systems.

## Source

Facts checked on 12 December 2026 against the official Demucs project pages. Official site: https://github.com/facebookresearch/demucs
