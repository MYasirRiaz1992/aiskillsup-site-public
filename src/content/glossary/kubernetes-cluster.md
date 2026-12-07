---
id: GLS-0109
title: Kubernetes Cluster
slug: kubernetes-cluster
description: "A Kubernetes cluster is a group of computers that runs containers for you. Learn how it starts, scales and heals apps without manual work."
category: devops-and-cloud
topics: [kubernetes-cluster, kubernetes, container]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Kubernetes Cluster
shortDefinition: "A group of computers that runs containers, keeps them healthy and scales them up or down."
related: [container, docker-image, cloud-computing, load-balancer]
faq:
  - q: "Is Kubernetes the same as Docker?"
    a: "No. Docker builds and runs single containers. Kubernetes manages many containers across many computers, and decides where each one runs."
  - q: "Do small projects need Kubernetes?"
    a: "Usually not. Kubernetes adds power but also adds work. Small projects are often simpler with one server or a small cloud service."
---

## What it means

A Kubernetes cluster is a group of computers that runs containers for you. It is often shortened to K8s. You tell the cluster how your app should look: which containers to run, how many copies of each, and how they connect. The cluster then makes it true, and keeps it true.

The cluster has two parts. The control plane is the brain. It takes your instructions, picks which computer runs each container, and watches the health of everything. The worker nodes are the computers that run the containers. If a container crashes, the control plane starts a new one. If a whole node fails, it moves the containers to a healthy node.

Kubernetes also handles change. When you ship a new version, it replaces the old containers a few at a time, so the app never goes down. When traffic grows, it starts more copies. When traffic falls, it stops the extra copies. This is called scaling, and it happens without a person typing commands at midnight.

## Example

A video site gets ten times more visitors during a live event. The cluster starts more copies of the video service, and the load balancer shares the visitors between them. When the event ends and the crowd leaves, the extra copies stop, and the bill goes back to normal.

## Common confusion

People mix Kubernetes up with Docker. Docker builds and runs containers; Kubernetes manages them once they are running. Kubernetes decides where containers run, restarts them when they fail, and spreads the load across machines. You can use Kubernetes with containers from Docker or from other runtimes.

## Related terms

- {{link:GLS-0107}}
- {{link:GLS-0108}}
- {{link:GLS-0110}}
- {{link:GLS-0113}}
