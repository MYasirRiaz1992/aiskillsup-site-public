---
id: AIT-2160
title: ImageMagick
slug: imagemagick
description: "ImageMagick is a free open source command line suite to convert, resize, crop and batch process images in over 200 formats on your own computer."
category: ai-image-tools
subcategory: Image Processing Software
topics: [image processing, batch conversion, command line, image formats]
entities: [imagemagick, magick, image conversion]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "What is ImageMagick used for?"
    a: "ImageMagick converts and edits images from the command line. Common jobs include resizing, cropping, rotating, changing format, adding text, making thumbnails and processing many files with one command or script."
  - q: "Is ImageMagick free?"
    a: "Yes. ImageMagick is free and open source software with a listed price of zero on the official site. There is no subscription or credit balance for the software itself."
  - q: "Is ImageMagick an AI tool?"
    a: "No. ImageMagick applies the operations you specify in a command. It does not understand a prompt, generate new scenes or decide what an edit should look like."
  - q: "Which image formats does ImageMagick support?"
    a: "The official site describes support for over 200 formats, including common ones such as JPEG, PNG, GIF, TIFF and WebP. Exact support depends on the delegate libraries included in your installation."
  - q: "Does ImageMagick have a graphical editor?"
    a: "No, not in the sense of a photo editor with layers and brushes. It is a command line suite, so you type commands or call it from scripts and other programs."
  - q: "Can ImageMagick process many images at once?"
    a: "Yes. Batch work is one of its main strengths. You can apply the same resize, crop or conversion to a whole folder, which is far faster than opening each file by hand."
  - q: "What is the difference between magick and mogrify?"
    a: "The magick command reads images, applies operations and writes a new output file. Mogrify works in place and overwrites the original files, so it needs much more care."
  - q: "Which systems does ImageMagick run on?"
    a: "Official downloads and build instructions cover Linux, macOS and Windows. Package managers on those systems also offer builds, and the available formats can vary by build."
  - q: "Why can ImageMagick refuse to read a PDF or another format?"
    a: "Some formats need extra delegate software, such as Ghostscript for PDF work. A security policy on the machine can also block formats or coders that an administrator considers risky."
  - q: "Is ImageMagick safe to run on untrusted images?"
    a: "Treat untrusted files with care. The official download guidance strongly recommends a security policy that fits your environment, and you should keep the software updated."
vendor: ImageMagick project
officialUrl: https://imagemagick.org/
pricing:
  free: true
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-13
alternatives: [gimp, ffmpeg, squoosh]
kind: tool
---

## Summary

ImageMagick is a free and open source suite of command line tools for creating, editing, composing and converting images. Instead of opening a picture in a graphical editor, you type a command that says what to do, such as convert a JPEG to PNG, resize a folder of photos, crop thumbnails, rotate scans or join images into a montage. The official site describes support for over 200 formats, and the software runs on Linux, macOS and Windows. It is not AI software and it has no prompt box. Its strength is repeatable work at scale. Its honest limits are a steep learning curve, format support that depends on your installation, and real risk if you run careless commands on original files or untrusted images.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Converts, resizes, crops, composes and batch processes images from the command line |
| Vendor | ImageMagick project |
| Price | Free and open source, listed price zero on the official site |
| Formats | Over 200 formats described, exact support depends on installed delegate libraries |
| Main command | magick, with tools such as identify, mogrify, composite and montage |
| Platforms | Linux, macOS and Windows |
| Account needed | No |
| Official site | https://imagemagick.org/ |
| Facts checked on | 13 December 2026 |

## What is ImageMagick?

ImageMagick is best understood as a workshop of small tools that share one image engine. The main program is called magick. You give it an input image, a list of operations in order, and an output file. A short command can change format. A longer command can resize, sharpen, add a border, draw text and set quality in one pass. Operation order matters, which is powerful once understood and confusing before that.

Related tools cover other jobs. Identify reports the format, size and other characteristics of image files, which is useful when a folder contains mixed or misnamed files. Composite overlaps one image on another, for example a logo over a photo. Montage tiles several images into one composite picture with optional frames and borders. Compare measures and shows differences between images. Mogrify applies changes in place and overwrites the originals, unlike magick, so it should only be used on copies or after a backup.

The same engine can be called from other programs through language interfaces, so websites and scripts can create thumbnails or convert uploads automatically. A person may upload one large photo, and server software uses it to make the sizes the site displays.

It is not a replacement for a visual editor. There are no layers to paint on, no brush under your hand and no live canvas for judging a delicate retouch. Graphical editors suit individual edits, while command line tools suit automation and repeated tasks. Choose it for repeatable rules, not artistic judgement on one picture.

## Features

1. **Format conversion.** Convert between a very wide range of formats, with over 200 described on the official site. Common work includes JPEG, PNG, GIF, TIFF and WebP, while specialist formats may need extra delegate libraries.
2. **Resize, crop and transform.** Resize by pixels or percentage, crop to a region, rotate, flip, mirror and resample. These operations can be combined in one command and applied in a chosen order.
3. **Batch processing.** Apply one rule to many files at once. This is the core reason teams use it for thumbnails, product photos, scans and website image sets.
4. **Composing and annotation.** Overlap images with composite, tile images with montage, draw shapes and add text labels. A watermark or caption can be added the same way to every file.
5. **Inspection and comparison.** Identify describes format and characteristics of files, and compare measures differences between two images. Both help when checking output quality or hunting bad files.
6. **Script and program access.** Use it from shell scripts or through language interfaces in other software. The same tested command can run on a laptop today and on a server tomorrow.

## Use cases

1. **Making website thumbnails.** A publisher creates small, medium and large versions of every article image with one script, so sizes and quality stay consistent across thousands of posts.
2. **Converting a folder of photos.** A photographer converts a set of TIFF scans to JPEG for sharing while keeping the original scans untouched in a separate folder.
3. **Preparing product images.** A shop resizes supplier photos to one square size, adds a plain background where needed and exports WebP copies for product pages.
4. **Checking mystery files.** A support worker runs identify on files with wrong extensions to learn their real format, dimensions and colour details before deciding what to do.
5. **Adding a watermark.** A creator places the same logo at the same corner and opacity on a batch of preview images, without opening each one in an editor.
6. **Building a contact sheet.** A teacher or archivist tiles many small images into one montage to review a set quickly or print an index page.
7. **Fixing rotated scans.** An office rotates a batch of scanned pages, trims empty borders and converts them to a smaller format for records.
8. **Automating uploads.** A developer calls ImageMagick from website code so every uploaded image is resized, stripped to a safe size and saved in the formats the site serves.

## Best for

1. **Developers and site operators.** If image work must happen automatically and the same way every time, a tested ImageMagick command beats manual editing.
2. **People with folders, not single files.** Batch conversion and resizing are where it saves the most time compared with a graphical editor.
3. **Archivists and researchers.** Identify, compare and wide format support help when collections contain old, mixed or specialist image files.
4. **Anyone who wants free local processing.** There is no account, subscription or upload queue. Your files stay on your machine unless your own script sends them somewhere.

## How to use ImageMagick

1. **Install it for your system.** Use the official download guidance for Linux, macOS or Windows, or your system package manager. Then run a version check in a terminal to confirm the magick command answers.
2. **Work on copies first.** Put test images in a separate folder. Never learn on the only copy of a photo, and be especially careful with mogrify because it overwrites originals.
3. **Inspect before you convert.** Run identify on a sample file to see its real format and dimensions. This prevents surprises when extensions lie or images are far larger than expected.
4. **Run one simple command.** Convert one file, for example from JPEG to PNG, then resize a copy to half size. Open both outputs and check dimensions, quality and file size.
5. **Scale up with a script.** Once one file is correct, apply the same rule to a folder, writing results to a new output folder. Check a sample from the start, middle and end of the batch.

## How to get the best results

1. **Keep originals and outputs apart.** Use separate folders with clear names. A batch command with a wrong pattern can touch far more files than you intended.
2. **Test on the hardest image.** Faces, small text, dark scenes and fine patterns reveal damage first. Set quality using those samples, not the easiest picture in the set.
3. **Check your installed delegates.** Format support depends on libraries in your build. List supported formats on your machine before promising WebP, HEIC, PDF or another specialist format in a workflow.
4. **Write commands you can rerun.** Save working commands in a script with comments about input, output and quality. Future you should not have to guess why a size was chosen.
5. **Set a security policy.** Follow the official guidance and limit formats and resources to what your work needs, above all on a server that accepts files from other people.

## Prompts to try

ImageMagick has no prompt box, because it is not an AI tool. These example tasks teach its real way of working. Try them on copies in a test folder.

1. **Convert and compare.** Convert one JPEG photo to PNG and to WebP. Compare file sizes and look closely at faces, sky and text in each result.
2. **Make three sizes.** Resize one large image to widths that suit a thumbnail, an article and a full page view. Check that text and detail survive at each size.
3. **Identify a mixed folder.** Run identify on several files with different extensions. Note any file whose real format or dimensions differ from what its name suggests.
4. **Build a montage.** Tile six small images into one contact sheet with borders. Then change the tile size and see how readable the sheet stays.

## Pros and cons

**Pros:** ImageMagick is free and open source with no account or usage quota. It handles an unusually wide range of formats and operations in one suite. Batch processing and scripting make repeated image work fast and consistent. It runs locally on Linux, macOS and Windows, and other programs can call it, so the same rules can serve a laptop task and a website. Identify and compare give useful checks that many simple converters lack.

**Cons:** The learning curve is real. Commands are long, option order matters and error messages can be hard for beginners. There is no visual editor for careful retouching, layers or brush work. Format support depends on delegate libraries in your build, so a command that works on one machine may fail on another. Mogrify overwrites originals, and any batch pattern can damage many files at once if used carelessly. Untrusted images need a security policy and updates, because a powerful image parser is also an attack surface.

## Pricing

ImageMagick is free and open source. The official site lists a price of zero, and there is no paid plan, account or credit system for the software itself. Prices below were checked on 13 December 2026.

| Plan | Price | Notes |
| --- | --- | --- |
| ImageMagick software | Free | Open source command line suite |
| Account | Not needed | Download and run locally |
| Paid tier | None | No subscription for the software itself |

Free software can still cost time. Installation, delegates, learning and server security are your responsibility.

## Responsible use

Protect originals. Batch tools multiply both good work and mistakes. Keep untouched originals, write outputs to a new folder, and test on copies before any command that overwrites files. This matters most with mogrify.

Respect rights and honesty. Do not use conversion, cropping or watermark removal tricks to pass off another person work as your own, and do not crop or alter images in ways that mislead readers about what happened. Keep captions and context truthful when you publish processed images.

Secure the tool. Image files from strangers can be crafted to attack parsers. Keep ImageMagick updated, set a security policy that fits your environment as the official guidance recommends, limit resource use on servers, and never run untrusted files through a wide open configuration.

## ImageMagick vs alternatives

**GIMP** is a graphical image editor with layers, brushes and visual tools. Choose it when one image needs human judgement on a canvas. Choose ImageMagick when the same operation must run on many files or inside a script. Check official site for current pricing.

**FFmpeg** is a command line suite centred on audio and video, though it can also handle images and frames. Choose it for video conversion and extraction work. Choose ImageMagick for still image formats, composing, montage and image inspection. Check official site for current pricing.

**Squoosh** is a free browser compressor for one image at a time with a live quality preview. Choose it when you want to judge one web image by eye. Choose ImageMagick when you need batches, scripts or formats beyond a browser tool. Check official site for current pricing.

### Compare at a glance

| Feature | ImageMagick | GIMP | FFmpeg | Squoosh |
| --- | --- | --- | --- | --- |
| Main strength | Batch image processing and conversion | Check official site | Check official site | Check official site |
| Price | Free and open source | Check official site | Check official site | Check official site |
| Interface | Command line and scripts | Check official site | Check official site | Check official site |
| Best scale | Folders and automated workflows | Check official site | Check official site | Check official site |

Prices and terms checked 13 December 2026 for ImageMagick only. Check each official site before you commit, because plans and terms change.

## Watch: ImageMagick in action

We have not verified a specific video for this page, so we do not list one. Start from the official ImageMagick site, where downloads, command line tools and format guidance are presented: https://imagemagick.org/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what ImageMagick does, its free terms, the fact that it is not AI, format support, batch work, mogrify risk, platforms, delegate limits and security policy.

## Source

Facts checked 13 December 2026 against the official ImageMagick site, including free open source terms with listed price zero, command line tools for modifying and manipulating images, the magick program for converting, resizing, blurring, cropping and more, identify, composite, montage and compare tools, mogrify overwriting originals, support for over 200 formats with delegate library limits, Linux, macOS and Windows downloads, and the strong recommendation to set a security policy: https://imagemagick.org/
