---
id: AIT-1537
title: Sync Labs
slug: sync-labs
description: "Sync Labs is an AI lip sync and dubbing tool that matches mouth movements to new audio. Free monthly plan, paid plans from $5 a month plus usage."
category: ai-video-tools
subcategory: Lip Sync and Dubbing
topics: [lip sync, dubbing, video translation, voice cloning]
entities: [sync labs, sync-3]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Sync Labs free?"
    a: "Yes. The free plan gives 3 lip sync video generations a month, each up to 15 seconds, plus 10 combined text to speech and dubbing generations a month. No credit card is required."
  - q: "How much does Sync Labs cost?"
    a: "Paid plans start at $5 a month. On usage billed plans you also pay per second of output, and the rate depends on the model you choose. Credit plans include monthly credits instead."
  - q: "What does Sync Labs do?"
    a: "It takes a video or image of a person plus new audio, then generates lip movements that match that audio. It can also translate and dub speech into another language."
  - q: "What is sync-3?"
    a: "sync-3 is the default and most capable model. It handles close ups, profile views and objects in front of the face, outputs up to 4K, and is the only model that accepts a still image."
  - q: "Can Sync Labs dub a video into another language?"
    a: "Yes. The translate and dub workflow translates the speech, clones each speaker voice automatically, and syncs the lips to the new audio."
  - q: "Does Sync Labs have a watermark?"
    a: "Free and Hobbyist outputs carry a watermark. Creator and higher plans remove it, and Starter and higher credit plans do the same."
  - q: "Can I use Sync Labs through an API?"
    a: "Yes. API access is included on every plan, with a REST API and official Python and TypeScript SDKs."
  - q: "How long can a Sync Labs video be?"
    a: "It depends on your plan. Free allows 15 seconds per generation, Hobbyist allows 1 minute, Creator allows 5 minutes, Growth allows 10 minutes and Scale allows 30 minutes."
  - q: "Does Sync Labs work on cartoon characters?"
    a: "The models support human like faces only. They do not support animals or non humanoid characters, and animated faces with human like features may give mixed results."
  - q: "Can Sync Labs turn a photo into a talking video?"
    a: "Yes. The sync-3 model can lip sync a still image in JPEG, PNG or WebP format to your audio or to text to speech."
vendor: sync. labs
officialUrl: https://sync.so
pricing:
  free: true
  from: 5
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [heygen, synthesia, d-id]
kind: tool
---

## Summary

Sync Labs is an AI lip sync and dubbing tool. You give it a video of a person and a new audio track, and it generates mouth movements that match the audio. You can also translate speech and sync the lips to the dubbed voice. A free monthly plan covers short clips. Paid plans start at $5 a month plus usage or credits.

## Key facts

| Fact | Detail |
|---|---|
| What it does | AI lip sync and visual dubbing for existing video |
| Vendor | sync. labs |
| Free plan | Yes, 3 video generations a month up to 15 seconds each, no card |
| Paid plans from | $5 a month, plus usage charges or included credits |
| Default model | sync-3, with output up to 4K |
| Inputs | Video or image, plus audio or text |
| Platforms | Web Studio and API |
| Official site | https://sync.so |
| Facts checked on | 12 December 2026 |


## What is Sync Labs?

Sync Labs, branded as sync. labs, builds AI models that change what a person appears to say in a video. You supply a video and an audio track. The model generates new lip movements that match the audio. The person, the room and the camera angle stay the same.

This is different from a video generator. Sync Labs does not invent a scene from a text description. It works on footage you already have. A creator can correct a line without a reshoot. A course maker can dub a lesson into another language and keep their own face on screen.

The model line up has five models. sync-3 is the default and most capable. It looks at the whole shot at once, handles close ups, profile views and hands or microphones in front of the face, and outputs up to 4K. lipsync-2 is the lower cost general model. lipsync-2-pro adds detail for teeth and beards. react-1 also changes expression and head movement, for paid plans only. There is also a legacy model, lipsync-1.9.0-beta.

You can work in the web Studio, with workflow cards for lip sync video, translate and dub, image to video, edit dialogue and a timeline editor. Developers can use the API instead, with official Python and TypeScript SDKs. Lip sync follows the audio itself, so it works with virtually any language. The sync-3 documentation lists more than 95 languages.


## Features

1. **Lip sync on existing footage.** Upload a video and new audio, and the mouth movements are regenerated to match. Silent video works too. Vertical clips stay vertical.
2. **Translate and dub.** Speech is translated, each speaker voice is cloned automatically, and the lips are synced to the new audio in one workflow.
3. **sync-3 model.** Handles close ups, cropped frames, profile shots and obstructions such as hands and microphones. It can open still or closed lips and make them speak.
4. **Image to video.** sync-3 can lip sync a still image to audio or text to speech. With several faces, you can select the one face that should speak.
5. **Text to speech and voice cloning.** Turn a script into speech in a chosen voice, then sync your video to it. You can also clone your own voice from a clear sample.
6. **API and SDKs.** A REST API covers generation, assets, models, cost estimates and batch work, included on every plan.


## Use cases

1. **Dubbing a course.** A teacher dubs one lesson for students in other countries while keeping their own face on screen.
2. **Fixing a wrong line.** A presenter said the wrong date on camera. Corrected audio is synced to the original shot instead of a reshoot.
3. **Localising a product video.** One product video becomes versions in several languages, with matching lips for each market.
4. **Making a photo speak.** A portrait image is animated with a recorded voiceover for a short social clip.
5. **Personalised outreach.** One base video is synced with a different spoken name or greeting for each recipient.
6. **Updating training material.** Only the spoken sentence that changed is replaced in a training video.
7. **Replacing film dialogue.** New dialogue recorded in a studio is synced to the filmed performance.
8. **Building dubbing into an app.** A developer uses the API so users can dub videos inside their own product.

## Best for

1. **Creators publishing in several languages.** Matched lips look far more natural than dubbed audio over unsynced mouths.
2. **Course makers and trainers.** Lessons can be corrected and localised without recording again.
3. **Video teams with existing footage.** It improves shots you already filmed.
4. **Developers.** The API and per second pricing suit lip sync inside a larger pipeline.


## How to use Sync Labs

1. **Create a free account.** Sign up on the official site. The free plan needs no credit card.
2. **Pick a workflow in Studio.** Choose lip sync video, translate and dub, or image to video.
3. **Add your video and audio.** Upload the clip, then upload, record or generate the audio. For text to speech, pick a voice and type your script.
4. **Choose the speaker and model.** Select the face to sync in group shots. Pick sync-3 for hard shots or a cheaper model for simple frontal clips.
5. **Generate and download.** Press Sync, wait for the result, then download the MP4 file from the project history.


## How to get the best results

1. **Start with clean source video.** A clear view of the face and mouth gives the best result. Input quality matters most.
2. **Use clear audio.** One speaker with little background noise makes cloning and syncing easier. For a voice clone, use one to five minutes of clear speech from one person.
3. **Match the model to the shot.** Use sync-3 for close ups and side views. Use lipsync-2 for simple frontal clips where cost matters.
4. **Test on the free plan first.** Spend your free generations on your hardest typical shot. That shows quickly whether quality fits your work.
5. **Check the cost estimate.** Price depends on model, length and frame rate. A 50 frame per second video costs twice as much as the same length at 25 frames per second.


## Prompts to try

Studio has no prompt box and does not generate video from a text description. You supply video and audio through a workflow card. These planning prompts help you prepare. Replace the bracketed parts with your details.

1. **Write a test script.** "Write a 15 second spoken script for [topic] with varied mouth shapes and one number, to test lip sync quality."
2. **Shorten a line to fit the shot.** "Rewrite this sentence so it takes about [number] seconds to say, keeping the meaning: [paste sentence]."
3. **Prepare a dubbing checklist.** "List what to check before dubbing a [length] minute video into [language], including names, numbers and on screen text."
4. **Plan a voice clone sample.** "Write a one minute reading script with varied sentences for recording a clear voice sample for cloning."

## Pros and cons

**Pros:** it works on real footage, the free plan renews monthly with no card, sync-3 handles hard shots, and dubbing, cloning and text to speech sit in one workflow. The API is included on every plan.

**Cons:** the free plan is small and watermarked. On usage billed plans the monthly fee is not the full cost. Longer videos need higher plans. Only human like faces are supported, and sync-3 generation can take minutes.


## Pricing

Sync Labs has a free plan and paid plans in US dollars, checked 12 December 2026. Accounts use one of two billing systems. Usage billed plans charge a monthly fee plus per second usage. Credit plans include a monthly pool of credits instead. Check your Studio billing page to see which system you are on.

**Free, $0.** 3 lip sync generations a month, up to 15 seconds each, with sync-3 included. Also 10 combined text to speech and dubbing generations a month, with up to 3 dubbing. One voice clone, watermark on output, no card required. Unused generations do not roll over.

**Hobbyist, $5 a month plus usage.** Videos up to 1 minute, 3 voice clones, API access, watermark still applied. The credit version, Hobby, includes 300 credits a month.

**Creator, $19 a month plus usage.** Videos up to 5 minutes, 5 voice clones, no watermark, and you can connect your own text to speech API key. Credit options near this level are Starter at $12 with 700 credits and Pro at $29 with 2,000 credits.

**Growth, $49 a month plus usage.** Videos up to 10 minutes, 15 voice clones, team workspace with 3 seats and 5 percent off usage. The credit version, Team, is $99 with 8,000 credits.

**Scale, $249 a month plus usage.** Videos up to 30 minutes, 50 voice clones, team workspace with 5 seats and 20 percent off usage. Batch API needs approval. Enterprise is priced by sales.

Model rates at 25 frames per second on Hobbyist and Creator are about $0.05 a second for lipsync-2, $0.083 for lipsync-2-pro, $0.133 for sync-3 and $0.167 for react-1. Once you subscribe, free monthly generations end and every generation is billed.

## Responsible use

Only sync or dub people who gave permission to change what they appear to say. Tell viewers when dialogue was replaced or dubbed, especially in news, advertising and education. Never fake endorsements, statements or evidence. Keep original recordings safe. Check translations with a fluent speaker before publishing.


## Sync Labs vs alternatives

**HeyGen** is built around AI avatars that present your script, with translation and lip sync in a wider creator studio. Sync Labs is narrower. It does not give you a presenter. It fixes and dubs footage of real people.

**Synthesia** focuses on avatar presenters for training and business video. You type a script and an avatar delivers it. Sync Labs starts from the opposite end. You film a real person first, then change the audio and match the lips.

**D-ID** turns photos and avatars into talking videos. Sync Labs can animate a still image too, but its strength is lip sync on real video, including side views and obstructions.

### Compare at a glance

| Feature | Sync Labs | HeyGen | Synthesia | D-ID |
|---|---|---|---|---|
| Free plan | Yes, 3 short generations a month | Check official site | Check official site | Check official site |
| Paid plans from | $5 a month plus usage | Check official site | Check official site | Check official site |
| Best for | Lip sync and dubbing real footage | Avatar presenters | Training videos with avatars | Talking photos and avatars |
| API | Yes, on every plan | Check official site | Check official site | Check official site |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Sync Labs in action

See the tool on the official site at https://sync.so, where you can open Studio and try the free plan on a short clip of your own.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, sync-3, dubbing, watermarks, the API, video length, cartoon characters and talking photos.

## Source

Facts and prices checked 12 December 2026 against the official Sync Labs site and support pages: https://sync.so
