---
id: AIT-1421
title: NetBird
slug: netbird
description: "NetBird is an open source WireGuard mesh network for secure remote access, free for up to 5 users and 100 machines, or self hosted free."
category: ai-security-tools
subcategory: Secure Remote Access
topics: [vpn, wireguard, zero-trust]
entities: [netbird, wireguard]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is NetBird free?"
    a: "Yes. Cloud Free covers up to 5 users and 100 machines, and self hosting the open source edition is free."
  - q: "How much is NetBird Team?"
    a: "6 EUR per user a month, checked 12 December 2026 on the official pricing page."
  - q: "Is NetBird open source?"
    a: "Yes. Clients and the management, signal and relay components are open source and self hostable."
  - q: "What protocol does NetBird use?"
    a: "WireGuard, with peer to peer connections and relay fallback."
  - q: "Can NetBird replace a company VPN?"
    a: "For many teams yes, with identity based rules instead of one shared network. Test your hardest network first."
  - q: "Does NetBird need open ports?"
    a: "No. Peers connect outbound and traverse NAT, with relays when direct paths fail."
  - q: "What does Business add?"
    a: "Device approvals, MDM and EDR controls, posture checks and traffic event logging, at 12 EUR per user a month."
  - q: "How are extra machines charged?"
    a: "Paid plans include 100 machines plus 10 per user. Extra machines cost 0.50 EUR a month each."
  - q: "Is NetBird an AI tool?"
    a: "No. It is secure networking software with no prompt box."
  - q: "Where is NetBird based?"
    a: "Berlin, Germany, and cloud pricing is in euros."
vendor: NetBird
officialUrl: https://netbird.io
pricing:
  free: true
  from: 6
  currency: EUR
platforms: [linux, macos, windows, ios, android]
factsCheckedOn: 2026-12-12
alternatives: [tailscale, wireguard, teleport]
kind: tool
---

## Summary

NetBird connects laptops, servers and sites into a private encrypted mesh network built on WireGuard. People sign in with their identity provider, access rules decide who can reach what, and traffic flows directly between devices where possible instead of through one central VPN box. The cloud Free plan covers up to 5 users and 100 machines, and the whole stack is open source, so you can also host it yourself for free.

## Key facts

| Fact | Detail |
|---|---|
| What it does | open source WireGuard mesh network for secure remote access |
| Vendor | NetBird |
| Free plan | Yes, cloud Free up to 5 users and 100 machines, self hosted free |
| Paid plans | Team 6 EUR per user a month, Business 12 EUR |
| Platforms | linux, macos, windows, ios, android |
| Official site | https://netbird.io |
| Facts checked on | 12 December 2026 |

## What is NetBird?

A traditional VPN puts every remote user on the office network and hopes the firewall rules hold. NetBird takes the narrower path. Each device gets its own identity, each connection is encrypted with WireGuard, and policy decides which users and machines can talk to which resources. A contractor can reach one staging server and nothing else, without being placed inside the whole network.

NetBird is not a chatbot and has no AI prompt box. It is networking and access control software. Its appeal is openness. The clients, management server, signal server and relay are open source, so a team that cannot depend on a vendor control plane can run every part on its own infrastructure and still use the same clients.

The honest limit matters too. No single tool covers a whole security or operations programme, and NetBird is one layer among several. Teams get the best results when they name the exact job it owns, measure whether it does that job, and keep the surrounding basics in place: patching, backups, least privilege access and people who review what the tool reports. That plain framing is how this page treats every claim, with prices and limits stated as checked on the official site.

Adoption is usually quick because the client install is small and sign in reuses accounts people already have. The harder work is policy design. Mapping who should reach what forces conversations that legacy VPNs let teams avoid, and those conversations are the real security gain. Start with one team and its servers, prove the connection quality from home networks and hotels, then widen. Keep a break glass path for administrators, documented and tested, so a policy mistake cannot lock everyone out of production at the worst possible moment.

## Features

1. **WireGuard mesh.** Devices connect peer to peer with WireGuard encryption, with relay fallback when direct paths fail.
2. **Identity based access.** Sign in through social or enterprise identity providers, with multi factor authentication and group based rules.
3. **Access controls.** Policies limit which users and machines reach which resources, down to specific services.
4. **Private DNS and routes.** Name internal services privately and route traffic to whole subnets through chosen peers for site access.
5. **NetBird SSH.** SSH access rides the same identity and policy model instead of scattered keys.
6. **Self hosting.** Run the management, signal and relay components yourself, free, when data control matters more than convenience.

## Use cases

1. **Remote team access.** Five people reach staging servers and internal tools from home on the free cloud plan.
2. **Contractor access.** A freelancer gets one server for two weeks, then the rule is removed.
3. **Site to site links.** Two offices connect through routing peers without dedicated VPN hardware.
4. **Homelab reach.** A home server becomes reachable from a phone without opening ports to the internet.
5. **Cloud to office.** Cloud workloads join the same private network as office machines.
6. **Replacing a legacy VPN.** A team retires a concentrator that backhauled all traffic through one building.
7. **Device posture.** Business plan checks device state before allowing sensitive access.
8. **Audit trail.** Team and Business plans log access and connection events for review.

## Best for

1. **Small teams.** The free cloud tier is generous enough for real work, not only a trial.
2. **Privacy minded organisations.** Self hosting removes the vendor control plane from the trust path.
3. **Homelab and indie builders.** No port forwarding, no static IP, and a phone app that just connects.
4. **European buyers.** NetBird is a Berlin company pricing in euros, which suits EU procurement.

## How to use NetBird

1. **Create an account or self host.** Start on NetBird Cloud free, or deploy the open source stack on your own server.
2. **Install the client.** Add NetBird to laptops, phones and servers. Each device registers as a peer.
3. **Sign in with your identity.** Use social sign in on Free, or your enterprise identity provider on paid plans.
4. **Set access rules.** Group users and machines, then allow only the paths each group needs.
5. **Add routes and DNS.** Publish internal names and subnet routes so people reach services by name.

## How to get the best results

1. **Default to deny.** Start with no access rules, then open paths one by one. Broad allow rules recreate the old VPN problem.
2. **Group by job, not by person.** Rules tied to groups survive staff changes. Rules tied to individuals rot quickly.
3. **Use routes sparingly.** A subnet route is powerful. Prefer direct peer access where you can.
4. **Watch active counts.** Paid plans charge for active users, and extra machines cost 0.50 EUR a month each beyond the allowance.
5. **Test the relay path.** Some networks block direct peer traffic. Confirm the relay fallback works before you depend on it.

## Prompts to try

NetBird has no built in prompt box, so these prompts are for your usual chatbot while planning, learning or reviewing your setup. Replace bracketed parts with your own details, and never paste secrets, keys or private customer data into a chatbot.

1. **Plan my access rules.** "I have 4 staff, 2 contractors and 3 servers. Draft least privilege access groups for a mesh VPN."
2. **Explain WireGuard.** "Explain how WireGuard peer to peer tunnels work, in plain words, for a non technical manager."
3. **Migration checklist.** "Make a checklist to move a 20 person team from a legacy VPN to an identity based mesh network."
4. **Review my policy.** "Check these access rules for overly broad paths and suggest tighter versions: [paste rules]."

## Pros and cons

**Pros:** Generous free tier, full open source stack, self hosting option, WireGuard speed, identity based rules, clear euro pricing.

**Cons:** Younger and smaller than Tailscale, so fewer integrations and a smaller community. Self hosting means operating the control plane yourself. Posture checks and traffic logging sit on the Business plan. Extra machines beyond the allowance add cost.

## Pricing

Prices checked 12 December 2026 on the official pricing page, in euros. Free is 0 EUR for up to 5 users and 100 machines, with peer to peer connections, access controls, private DNS, network routes, NetBird SSH and community support. Team is 6 EUR per user a month with unlimited users, enterprise identity sign in, SCIM provisioning and audit events. Business is 12 EUR per user a month and adds device approvals, MDM and EDR controls, posture checks and traffic event logging. Enterprise is custom. Paid plans include 100 machines plus 10 per user, and extra machines cost 0.50 EUR a month. NetBird charges only for users and machines active in the billing period. Self hosting the open source edition is free.

## Responsible use

A mesh network is only as safe as its rules. Review access groups when people change roles or leave, and remove contractor access on schedule. Protect identity provider accounts with strong multi factor authentication, because sign in is the front door. If you self host, patch the control plane like any internet facing service and back up its data.

## NetBird vs alternatives

**Tailscale** Tailscale is the polished market leader with a closed control plane and a free Personal plan for non commercial use. NetBird answers with full open source, self hosting and a free tier that allows small team work.

**WireGuard** WireGuard alone is the protocol, with manual keys and routing. NetBird adds identity, policy, DNS and management on top of it.

**Teleport** Teleport focuses on audited access to SSH, Kubernetes and databases with certificates. NetBird focuses on private networking between devices and sites.

### Compare at a glance

| Feature | NetBird | Tailscale | WireGuard | Teleport |
|---|---|---|---|---|
| Free option | Yes | Check official site | Check official site | Check official site |
| Paid plans from | Team 6 EUR per user a month, Business 12 EUR | Check official site | Check official site | Check official site |
| Best for | Small teams | See text above | See text above | See text above |
| Official site | https://netbird.io | Check official site | Check official site | Check official site |

Prices checked 12 December 2026 where stated. Check the official site before you pay, because prices change.

## Watch: NetBird in action

The official NetBird site at https://netbird.io carries setup guides for cloud and self hosted installs. Read the access control documentation there before rolling rules out to a whole team.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free option, pricing, main features, limits and who it suits.

## Source

Facts and prices checked 12 December 2026 against the official NetBird pricing page, https://netbird.io/pricing. Free, Team at 6 EUR and Business at 12 EUR per user a month are stated there.
