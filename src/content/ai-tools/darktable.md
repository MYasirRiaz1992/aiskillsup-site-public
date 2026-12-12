---
id: AIT-1235
title: Darktable
slug: darktable
description: Darktable is a free open source raw photo editor with local AI masking and neural denoise and upscale. It runs on Linux, macOS and Windows.
category: ai-image-tools
subcategory: Photo Editing Software
topics: [photo editing, raw processing, ai masking, denoise, upscaling]
entities: [darktable]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Darktable free?
    a: Yes. Darktable is free and open source, with downloads for Linux, macOS and Windows and no paid tier.
  - q: Does Darktable have AI features?
    a: Yes. Version 5.6 added its first AI features. They are an AI object mask and a neural restore module for denoise and upscale work.
  - q: Does Darktable generate new images with AI?
    a: No. The official AI material describes masking, denoise and upscale tools for your own photos. It does not describe a text to image generator.
  - q: Do the AI features send my photos to the cloud?
    a: No. The project says the models run locally on your own CPU or GPU. Nothing needs to leave your machine for these tools.
  - q: Are the AI features on by default?
    a: No. AI features stay off until you turn them on in preferences. Models are downloaded only when a feature you enable needs them.
  - q: What is a raw file?
    a: A raw file holds camera sensor data with little processing applied. It gives more room to fix exposure and colour than a JPEG.
  - q: Will Darktable change my original photos?
    a: No. Editing is non-destructive, so your original images are never modified. Your settings are saved in XMP sidecar files and in its database.
  - q: Which systems does Darktable run on?
    a: Darktable runs on Linux, macOS and Windows. Check the official install page for the exact builds and system versions for your computer.
  - q: Is Darktable good for beginners?
    a: It can be, but expect a learning curve. The module system is powerful and precise, yet it takes practice to learn which module does what.
  - q: Can I use Darktable for paid work?
    a: Yes. You can edit and export your own photos for clients. Keep your originals safe and check AI restored detail before you deliver a job.
vendor: darktable team
officialUrl: https://www.darktable.org/
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [gimp, luminar-neo, snapseed]
kind: tool
---

## Summary

Darktable is a free open source photography workflow app and raw developer. It organises large photo sets, develops raw files without touching the originals, and exports finished images. Since version 5.6 it also has local AI tools for object masking, denoise and upscale work. The AI runs on your own computer, stays off until you enable it, and does not generate new scenes from text.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Photo workflow, raw development and export, with local AI masking and neural restore |
| Vendor | darktable team |
| Free offer | Yes, the full editor is free and open source |
| Paid plans | None found on the official site |
| AI features | AI object mask, plus neural restore for denoise and upscale, added in version 5.6 |
| Where AI runs | Locally on your CPU or GPU, off by default |
| Platforms | Linux, macOS, Windows |
| Official site | https://www.darktable.org/ |
| Facts checked on | 12 December 2026 |

## What is Darktable?

Darktable, written as darktable by the project, is a virtual lighttable and darkroom for photographers. The lighttable is where you import, browse, rate, tag and sort images. The darkroom is where you develop one image at a time with a stack of processing modules. Each module does one job, such as exposure, colour balance or sharpening, and you combine them to build the final look.

The heart of the app is non-destructive editing. Your original file is never modified. Darktable saves settings in XMP sidecar files and in its database, then applies them when you export. You can return months later, change one slider, and export again. This matters most for raw files, which hold far more highlight and shadow detail than a JPEG.

Colour is handled with care. Darktable is fully colour managed, with built in ICC profile support for spaces such as sRGB and Adobe RGB. It works in high precision floating point buffers, so tones are not clipped between modules. Many operations can use your graphics card through OpenCL, which keeps previews fast.

The AI side is new and deliberately narrow. Version 5.6 shipped the first AI features. An AI object mask turns one click on a subject into an editable vector mask. A neural restore module offers machine learning denoise and upscale, and writes the result back as a new image. The project states that the models are open, documented and run locally, with no cloud inference. There is no prompt box and no text to image generation.

## Features

1. **Non-destructive raw development.** Edit exposure, colour and detail with modules while the original file stays untouched. Settings live in sidecar files, so edits can be revised later.
2. **Lighttable organisation.** Import whole shoots, then search and sort by tags, star ratings, colour labels and other metadata.
3. **AI object mask.** Click a subject and Darktable builds a vector mask around it. Move its edge points, feather the edge and combine it with other masks.
4. **Neural restore.** Run machine learning denoise on an image, denoise on raw data, or upscale a small file. The result arrives as a new image beside the original.
5. **Professional colour management.** ICC profiles and high precision processing keep colour consistent from import to export, which helps for print and client work.
6. **Export and automation.** Export to formats such as JPEG, PNG and TIFF. Many repeated tasks can be scripted with Lua, and tethered shooting is supported for some camera brands.

## Use cases

1. **Developing a wedding shoot.** Import hundreds of raw files, rate the keepers, apply one base edit to a group, then fine tune the best frames.
2. **Rescuing a dark concert photo.** Reduce high ISO noise with neural restore, then finish exposure and colour in the darkroom.
3. **Masking a bird against reeds.** One click with the AI object mask selects the bird, so you can brighten it and darken the background.
4. **Building a consistent portfolio.** Copy the same module settings across a series so tones and contrast match from image to image.
5. **Preparing prints.** Colour management and careful export settings help the print match the screen.
6. **Upscaling an old favourite.** Enlarge a small file from an early digital camera with neural restore for a larger print, checking edges at full size first.
7. **Teaching raw editing.** Show each module on its own, so students see exactly what exposure, white balance and tone mapping do.
8. **Working offline on location.** Editing and AI run on the laptop, so you can cull and develop a shoot with no internet connection.

## Best for

1. **Raw shooters who want control.** The module pipeline rewards patience with very fine control over every step.
2. **Photographers avoiding subscriptions.** The editor is free with no paid tier, so a small studio can standardise on it without a monthly bill.
3. **Privacy minded editors.** Photos and AI processing stay on your own machine, with no cloud upload needed to make a mask.
4. **Linux users.** Darktable is a mature native option on Linux, with the same core workflow on macOS and Windows.

## How to use Darktable

1. **Install it from the official site.** Download the build for Linux, macOS or Windows from darktable.org, or use your system package manager on Linux.
2. **Import your photos.** In the lighttable, add a folder or import from your camera card. Rate and tag the frames you want to keep.
3. **Open a keeper in the darkroom.** Start with exposure and white balance, then work through colour and detail modules in small steps.
4. **Use AI where it helps.** Turn on AI features in preferences and download the default models. Click a subject with the AI object mask, or run neural restore on a noisy frame and compare the result.
5. **Export for the destination.** Choose JPEG for the web or TIFF for print, and set size and quality to match the job. Keep the raw file and its sidecar together.

## How to get the best results

1. **Shoot raw when the light is hard.** Raw files hold more detail in bright skies and deep shadows, which is what the modules are built to use.
2. **Fix exposure before colour.** Set overall brightness first, then judge saturation and white balance on a balanced frame.
3. **Feather AI masks on fur and hair.** The AI mask is a vector path, so wispy edges can look cut out. A small feather radius reads far more natural.
4. **Compare denoise at full size.** View neural restore results at 100 percent zoom. If detail looks waxy, lower the strength and run it again.
5. **Save presets for repeat jobs.** Once a look works for a venue or client, save it as a preset so the next shoot starts close to finished.

## Prompts to try

Darktable has no prompt box. These are planning prompts for a separate chatbot. Use them to plan an edit, then do the work yourself in Darktable.

1. **Plan a raw edit.** "I have a backlit portrait raw file with a bright sky and a dark face. List the editing steps in order." Good for learning a sensible module order.
2. **Choose mask settings.** "I masked a cat with an AI object mask and the fur edge looks hard. What refinement settings should I try first?" Good for fixing cut out edges.
3. **Judge denoise strength.** "My high ISO photo looks clean but waxy after AI denoise. How do I choose between weaker denoise and the original grain?" Good for honest quality checks.
4. **Build an export checklist.** "Make a short checklist for exporting one photo for social media, a client gallery and a large print." Good for repeatable delivery.

## Pros and cons

**Pros:** completely free with no paid tier, strong non-destructive raw workflow, careful colour management, library tools for large shoots, and local AI masking and denoise. It runs on Linux, macOS and Windows, and edits stay revisable through sidecar files.

**Cons:** the learning curve is real, and module names take time to learn. The AI mask is a vector path, so hair and fur edges may need feathering or hand work. Neural restore can be slow on a CPU. There is no generative fill and no text to image tool, and support comes from the community and manual.

## Pricing

Darktable is free. It is open source software, and the official site offers downloads for Linux, macOS and Windows at no charge. No paid tier or subscription was found on the official site on 12 December 2026.

- **Full editor, $0.** Raw development, library tools, export and local AI features are included.
- **AI models, $0.** The default models download from within the app after you enable AI features.
- **Paid plans.** None found. If a third party site asks you to pay for Darktable itself, download it from the official site instead.

## Responsible use

AI denoise and upscale change what a photo shows. Denoise can remove real texture along with grain, and upscale estimates detail the camera never recorded. Check results closely, keep the original, and never present restored detail as proof of what was in a scene. For news, science, insurance or legal work, disclose AI processing and follow the rules of the organisation you deliver to.

Masks carry responsibility too. Brightening a subject is normal craft, but removing people or context can mislead viewers. Say what you changed when the image is meant to be a record. Local processing helps privacy, but you still need backups and care when sharing sidecar files.

## Darktable vs alternatives

**GIMP** is the better pick when you need a raster editor with layers, painting and compositing. Darktable is built around developing photos and managing a library. Many photographers develop in Darktable first, then send a TIFF to GIMP for retouching that needs layers.

**Luminar Neo** leans harder on automatic AI enhancements and a guided interface, which can be faster for a quick polished result. Darktable gives manual control over every module and keeps AI local and optional, at the cost of a steeper learning curve.

**Snapseed** is made for quick edits on a phone, handy for a fast share after a shoot. Darktable is a desktop workflow for raw files and large libraries, with deeper colour tools and batch habits.

### Compare at a glance

| Feature | Darktable | GIMP | Luminar Neo | Snapseed |
| --- | --- | --- | --- | --- |
| Main job | Raw development and photo library | Raster editing with layers | AI led photo enhancement | Quick phone photo edits |
| Price | Free | Check official site | Check official site | Check official site |
| AI masking | Yes, local AI object mask | Check official site | Check official site | Check official site |
| Generative AI | No text to image tool | Check official site | Check official site | Check official site |
| Platforms | Linux, macOS, Windows | Check official site | Check official site | Check official site |
| Best for | Raw shooters who want control | Compositing and retouching | Fast automatic results | Editing on the go |

Rival details change often. Check the official site for each rival before you decide or pay.

## Watch: Darktable in action

No video is embedded here. See current features, release notes and the manual on the official site: https://www.darktable.org/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers on price, AI, raw files and platforms.

## Source

Facts checked on 12 December 2026 against the official Darktable site, its features and install pages, and the version 5.6 AI announcement: https://www.darktable.org/
