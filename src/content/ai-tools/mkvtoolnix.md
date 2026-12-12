---
id: AIT-2088
title: MKVToolNix
slug: mkvtoolnix
description: "MKVToolNix is a free open source set of tools for Matroska files. It merges, edits and extracts video, audio and subtitle tracks without encoding again."
category: ai-video-tools
subcategory: Video Container Tools
topics: [matroska, mkv files, video container, subtitle tracks]
entities: [mkvtoolnix, mkvmerge, mkvpropedit, mkvextract]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "What is MKVToolNix used for?"
    a: "MKVToolNix is a set of tools to create, alter and inspect Matroska files. You can build a new file from chosen video, audio and subtitle tracks, edit file properties, and extract tracks, tags, attachments and chapters."
  - q: "Is MKVToolNix free?"
    a: "Yes. MKVToolNix is free and open source under version 2 of the GNU General Public License. A separate Microsoft Store edition is sold for a small fee, and readings checked in December 2026 described it as the graphical interface only, with no command line tools."
  - q: "Does MKVToolNix encode video again?"
    a: "No. Its main tool, mkvmerge, copies the streams you select into a new Matroska file without encoding them again. That keeps the picture and sound quality as they were, but it also means the tool cannot shrink a file by changing the codec."
  - q: "Can MKVToolNix convert MKV to MP4?"
    a: "No. MKVToolNix only writes Matroska or WebM output. If you need an MP4 file, or a smaller file made with a different codec, you need a converter or encoder such as FFmpeg or HandBrake instead."
  - q: "What does mkvpropedit do?"
    a: "mkvpropedit changes properties inside an existing Matroska file without a complete remux. It can set things such as the title, a track language, a track name and the default track flag, so small fixes stay quick."
  - q: "What can mkvextract pull out of a file?"
    a: "mkvextract can extract tracks, tags, attachments and chapters from a Matroska file. That helps when you need a subtitle track on its own, want to reuse an attachment, or need to check chapter points."
  - q: "Which computers does MKVToolNix run on?"
    a: "It runs on Windows, macOS, Linux and other Unix like systems. Windows needs Windows 10 or Windows Server 2016 or newer. The macOS disk image needs macOS 13 or later, and the Linux AppImage needs glibc 2.28 or later."
  - q: "Is there a graphical interface?"
    a: "Yes. MKVToolNix includes a graphical front end built with Qt. It brings the main jobs together and includes info and header editors, so you can inspect a file and adjust headers without typing commands."
  - q: "Can MKVToolNix fix a broken video file?"
    a: "Not by magic. It can rebuild a container from readable streams and correct many property problems, but it cannot restore picture or sound data that is missing or badly damaged. Keep a backup and test the result before you delete anything."
  - q: "Is MKVToolNix an AI tool?"
    a: "No. MKVToolNix is a classic file tool, not an AI product. It does not generate video, write subtitles or guess missing content. It works with the streams already inside your files and leaves the media itself unchanged."
vendor: Moritz Bunkus
officialUrl: https://mkvtoolnix.download/
pricing:
  free: true
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-13
alternatives: [ffmpeg, handbrake, avidemux]
kind: tool
---

## Summary

MKVToolNix is a free open source set of tools for Matroska files, the container behind the common MKV file type. It creates, alters and inspects those files on Windows, macOS, Linux and other Unix like systems. The main tool, mkvmerge, builds a new Matroska file from the video, audio and subtitle streams you choose, without encoding them again. Companion tools edit file properties and extract tracks. A graphical front end built with Qt makes the same jobs approachable without commands. Version 104.0, dated 22 November 2026 in readings checked for this page, was the current release line in December 2026.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Creates, alters and inspects Matroska files |
| Vendor | Moritz Bunkus |
| Current version | 104.0, dated 22 November 2026 in readings checked |
| Price | Free and open source under GPL version 2 |
| Output | Matroska or WebM only |
| Platforms | Windows, macOS, Linux and other Unix like systems |
| Official site | https://mkvtoolnix.download/ |
| Facts checked on | 13 December 2026 |

## What is MKVToolNix?

A video file has two layers. One layer is the picture and sound data itself, made by a codec. The other layer is the container, which holds that data together with subtitle tracks, chapter points, attachments and labels. Matroska is one such container, and MKV is its best known file type. MKVToolNix works on the container layer. It does not create new picture data, and it does not change the codec inside.

That focus makes it precise and fast. When mkvmerge builds a new file, it copies the streams you select and leaves out the ones you do not. A film with three audio tracks and five subtitle tracks can become a smaller, cleaner file with one of each. Because nothing is encoded again, quality stays exactly as it was and the job finishes far sooner than a full conversion.

The set has several tools. mkvmerge builds new Matroska files. mkvpropedit modifies properties in an existing file without a complete remux, so a wrong title or language label can be fixed in place. mkvextract pulls out tracks, tags, attachments and chapters. The graphical front end built with Qt ties these jobs together and adds info and header editors for inspection.

One limit shapes everything. MKVToolNix only writes Matroska or WebM output. It is a container workshop, not a converter, and it is not an AI tool.

## Features

1. **Stream selection with mkvmerge.** Build a new Matroska file from exactly the video, audio and subtitle streams you choose. Unwanted tracks stay behind, and chosen streams are copied without encoding again.
2. **Property edits with mkvpropedit.** Change the file title, track language, track name or default track flag inside an existing file. There is no complete remux, so small corrections stay quick.
3. **Extraction with mkvextract.** Pull tracks, tags, attachments and chapters out of a Matroska file. This helps when a subtitle track or an attached font or cover image is needed on its own.
4. **Graphical front end.** The Qt based interface presents the main jobs in windows and lists. Info and header editors let you inspect a file and adjust header values with care.
5. **Command line tools.** The same power is available as commands for scripts and batch work. A job you repeat often can be written once and run across many files.
6. **Wide platform builds.** Windows offers an installer and a portable 7z archive. macOS offers a disk image, and Linux offers an AppImage, with checksums published for download checks.

## Use cases

1. **Removing unwanted audio tracks.** Keep the language you understand and drop the rest, so players stop choosing the wrong track.
2. **Adding a subtitle track.** Merge a subtitle file you have the rights to use into the film file, then set its language and name.
3. **Fixing track labels.** Correct a wrong language code or a vague track name so every player shows clear choices.
4. **Setting the default track.** Mark your preferred audio or subtitle track as default, so playback starts the way you want.
5. **Extracting subtitles.** Pull a subtitle track out for translation, timing checks or use in another project.
6. **Inspecting a mystery file.** Open the info view to see which streams, chapters and attachments a file really contains.
7. **Preparing a tidy archive copy.** Combine video, sound, subtitles and chapters into one clean Matroska file for storage.
8. **Batch fixing a series.** Use the command line tools to apply the same title and language fixes across a whole season of episodes.

## Best for

1. **Film and series collectors.** People who keep MKV libraries gain clean track choices, correct labels and sensible defaults.
2. **Subtitle workers.** Translators and timing editors can extract, replace and label subtitle tracks without touching picture quality.
3. **Archivists.** A single container holding streams, chapters and attachments suits careful long term storage.
4. **Script users.** Command line tools fit repeatable jobs where the same fix must run on many files in the same way.

## How to use MKVToolNix

1. **Download from the official site.** Choose the build for your system. Windows needs Windows 10 or Windows Server 2016 or newer, macOS needs version 13 or later, and the Linux AppImage needs glibc 2.28 or later.
2. **Open your source file.** Add the Matroska file to the graphical interface and read the stream list. Note each track type, language and name before you change anything.
3. **Choose the streams to keep.** Tick the video, audio and subtitle tracks you want in the new file. Add an extra subtitle or audio file if the job needs one.
4. **Set labels and defaults.** Give tracks clear names, correct language codes and mark the default track. Set the file title so players show a proper name.
5. **Start the job and test the result.** Let mkvmerge write the new file, then play it and check picture, sound, subtitles and chapters before you remove any original.

## How to get the best results

1. **Back up originals first.** Work on copies and keep the source file until the new file has been played and checked from start to finish.
2. **Inspect before you merge.** The info editor shows what is really inside a file. Many surprises, such as a hidden second audio track, appear there first.
3. **Use clear track names.** A name such as English subtitles helps family members and future you far more than a bare track number.
4. **Check subtitle timing after changes.** Merging does not retime subtitles for you. If speech and text drift apart, the subtitle file itself needs timing work in a subtitle editor.
5. **Verify downloads with checksums.** The official site publishes SHA 256 and SHA 512 checksums. Comparing them confirms your download arrived complete and unchanged.

## Prompts to try

MKVToolNix has no prompt box, so treat these as practice exercises.

1. **Track tidy.** "Open a film file, list every track, and build a copy with one audio and one subtitle track." This teaches stream selection.
2. **Label fix.** "Correct the title, one track language and one track name with the property editor." This teaches small in place edits.
3. **Subtitle rescue.** "Extract the subtitle track and open it in a text editor to confirm it is readable." This teaches extraction.
4. **Default check.** "Set your preferred audio track as default and confirm a player chooses it." This teaches default flags.

## Pros and cons

**Pros:** The tools are free and open source under GPL version 2, with builds for Windows, macOS, Linux and other Unix like systems. Because streams are copied rather than encoded again, quality is preserved and jobs are fast. Stream selection, property editing and extraction cover nearly every container task. The graphical interface suits beginners, while command line tools suit scripts. Published checksums help you verify downloads.

**Cons:** Output is Matroska or WebM only, so there is no MP4 conversion. With no encoding, the tool cannot shrink a file by changing codec or lowering quality. It cannot magically repair broken or missing picture and sound data. Subtitle timing problems still need a subtitle editor. The Microsoft Store edition, sold for a small fee, was described in readings checked as the graphical interface only, with no command line tools, so script users should take the official download.

## Pricing

MKVToolNix is free. The official downloads cost nothing and the source code is open under GPL version 2. The only paid route found in readings checked in December 2026 was a Microsoft Store edition sold for a small fee.

| Plan | Price | Notes |
| --- | --- | --- |
| Official download | Free | Installer and portable 7z archive for Windows, disk image for macOS, AppImage for Linux |
| Source code | Free | Open source under GPL version 2 |
| Microsoft Store edition | Small fee | Graphical interface only in readings checked, no command line tools |

Windows builds need Windows 10 or Windows Server 2016 or newer. The macOS disk image from version 98 onward covers ARM and Intel machines on macOS 13 or later. The Linux AppImage needs glibc 2.28 or later. Check the official site for the current version and any store price in your region before you pay anything.

## Responsible use

Only work with media you have the rights to use. Owning a disc or a file does not always grant the right to copy, share or publish its contents. Respect the licence terms that came with your media.

Keep backups. A container edit feels safe because the media data is copied, but a wrong choice can still drop a track you wanted. Keep originals until the new file is fully checked.

Download from the official site and verify checksums where you can. Tools that handle media files are a common disguise for harmful downloads from unofficial mirrors.

## MKVToolNix vs alternatives

**FFmpeg** is a broad media framework that can encode, convert and stream in many formats. Choose it when you need MP4 output, a smaller file or a codec change. Choose MKVToolNix when the job is careful Matroska container work with no quality loss. Check the official site for current pricing and terms.

**HandBrake** is a video transcoder with friendly presets for shrinking and converting files. Choose it when file size or device playback matters most. Choose MKVToolNix when the streams are already right and only the container needs work. Check the official site for current pricing and terms.

**Avidemux** is a video editor for simple cutting, filtering and encoding jobs. Choose it when you need to trim scenes or apply filters. Choose MKVToolNix when tracks, labels, chapters and attachments are the whole task. Check the official site for current pricing and terms.

### Compare at a glance

| Feature | MKVToolNix | FFmpeg | HandBrake | Avidemux |
| --- | --- | --- | --- | --- |
| Main strength | Matroska container work | Check official site | Check official site | Check official site |
| Price | Free, open source | Check official site | Check official site | Check official site |
| Output | Matroska or WebM only | Check official site | Check official site | Check official site |
| Encodes again | No, streams are copied | Check official site | Check official site | Check official site |

Prices and terms checked 13 December 2026 for MKVToolNix only. Check each official site before you commit, because plans and terms change.

## Watch: MKVToolNix in action

We have not verified a specific video for this page, so we do not list one. Start from the official MKVToolNix site, where downloads, documentation and checksums are published: https://mkvtoolnix.download/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the main tools, free licensing, output limits, property editing, extraction, system needs, the graphical interface, broken files and the fact that this is not an AI tool.

## Source

Facts checked 13 December 2026 against the official MKVToolNix site and readings of its download pages, covering the tool set, stream copying without encoding again, property editing, extraction, the Qt graphical front end, Matroska and WebM output limits, version 104.0 dated 22 November 2026, Windows, macOS and Linux builds, checksums, GPL version 2 licensing and the Microsoft Store edition: https://mkvtoolnix.download/
