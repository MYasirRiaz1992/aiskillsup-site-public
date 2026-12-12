---
id: AIT-0898
title: Foxglove
slug: foxglove
description: "Foxglove helps robotics teams record, visualize and debug robot data from MCAP and ROS files. Free plan available, Pro from $20 a month plus usage."
category: ai-industry-tools
subcategory: Robotics
topics: [robotics, data visualization, debugging, fleet management]
entities: [foxglove, mcap, ros]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Foxglove free?"
    a: "Yes. The Free plan costs $0 a month and includes 10 GB of storage, 3 users, 5 devices and 1 project. Foxglove says the free plan will remain free."
  - q: "How much does Foxglove Pro cost?"
    a: "Pro costs $20 a month plus additional usage. It includes 1 TB of storage, 3 users, 5 devices and 3 projects. Extra users cost $42 a user a month and extra devices cost $20 a device a month."
  - q: "What data formats does Foxglove support?"
    a: "Foxglove supports MCAP, ROS 1 and ROS 2. It also supports custom formats such as Protobuf, JSON and FlatBuffers through a WebSocket connection or a local or remote MCAP file."
  - q: "What is Foxglove used for?"
    a: "Foxglove is used to record, upload, organize, visualize and debug robotics data. Teams replay camera feeds, point clouds, plots and logs on one timeline to find out what a robot did and why."
  - q: "Can I use Foxglove with local files?"
    a: "Yes. You can drag bag or MCAP files onto the screen and start visualizing your data. Foxglove also supports local files with no internet connection."
  - q: "Does Foxglove have an academic plan?"
    a: "Yes. Students, researchers and educators can sign up with a .edu or .ac email address and use Foxglove at no cost. The Academic plan includes 1 TB of storage, unlimited users and 10 devices."
  - q: "Can Foxglove connect to a live robot?"
    a: "Yes. You can connect through a WebSocket, the Foxglove Rosbridge or Foxlet. Foxlet uploads new recordings from the robot automatically or on demand."
  - q: "What is an episode in Foxglove?"
    a: "An episode is a segment of recorded data that a team marks and saves for later work. The Free, Pro and Enterprise plans include 1,000 episodes a month. The Academic plan includes 10,000 episodes a month."
  - q: "Is Foxglove data secure?"
    a: "Foxglove says it uses HTTPS on all connections, TLS 1.2 encryption in transit and AES 256 bit encryption at rest. It also says it is SOC 2 Type II certified and GDPR compliant."
  - q: "Who should use Foxglove?"
    a: "Robotics engineers, autonomy teams, drone teams, researchers and students who need to debug robot behavior from recorded sensor data. It suits small teams on the Free plan and larger fleets on Pro or Enterprise."
vendor: Foxglove
officialUrl: https://foxglove.dev
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [roboflow, label-studio, weights-and-biases]
kind: tool
---

## Summary

Foxglove is a data platform for robotics teams. It helps you record, upload, organize, visualize and debug the data your robot produces, from camera images and point clouds to plots and logs. You can replay a run on one timeline, find the moment something went wrong, and share that moment with your team. The Free plan costs $0 a month with 10 GB of storage, 3 users and 5 devices. Pro starts at $20 a month plus additional usage.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Robotics data platform for recording, visualization, debugging and fleet management |
| Vendor | Foxglove |
| Free plan | Yes, $0 a month with 10 GB storage, 3 users, 5 devices and 1 project |
| Paid plans from | $20 a month plus additional usage for Pro |
| Academic plan | $0 for students, researchers and educators with a .edu or .ac email address |
| Data formats | MCAP, ROS 1, ROS 2, Protobuf, JSON and FlatBuffers |
| Official site | https://foxglove.dev |
| Facts checked on | 12 December 2026 |

## What is Foxglove?

A modern robot records a lot of data at once. Cameras capture images, lidar captures point clouds, and motors and controllers report their state many times a second. When a robot stops in the wrong place or misses an object, the answer is usually hidden in that data.

Foxglove brings that data together on one screen, with more than 20 panels on one synchronized timeline. You can watch camera feeds, inspect a 3D scene, read plots and check logs while the timeline moves, so every signal lines up at the same moment. The platform side stores and indexes recordings by device, time range and topic. Recordings can come from robots in the field, from simulation, or from local files. Teams mark events, group recordings by device and session, and build datasets from the segments that matter, so a failure in the field can become training data.

Foxglove does not replace your autonomy stack. It is the place where your team looks at robot data, proves what happened, and decides what to fix next.

## Features

1. **Visualization panels.** More than 20 panels show point clouds, camera images, transforms, maps, plots and logs on one synchronized timeline, arranged into layouts for your robot.
2. **Data platform.** Recordings are indexed by device, time range and topic, so your team can search and open the right run without passing large files around.
3. **Live and recorded data.** Connect live through a WebSocket, the Foxglove Rosbridge or Foxlet, or open local MCAP and ROS bag files with no internet connection.
4. **Events and episodes.** Mark moments such as a collision or a missed detection. Episodes save those segments for review and reuse.
5. **Fleet management.** Group recordings by device and upload recordings from robots in the field. Remote access and teleoperation are on paid plans.
6. **Extensibility.** Build custom panels and converters, write user scripts, and log data with the SDK for C++, Python or Rust. A REST API connects your other tools.

## Use cases

1. **Debugging a failed run.** Replay the minute before a warehouse robot stopped and find the sensor reading that triggered the stop.
2. **Reviewing field incidents.** Open a recording from a customer site, mark the event, and share the exact moment with the autonomy team.
3. **Checking perception quality.** Compare camera images with detection output on one timeline to see which objects the model missed.
4. **Building training datasets.** Search past recordings for rare cases, save those segments as episodes, and group them into a versioned dataset.
5. **Testing a software change.** Run the same route before and after a change and compare recordings to confirm nothing else broke.
6. **Watching a fleet.** See which devices uploaded recordings today and check the last run of a robot that has gone quiet.
7. **Teaching robotics.** Load a recorded run in class and walk students through what each sensor reported, second by second.
8. **Drone flight review.** Replay flight logs with camera video and position data to understand a rough landing.

## Best for

1. **Robotics engineers.** Anyone who debugs robot behavior from recorded sensor data will feel at home here.
2. **Autonomy and perception teams.** Field failures become marked events and datasets, shortening the loop to a better model.
3. **Students and researchers.** The free Academic plan includes 1 TB of storage and unlimited users, which suits a whole lab.
4. **Small teams and hobbyists.** The Free plan covers 3 users and 5 devices, enough for a first robot project.

## How to use Foxglove

1. **Create an account.** Sign up for the Free plan at foxglove.dev. Students should use a .edu or .ac email address for the Academic plan.
2. **Open a recording.** Drag a bag or MCAP file onto the screen, or upload a recording to the data platform.
3. **Arrange your layout.** Add panels such as 3D, image and plot, then save the layout so your team sees data the same way.
4. **Replay and mark events.** Pause at the moment of interest, mark an event with a note, and save key segments as episodes.
5. **Connect your robot.** For live data and automatic uploads, connect through a WebSocket, the Foxglove Rosbridge or Foxlet.

## How to get the best results

1. **Record more than you think you need.** Log the topics that explain decisions, not only results, so a future bug can be proved from data.
2. **Name devices and sessions clearly.** Consistent names make search work when recordings pile up across robots and sites.
3. **Mark events while they are fresh.** A short note written on the day saves hours later.
4. **Build one layout per job.** Separate layouts for perception, controls and fleet checks beat one crowded screen.
5. **Watch Free plan usage.** It includes 10 GB of storage and 1,000 episodes a month, and episode creation stops at the limit.

## Prompts to try

These four prompts are written for the Foxglove agent sidebar and for team reviews. Replace the bracketed parts with your own details.

1. **Find the failure moment.** "In this recording, find the first moment where [signal or topic] goes outside its normal range and tell me what the camera showed at that time." Good for starting an incident review.
2. **Summarize a run.** "Summarize this run in five bullet points: where the robot went, what it detected, and every event that was marked." Good for sharing results with people who were not there.
3. **Compare two runs.** "Compare the run from [date] with the run from [date] on the same route. List the differences in speed, detections and marked events." Good for checking a software change.
4. **Build a dataset shortlist.** "Find recordings from the last 30 days where [rare case] happened and list them with device name and time range." Good for turning field data into training data.

## Pros and cons

**Pros:** Camera feeds, point clouds, plots and logs sit on one timeline, which is how robot debugging should feel. It supports MCAP, ROS 1 and ROS 2, works offline with local files, and grows into a data platform with search, events, datasets and fleet tools. The Free plan is permanent, and labs get 1 TB free on the Academic plan.

**Cons:** The Free plan is small, so a busy team outgrows it fast. Pro costs $20 plus usage, and extra users and devices add up, so budgeting needs care. Remote access, personal layouts and webhooks sit on paid plans. Teams with no robotics data get nothing from it.

## Pricing

Foxglove pricing was checked on 12 December 2026. Prices are in US dollars.

**Free, $0 a month.** For individuals and hobbyists, with 10 GB of storage, 3 users, 5 devices and 1 project. Foxglove says it will remain free forever.

**Pro, $20 a month plus additional usage.** It includes 1 TB of storage, 3 users, 5 devices and 3 projects. Extra users cost $42 a user a month and extra devices cost $20 a device a month. Usage beyond the included amounts is billed on top. Pro is month to month and can be canceled at any time.

**Enterprise, custom price.** Unlimited projects, custom storage, users and devices, self hosted data options and dedicated support.

**Academic, $0.** With a .edu or .ac email address, students and researchers get 1 TB of storage, unlimited users, 10 devices and 10,000 episodes a month.

Check the official pricing page before you commit, because the final bill depends on how much data your fleet records.

## Responsible use

Robot recordings can contain sensitive material. Camera feeds may show faces, license plates and customer sites. Treat recordings as private data, limit who can open each project, and follow the privacy rules where your robots operate.

A recording shows what sensors reported, which can differ from what really happened when a sensor is faulty. Confirm important conclusions with a second source before you change a safety related system. Remove people who leave the project, and check you have the right to use field data for training before you build datasets from it.

## Foxglove vs alternatives

**Roboflow** focuses on computer vision: labeling images, building datasets and training vision models. Choose it for camera model work. Choose Foxglove to understand whole robot behavior across many sensors.

**Label Studio** is a general labeling tool for text, images and audio. Foxglove is narrower and deeper, built for time based robot recordings and fleet data, not general annotation.

**Weights and Biases** tracks experiments, metrics and model versions. It shows which training run produced the best model. Foxglove shows what the robot did in the field.

### Compare at a glance

| Feature | Foxglove | Roboflow | Label Studio | Weights and Biases |
| --- | --- | --- | --- | --- |
| Main focus | Robotics data and debugging | Computer vision models | Data labeling | Experiment tracking |
| Best for | Robot teams and fleets | Vision dataset and model work | Annotation projects | Machine learning teams |
| Robot recordings | Yes, MCAP and ROS | No | No | No |
| Live robot connection | Yes | No | No | No |
| Free plan | Yes | Yes | Yes | Yes |

Features checked 12 December 2026. Check each official site before you pay, because plans and features change.

## Watch: Foxglove in action

No verified video is listed on this page yet. The official site at foxglove.dev shows the product, its panels and its data platform, and the documentation at docs.foxglove.dev explains how to connect your first recording.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, Pro pricing, supported formats, local files, the Academic plan, live connections, episodes, security and who should use Foxglove.

## Source

Facts and prices checked 12 December 2026 against the official Foxglove site and pricing page: https://foxglove.dev and https://foxglove.dev/pricing
