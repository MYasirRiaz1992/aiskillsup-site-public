---
id: TLS-0369
title: Voice Recorder
slug: voice-recorder
description: "Record your voice in your browser with no app to install. Press record, speak, stop, then play back your recording or download it as a WebM file."
category: image-and-design-utilities
topics: [voice, recording, microphone, audio, webm]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: voice-recorder
faq:
  - q: "Do I need to install an app to record my voice?"
    a: "No. This tool records with your browser and your microphone. Press Start recording, speak, press Stop recording, and your recording is ready to play or download."
  - q: "What file do I get back?"
    a: "A WebM file. It plays in most modern browsers and audio players, and you can download it with the Download result button after you stop recording."
  - q: "Does my voice leave my browser?"
    a: "No. The recording is made on your own device with getUserMedia and MediaRecorder. Nothing is uploaded to a server."
  - q: "Why does the browser ask for microphone access?"
    a: "The browser needs your permission before any page can use your microphone. Press Allow when the browser asks, and the tool can start recording."
  - q: "How long can I record for?"
    a: "As long as you like. A 10 second recording gives a 10 second audio file, and a 60 second recording gives a 60 second audio file. The length of the file always matches the length of your recording."
---

You need a quick voice note, a practice clip for a speech, or a simple recording for a class project. This free voice recorder does it in your browser with no app to install. Press record, speak, stop, then play back your recording or download it as a WebM file.

## Try next

- {{link:TLS-1464}}
- {{link:TLS-0001}}

## How to use

Press Start recording and allow microphone access when your browser asks. Speak into your microphone, then press Stop recording when you are done. The tool shows the length of your recording and plays it back in the player above the result. Press Download result to save your recording as a WebM file. Press Try an example to see how a 10 second recording looks. Press Clear to start again, or Copy result to copy the result text.

## The logic

The tool asks your browser for microphone access with getUserMedia, then records the sound with MediaRecorder. While you speak, the recorder collects small pieces of audio and holds them in memory. When you press Stop recording, the tool joins those pieces into one WebM file, which is the standard recording format in most browsers. It also notes the start time and the stop time, and the difference between them is the length of your recording. The chart under the result shows two bars, one for the recording length and one for the audio file length, and the two bars always match.

## Worked example

Press Try an example to see a 10 second recording. A 10 second recording gives a 10 second audio file, because the file holds exactly the sound you recorded and nothing more. A 60 second recording gives a 60 second audio file. A recording of 1 minute 5 seconds gives a file of 1 minute 5 seconds. The length of the file always matches the length of your recording.

## What the result means

The recording length tells you how long you spoke for, and the audio file length tells you how long the saved file plays for. The two numbers are always the same, because the file is a plain record of your voice. The file type is WebM, which plays in most modern browsers. If your recording is silent, check that the right microphone is chosen in your browser settings and that nothing is muting it, then record again.
