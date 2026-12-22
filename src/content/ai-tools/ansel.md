---
id: AIT-2310
title: Ansel
slug: ansel
description: "Ansel is a free open source RAW photo editor forked from darktable 4.0, with a scene referred workflow, nightly builds and no AI generation."
category: ai-image-tools
subcategory: RAW Photo Editing Software
topics: [raw-photo-editing, photo-workflow, open-source]
entities: [ansel, darktable, aurelien-pierre]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Ansel free?"
    a: "Yes. Ansel is free and open source software under the GPL-3.0 licence. No paid plan was listed on the official site when this page was checked."
  - q: "What does Ansel do?"
    a: "Ansel is a non-destructive RAW photo editor. It helps you import, cull, organise, edit and export photographs while keeping your original files unchanged."
  - q: "Is Ansel an AI image generator?"
    a: "No. Ansel is not an AI image generator and it does not create pictures from text prompts. You develop and edit your own photographs by hand."
  - q: "Where did Ansel come from?"
    a: "Ansel was forked from darktable 4.0 in May 2022 by Aurelien Pierre. A fork means the code was copied and then developed in a new direction."
  - q: "Who maintains Ansel now?"
    a: "Readings checked for this page say Ansel has been maintained since October 2025 by Guillaume Stutin, after Aurelien Pierre led the project from the fork."
  - q: "Is there a stable release of Ansel?"
    a: "No stable release is promised while the bug list stays open. Ansel uses rolling nightly builds, so check the official download page before you install."
  - q: "Which systems does Ansel run on?"
    a: "Readings list Linux AppImage, Windows and macOS dmg builds. macOS support has been fragile in the past, so confirm the current build on the official site."
  - q: "Can Ansel open my darktable edits?"
    a: "Compatibility covers darktable editing histories up to the fork point around darktable 4.0. Newer darktable edits may not transfer cleanly, so keep backups."
  - q: "Does Ansel support tethering or camera import?"
    a: "No. The tethering view and direct camera mounting were removed. Ansel loads memory cards as normal USB media through your operating system instead."
  - q: "Is Ansel good for beginners?"
    a: "It can be, but the learning curve is steep. Beginners who want simple sliders may prefer an easier editor first, then return to Ansel for control."
vendor: Aurelien Pierre
officialUrl: https://ansel.photos/
pricing:
  free: true
  currency: USD
platforms: [linux, windows, macos]
factsCheckedOn: 2026-12-13
alternatives: [darktable, rawtherapee, lightzone]
kind: tool
---

## Summary

Ansel is a free open source RAW photo editor. It was forked from darktable 4.0 in May 2022 by Aurelien Pierre. It keeps a powerful darkroom workflow, but it removes some features and changes the design.

Ansel is not an AI image generator. It does not make a picture from a text prompt. You develop your own RAW files by hand and export finished images. The reward is deep control. The cost is a steep learning curve and rolling nightly builds with no stable version while the bug list stays open.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Non-destructive RAW photo editing, culling, organising and export |
| Vendor | Aurelien Pierre, with maintenance by Guillaume Stutin since October 2025 per readings |
| Price | Free, with no paid plan listed on the official site |
| Licence | GPL-3.0 open source |
| Origin | Forked from darktable 4.0 in May 2022 |
| Release model | Rolling nightly builds, no stable release while the bug list is open |
| Platforms | Linux AppImage, Windows and macOS dmg builds in readings, with macOS support historically fragile |
| darktable compatibility | Editing histories up to the fork point around darktable 4.0 |
| Removed features | Tethering view and direct camera import through the app |
| AI generation | No, you edit your own photographs yourself |
| Official site | https://ansel.photos/ |
| Facts checked on | 13 December 2026 |

## What is Ansel?

Ansel is a digital darkroom for RAW files, which hold more data than JPEGs for recovering skies, lifting shadows and fixing white balance. Ansel never modifies originals. Changes are stored as an editing history, and a real file is written only on export.

In May 2022, Aurelien Pierre copied the darktable 4.0 code and developed it in a new direction. Ansel kept the scene referred workflow, including filmic tone mapping, colour calibration and colour balance. It removed or refused tethering, direct camera mounting and compositing features.

The official documentation describes a four step workflow: import, cull and organise in the lighttable, edit in the darkroom and export. Optional views cover maps, printing and slideshows. Selection is explicit, so hovering never changes anything by accident. Module tabs follow pipeline order.

Two limits matter. Nightly builds are published often, with no stable release promised while the bug list stays open, so backups matter. Compatibility with darktable stops at the fork point. Newer modules may not transfer, and shared sidecar files can be overwritten by either app.

## Features

1. **Non-destructive RAW development.** Originals stay untouched. Edits live as a history recipe, so you can revisit them and export new versions.
2. **Scene referred workflow.** Ansel works with light values from the scene before mapping them to your screen. Tools such as filmic, colour calibration and colour balance rgb support that approach.
3. **Lighttable culling and organising.** Browse, rate and tag photographs, then pick frames worth editing. Explicit selection reduces accidental changes.
4. **Darkroom module tabs.** Modules follow pipeline order. A command palette and keyboard shortcuts help experienced users move fast.
5. **Performance and caching work.** The project reports a reworked pipeline and cache, so refresh actions avoid recomputing the whole image. Test speed on your own machine.
6. **Free nightly builds.** Linux AppImage, Windows and macOS dmg builds appear in readings under GPL-3.0. Confirm macOS availability before planning around it.

## Use cases

1. **Developing landscape RAW files.** A photographer recovers a bright sky, balances colour and exports a print file without touching the original capture.
2. **Culling a large shoot.** A wedding or event photographer imports hundreds of frames, rates the keepers in the lighttable and edits only the selected set.
3. **Learning colour science.** A serious hobbyist studies scene referred editing, filmic tone mapping and colour calibration with full manual control.
4. **Monochrome and film work.** A photographer follows the project workflow pages for monochrome toning or film scanning and builds a repeatable recipe.
5. **Printing at home.** A user prepares a careful export for print, checking tone and colour in a controlled pipeline rather than relying on automatic fixes.
6. **Moving from old darktable edits.** A darktable 4.0 user imports an existing library and histories, then tests whether Ansel suits their habits better.
7. **Working without a subscription.** A photographer who rejects monthly fees gets a full RAW editor for free, with open source code and no account.
8. **Testing a focused toolset.** A user who finds large editors cluttered tries Ansel because it deliberately keeps one tone mapper and refuses compositing extras.

## Best for

1. **Photographers who want control.** Ansel rewards users who understand exposure, colour and tone and want every decision in their own hands.
2. **Former darktable users.** People with libraries from darktable 4.0 or earlier can test Ansel with familiar concepts and compatible histories.
3. **Open source supporters.** The GPL-3.0 licence, free builds and public development suit users who value software freedom.
4. **Patient learners.** Readers willing to study documentation and workflow pages can grow into a deep and precise editor.

## How to use Ansel

1. **Download from the official site.** Open the ansel.photos download page and choose the build for your system if one is currently offered.
2. **Back up before you import.** Copy your library, database and sidecar files first, especially if you also use darktable.
3. **Import and cull.** Add a folder of RAW files, then use the lighttable to rate, tag and select the frames you want. Start with a small test set, not your whole archive.
4. **Edit in the darkroom.** Open a selected frame and work through the modules in pipeline order. Set white balance and exposure, shape tone with filmic, then refine colour and detail.
5. **Export and check.** Export a JPEG or TIFF for sharing or print. Open the result outside Ansel, check it at full size and keep the RAW file plus history for future versions.

## How to get the best results

1. **Learn the workflow pages first.** The official site teaches basic editing, scene referred workflow, film scanning, monochrome toning and printing.
2. **Change one module at a time.** Turn modules off and on to see what each one does. Small steps teach cause and effect better than copying a preset you do not understand.
3. **Protect your histories.** Keep backups of the database and sidecar files, and avoid editing the same photographs in Ansel and a newer darktable at the same time.
4. **Update with care.** Nightly builds bring fixes, but they can also bring fresh bugs. Keep the previous build until a new one proves itself on copies of your files.
5. **Use the right tool for compositing.** Ansel is a RAW developer, not a compositor. Combine images, add text or build layouts in a separate graphics editor after export.

## Prompts to try

Ansel has no AI chat box and does not take text prompts. There is no AI prompt generation in the editor. These four workflow briefs give you a clear job to practise instead. Replace the bracketed parts with your own photographs.

1. **Recover a bright sky.** Take a [landscape RAW file with a blown sky], set exposure for the land, then use filmic and tone controls to bring back cloud detail before exporting a JPEG.
2. **Fix mixed indoor light.** Open a [portrait shot under warm lamps], correct white balance with colour calibration, balance skin tones and compare the result with the camera JPEG.
3. **Build a monochrome version.** Choose a [street photograph with strong shapes], convert it with the monochrome workflow, shape contrast by hand and export a print ready TIFF.
4. **Cull a full shoot.** Import [one memory card folder], rate every frame in the lighttable, edit only the top rated keepers with a shared starting recipe and export the final set.

## Pros and cons

**Pros:** Ansel is free and open source under GPL-3.0, with no subscription. It offers a deep scene referred workflow, a focused module set and explicit lighttable selection. The project reports pipeline and caching work for speed, publishes frequent nightly builds and documents workflows for film scanning, monochrome work and printing.

**Cons:** Ansel is not an AI generator and offers no automatic fixes, so the learning curve is steep. Nightly builds demand backups and tolerance for change. macOS support has been fragile, tethering was removed, and there is no compositing. Compatibility with newer darktable is broken beyond the fork point.

## Pricing

Ansel is free. It is open source software under the GPL-3.0 licence, and no paid plan, subscription or starting price was listed on the official site when checked. Because there is no paid tier, no starting price is shown here.

| Option | Price | What you get |
| --- | --- | --- |
| Linux AppImage | Free | Nightly build for Linux, downloaded from the official site |
| Windows build | Free | Nightly build for Windows, downloaded from the official site |
| macOS dmg | Free | Build listed in readings, with historically fragile support, so check availability first |
| Paid plan | None listed | No subscription or paid tier was listed on the official site when checked |

Prices checked on 13 December 2026. Check the official site before you install, because nightly builds and platform support can change.

## Responsible use

Edit photographs you own or have permission to use. Disclose heavy edits where honesty matters, such as news, competitions or product listings.

Keep original RAW files, back up the database and sidecars, and test nightly builds on copies before paid work. Download only from official project links.

## Ansel vs alternatives

**darktable** is the parent project. It kept adding features since 4.0, including extra tone mappers Ansel refused. Ansel is more focused, while darktable suits users wanting the wider feature set. Check official site for darktable pricing.

**RawTherapee** is another free RAW editor with its own processing approach and a long history. Ansel stands out for its scene referred pipeline and darktable heritage. Check official site for RawTherapee pricing.

**LightZone** is a simpler RAW editor built around zone based tone control. It may feel friendlier at first, while Ansel offers deeper colour tools for users willing to study. Check official site for LightZone pricing.

### Compare at a glance

| Feature | Ansel | darktable | RawTherapee | LightZone |
| --- | --- | --- | --- | --- |
| Main job | Focused RAW darkroom forked from darktable 4.0 | Full RAW workflow and digital darkroom | RAW processing editor | Zone based RAW editor |
| Best for | Control focused photographers and old darktable users | Users wanting the wider current feature set | Users who like its processing approach | Users wanting simpler tone control |
| Price | Free | Check official site | Check official site | Check official site |
| Release model | Rolling nightly builds, no stable release yet | Check official site | Check official site | Check official site |
| Tethering | Removed | Check official site | Check official site | Check official site |
| AI image generation | No | No | No | No |

Check official site for rival prices, platforms and features before you choose.

## Watch: Ansel in action

No verified video is listed here, because no suitable official video was verified when this page was checked. Start with the official documentation instead.

[Visit the official Ansel site](https://ansel.photos/)

[Read the official getting started guide](https://ansel.photos/en/doc/getting-started/)

[Read the official transition guide from darktable](https://ansel.photos/en/doc/from-darktable/)

## Frequently asked questions

### Is Ansel free?

Yes. Ansel is free and open source software under the GPL-3.0 licence. No paid plan was listed on the official site when this page was checked.

### What does Ansel do?

Ansel is a non-destructive RAW photo editor. It helps you import, cull, organise, edit and export photographs while keeping your original files unchanged.

### Is Ansel an AI image generator?

No. Ansel is not an AI image generator and it does not create pictures from text prompts. You develop and edit your own photographs by hand.

### Where did Ansel come from?

Ansel was forked from darktable 4.0 in May 2022 by Aurelien Pierre. A fork means the code was copied and then developed in a new direction.

### Who maintains Ansel now?

Readings checked for this page say Ansel has been maintained since October 2025 by Guillaume Stutin, after Aurelien Pierre led the project from the fork.

### Is there a stable release of Ansel?

No stable release is promised while the bug list stays open. Ansel uses rolling nightly builds, so check the official download page before you install.

### Which systems does Ansel run on?

Readings list Linux AppImage, Windows and macOS dmg builds. macOS support has been fragile in the past, so confirm the current build on the official site.

### Can Ansel open my darktable edits?

Compatibility covers darktable editing histories up to the fork point around darktable 4.0. Newer darktable edits may not transfer cleanly, so keep backups.

### Does Ansel support tethering or camera import?

No. The tethering view and direct camera mounting were removed. Ansel loads memory cards as normal USB media through your operating system instead.

### Is Ansel good for beginners?

It can be, but the learning curve is steep. Beginners who want simple sliders may prefer an easier editor first, then return to Ansel for control.

## Source

Facts checked on 13 December 2026 against the official Ansel site and documentation, including the transition guide from darktable and the getting started guide: https://ansel.photos/ , https://ansel.photos/en/doc/from-darktable/ and https://ansel.photos/en/doc/getting-started/
