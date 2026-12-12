---
id: AIT-1311
title: LosslessCut
slug: losslesscut
description: "LosslessCut is a free desktop app that cuts, trims and merges video and audio without encoding again, so quality stays the same and exports take seconds."
category: ai-video-tools
subcategory: Video Trimmers
topics: [video trimming, lossless cutting, remuxing]
entities: [losslesscut, ffmpeg, mifi]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is LosslessCut free?"
    a: "Yes. Downloads from the official site and GitHub are free, and the developer says it will always remain free and open source. Paid Mac App Store and Microsoft Store versions offer signed builds with automatic updates."
  - q: "What does lossless mean here?"
    a: "The app copies the video and audio data into a new file instead of encoding it again. Quality stays the same and exports usually take seconds."
  - q: "Does LosslessCut use AI?"
    a: "No generative AI is claimed on the official site. It is a desktop tool built around FFmpeg, with no prompt box. It can detect scenes, black frames and silence."
  - q: "Which systems does LosslessCut run on?"
    a: "Windows 10 and 11, macOS 13 or newer, and Linux. The official site lists version 3.70.2, released 28 October 2026, as the latest version."
  - q: "Can LosslessCut cut at an exact frame?"
    a: "Not always. A lossless cut can only start at a keyframe, so a clip may start a fraction of a second to several seconds before your chosen point."
  - q: "Can it change MKV to MP4?"
    a: "Yes. It can change the container format, such as MKV to MP4, without encoding the video again. This is called remuxing, and success depends on the codecs inside."
  - q: "Can it add titles, effects or transitions?"
    a: "No. Changing the picture or sound needs encoding again, which this app is not built to do. Use a full editor such as Shotcut or OpenShot for that work."
  - q: "Can it make a video file smaller?"
    a: "Only by removing unwanted segments or extra tracks. It cannot shrink a file by lowering quality. A converter such as HandBrake is built for that job."
  - q: "Is LosslessCut safe to download?"
    a: "The official site says it is open source with no ads or tracking. Use only the official website, GitHub and the app stores, and avoid unofficial download sites."
  - q: "What licence is LosslessCut under?"
    a: "The official GitHub repository lists the GNU General Public License version 2.0, or GPL 2.0. Anyone can use it, inspect the code and build it from source."
vendor: mifi
officialUrl: https://losslesscut.app
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [handbrake, shotcut, openshot]
kind: tool
---

## Summary

LosslessCut is a free desktop app for cutting video and audio without losing quality. You mark the parts to keep, and it copies that data into a new file without encoding again. Exports are fast, and picture and sound stay the same. It also merges clips, works with tracks, and changes formats such as MKV to MP4. There is no generative AI and no prompt box.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Cuts, trims, merges and remuxes video and audio without encoding again |
| Vendor | mifi |
| Free offer | Free downloads from the official site and GitHub, with paid store versions also sold |
| Licence | GNU General Public License version 2.0 |
| Latest version | 3.70.2, released 28 October 2026 |
| Platforms | Windows 10 and 11, macOS 13 or newer, Linux |
| AI features | None claimed on the official site. No generative AI and no prompt box |
| Official site | https://losslesscut.app |
| Facts checked on | 12 December 2026 |

## What is LosslessCut?

LosslessCut is an open source desktop app for lossless video and audio editing. It makes common file jobs fast. Trimming a long recording, splitting one file into clips, joining clips from the same camera, removing an audio track and changing a container format should all take seconds.

A normal editor encodes the whole file again on export, which is slow and can lose quality. LosslessCut copies the chosen data into a new file, so quality stays the same and the job finishes quickly.

That strength is also the main limit. Titles, effects and smaller files at lower quality need encoding again. LosslessCut sits next to a full editor. It does not replace one.

LosslessCut does not claim generative AI and cannot create a clip from words. It can detect scenes, black frames and silence. The choices about what to keep still come from you.

## Features

1. **Lossless cutting and trimming.** Mark one segment or many in a video or audio file and export only the parts you want. Quality stays the same and long files finish in seconds.
2. **Merging clips.** Join the segments you cut into one file, or join whole files that use identical codecs, such as clips from the same camera or phone.
3. **Track work.** Add, remove, replace or extract tracks, including audio and subtitles. Pull music out of a video, drop a language track, or add subtitles to a recording.
4. **Remuxing.** Change the container format without encoding again, for example MKV to MP4. The video is untouched. Only the wrapper around it changes.
5. **Segments, markers and chapters.** Import or export chapters and lists in formats such as CSV and EDL. Detect scenes, black frames and silence, and split a file by them.
6. **Metadata, snapshots and automation.** Edit metadata and rotation, create chapters, export snapshots and frames, and use keyboard shortcuts. A command line tool and an HTTP API support repeat work.

## Use cases

1. **Trim a lesson recording.** A teacher cuts the waiting time at the start and end of a recorded lesson and shares the clean middle. Text on screen stays sharp.
2. **Keep the good camera footage.** A traveller keeps the best moments from long camera, drone or action camera clips and deletes the rest, freeing many gigabytes.
3. **Remove adverts from a TV recording.** A viewer marks the parts of a recorded show, exports them as one file, and changes the format to MP4 at the same time.
4. **Split a file by chapters.** A concert or lecture file with chapters becomes one file per chapter, ready to share or archive.
5. **Extract the audio.** A podcaster who recorded video and audio together extracts and trims only the sound, with no slow video export.
6. **Fix a phone video.** A clip that plays sideways because its rotation flag is wrong gets corrected in the metadata, with picture quality untouched.
7. **Join clips from one event.** Short clips of a school play, filmed on the same phone with the same settings, merge into one file for the family.
8. **Prepare files for a full editor.** An editor rough cuts hours of footage first. The kept clips then go into Shotcut or OpenShot for titles, effects and polish.

## Best for

1. **People with large video files.** Fast trimming saves time and disk space, with no quality loss.
2. **Teachers and trainers.** Lesson recordings often need only the ends trimmed or one section lifted out.
3. **Archivists and collectors.** Track removal, subtitle work, chapter editing and metadata fixes keep a media library tidy.
4. **Editors who rough cut first.** LosslessCut handles the first pass. A full editor handles the creative work on fewer clips.

## How to use LosslessCut

1. **Download from an official source.** Get it from losslesscut.app, the official GitHub project, or the Mac App Store or Microsoft Store. The official site warns against unofficial download sites.
2. **Open your file.** Drag the video or audio file into the app. It opens almost any format, even some files a normal player cannot play.
3. **Mark the parts you want.** Move along the timeline and set segment start and end points. Keep one part, keep several parts, or mark parts to remove.
4. **Choose tracks and format.** Pick the audio and subtitle tracks to keep. Choose an output format if you want to remux, such as MKV to MP4.
5. **Export and check the result.** Play the new file and watch each cut point. A lossless cut starts at a keyframe, so it may begin slightly before your chosen point.

## How to get the best results

1. **Expect keyframe cuts.** Your clip may start a fraction of a second to several seconds early. Leave a little room when marking segments and check the export.
2. **Keep the original file.** Keep the source until you have watched the export. It is your safety net if a segment choice was wrong.
3. **Match clips before merging.** Merging works best when files use identical codecs and settings, such as clips from the same camera.
4. **Check tracks before export.** Confirm the audio language and subtitle track you want are selected, or you may export the wrong track.
5. **Use the right tool for creative work.** Titles, effects, transitions, volume changes and quality based shrinking need encoding again. Finish those jobs in a full editor or converter.

## Prompts to try

LosslessCut has no prompt box and no AI chat. These are planning prompts for a separate chatbot. Use them to plan your cuts, then do the cutting yourself in LosslessCut.

1. **Plan a rough cut.** "I have a 90 minute lesson recording. The useful parts are 4 to 18 minutes, 25 to 40 minutes and 55 to 80 minutes. Make a cut list with segment numbers, start and end times, and a short label for each part."
2. **Name the clips.** "Here is my list of clip segments from a family trip, with times and notes. Suggest a clear file name for each clip, in date order, using plain words only: [paste your list]."
3. **Choose the right tool.** "Explain in simple words when I should use a lossless cutter, a full video editor, or a converter to make a file smaller. Give one example of each."
4. **Write chapter titles.** "Here are the times where topics change in my lecture video. Write a short chapter title for each time, no more than six words each: [paste your times and notes]."

## Pros and cons

**Pros:** The free downloads are permanent, not a trial, and the code is open to inspect. Exports are fast because data is copied rather than encoded again. Quality stays exactly the same. Cutting, merging, tracks, remuxing, chapters and metadata live in one app for Windows, macOS and Linux. The official site says it has no ads or tracking.

**Cons:** Cuts start at keyframes, so start points are not always exact. There are no titles, effects, transitions or volume changes. It cannot shrink a file by lowering quality. Merging works best with identical codecs. The free GitHub builds are unsigned, so your system may show security warnings, while signed store versions cost money.

## Pricing

LosslessCut is free to download from the official site and GitHub. The developer says it will always remain free and open source, so the free offer is permanent and not a trial. You can also build it from source code.

Paid versions are sold in the Mac App Store and the Microsoft Store. They give a simpler install, signing and automatic updates, and buying one supports the developer. A Snap package is published for Linux. Store prices were not stated on the official site when this page was checked, so check your local store before you buy. Donations are also accepted. You never need to pay to use LosslessCut.

## Responsible use

Only cut and share video and audio you have the right to use. Check the rights before you upload a cut anywhere public, especially someone else's film, show or music.

Keep private recordings private. Check exported clips for faces, names, screens and location details before sharing, especially when children or students appear.

Download only from official sources. The developer warns that unofficial sites use the LosslessCut name, and a fake download can carry harmful software.

## LosslessCut vs alternatives

**HandBrake** converts video and makes files smaller by encoding them again. Choose it when a file is too large or needs new size or quality settings. Choose LosslessCut to trim, split, merge or remux with quality untouched.

**Shotcut** is a full video editor with a timeline, titles, effects and transitions. Choose it when the video needs creative work. Use LosslessCut for the fast first pass, then finish in Shotcut.

**OpenShot** is a full video editor with a friendly approach for beginners. Choose it to build a video from clips, text and music. Choose LosslessCut when the footage is already good and only the unwanted parts must go.

### Compare at a glance

| Feature | LosslessCut | HandBrake | Shotcut | OpenShot |
| --- | --- | --- | --- | --- |
| Main job | Lossless cutting, merging and remuxing | Converting and shrinking video | Full video editing | Full video editing |
| Encodes again | No, for its core jobs | Yes | Yes, on export | Yes, on export |
| Titles and effects | No | No | Yes | Yes |
| Free offer | Free downloads, paid store versions | Check official site | Check official site | Check official site |
| Paid plans from | Check official site | Check official site | Check official site | Check official site |
| Platforms | Windows, macOS, Linux | Check official site | Check official site | Check official site |

Check each official site before you download or pay.

## Watch: LosslessCut in action

No video is embedded here, because no video length was verified. The official site at https://losslesscut.app shows the app and downloads, and the official GitHub project links to video demos.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free offer, lossless cutting, AI, platforms, keyframe cuts, remuxing, limits, safety and the licence.

## Source

Facts checked on 12 December 2026 against the official LosslessCut site and the official GitHub project. Official site: https://losslesscut.app. Official code and releases: https://github.com/mifi/lossless-cut
