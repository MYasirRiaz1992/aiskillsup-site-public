---
id: AIT-1195
title: Velociraptor
slug: velociraptor
description: "Velociraptor is a free open source DFIR platform for endpoint visibility, hunting and forensic collection with VQL queries."
category: ai-security-tools
subcategory: Digital Forensics
topics: [dfir, endpoint visibility, threat hunting, digital forensics, incident response]
entities: [velociraptor, velocidex, vql]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Velociraptor free?"
    a: "Yes. Velociraptor is open source software. You can download it and run your own server and clients without a licence fee. You still pay for your own servers, storage and staff time."
  - q: "Is Velociraptor an AI tool?"
    a: "No. Velociraptor is not generative AI and it has no chat box. It is DFIR and endpoint visibility tooling. Analysts write queries and collect evidence from endpoints."
  - q: "What is VQL?"
    a: "VQL is the Velociraptor Query Language. It looks a little like SQL. Analysts use it to query endpoint state, build artifacts and monitor activity."
  - q: "What is an artifact in Velociraptor?"
    a: "An artifact is a named and reusable collection task. It wraps VQL with a description and parameters. You can collect the same artifact from one endpoint or many endpoints."
  - q: "What is a hunt in Velociraptor?"
    a: "A hunt collects the same artifact from many endpoints at the same time. It helps responders find which machines show a sign of compromise."
  - q: "Which operating systems does Velociraptor support?"
    a: "The official downloads page lists prebuilt binaries for Windows, Linux and macOS. Check the official documentation for current server and client guidance before you deploy."
  - q: "Do I need to install an agent on every endpoint?"
    a: "No. The common model uses a client on endpoints and a central server. Velociraptor also supports offline collectors when a client cannot be installed."
  - q: "Can Velociraptor work on a disk image?"
    a: "Yes. The official documentation describes interactive analysis of raw disk images with a virtual client. The same VQL artifacts can collect from the image."
  - q: "Is Velociraptor good for beginners?"
    a: "It suits security practitioners more than complete beginners. The quickstart helps you start. Serious use needs care with deployment, permissions, evidence handling and VQL."
  - q: "How is Velociraptor different from osquery?"
    a: "Both query endpoint state. Velociraptor centres on DFIR collection, hunts, artifacts and incident response workflows. Osquery centres on SQL style tables for endpoint state."
vendor: Velocidex
officialUrl: https://docs.velociraptor.app/
pricing:
  free: true
  currency: USD
platforms: [windows, linux, macos]
factsCheckedOn: 2026-12-12
alternatives: [wazuh, osquery, suricata]
kind: tool
---

## Summary

Velociraptor is a free open source platform for endpoint monitoring, digital forensics and cyber response. Responders use it to ask questions of many endpoints at once. They collect targeted evidence. They hunt for signs of compromise. They monitor activity over time.

It is not generative AI. It has no chat box and it does not write text for you. It sits in this directory as security tooling that helps human analysts see what is happening on endpoints. The official documentation calls it an enterprise grade open source platform. Facts on this page were checked on 12 December 2026.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Endpoint visibility, DFIR collection, hunting and monitoring |
| Vendor | Velocidex |
| Free plan | Yes. Open source software with no licence fee |
| Paid plans from | No paid starting price listed for the open source tool |
| Query language | VQL, the Velociraptor Query Language |
| Platforms | Windows, Linux and macOS binaries listed by the official site |
| Official site | https://docs.velociraptor.app/ |
| Facts checked on | 12 December 2026 |

## What is Velociraptor?

Velociraptor helps a response team see inside endpoints. An endpoint can be a laptop, a workstation or a server. In a normal deployment, a small client runs on each endpoint. The client connects back to a Velociraptor server. The server can sit in the cloud or on premises. An investigator tasks clients from the server interface.

The key idea is simple. Do not copy everything from every machine into one place first. Push a targeted question to the endpoints instead. Parse the evidence on the endpoint. Send back the useful rows and files. The official documentation explains this philosophy clearly. A full triage collection can be large. Collecting it from every host may not be practical. A focused query can answer the urgent question much faster.

Velociraptor covers three parts of an incident. It can look back at past activity with forensic artifacts. It can triage the present state of the fleet during a response. It can watch for future activity with client monitoring. The documentation describes live event sources such as Event Tracing for Windows and eBPF on Linux. It also describes Sigma rules in the detection engine.

There are other ways to use it. An offline collector is a preconfigured binary for a machine where the client cannot be installed. It collects named artifacts into a local encrypted ZIP file. Collections can be uploaded and imported into the server. Velociraptor can also analyse a raw disk image through a virtual client. That lets an analyst reuse familiar artifacts on an image.

The project is active. The official site announced Velociraptor 0.77.4 on 23 November 2026.

## Features

1. **VQL queries.** VQL is the Velociraptor Query Language. It lets analysts collect, query and monitor almost any aspect of an endpoint. Queries return rows and columns, much like a database query.
2. **Artifacts.** An artifact wraps VQL in a named and reusable task with a description and parameters. Teams can reuse built in artifacts, import community artifacts or write their own.
3. **Hunts.** A hunt collects the same artifact from many endpoints at once. Responders can track progress, see which endpoints finished and review all results together.
4. **Endpoint monitoring.** Clients can watch live event sources and support real time detection. Monitoring can also flag when a machine falls out of compliance.
5. **Offline collectors.** A preconfigured collector gathers named artifacts into an encrypted ZIP file. This helps when you cannot install a client on the target machine.
6. **Notebooks, exports and automation.** Analysts can work in an interactive notebook, export collections and automate work through an API. Data can move to other analysis platforms.

## Use cases

1. **Incident triage.** A responder needs to know which machines show a suspicious process. A hunt asks every endpoint the same question and returns a short list to review.
2. **Finding the first clue.** Forensic artifacts help reveal how an attacker may have entered. The team can work back from the first known bad host.
3. **Preserving volatile evidence.** Running processes, network connections and memory change fast. Velociraptor can collect this state before it disappears.
4. **Hunting for an indicator.** A team receives a file name, a hash or a registry value to check. One artifact can search the fleet for that indicator.
5. **Checking compliance.** A security team checks whether endpoints still match a required setting. Monitoring can flag machines that drift away from the standard.
6. **Collecting from a remote machine.** An offline collector gathers a defined set of artifacts from a laptop that cannot take a permanent client.
7. **Analysing a disk image.** An examiner loads a raw disk image as a virtual client. Familiar artifacts collect from the image in a consistent way.
8. **Building a repeatable playbook.** A team turns a good investigation step into an artifact. The next responder runs the same step in the same way.

## Best for

1. **Incident response teams.** Hunts, triage artifacts and volatile collection fit fast moving investigations.
2. **Digital forensics practitioners.** Targeted collection and disk image analysis support careful evidence work.
3. **Threat hunters.** VQL gives hunters freedom to ask new questions without waiting for a vendor rule.
4. **Security teams with technical staff.** The tool is free, but a safe deployment needs skill, planning and ongoing care.

## How to use Velociraptor

1. **Start with the quickstart.** Read the official quickstart first. It covers install, configuration and running your own server, from a small trial to a larger deployment.
2. **Download the right binary.** Use the official downloads page. It lists prebuilt binaries for Windows, Linux and macOS, with checksums and release notes.
3. **Set up a test server and client.** Practise in a lab before production. Learn the interface, user permissions and collection flow on machines you control.
4. **Collect one artifact from one endpoint.** Pick a simple built in artifact. Check the parameters. Review the rows that come back and confirm you understand them.
5. **Scale with a hunt.** When the artifact works on one or two endpoints, launch a hunt across a defined group. Watch progress and post process the results in the hunt notebook.

## How to get the best results

1. **Ask a narrow question first.** Targeted queries return high value data. Collecting everything from everyone creates noise, cost and delay.
2. **Test before you hunt.** Run a new artifact on one or two endpoints first. Confirm the output, the run time and the impact before you task the fleet.
3. **Filter on the endpoint.** Time box and filter data where it lives. This keeps network traffic and server storage under control.
4. **Reuse and share artifacts.** Check the built in library and the artifact exchange before you write from scratch. Document any artifact your team creates.
5. **Protect the server like evidence.** Use strong accounts, limit permissions and keep the software updated. The server can task endpoints, so treat access as highly sensitive.

## Prompts to try

Velociraptor has no prompt box, so these are planning prompts for an analyst or a team discussion. Use them to shape a query or an artifact before you run anything.

1. **Scope the hunt.** "Which endpoints, which time window and which single sign of compromise are we checking first, and what result would make us expand the hunt?"
2. **Choose the artifact.** "Which built in artifact answers this question with the least data, and which parameters narrow it to the hosts and dates we care about?"
3. **Plan the evidence.** "What volatile state must we capture now, what can wait, and how will we record who collected it and when?"
4. **Review the results.** "Which rows are truly unusual, which are normal for this fleet, and what follow up collection would prove or clear each suspect host?"

## Pros and cons

**Pros:** The software is free and open source. VQL is flexible, so analysts can ask new questions as an investigation changes. Hunts scale one question across many endpoints. Artifacts make good steps reusable. Offline collectors and disk image analysis cover awkward cases. The official documentation, artifact reference and training material are extensive.

**Cons:** This is practitioner tooling, not a push button product. You run and secure the server yourself. VQL and artifact design take time to learn. A careless hunt can load endpoints or collect more personal data than you need. Results still need human judgement, because a row of data is not proof on its own. Teams that need vendor support must plan for that separately.

## Pricing

Velociraptor is open source and free to download and use. There is no licence fee for the tool itself, so this page lists no paid starting price. Your real costs are the server, storage, network use, deployment work and analyst time. Training, support or managed services from other providers are separate choices. Check the official site before you budget, because project guidance can change.

## Responsible use

Only collect from systems you own or have clear written permission to examine. Endpoint data can include personal files, messages and browsing traces. Collect the minimum that answers the investigation question. Limit who can task clients and who can read results. Record collections so evidence can be explained later. Keep the server patched and watch security advisories. A tool that can query every endpoint is powerful, and misuse can harm staff trust and break the law.

## Velociraptor vs alternatives

**Wazuh** is a broad security monitoring platform with agents, log analysis and alerting. It suits teams that want ongoing detection and a central security view. Velociraptor suits deep forensic collection and flexible hunts during an investigation. Many teams use monitoring for alerts and Velociraptor for follow up questions.

**Osquery** exposes endpoint state as SQL style tables. It is a clean fit for inventory and scheduled state checks. Velociraptor goes further into DFIR workflows, with artifacts, hunts, offline collectors and notebooks. If your main need is forensic collection at scale, Velociraptor is the closer match.

**Suricata** watches network traffic and raises alerts on suspicious patterns. It sees packets, not the inside state of an endpoint. Velociraptor sees processes, files and other host evidence. The two tools answer different questions and can sit in the same security stack.

### Compare at a glance

| Feature | Velociraptor | Wazuh | Osquery | Suricata |
| --- | --- | --- | --- | --- |
| Main focus | DFIR collection and hunting | Security monitoring and alerting | Endpoint state queries | Network traffic detection |
| Query style | VQL artifacts and hunts | Rules, logs and dashboards | SQL style tables | Network signatures and rules |
| Sees endpoint state | Yes | Yes, through agents and logs | Yes | No, it sees network traffic |
| Offline collector | Yes | No | No | No |
| Best for | Incident response and forensics | Ongoing monitoring | Inventory and state checks | Network intrusion detection |

## Watch: Velociraptor in action

No video is embedded on this page, because no video length was verified for this entry. Start with the official documentation, quickstart and training material at https://docs.velociraptor.app/ and follow the links there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering cost, AI status, VQL, artifacts, hunts, platforms, agents, disk images, beginners and osquery.

## Source

Facts checked on 12 December 2026 against the official Velociraptor documentation at https://docs.velociraptor.app/. Re-check on the official site before you deploy.
