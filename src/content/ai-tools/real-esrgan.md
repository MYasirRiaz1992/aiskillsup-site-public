---
id: AIT-0939
title: Real-ESRGAN
slug: real-esrgan
description: "Real-ESRGAN is a free open source AI upscaler that enlarges and restores photos and anime art locally on Windows, macOS and Linux."
category: ai-image-tools
subcategory: AI Image Upscalers
topics: [image upscaling, restoration, open source]
entities: [real-esrgan, tencent arc lab]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Real-ESRGAN free?"
    a: "Yes. Real-ESRGAN is free and open source under the BSD 3 Clause licence. There is no paid plan, no account and no credit system. You run it on your own computer."
  - q: "What does Real-ESRGAN do?"
    a: "It enlarges images and restores detail with AI models. A photo can be enlarged by two times or four times while the model sharpens edges and rebuilds texture that was lost in the small original."
  - q: "Which Real-ESRGAN model should I use for photos?"
    a: "Use RealESRGAN_x4plus for general photos at four times size. Use RealESRGAN_x2plus when you only need two times size. RealESRNet_x4plus gives a smoother result, and realesr-general-x4v3 is smaller and faster with denoise control."
  - q: "Is there a Real-ESRGAN model for anime?"
    a: "Yes. RealESRGAN_x4plus_anime_6B is made for anime and illustration at four times size. The ncnn build also includes an anime video model for enlarging anime video frames."
  - q: "Does Real-ESRGAN work offline?"
    a: "Yes. Real-ESRGAN runs locally on your own computer, so it works offline and your images stay on your machine. Nothing needs to be uploaded to a website."
  - q: "Do I need a powerful graphics card for Real-ESRGAN?"
    a: "A graphics card helps a lot because upscaling is heavy work. The portable ncnn Vulkan build works with Intel, AMD and NVIDIA graphics cards. Large images and large batches take longer on weaker hardware."
  - q: "Can Real-ESRGAN upscale a whole folder of images?"
    a: "Yes. Real-ESRGAN can process a folder of images in one batch, which is useful for photo collections, product images and video frames. Output can be saved as png, jpg or webp."
  - q: "Does Real-ESRGAN invent detail that was not there?"
    a: "Yes, it can. The model rebuilds plausible texture where the original had none. That invented detail can look convincing, but faces and text can distort, so always compare the result with the original."
  - q: "Can Real-ESRGAN upscale video?"
    a: "It can enlarge video frame by frame, and the ncnn build includes an anime video model. Because each frame is treated on its own, detail can flicker between frames, so check the result before you publish it."
  - q: "What is the difference between Real-ESRGAN and Upscayl?"
    a: "Real-ESRGAN is the model and the command line tool from Tencent ARC Lab. Upscayl is a desktop app with a friendly window that uses models like Real-ESRGAN under the surface. Choose Real-ESRGAN for control and Upscayl for ease."
vendor: Tencent ARC Lab
officialUrl: https://github.com/xinntao/Real-ESRGAN
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [upscayl, upscale-media, lets-enhance]
kind: tool
---

## Summary

Real-ESRGAN is a free open source AI image upscaler and restoration model from Tencent ARC Lab. It enlarges photos, artwork and video frames while it sharpens edges and rebuilds detail that a small or damaged original has lost. It runs locally on Windows, macOS and Linux, so your images never leave your computer and there is no account, no upload limit and no monthly bill. You can use it through Python or a portable ncnn Vulkan executable for Intel, AMD and NVIDIA graphics cards. The trade off is effort, and its invented detail needs a careful check on faces and text.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | AI image upscaling and restoration that enlarges images and rebuilds detail |
| Vendor | Tencent ARC Lab |
| Price | Free and open source under the BSD 3 Clause licence |
| Main models | RealESRGAN_x4plus, RealESRGAN_x2plus, RealESRGAN_x4plus_anime_6B, RealESRNet_x4plus, realesr-general-x4v3 |
| Scale | Two times and four times models, with scale 2, 3 and 4 in the ncnn build |
| Platforms | Windows, macOS, Linux |
| How it runs | Locally and offline, through Python or the portable ncnn Vulkan executable |
| Graphics cards | Intel, AMD and NVIDIA through Vulkan in the ncnn build |
| Batch work | Whole folders of images in one run |
| Output formats | png, jpg and webp |
| Official site | https://github.com/xinntao/Real-ESRGAN |
| Facts checked on | 12 December 2026 |

## What is Real-ESRGAN?

Real-ESRGAN is an AI model family and a set of tools for making images bigger and cleaner. A normal resize only stretches the pixels you already have, so a small image turned large looks soft and blocky. Real-ESRGAN works in a smarter way. Its models were trained on large numbers of images, so they have learned what sharp edges, hair, brick, foliage and other textures usually look like. When you give the model a small or damaged image, it predicts a larger version with that kind of detail restored. The result is not a simple stretch. It is a reconstruction, and that is both its strength and its risk.

The project comes from Tencent ARC Lab and is published as open source on GitHub. Anyone can download it, read the code and use the models under the BSD 3 Clause licence. Some third party pages describe the licence in other ways, but the project itself and current guides point to BSD 3 Clause, so that is the licence to trust.
There are two main ways to run it. The Python route suits developers and people who already work with AI tools, because it fits into scripts and larger pipelines. The portable ncnn Vulkan executable suits everyone else who wants local power without a full Python setup. It runs on Intel, AMD and NVIDIA graphics cards, processes folders in batches and writes png, jpg or webp files. Both routes run offline on your own machine.

Real-ESRGAN is not magic, and it does not recover truth. If the original image never captured a detail, the model invents a plausible version of it. On faces, hands, small text and logos it can bend shapes and create detail that was never there. Keep the original safe and check those areas before you print or publish.

## Features

1. **Several models for different jobs.** RealESRGAN_x4plus handles general photos at four times size, RealESRGAN_x2plus covers two times work, and RealESRGAN_x4plus_anime_6B is tuned for anime and illustration. RealESRNet_x4plus gives a smoother look, while realesr-general-x4v3 is smaller and faster with denoise control.
2. **Local and offline running.** Everything happens on your own computer. There is no upload, no queue on a server and no limit on how many images you process, apart from your own time and hardware.
3. **Portable ncnn Vulkan build.** The ready made executable runs on Intel, AMD and NVIDIA graphics cards. It offers scale 2, 3 and 4, so you are not locked to a single enlargement factor.
4. **Batch folder processing.** Point the tool at a folder and it works through the images in one run. This is the feature that makes large photo collections and video frame sets practical.
5. **Flexible output formats.** Results can be saved as png for quality, jpg for smaller files or webp for the web. You choose the format that fits where the image will be used.
6. **Restoration as well as enlargement.** The models sharpen soft images and clean up some damage and compression artefacts while they enlarge. The denoise control in realesr-general-x4v3 helps you balance cleanliness against texture.

## Use cases

1. **Restoring old family photos.** A small scan becomes large enough to print again. Faces still need a close check.
2. **Preparing product images.** A shop owner enlarges supplier photos for a store page, processing the whole folder in one batch.
3. **Enlarging anime and illustration.** Artwork for a poster or wallpaper keeps clean lines better with the anime model.
4. **Cleaning screenshots and graphics.** Small screenshots, diagrams and game captures become readable at larger sizes for guides, lessons and presentations.
5. **Upscaling video frames.** Frames from old footage are enlarged in a batch and rebuilt into video.
6. **Preparing images for print.** A web sized image becomes a larger file for a leaflet or banner.
7. **Building a private workflow.** A photographer with client images keeps every file on local disks, with no upload to a third party service and no subscription to maintain.
8. **Learning how AI restoration works.** Read the open source code and try each model on the same image.

## Best for

1. **People who want free local upscaling.** If you process many images and dislike subscriptions and upload limits, Real-ESRGAN costs nothing and runs as often as you like.
2. **Anime and illustration fans.** The dedicated anime model and the anime video model make this a strong choice for artwork, where photo models often add unwanted texture.
3. **Developers and tinkerers.** Open source code, a Python route and clear model choices make it easy to build into scripts, pipelines and your own tools.
4. **Privacy minded users.** Client photos, family archives and unreleased work stay on your machine from start to finish.

## How to use Real-ESRGAN

1. **Get the tool from the official project page.** Download the portable ncnn Vulkan executable, or set up the Python route if you already work with Python.
2. **Choose a model for your image.** Pick RealESRGAN_x4plus for a general photo, RealESRGAN_x2plus for a gentler two times enlargement, the anime model for illustration, RealESRNet_x4plus for a smoother result or realesr-general-x4v3 for speed with denoise control.
3. **Prepare your input.** Keep originals untouched in a separate folder, and decide the output folder before you start.
4. **Run the upscale.** Set the scale and output format, png, jpg or webp, then run the command. Start with one image to test your settings.
5. **Check the result against the original.** Zoom in on faces, hands, text and logos. If detail looks invented or shapes look bent, try a different model, a smaller scale or stronger denoise, and run it again.

## How to get the best results

1. **Match the model to the image.** The anime model on a photo can look flat, and a photo model on anime can add unwanted texture.
2. **Do not ask for more scale than you need.** Four times enlargement of a tiny, damaged image forces the model to invent a great deal. A two times result from a decent original usually looks more honest and more natural.
3. **Start from the best original you have.** Real-ESRGAN cannot recover detail that heavy compression already destroyed. Use the largest, cleanest source file you can find, and avoid upscaling an image that was already upscaled once.
4. **Use denoise with care.** More denoise gives a cleaner but smoother image. Less denoise keeps more texture and more noise.
5. **Judge faces and text separately.** A result can look great at a glance and still fail where it matters. Check eyes, teeth, fingers, signs and small print at full size, and be ready to keep the original for those images.

## Prompts to try

Real-ESRGAN takes no text prompt. Your choices are the model, the scale and the settings. These four combinations are good starting points to try on the same test image.

1. **General photo at four times.** Model RealESRGAN_x4plus, scale 4, output png. Good for a small photo that needs to become a print or a large screen image.
2. **Gentle photo enlargement.** Model RealESRGAN_x2plus, scale 2, output jpg. Good when the original is already decent and you only need a modest size increase for the web.
3. **Anime and illustration.** Model RealESRGAN_x4plus_anime_6B, scale 4, output png. Good for artwork, posters and wallpapers where clean lines and flat colour matter.
4. **Fast and clean batch work.** Model realesr-general-x4v3, scale 4, denoise set in the middle, output webp. Good for a large folder where speed matters and you want control over noise.

## Pros and cons

**Pros:** completely free and open source under the BSD 3 Clause licence, with no account and no upload limits. It runs locally and offline, so private images stay private. The model range covers photos, anime, smoother results and faster denoise work. Batch folder processing and png, jpg and webp output suit large jobs. The ncnn Vulkan build works across Intel, AMD and NVIDIA graphics cards.

**Cons:** there is no friendly window in the core tool, so you must be willing to download files and run commands or use Python. It needs decent hardware for speed, and large batches take time. Invented texture can distort faces and text. Video work is frame by frame, so detail can flicker between frames. You are your own support desk when a setup step goes wrong.

## Pricing

Real-ESRGAN is free. The models and code are open source under the BSD 3 Clause licence, and there is no paid tier, no subscription and no credit pack. Prices checked 12 December 2026.

The only cost is your own hardware and electricity. If a website charges you to run Real-ESRGAN, you are paying for that website, not for the model.

## Responsible use

Only upscale images you have the right to use. The model invents detail, so never present an upscaled image as proof of what a scene, face, document or sign really looked like. Do not use restored images to mislead in news, evidence, sales or identification. Keep originals safe and unchanged.

## Real-ESRGAN vs alternatives

**Upscayl** is a free desktop app with a friendly window that uses models in this family under the surface. It suits people who want local upscaling without commands. Real-ESRGAN itself gives you the models, the Python route and finer control, at the cost of more setup.

**Upscale.media** is a web service, so there is nothing to install and the first result takes moments. The trade off is uploading your images to a third party and living within its limits and plans. Real-ESRGAN keeps files local and charges nothing, but asks more of you at the start.

**LetsEnhance** is another web based enhancer aimed at photographers and businesses, with guided tools in the browser. It is easier for a one off image. Real-ESRGAN is better for large batches, private work and anyone who wants open source control.

### Compare at a glance

| Feature | Real-ESRGAN | Upscayl | Upscale.media | LetsEnhance |
| --- | --- | --- | --- | --- |
| Price | Free, open source | Check official site | Check official site | Check official site |
| Where it runs | Locally, offline | Locally in a desktop app | On the web | On the web |
| Interface | Command line or Python | Friendly desktop window | Browser | Browser |
| Anime model | Yes, dedicated model | Check official site | Check official site | Check official site |
| Batch folders | Yes | Check official site | Check official site | Check official site |
| Best for | Control, privacy, large batches | Easy local upscaling | Quick one off images | Guided photo enhancement |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Real-ESRGAN in action

No verified video is listed here. The official project page at https://github.com/xinntao/Real-ESRGAN shows example results and model comparisons, and it is the safest place to see what each model does before you download anything.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, what the tool does, model choice for photos and anime, offline use, graphics cards, batch folders, invented detail, video work and the difference from Upscayl.

## Source

Facts checked 12 December 2026 against the official Real-ESRGAN project page. Re-check on the official site before publishing: https://github.com/xinntao/Real-ESRGAN
