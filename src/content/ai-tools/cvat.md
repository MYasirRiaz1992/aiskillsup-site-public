---
id: AIT-0922
title: CVAT
slug: cvat
description: "CVAT is a free open source tool for labeling images, video, audio and 3D data for computer vision, with hosted plans from $23 a month."
category: ai-industry-tools
subcategory: Computer Vision Annotation
topics: [computer-vision, annotation, data-labeling]
entities: [cvat]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is CVAT free?"
    a: "Yes. CVAT Community is free and open source under the MIT License for self hosting, and CVAT Online has a Free plan with 1 project, 3 tasks and 1 GB of internal storage."
  - q: "What does CVAT stand for?"
    a: "CVAT stands for Computer Vision Annotation Tool. It is used to label images, video, audio and 3D point clouds so models can learn from the labeled data."
  - q: "How much does CVAT Online cost?"
    a: "Solo costs $33 a month billed monthly or $23 a month billed yearly. Team costs $33 per user a month billed monthly or $23 per user a month billed yearly, with a minimum of 2 seats."
  - q: "Can I host CVAT myself?"
    a: "Yes. The Community edition runs on your own infrastructure with Docker Engine, Docker Compose and Git, so your data stays in your environment."
  - q: "What can I annotate in CVAT?"
    a: "You can annotate images, video, audio and 3D point clouds with boxes, polygons, masks, keypoints, cuboids, tags and time intervals."
  - q: "Does CVAT support automatic annotation?"
    a: "Yes. Community can connect your own models through serverless tools, and paid Online plans add batch automatic annotation plus SAM 2 and SAM 3 image segmentation."
  - q: "Which export formats does CVAT support?"
    a: "CVAT supports more than 20 formats for import and export, including COCO, YOLO, Pascal VOC, KITTI and MOT."
  - q: "Does CVAT have an API?"
    a: "Yes. CVAT provides a REST API, a Python SDK and a command line tool, so teams can automate projects, tasks, uploads and exports."
  - q: "What are the limits of the Free plan?"
    a: "The Online Free plan includes 1 project, 3 tasks, 1 GB of internal storage, 1 cloud storage connection and export of annotations only."
  - q: "Is CVAT good for teams?"
    a: "Yes. Projects split into tasks and jobs, work can be assigned to annotators, and reviewers can check work, leave issues and approve or reject jobs."
vendor: CVAT.ai
officialUrl: https://www.cvat.ai
pricing:
  free: true
  from: 23
  currency: USD
platforms: [web, linux, docker]
factsCheckedOn: 2026-12-12
alternatives: [roboflow, label-studio, foxglove]
kind: tool
---

## Summary

CVAT is a tool for labeling data for computer vision and audio models. You mark objects in images and video, draw regions, track movement across frames, label 3D point clouds and mark intervals in audio. The Community edition is free and open source under the MIT License, and the hosted CVAT Online service has a Free plan plus paid plans from $23 a month billed yearly.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Labels images, video, audio and 3D point clouds for model training |
| Vendor | CVAT.ai |
| Free option | Community edition free under the MIT License, plus an Online Free plan |
| Paid plans from | $23 a month billed yearly for Solo, or $33 a month billed monthly |
| Annotation types | Boxes, polygons, masks, keypoints, cuboids, tags and intervals |
| Platforms | Web browser, Linux server with Docker for self hosting |
| Official site | https://www.cvat.ai |
| Facts checked on | 12 December 2026 |

## What is CVAT?

CVAT stands for Computer Vision Annotation Tool. It gives annotators a browser workspace where raw media becomes a labeled dataset. A project holds the label setup for a dataset. Tasks split the data into parts, such as training, validation and test sets. Jobs split a task further so several people can share the work.

The tool has been on GitHub since 2018. The official repository describes CVAT Community as the free and self hosted open source edition, and as the foundation of the commercial products. CVAT Online is the managed cloud version for people who want to start in the browser without running a server. CVAT Enterprise is for organisations that need deployment in their own cloud or internal environment, with enterprise support, security controls such as single sign on, paid platform features and service level agreements.

CVAT is not a model trainer by itself. Its job is to produce clean labels and export them in formats that training tools can read. That focus is its strength. It also means you still need a training pipeline, a plan for checking label quality, and clear labeling rules before a large team starts work. Good labels come from clear rules as much as from good software.

The editor covers common image formats such as JPEG and PNG, video formats such as MP4 and MOV, 3D point cloud inputs such as PCD and BIN, and audio formats such as WAV and MP3. Data can also connect to cloud storage such as Amazon S3, Azure Blob Storage and Google Cloud Storage, depending on the edition and plan.

## Features

1. **Rich annotation editor.** Draw bounding boxes, rotated boxes, ellipses and cuboids. Use polygons, polylines and pixel masks for segmentation. Add keypoints and skeletons for poses and landmarks, tags for classification, and attributes to describe object properties.
2. **Video and 3D tools.** Track objects across video frames with keyframes and automatic shape interpolation between them. Create, edit and track cuboids through 3D point cloud sequences, with perspective and projection views to adjust position, size and orientation.
3. **Automatic annotation.** Connect your own models in Community through serverless tools for detection, segmentation, pose estimation and tracking. Paid Online plans add batch automatic annotation and SAM 2 and SAM 3 image segmentation, plus model connections from Hugging Face and Roboflow and custom models through CVAT AI Agents.
4. **Task management and collaboration.** Organise datasets into projects, tasks and jobs. Assign annotation and review work, invite teammates into organisations, set roles, and discuss problems with comments and issues inside the workspace.
5. **Quality control.** Reviewers inspect annotations, leave issues and approve or reject work. Ground Truth jobs and Honeypots measure quality with reference annotations and validation frames. Consensus based annotation lets several annotators label the same data so results can be compared or merged.
6. **Data operations and developer tools.** Import and export in more than 20 formats, including COCO, YOLO, Pascal VOC, KITTI and MOT. Automate work through the REST API, the Python SDK and the command line tool, and connect supported cloud storage.

## Use cases

1. **Object detection datasets.** A retail team labels products on shelves with boxes and attributes, then exports the data in YOLO or COCO format for training.
2. **Video tracking.** A transport team tracks vehicles and people across camera frames, using keyframes and interpolation to reduce manual work on every frame.
3. **Image segmentation.** A medical or industrial team draws masks around regions of interest, then uses model help to speed up the first draft of each mask.
4. **Pose and keypoint labeling.** A sports team marks body landmarks with keypoints and skeletons so a model can learn movement patterns from video.
5. **3D perception.** A robotics or vehicle team labels cuboids in point cloud sequences to teach a system where objects sit in space.
6. **Audio labeling.** A speech team marks time intervals on a waveform and adds text attributes for transcription and sound events.
7. **Dataset quality checks.** A data lead adds Ground Truth and Honeypot checks, reviews disagreements, and fixes label rules before the dataset grows larger.
8. **Research and teaching.** A student or researcher self hosts the Community edition, labels a small dataset at no licence cost, and shares the export with a class or lab.

## Best for

1. **Computer vision teams that want control.** The MIT License and self hosting option suit teams that must keep data inside their own infrastructure.
2. **Solo labelers and small projects.** The Online Free plan is enough to explore the editor, and Solo adds more projects, tasks, storage and batch automatic annotation.
3. **Annotation teams with reviewers.** Assignments, issues, manual review and quality checks help a lead keep many annotators consistent.
4. **Developers building data pipelines.** The API, Python SDK and command line tool make it practical to create tasks, upload data and export results from code.

## How to use CVAT

1. **Choose your edition.** Start with CVAT Online Free in the browser for a quick test, or install Community with Docker Engine, Docker Compose and Git when you need to host it yourself.
2. **Create a project and define labels.** Name each class clearly, add attributes where they matter, and write short rules for edge cases before anyone starts labeling.
3. **Add data and create tasks.** Upload images, video, audio or point clouds, or connect cloud storage. Split the data into tasks and jobs that match your team size.
4. **Annotate and review.** Draw shapes, track objects, and use model help where it fits. Assign reviewers to check jobs, raise issues, and send weak work back for fixes.
5. **Export and train.** Export annotations in the format your training tool needs, such as COCO or YOLO. Keep a copy of the label rules with the dataset so future work stays consistent.

## How to get the best results

1. **Write label rules first.** Show good and bad examples for each class. Most label errors come from unclear rules, not from slow clicking.
2. **Start with a small pilot.** Label a small batch, review it together, and fix the rules before you scale to thousands of files.
3. **Use model help as a draft.** Automatic annotation can save time, but a person should check the result. A fast wrong label still harms the dataset.
4. **Check quality with reference data.** Use Ground Truth jobs, Honeypots and consensus checks to find annotators or classes that need more training.
5. **Keep classes balanced and named well.** Watch class counts as you work. Rare classes may need more examples, and clear names prevent confusion during export and training.

## Prompts to try

CVAT is an annotation workspace, so the most useful prompts are clear labeling instructions and model prompts. Replace the bracketed parts with your own details.

1. **Label rule prompt.** "Label every [object] with a tight box. Include partly hidden objects. Exclude reflections and pictures of the object." Good for a shared rule sheet.
2. **Segmentation prompt.** "Segment the [object] only. Keep the mask on the visible edge and leave out the shadow." Good for SAM style image segmentation work.
3. **Review prompt.** "Check this job for missed objects, loose boxes and wrong classes. List each problem by frame number." Good for a reviewer checklist.
4. **Quality prompt.** "Compare these two label sets for [class]. Report where they disagree and which rule would settle each case." Good for consensus review.

## Pros and cons

**Pros:** a free open source Community edition under the MIT License, strong tools for images, video, audio and 3D data, model assisted labeling options, quality control tools, many export formats, and an API with a Python SDK and command line tool. Self hosting keeps data in your own environment.

**Cons:** self hosting means you run and maintain the server, storage and backups. The Online Free plan is small, with 1 project, 3 tasks and 1 GB of internal storage. Some advanced features, such as batch automatic annotation, SAM 2 and SAM 3 segmentation in Online, analytics and reporting, and single sign on, sit in paid plans or Enterprise. CVAT labels data but does not train your model for you.

## Pricing

Prices checked 12 December 2026 on the official CVAT Online pricing page, in US dollars.

CVAT Community is free. It is open source under the MIT License and you host it yourself. Some serverless assets and dependencies may have separate licences, so check those before commercial use.

CVAT Online Free costs $0 and needs no credit card. It includes the core annotation editor, manual review, Ground Truth and Honeypot quality checks, API access and annotation export. Limits include 1 project, 3 tasks, 1 GB of internal storage and 1 cloud storage connection. Export covers annotations only.

Solo costs $33 a month billed monthly or $23 a month billed yearly. It is for individual professionals with ongoing labeling work. It adds full dataset export with media, analytics and reporting, batch automatic annotation, and SAM 2 and SAM 3 image segmentation. The pricing page lists 25 GB of internal storage, 10 projects and 250 tasks for Solo.

Team costs $33 per user a month billed monthly or $23 per user a month billed yearly. That is $66 a month for 2 seats billed monthly, or $46 a month for 2 seats billed yearly. Team adds a shared organisation workspace, team assignments and reviews, role based access controls, single sign on and audit logs. Storage, projects and tasks scale with paid seats.

CVAT Enterprise is deployed on premises or in a private cloud with advanced security, team management and dedicated support. The pricing page checked for this article does not publish a fixed Enterprise price, so ask CVAT for a quote. Check the official pricing page before you pay, because plans and limits can change.

## Responsible use

Only label data you have the right to use. Faces, number plates, medical images, voice recordings and location data can identify people, so follow consent, privacy and retention rules for your project. Keep access limited to people who need it, use strong accounts, and remove access when people leave the team.

Check labels before training, especially when a model will affect safety, health, hiring, credit or access to services. Automatic annotation can repeat the mistakes of the model that produced it. Human review, clear rules and quality checks reduce that risk. If you self host, keep the server updated and back up both data and annotations.

## CVAT vs alternatives

**Roboflow** is often chosen by teams that want dataset hosting, model training and deployment in one hosted workflow. CVAT is stronger when annotation itself is the main job and when you want a free open source edition that you can host yourself.

**Label Studio** is another open source labeling tool with a broad range of data types. CVAT is more focused on computer vision work such as video tracking, segmentation and 3D point clouds, with a long history in that niche.

**Foxglove** is aimed at robotics data, visualisation and debugging. CVAT is the better fit when the main task is producing labeled image, video, audio or point cloud datasets for training.

### Compare at a glance

| Feature | CVAT | Roboflow | Label Studio | Foxglove |
| --- | --- | --- | --- | --- |
| Main focus | Annotation for vision and audio data | Dataset, training and deployment workflow | General data labeling | Robotics data visualisation |
| Free open source edition | Yes, Community under MIT License | Check official site | Yes, check official site | Check official site |
| Self hosting | Yes, Community and Enterprise | Check official site | Yes | Check official site |
| Video tracking | Yes | Check official site | Check official site | Check official site |
| 3D point clouds | Yes | Check official site | Check official site | Yes for robotics data |
| Best for | Labeling at scale with control | End to end vision workflow | Mixed labeling tasks | Robotics logs and visualisation |

No rival prices are listed here because they change often. Check each official site for current plans before you choose.

## Watch: CVAT in action

No verified video is embedded on this page. To see CVAT in action, open the official site and documentation linked in the Source section below, then try the Online Free plan with a small set of your own images.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free Community edition, the Online Free plan, Solo and Team pricing, self hosting, annotation types, automatic annotation, export formats, the API, Free plan limits and team use.

## Source

Facts and prices checked 12 December 2026 against the official CVAT site, the official CVAT Online pricing page and the official GitHub repository. Official site: https://www.cvat.ai Pricing: https://www.cvat.ai/pricing/cvat-online GitHub: https://github.com/cvat-ai/cvat
