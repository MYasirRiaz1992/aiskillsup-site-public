---
id: GLS-0108
title: Docker Image
slug: docker-image
description: "A Docker image is a frozen snapshot of an app and its needs. Learn how images are built, stored and turned into running containers."
category: devops-and-cloud
topics: [docker-image, docker, container]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Docker Image
shortDefinition: "A frozen snapshot of an app and everything it needs, used to start a container."
related: [container, kubernetes-cluster, deployment, environment-variable]
faq:
  - q: "What is the difference between an image and a container?"
    a: "An image is the frozen snapshot, like a recipe card. A container is the image running, like the meal made from the recipe. One image can start many containers."
  - q: "Where are Docker images kept?"
    a: "Images are kept in a registry, which is a store for images. Docker Hub is the best known public registry, and teams often run a private one."
---

## What it means

A Docker image is a frozen snapshot of an app and everything it needs to run: the code, the libraries, the settings and the files. It is built once, and then it can be used to start the same container again and again, on any computer that runs Docker.

Images are built from a short text file called a Dockerfile. Each line in the file adds one layer to the image, for example one layer installs the language, the next adds the libraries, and the last copies in the code. Layers are cached, so rebuilding after a small change is fast. Layers can also be shared, so two images that use the same base share most of their size.

Every image has a name and a tag, such as shop:v2. The tag marks a version, so the team always knows which version is running. Images are stored in a registry. When a server needs to run the app, it pulls the image from the registry and starts a container from it.

Because the image is frozen, the app inside it behaves the same everywhere. That is the whole point: build once, run anywhere.

## Example

A team builds an image of their shop website and tags it v2. The image is pushed to their registry. The server pulls v2 and starts it. When v3 is ready, the server pulls the new image and swaps it in. The old image stays in the registry, so the team can go back to v2 in minutes if v3 has a problem.

## Common confusion

People mix a Docker image up with a container, but they are different things. An image is a fixed template, a snapshot of the files and settings an app needs. A container is a running copy made from that image. You can run many containers from one image.

## Related terms

- {{link:GLS-0107}}
- {{link:GLS-0109}}
- {{link:GLS-0118}}
- {{link:GLS-0117}}
