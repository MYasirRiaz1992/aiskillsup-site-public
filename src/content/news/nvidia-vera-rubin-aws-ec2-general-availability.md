---
id: NWS-0018
title: "NVIDIA Vera Rubin Now Live on Amazon EC2"
slug: nvidia-vera-rubin-aws-ec2-general-availability
description: "NVIDIA Vera Rubin is now generally available on Amazon EC2, with P7 UltraServers and instances built for training, inference and agentic AI at scale."
category: ai-hardware-and-chips-news
subcategory: ""
topics: [vera-rubin, nvidia, aws, amazon-ec2, gpu, agentic-ai]
entities: [nvidia, aws]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: NVIDIA
sourceUrl: https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/
newsCategory: AI Hardware and Chips News
faq:
  - q: "What is NVIDIA Vera Rubin?"
    a: "NVIDIA's latest AI platform, pairing Rubin GPUs with Vera CPUs for training, inference, agentic AI and robotics."
  - q: "What is now available on AWS?"
    a: "EC2 P7 VeraRubin UltraServers and P7-Rubin instances, live since 1 December 2026."
  - q: "Who should use it?"
    a: "Teams training or serving large AI models, building agents, or developing robots and physical AI on AWS."
---

## Summary

NVIDIA and Amazon Web Services have brought the NVIDIA Vera Rubin platform to general availability on Amazon EC2. The new P7 UltraServers and P7-Rubin instances give AWS customers NVIDIA's latest accelerated computing for training, inference and agentic AI, announced at AWS re:Invent on 1 December 2026.

## Key facts

| Item | Detail |
|---|---|
| What | NVIDIA Vera Rubin live on Amazon EC2 |
| When | 1 December 2026 |
| Hardware | EC2 P7 VeraRubin UltraServers, P7-Rubin instances |
| Performance | P7 UltraServers 2.3x P6e-GB300 GPU compute; P7-Rubin 2.6x P6-B300 |
| Built for | Multitrillion-parameter models, reasoning, agentic and physical AI |
| Customers | AWS customers, through existing EC2 services |

## What happened

Vera Rubin is NVIDIA's next AI platform after Blackwell, pairing Rubin GPUs with Vera CPUs in the Vera Rubin NVL72 system, built for the largest frontier models. NVIDIA and AWS announced its arrival on Amazon EC2 at re:Invent, and the new instances are now available through EC2 services customers already use.

Two instance types lead the launch. Amazon EC2 P7 VeraRubin UltraServers deliver 2.3 times the GPU compute of the previous P6e-GB300 UltraServers, NVIDIA says, for multitrillion-parameter mixture-of-experts and long-context reasoning models, fine-tuning, and training and serving the largest frontier models. Amazon EC2 P7-Rubin instances deliver 2.6 times the GPU compute of the previous P6-B300 instances, for medium to large scale training and inference, including reasoning and multimodal inference up to 1 trillion parameters.

The launch also extends NVIDIA software into AWS services. SageMaker HyperPod Inference added support for NVIDIA Dynamo last month. Nemotron 3.5 Super VL is available through SageMaker JumpStart, and AWS announced Amazon Ergo, a new open weight model for software engineering and agentic work. The two companies are also working to bring Vera CPU based infrastructure to AWS, since agents rely on CPUs for sandboxes and tools.

NVIDIA cuDF speeds up processing on Amazon EMR, while cuVS powers GPU accelerated vector index building in Amazon OpenSearch Service, which NVIDIA says builds indexes 10 times faster at a fourth of the cost. For physical AI, the AWS Physical AI Toolchain connects AWS services with NVIDIA Cosmos and Isaac models and Jetson platforms, and Fauna Robotics uses it for its Sprout robot on an NVIDIA Jetson AGX Orin.

## What it means

For teams moving AI into production, the launch is about capacity and convenience together: NVIDIA's newest hardware without buying or running it, and software covering training, inference, data preparation and agents. Datadog, an early user, uses Vera Rubin to scale training and inference for its AI models.

The deeper signal is where the platform is aimed: agentic AI and physical AI, meaning agents and robots, from the Vera CPUs built for agent workloads to the robotics toolchain. The two companies also plan 2 million more NVIDIA GPUs across AWS in 2027 and 2028, so this is the first step in a larger build out.

> **Note:** The performance figures here are NVIDIA's own comparisons against previous generation instances. No independent benchmarks for the new EC2 instances were available at publication.

## Frequently asked questions

### What is NVIDIA Vera Rubin?

NVIDIA's latest AI platform, pairing Rubin GPUs with Vera CPUs for training, inference, agentic AI and robotics.

### What is now available on AWS?

EC2 P7 VeraRubin UltraServers and P7-Rubin instances, live since 1 December 2026.

### Who should use it?

Teams training or serving large AI models, building agents, or developing robots and physical AI on AWS.

## Source

NVIDIA, Vera Rubin on AWS announcement, 1 December 2026, as published on [NVIDIA](https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/).
