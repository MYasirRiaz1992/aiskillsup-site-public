---
id: AIT-2249
title: MeshLab
slug: meshlab
description: "MeshLab is a free open source system for processing and editing 3D triangular meshes, with cleaning, healing, inspecting and converting tools."
category: ai-industry-tools
subcategory: 3D Mesh Processing Software
topics: [3D meshes, mesh repair, 3D scanning]
entities: [meshlab, pymeshlab, 3D triangular meshes]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is MeshLab free?"
    a: "Yes. MeshLab is free and open source under the GPL version 3 licence. There is no paid tier. The project accepts voluntary donations."
  - q: "What does MeshLab do?"
    a: "It processes and edits 3D triangular meshes. You can clean, heal, inspect, render, texture and convert meshes, which suits scan cleanup and model repair."
  - q: "Is MeshLab a CAD modeller?"
    a: "No. MeshLab works on existing triangular meshes. It is not a CAD modeller for drawing precise parts from scratch, and it is not an AI model generator."
  - q: "Which systems does MeshLab run on?"
    a: "MeshLab runs on Windows, macOS and Linux. The 2025.07 release added ARM64 support on Linux and macOS, plus support for the 3MF format."
  - q: "What is PyMeshLab?"
    a: "PyMeshLab is the Python library released with MeshLab. It lets you run MeshLab filters from Python, so a cleanup chain can repeat across many files."
  - q: "Can MeshLab repair a scanned model?"
    a: "It can help. Filters can close holes, remove duplicate vertices, fix normals and simplify a mesh. Always keep the original scan and check the result by eye."
  - q: "What is Poisson reconstruction in MeshLab?"
    a: "It is a filter family that builds a surface from points. Screened Poisson reconstruction is a known route from a point cloud to a closed mesh."
  - q: "How often is MeshLab updated?"
    a: "Slowly. Releases can sit a year or more apart. The official site listed MeshLab 2025.07 as the current release when checked on 13 December 2026."
  - q: "Where do I get help with MeshLab?"
    a: "Documentation is thin, so most help comes from the community. Look at GitHub, Stack Overflow and YouTube tutorials, and test advice on a copy first."
  - q: "Why does MeshLab use so much memory?"
    a: "Large meshes hold very many vertices and faces. Cleaning, reconstruction and simplification need room to work, so big scans can demand a lot of RAM."
vendor: Visual Computing Lab ISTI-CNR
officialUrl: https://www.meshlab.net
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-13
alternatives: [blender, freecad, rhino-3d]
kind: tool
---

## Summary

MeshLab is a free and open source system for processing and editing 3D triangular meshes. It gives you tools for cleaning, healing, inspecting, rendering, texturing and converting meshes. That makes it a strong fit after 3D scanning, when a raw model has holes, stray points and far too many faces. It runs on Windows, macOS and Linux. PyMeshLab brings the same filters to Python for batch work. There is no paid tier. The learning curve is steep, and the documentation is thin.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Processing and editing 3D triangular meshes |
| Vendor | Visual Computing Lab ISTI-CNR |
| Price | Free, with voluntary donations and no paid tier |
| Licence | Open source under GPL version 3 |
| Main jobs | Cleaning, healing, inspecting, rendering, texturing, converting |
| Automation | PyMeshLab for Python batch work |
| Platforms | Windows, macOS and Linux |
| Current release checked | MeshLab 2025.07 with ARM64 on Linux and macOS, plus 3MF support |
| Support | Community help through GitHub, Stack Overflow and YouTube |
| Official site | https://www.meshlab.net |
| Facts checked on | 13 December 2026 |

## What is MeshLab?

A triangular mesh is a surface built from many small triangles. Scanners, photogrammetry tools and many modelling programs produce this kind of model. The raw result is often messy. A scan can contain holes where the scanner could not see, duplicate vertices in the same place, faces pointing the wrong way, and noise from the room around the object. MeshLab exists to fix that kind of mess before the model goes to print, to a game, to a report or to another program.

The official site describes MeshLab as the open source system for processing and editing 3D triangular meshes. The tool set covers editing, cleaning, healing, inspecting, rendering, texturing and converting. In practice you open a mesh, look at it from several angles, run one filter at a time, and check the result after each step. Filters are the heart of the program. One filter closes holes. Another removes duplicate vertices. Another recomputes normals so light falls on the surface in a sane way. Simplification and decimation reduce the face count while trying to keep the shape.

MeshLab is not a CAD modeller. It does not draw a bracket from measurements with sketches and constraints. It is also not an AI generator that invents a model from a text prompt. It works on a mesh you already have, and it gives you exact, repeatable operations on that mesh. That honesty is its strength. When a filter changes your model, you chose the filter and its settings.

The project comes from the Visual Computing Lab at ISTI-CNR, a research group in Italy. MeshLab is free under the GPL version 3 licence, with no paid tier and voluntary donations. Releases move slowly and can sit a year or more apart. The official site listed MeshLab 2025.07 and PyMeshLab 2025.7 when checked on 13 December 2026. That release added ARM64 support on Linux and macOS, support for the 3MF format, and bug fixes.

## Features

1. **Cleaning filters.** Remove duplicate vertices, stray faces and other scan clutter. A clean mesh behaves better in every later step, from repair to printing.
2. **Healing and hole closing.** Close gaps in a surface so the model becomes watertight. Hole size settings matter, because a careless setting can seal openings that should stay open.
3. **Normals and inspection.** Recompute face and vertex normals, then inspect the mesh for problems. Correct normals matter for shading, printing and any later measurement.
4. **Simplification and decimation.** Cut the face count of a heavy scan while keeping the visible shape. A lighter mesh opens faster, shares more easily and suits web viewing.
5. **Poisson reconstruction.** Build a surface from a point cloud with screened Poisson reconstruction. This is a standard route from raw scan points to a closed mesh.
6. **PyMeshLab automation.** Run MeshLab filters from Python with PyMeshLab. A cleanup chain you trust can then process a whole folder of scans the same way every time.

## Use cases

1. **Scan cleanup.** A museum or lab scans an object, then removes noise, closes small holes and fixes normals before archiving the model.
2. **Print preparation.** A maker repairs a downloaded or scanned model so the slicer sees a closed, sane surface.
3. **Decimation for sharing.** A heavy research mesh is simplified so colleagues can open it on ordinary laptops.
4. **Point cloud to mesh.** Scan points become a surface through Poisson reconstruction, ready for measuring and viewing.
5. **Format conversion.** A mesh moves between tools, with formats such as STL and 3MF named in verified readings. Check the current format list on the official site.
6. **Batch repair.** PyMeshLab applies the same cleaning chain to hundreds of scans from one project.
7. **Teaching geometry processing.** Students see what duplicate vertices, bad normals and holes really look like, then fix them by hand.
8. **Quality checks.** A team inspects a supplier model for holes and broken faces before it enters production.

## Best for

1. **People who scan real objects.** Scan cleanup is the job MeshLab was built for, and its filters match that work well.
2. **Researchers with many meshes.** PyMeshLab turns a manual cleanup into a repeatable script for a whole dataset.
3. **Makers who print scans.** Hole closing and normal repair fix the faults that upset slicers most.
4. **Anyone who needs free mesh repair.** The full tool set costs nothing, with no paid tier held back.

## How to use MeshLab

1. **Download from the official site.** Start at https://www.meshlab.net and pick the build for Windows, macOS or Linux. On newer Mac and Linux machines, look for the ARM64 build from the 2025.07 release.
2. **Keep the original safe.** Copy your mesh before you edit. MeshLab changes are hard to undo across a long filter chain, so the untouched original is your way back.
3. **Inspect before you repair.** Rotate the model, look for holes and stray parts, and check the normals. A minute of looking saves several wrong filters.
4. **Run one filter at a time.** Clean duplicates first, then fix normals, then close holes, then simplify if needed. Check the mesh after each step so you know which step helped or hurt.
5. **Export and verify.** Save the result in the format your next tool needs, such as STL or 3MF, then open the saved file again to confirm it survived the trip.

## How to get the best results

1. **Work on a copy, always.** Keep the raw scan untouched and save each stage with a clear name. You can then compare stages and step back without rescanning.
2. **Clean before you reconstruct.** Noise points pull a Poisson surface out of shape. Remove obvious clutter first so reconstruction follows the real object.
3. **Tune hole closing with care.** Small holes from scanning should close. Real openings, such as the mouth of a cup, should not. Set limits and inspect the result.
4. **Decimate in stages.** Cut the face count a little, check the shape, then cut more if it still holds. One huge cut can erase fine detail you needed.
5. **Script what repeats.** Once a manual chain works, rebuild it in PyMeshLab. The script documents your method and applies it evenly to every file.

## Prompts to try

MeshLab is not an AI chat tool, so these are work tasks, not chat prompts. Replace the bracketed parts with your own values.

1. **Scan cleanup chain.** "Open [scan file], remove duplicate vertices, recompute normals, close holes up to [size], and save a copy as [new name]. Note every filter and setting you used." Good for a first repair pass.
2. **Decimation test.** "Simplify [mesh] to about [target face count] faces, then compare the silhouette and fine detail against the original from four angles." Good for sharing heavy models.
3. **Poisson rebuild.** "Run screened Poisson reconstruction on [point cloud], trim weak areas, and check whether the surface follows the object or invents extra skin." Good for raw scans.
4. **Batch script brief.** "Write a PyMeshLab script that loads every mesh in [folder], applies [your filter chain], and saves results to [output folder] with a short log." Good for project datasets.

## Pros and cons

**Pros:** MeshLab is fully free and open source under GPL version 3, with no paid tier. Its cleaning, healing and reconstruction filters are deep and trusted for scan work. PyMeshLab makes the same filters scriptable for batch jobs. It runs on Windows, macOS and Linux, and the 2025.07 release added ARM64 builds and 3MF support.

**Cons:** the learning curve is steep, and filter names assume geometry knowledge. Documentation is thin, so help comes from GitHub, Stack Overflow and YouTube rather than a support desk. Releases are slow, often a year or more apart. Large meshes can demand a lot of RAM. It is not a CAD modeller and not an AI generator, so it cannot design a part or invent a model for you.

## Pricing

MeshLab costs nothing. It is free and open source under the GPL version 3 licence, and there is no paid tier, no subscription and no feature locked behind payment. PyMeshLab is also free. The project accepts voluntary donations from people who rely on it. Your real costs are your computer, your scanner and your time while you learn the filters.

| Plan | Price in USD | What you get |
|---|---|---|
| MeshLab | 0 | Full mesh processing system for Windows, macOS and Linux |
| PyMeshLab | 0 | Python library for scripted filter chains and batch work |
| Donations | Voluntary | Optional support for the project, with no extra features |
| Paid support | Not offered | Community help through GitHub, Stack Overflow and YouTube |

Prices checked on 13 December 2026. Confirm the current release and licence on the official site before you build a workflow on it.

## Responsible use

Work on meshes you own or have permission to use. A scan of a person, a private building or a protected artefact carries duties beyond file repair, so check consent and site rules before you share or print it. Keep originals unchanged so your edits stay honest and reversible. When a mesh supports a measurement, a medical or engineering decision, or a public claim, verify the result with care. Hole closing and reconstruction invent surface where data was missing, and that invented surface must never pass as measured fact.

## MeshLab vs alternatives

**Blender** is a full 3D creation suite for modelling, sculpting, animation and rendering. Choose it when you want to build or reshape a model artistically. MeshLab is narrower and deeper for repairing and processing an existing triangular mesh.

**FreeCAD** is a parametric CAD modeller for drawing precise parts from sketches and measurements. Choose it when the design starts as dimensions. MeshLab starts where FreeCAD ends, with a finished mesh that needs cleaning or conversion.

**Rhino 3D** is a commercial modeller known for freeform surfaces and design work across product, jewellery and architecture. Choose it for design freedom with vendor support. MeshLab costs nothing and focuses on mesh repair rather than design.

### Compare at a glance

| Feature | MeshLab | Blender | FreeCAD | Rhino 3D |
|---|---|---|---|---|
| Main job | Mesh processing and repair | Modelling and animation | Parametric CAD | Freeform 3D modelling |
| Price | Free, no paid tier | Check official site | Check official site | Check official site |
| Scan cleanup filters | Yes, a core strength | Check official site | Check official site | Check official site |
| Python automation | Yes, through PyMeshLab | Check official site | Check official site | Check official site |
| CAD design from sketches | No | Check official site | Yes | Check official site |
| Best for | Cleaning and healing scans | Creating 3D scenes | Precise part design | Surface design work |

Check each official site before you choose, because features, licences and prices change.

## Watch: MeshLab in action

No verified video is listed here, because video details change and an unchecked link helps no one. Community tutorials on YouTube cover common filter chains, and the official site at https://www.meshlab.net is the place to confirm the current release.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, mesh repair, CAD limits, platforms, PyMeshLab, reconstruction, slow releases, community help and memory use.

## Source

Facts checked on 13 December 2026 against the official MeshLab site, which listed MeshLab 2025.07 and PyMeshLab 2025.7 with ARM64 support on Linux and macOS and 3MF support. Check again before downloading: https://www.meshlab.net
