---
id: AIT-1937
title: TouchDesigner
slug: touchdesigner
description: "TouchDesigner is Derivative's node based tool for real time visuals, installations and projection mapping. Free for non commercial use, paid from $600."
category: ai-video-tools
subcategory: Real-Time Visual Tools
topics: [real time visuals, projection mapping, generative art]
entities: [touchdesigner, derivative]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is TouchDesigner free?"
    a: "Yes, for non commercial use. The free Non-Commercial licence covers personal work, education and evaluation, with output capped at 1280x1280. It cannot be used for paid work."
  - q: "How much does TouchDesigner cost?"
    a: "Commercial is $600 paid once and allows paid work at full resolution. Educational is $300 with approval. Pro is $2,200. Floating and cloud options cost more. Check the official site for current terms."
  - q: "What is TouchDesigner used for?"
    a: "It is used for real time visuals, interactive installations, projection mapping, live VJ sets, generative art and stage shows that react to sound, sensors or audience movement."
  - q: "Is TouchDesigner hard to learn?"
    a: "Yes. The learning curve is steep. You build with connected nodes rather than a timeline, so basic ideas take practice and larger projects need planning."
  - q: "Can I use TouchDesigner for client work on the free licence?"
    a: "No. The free Non-Commercial licence is for personal work, education and evaluation only. Paid work needs a Commercial or Pro licence."
  - q: "What is the output limit on the free licence?"
    a: "Output is capped at 1280x1280 on the free Non-Commercial licence. Paid licences remove that cap for full resolution work."
  - q: "Does TouchDesigner support Python and GLSL?"
    a: "Yes. You can extend a project with Python for control and logic, and with GLSL shaders for custom visual effects on the graphics card."
  - q: "Can TouchDesigner connect to sensors and lights?"
    a: "Yes. It can read sensors and other live inputs, and it can work with DMX lighting, so visuals and lights can react together in a show."
  - q: "Which computers does TouchDesigner run on?"
    a: "It runs on Windows and macOS. A capable graphics card matters for large real time scenes, so check the official system needs before a show."
  - q: "Is a TouchDesigner licence a subscription?"
    a: "Licences are perpetual with an update period. The exact update terms can change, so check the official site before you buy."
vendor: Derivative
officialUrl: https://derivative.ca/
pricing:
  free: true
  from: 600
  currency: USD
platforms: [windows, macos]
factsCheckedOn: 2026-12-13
alternatives: [obs-studio, blender, davinci-resolve]
kind: tool
---

## Summary

TouchDesigner, made by Derivative, is a node based tool for building real time visuals. Artists use it for interactive installations, projection mapping, live VJ sets and generative art that reacts as it runs. It is free for non commercial work with an output cap, and paid licences start at $600 for commercial use.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Node based real time visuals, installations, projection mapping and live shows |
| Vendor | Derivative |
| Free plan | Yes, Non-Commercial for personal work, education and evaluation, output capped at 1280x1280, no paid work |
| Paid plans from | $600 once for Commercial, Educational $300 with approval, Pro $2,200 |
| Platforms | Windows and macOS |
| Official site | https://derivative.ca/ |
| Facts checked on | 13 December 2026 |

## What is TouchDesigner?

TouchDesigner is a visual programming environment. Instead of editing clips on a timeline, you place blocks called nodes on a canvas and connect them with wires. Each node does one job. One node might load a camera feed, the next might blur it, another might mix in colour from a sound input, and the last one sends the result to a projector. The whole network runs live, frame by frame, so the picture can change the moment an input changes.

That live quality is the point. A fixed video file always plays the same way. A TouchDesigner project can listen to music, read a depth camera, follow a hand in front of a sensor, or take data from the web, and redraw the visuals in response. This is why it appears in galleries, concerts, brand events, theatre sets and building sized projection mapping shows.

It is powerful, but it is not a simple editor. There is no single record button that makes a finished film for you. You design a system, test it, and keep it running on a computer during the show. The learning curve is steep, and a strong graphics card matters when scenes get large. In return, you get control that timeline editors cannot offer, plus Python scripting, GLSL shaders, sensor inputs and DMX lighting control in one place.

## Features

1. **Node based building.** Connect operators for images, geometry, data and sound. Change one value and the whole network updates at once, which makes experiments fast once you know the basics.
2. **Real time rendering.** Visuals are drawn live on the graphics card, so they can react to music, movement or data with no render wait before a show.
3. **Projection mapping tools.** Warp and blend output to fit walls, objects and stage shapes, so a flat image can sit correctly on an uneven surface.
4. **Python and GLSL.** Use Python for logic, automation and talking to other software. Use GLSL shaders when you need a custom effect that built in nodes do not cover.
5. **Sensors and live inputs.** Bring in cameras, microphones, controllers and sensor data, then map those signals to colour, motion, scale or sound reactive effects.
6. **Show control.** Send output to projectors and screens, and work with DMX lighting so visuals and lights follow the same cues during a live event.

## Use cases

1. **Interactive installation.** A gallery wall changes colour and shape as visitors walk past a sensor, so no two moments look the same.
2. **Projection mapping.** An artist maps animated graphics onto a building face or a product model for a launch event.
3. **Live VJ set.** A performer mixes generative visuals to the beat during a concert and changes scenes by hand in real time.
4. **Generative art.** A system draws endless patterns from noise, maths and sound, then records selected frames as stills or video.
5. **Stage and theatre visuals.** Backdrops react to an actor position or a live camera feed, timed with lighting cues through DMX.
6. **Data driven display.** A lobby screen turns live numbers, weather or visitor counts into moving graphics that update through the day.
7. **Music reactive visuals.** Audio levels drive pulses, waves and colour shifts for a stream, a club night or a music video backdrop.
8. **Prototype for an event.** A team tests an idea at small scale on the free licence, then moves to a paid licence for the public show.

## Best for

1. **Visual artists and VJs.** It gives live control over generative and reactive imagery that a fixed video cannot match.
2. **Installation and event teams.** Sensors, projectors and lighting can run from one project, which suits galleries and brand events.
3. **Creative coders.** Python and GLSL sit inside the same network as the visuals, so code and image stay close together.
4. **Students learning real time graphics.** The free licence covers education and personal practice, within the output cap and licence rules.

## How to use TouchDesigner

1. **Install and open a new project.** Download TouchDesigner from the official site for Windows or macOS, then start with a blank network and save your file early.
2. **Add a few nodes.** Place a source node, an effect node and an output node. Connect them in order and watch the preview update as you change values.
3. **Bring in a live input.** Add a camera, a microphone or a simple control slider. Map that signal to a visible change such as brightness, size or rotation.
4. **Build in small steps.** Add one idea at a time and test after each change. Large networks get hard to debug when many parts change at once.
5. **Test on the real setup.** Run the project on the show computer, projector and screen size before the event, and keep a backup copy of the file.

## How to get the best results

1. **Learn the node families first.** Knowing which nodes handle images, data and geometry saves hours. Small test networks teach more than copying a huge project you do not understand.
2. **Keep frame rate in view.** Real time work lives or dies by smooth playback. Watch performance as you build, and simplify heavy effects before show day.
3. **Name and group your nodes.** Clear names and tidy groups help when you return to a project weeks later or hand it to another operator.
4. **Use Python with care.** Scripts add power, but a small error can stop a live show. Test code paths before the audience arrives.
5. **Respect the licence from day one.** Learn on the free licence, but plan the paid licence into any client budget. Paid work on the free licence breaks the terms.

## Prompts to try

TouchDesigner has no built in chat prompt box, so use these prompts with an AI assistant to plan a build, then check every node name in the software itself.

1. **Plan a first network.** "Plan a beginner TouchDesigner network that makes a circle pulse with microphone volume. List each node in order and what to connect." Good for a first sound reactive test.
2. **Debug a signal.** "My sensor value jumps between 0 and 1 and my visual flickers. Explain ways to smooth a signal in TouchDesigner in plain words." Good for steady motion.
3. **Write a small script.** "Write short Python for TouchDesigner that prints a value when a button is pressed, and explain each line." Good for learning control logic.
4. **Design an installation.** "Give a simple plan for a projection mapping piece on a white box, with inputs, nodes, output steps and risks to test." Good before you build.

## Pros and cons

**Pros:** true real time control, strong tools for installations and projection mapping, Python and GLSL inside the project, sensor and DMX support, and a free licence for learning and personal work.

**Cons:** the learning curve is steep, the free licence caps output at 1280x1280 and bans paid work, large scenes need a capable computer, and a live show depends on your setup staying stable.

## Pricing

Prices checked 13 December 2026 in US dollars. Check the official site before you buy, because licence terms can change.

**Non-Commercial, free.** For personal work, education and evaluation. Output is capped at 1280x1280, and paid work is not allowed. This is a learning and testing licence, not a free route to client jobs.

**Educational, $300.** A lower price for approved education use. Approval is required, so apply through the official route and wait for confirmation before you rely on it.

**Commercial, $600 once.** For paid work at full resolution. This is the normal step up when a project earns money or serves a client.

**Pro, $2,200.** The higher tier for professional work that needs the full feature set. Compare the feature list on the official site before choosing between Commercial and Pro.

**Floating and cloud options, higher.** Shared or cloud based licensing costs more than a single seat. Ask Derivative for current pricing if a team needs it.

Licences are perpetual with an update period. The length and terms of that update period matter for long projects, so check the official site for the current wording.

## Responsible use

Use the right licence for the work. Do not deliver paid client work, ticketed shows or commercial installations on the free Non-Commercial licence. Credit other artists when you build on their project files or tutorials, and check the terms before you reuse shared networks, shaders, fonts, music or video in a public show. For installations, test brightness and flashing patterns with care, warn audiences where strobe effects are used, and keep cables and projectors safe around the public. Back up project files before a show and keep a spare plan if a computer fails.

## TouchDesigner vs alternatives

**OBS Studio** is built for live streaming and recording scenes from cameras and screens. It is easier for a stream setup, but it does not offer the same node based generative system, sensor logic or projection mapping depth.

**Blender** is a full 3D creation suite for modelling, animation and rendered film. It is stronger for building 3D assets, while TouchDesigner is stronger when visuals must react live during a show.

**DaVinci Resolve** is a professional video editor and colour tool for finished timelines. It suits edited films and graded footage, but it is not designed to run an interactive installation in real time.

### Compare at a glance

| Feature | TouchDesigner | OBS Studio | Blender | DaVinci Resolve |
|---|---|---|---|---|
| Main job | Real time visuals and installations | Streaming and recording | 3D creation and animation | Video editing and colour |
| Free option | Yes, non commercial, capped output | Check official site | Check official site | Check official site |
| Paid plans from | $600 once | Check official site | Check official site | Check official site |
| Live sensor input | Yes | Check official site | Check official site | Check official site |
| Projection mapping | Yes | Check official site | Check official site | Check official site |
| Best for | Interactive and live visuals | Live streams | 3D assets and rendered scenes | Edited film and colour work |

Prices checked 13 December 2026 for TouchDesigner. Check the official site for each rival before you decide.

## Watch: TouchDesigner in action

Start from the official site at https://derivative.ca/ and follow its learning and community links for current tutorials and example projects. Watch a beginner network build first, then a live installation example, so you can see both the node workflow and the final show output.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, prices, uses, learning curve, paid work rules, output cap, Python and GLSL, sensors and DMX, platforms and licence type.

## Source

Facts and prices checked 13 December 2026 against the official TouchDesigner site by Derivative. Check again on the official site before you buy or start paid work: https://derivative.ca/
