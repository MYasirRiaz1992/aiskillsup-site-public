---
id: AIT-1495
title: Arkime
slug: arkime
description: Arkime is free open source software for full packet capture and network forensics, with fast session search through a web viewer.
category: ai-security-tools
subcategory: Network Forensics
topics: [forensics, security, networking]
entities: [arkime, opensearch, elasticsearch]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Arkime free?
    a: Yes. Arkime is free open source software under the Apache 2.0 licence. You still pay for your own servers, storage and staff time.
  - q: Is Arkime a generative AI tool?
    a: No. Arkime is not generative AI and it has no prompt box. It captures packets, parses session metadata and lets you search that data.
  - q: What does Arkime store?
    a: Capture writes PCAP files on sensors. Session metadata is indexed in OpenSearch or Elasticsearch in stable deployments, so searches stay fast.
  - q: What is the Arkime viewer?
    a: The viewer is the web interface for session search. Analysts use it to find sessions, inspect metadata and reach stored packet data through the interface or API.
  - q: What are WISE, Cont3xt and Parliament?
    a: WISE enriches sessions with threat intelligence and your own data. Cont3xt looks up indicators across intel sources. Parliament monitors the health of Arkime clusters.
  - q: Which systems does Arkime support?
    a: Direct support includes Debian 12 and 13, EL 9 and 10, Ubuntu 22.04, 24.04 and 26.04, FreeBSD 14 and 15, Amazon Linux 2023, Arch and containers.
  - q: Can Arkime read encrypted traffic?
    a: No. Encrypted traffic content cannot be read from capture alone. Arkime can still show session metadata such as hosts, timing and volume where that data is present.
  - q: How does Arkime scale?
    a: You can scale out by adding capture machines, or scale up with more CPU and disk. A network packet broker is recommended in front of multiple machines.
  - q: Should I use Arkime 7 now?
    a: Arkime 7 was a release candidate in December 2026 readings. Do not treat release candidate features as stable, and do not use it for important data.
  - q: How should access to Arkime be protected?
    a: Use HTTPS and authentication for access. PCAP files stay on sensors and should be reached only through the interface or API by authorised users.
vendor: Arkime Project
officialUrl: https://arkime.com/faq
pricing:
  free: true
  currency: USD
platforms: [linux, web]
factsCheckedOn: 2026-12-12
alternatives: [wireshark, zeek, suricata]
kind: tool
---

## Summary

Arkime is standalone open source software for full packet capture and network analysis. It records packets, parses session metadata and makes that metadata searchable through a web viewer. Security teams use it after an alert to see which hosts talked, when traffic happened and how much data moved. Arkime was formerly Moloch. It is free under Apache 2.0, but needs real servers, fast storage and careful access control.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Full packet capture, metadata parsing and session search |
| Vendor | Arkime Project |
| Licence | Apache 2.0 |
| Price | Free open source software |
| Storage | PCAP files on sensors, metadata in OpenSearch or Elasticsearch |
| Platforms | Linux and web, with other supported systems listed below |
| Official site | https://arkime.com/faq |
| Facts checked on | 12 December 2026 |

## What is Arkime?

Arkime helps a team keep evidence from the network itself. Many tools raise an alert and leave little history. Arkime captures packets at a sensor, writes PCAP files and builds searchable session records. Later, an analyst can search those records and return to stored packets when metadata is not enough.

The capture side and the search side have different jobs. Capture must keep up with live traffic and write data to disk without loss. The viewer is the web interface where people search sessions and inspect results. In stable deployments, session metadata is indexed in OpenSearch or Elasticsearch. That index is what makes large volumes of session data practical to search. The PCAP files remain on the sensors and are reached through the interface or API.

Arkime also has companion parts for common analyst work. WISE enriches sessions with threat intelligence and with data that your own team supplies. Cont3xt looks up indicators across intel sources, so an analyst can check a host or address in context. Parliament monitors the health of Arkime clusters, which matters when capture is spread across many machines. 
Arkime is not generative AI and it has no prompt box. It does not write answers, summarise incidents or decide what is malicious for you. Its value is evidence and search. A person still frames the question and judges what traffic means, within limits of capture, encryption and retention.

## Features

1. **Full packet capture.** Arkime records packets and writes PCAP files on capture sensors. This gives stored evidence to revisit after an alert.
2. **Metadata parsing and search.** Capture parses session metadata and indexes it in OpenSearch or Elasticsearch in stable deployments. Analysts can search large session volumes through the viewer.
3. **Web viewer.** The viewer is the main place for session search and inspection. It presents sessions in a form that supports triage, hunting and incident review.
4. **WISE enrichment.** WISE adds threat intelligence and your own data to sessions. This helps analysts see known bad indicators and local context beside the traffic record.
5. **Cont3xt lookups.** Cont3xt looks up indicators across intel sources. Analysts can check an address or host in one place.
6. **Parliament monitoring.** Parliament monitors the health of Arkime clusters. Teams can spot problems before silent gaps damage an investigation.

## Use cases

1. **Incident review.** After a host is flagged, analysts search sessions around the alert time to see which systems it contacted and how much data moved.
2. **Threat hunting.** A hunter searches for rare destinations, unusual ports or new external hosts across stored session metadata.
3. **Alert validation.** A team checks whether an alert matches real traffic, or whether the traffic looks like normal business activity.
4. **Data loss checks.** Analysts review large outbound sessions from a server to see where data went and when the transfer happened.
5. **Malware investigation.** When a suspicious domain is found, the team searches history to find every host that contacted it.
6. **Network troubleshooting.** Engineers use session records to confirm whether traffic reached a service, and whether replies returned.
7. **Audit support.** A team keeps searchable network history for a defined retention period, with access limited to authorised staff.
8. **Detection improvement.** Analysts compare alerts from other tools with Arkime sessions to tune rules and reduce false alarms.

## Best for

1. **Security operations teams.** Teams that need packet evidence and fast session search across busy networks will get the most value.
2. **Incident responders.** Responders need history before and after an alert. Arkime supports that timeline work when capture was already running.
3. **Network engineers.** Engineers who already understand packets, sensors and storage can run Arkime with confidence and tune it well.
4. **Organisations with retention needs.** Groups that must keep network evidence for a set period can size storage to match that duty.

## How to use Arkime

1. **Plan capture points.** Decide which network links matter most and where sensors will sit. Capture only what you have a lawful and clear reason to keep.
2. **Install on a supported system.** Direct support includes Debian 12 and 13, EL 9 and 10, Ubuntu 22.04, 24.04 and 26.04, FreeBSD 14 and 15, Amazon Linux 2023, Arch and containers. A macOS Homebrew tap exists, but it is not vetted in production. Support for 32 bit systems has been phased out.
3. **Connect the metadata index.** Use OpenSearch or Elasticsearch for session metadata in a stable deployment. Size the index for your traffic volume and retention period.
4. **Protect access from the start.** Put the viewer behind HTTPS and authentication. Limit who can search sessions and who can reach PCAP data through the interface or API.
5. **Search sessions in the viewer.** Start with a host, time window or indicator. Narrow by protocol, destination and volume, then inspect the sessions that matter.

## How to get the best results

1. **Size storage with care.** Full packet capture grows fast on busy links. Measure traffic first, choose a retention period and buy disk for that promise.
2. **Scale in the right direction.** Add capture machines to scale out, or add CPU and disk to scale up. Use a network packet broker in front of multiple machines, as the project recommends.
3. **Enrich sessions with WISE.** Add threat intelligence and your own asset data so analysts see context at once, not after several manual checks.
4. **Watch cluster health.** Use Parliament and routine checks so a failed sensor is found quickly. Missing capture cannot be recreated later.
5. **Stay on stable releases for real data.** Arkime 7 was a release candidate in December 2026 readings. Do not present release candidate features as stable, and do not use a release candidate for important data.

## Prompts to try

Arkime has no prompt box, so these prompts are for a separate chatbot. Use them to plan searches and reviews before you open the viewer. Do not paste private packet data into a public chatbot.

1. **Plan a session search.** "I need to investigate one host in Arkime. List the session searches I should run first, in order, and what each result would prove." Good for a calm start.
2. **Build a timeline.** "Turn these alert times and host names into an investigation timeline with gaps I still need to check in packet data." Good for incident notes.
3. **Check retention sizing.** "My link carries this much traffic each day. Help me estimate storage for seven, fourteen and thirty days of full packet capture." Good for budget talks.
4. **Write a hunt plan.** "Suggest five Arkime hunts for rare outbound traffic, with the fields to filter and the false alarms to expect." Good for weekly hunting.

## Pros and cons

**Pros:** Arkime is free and open source under Apache 2.0. It combines full packet capture with searchable session metadata, which is stronger evidence than alerts alone. The viewer supports fast session search. WISE, Cont3xt and Parliament cover enrichment, indicator lookup and cluster health. The system can scale out with more capture machines or scale up with more CPU and disk.

**Cons:** Arkime needs hardware, storage and skilled care. Full capture can fill disks quickly and can create privacy and legal duties. Encrypted traffic content cannot be read from capture alone, so some questions will remain unanswered. It is not generative AI and it will not explain an incident for you. Small teams may find the running cost in time and storage larger than expected.

## Pricing

Arkime is free open source software under the Apache 2.0 licence. There is no paid tier to list here, so this page gives no starting price. The real cost is your own infrastructure. You pay for capture machines, index servers, disks, network taps or broker hardware where needed, power and staff time. Storage is usually the largest cost because PCAP files grow with traffic volume and retention time. Read the official site before you budget, and test with your own traffic rates.

## Responsible use

Packet capture is sensitive. It can contain private communications, credentials in clear traffic, health data and trade secrets. Capture only with clear authority, a written purpose and a retention limit. Tell staff what is collected where policy or law requires it. Protect the viewer with HTTPS and authentication. Give PCAP access only to people who need it, review access often and keep systems patched. Delete data on schedule.

## Arkime vs alternatives

**Wireshark** is best known as a packet analyser for live capture on a machine and for reading capture files in detail. It is excellent for close inspection of a file. Arkime is built for ongoing capture across sensors with indexed session search for a team.

**Zeek** is a network monitoring system that produces rich logs about connections and protocols. Many teams use Zeek logs for detection and analysis. Arkime focuses on full packet capture plus searchable session metadata and stored PCAP evidence.

**Suricata** is an intrusion detection and prevention engine that raises alerts from rules and protocol analysis. It tells you when traffic matches a rule. Arkime helps you search history and inspect sessions after that alert fires. The tools can sit side by side.

### Compare at a glance

| Feature | Arkime | Wireshark | Zeek | Suricata |
| --- | --- | --- | --- | --- |
| Main job | Full packet capture and session search | Packet analysis | Network monitoring logs | Intrusion detection and prevention |
| Stored PCAP evidence | Yes, on sensors | Reads capture files | Not its main job | Not its main job |
| Web session search | Yes, viewer | No | No | No |
| Price | Free open source | Check official site | Check official site | Check official site |
| Best for | Team forensics and hunting | Close file inspection | Log based detection | Rule based alerts |

## Watch: Arkime in action

No verified video is listed here. Start with the official site at https://arkime.com/faq and follow project links from there. Check any video date and version before you rely on it.

## Frequently asked questions

This section is rendered from the frontmatter by the template. The ten questions and answers above cover price, licence, storage, supported systems, encryption limits, scaling, Arkime 7 and access control.

## Source

Facts checked 12 December 2026 on the official Arkime site, including the FAQ at https://arkime.com/faq . Licence readings say Apache 2.0. Arkime was formerly Moloch. Check the official site again before you install, because supported systems and release status change.
