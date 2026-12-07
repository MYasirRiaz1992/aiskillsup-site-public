---
id: CRS-017708
title: Computer Vision Basics
slug: computer-vision-basics
description: Learn how computers see images and video, from pixels and edges to spotting faces and objects, and how this skill powers tools you already use.
category: ai-and-machine-learning
topics: [computer vision, artificial intelligence, beginner]
entities: []
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
faq:
  - q: What is computer vision in simple words
    a: Computer vision is the skill that lets a computer look at images and video, spot objects, faces and text, and then act on what it sees.
  - q: How does a computer see a photo
    a: A computer sees a photo as a grid of numbers, where each number records the brightness and colour of one tiny dot, and it learns patterns in those numbers.
  - q: Can computer vision make mistakes
    a: Yes, it can mistake one object for another when the light is poor, the object is partly hidden, or the photo looks different from the photos it trained on.
course: artificial-intelligence-fundamentals
order: 8
previous: natural-language-processing
next: generative-ai-and-large-language-models
---

In the last lesson you saw how computers work with words. Now we turn to sight. Your eyes take in a scene in a single glance, and your brain sorts it in a moment. You see a friend, a road, a dog and a tree, all at once, without effort. A computer has no eyes and no lifetime of seeing to draw on. It has only numbers. Yet it can still learn to spot faces, read signs and sort photos. The skill behind that is called computer vision.

Think of a photo as a grid of tiny dots, like a mosaic made of coloured tiles. Up close you see only tiles. Step back and a face appears. A computer starts with the tiles, which are called pixels, and it learns to join them into edges, shapes and objects.

It builds on {{link:CRS-017706|What Is Deep Learning}}, because most modern vision tools use the layered networks you met there. It also follows {{link:CRS-017707|Natural Language Processing}}.

## What a computer sees in a photo

A digital photo is a grid of numbers. Each tiny dot in the grid is called a pixel, and each pixel stores numbers for brightness and colour. A small photo might be 100 dots wide and 100 dots tall, which gives 10,000 pixels. A phone photo might be 4,000 dots wide and 3,000 dots tall, which gives 12 million pixels. The computer sees all of those numbers at once, and nothing else. There is no dog or tree in the numbers. There are only patterns of light and dark.

The first job of a vision system is to find simple patterns in those numbers. It looks for edges, which are places where brightness changes fast, such as the border between a dark roof and a bright sky. Then it looks for corners and curves. Then it joins those into shapes, and shapes into parts, such as a wheel, an eye or a door handle. At the end it can name the whole object.

Colour helps too, but it is not the whole story. A red car and a blue car are both cars, so colour is a clue, not a rule. Light also changes everything. The same street looks different at noon and at dusk, so training photos need variety.

## The main jobs of computer vision

Computer vision has four main jobs. The first is sorting, which means naming what is in a whole photo, such as cat, car or beach. The second is finding, which means drawing a box around each object in a photo, so the system knows where each thing sits. The third is marking, which means tracing the exact edge of each object, dot by dot, so the system knows the true shape and not just a rough box. The fourth is reading, which means pulling text out of a photo, such as a shop sign, a receipt or a number plate.

You use these jobs more than you may think. A photo app groups your pictures by person. Your phone blurs the background in a portrait. A banking app reads a cheque from a photo. A car warns the driver about a person crossing the road.

Video adds one more idea, which is movement. A video is a fast series of still photos, often 30 photos each second. A vision system can track an object across those photos, so it knows that the ball in one frame is the same ball in the next frame. That tracking lets a sports app follow a player and a video call keep your face in focus as you move.

## Worked example: counting cars on a quiet road

Imagine a small town wants to count cars on a quiet road so it can plan a new crossing. A person could stand by the road all day, but that is slow and dull. A camera and a vision tool can do the counting instead, and a person checks the result.

1. You fix a camera above the road and record video for 8 hours, from 8 in the morning to 4 in the afternoon.
2. The video runs at 30 frames each second, which gives about 864,000 frames in 8 hours, far too many for a person to watch.
3. The vision tool looks at one frame in every 30, which means it checks one frame each second.
4. In each checked frame it draws a box around every car it finds and gives each car a simple tag.
5. It follows each tag from frame to frame, so a car that drives past is counted once, not once in every frame.
6. At the end of the day it reports 1,240 cars, with 820 cars going one way and 420 cars going the other way.
7. A person watches 30 short clips picked at random and finds 2 missed cars and 1 double count, so the true total is about 1,241 cars, which is close enough to plan the crossing.

The tool watched far more video than a person ever could, and it was right almost all of the time. Yet it still made small mistakes, so a person checked a sample before the town spent money. Use the tool for the heavy watching, and use a person for the final judgement.

## Where vision can go wrong

Vision tools are strong, but they have clear weak spots. The first is poor light. A photo taken at night, in fog or in harsh glare can hide the edges the system needs. The second is hidden parts. A person standing behind a tree, a car parked behind a van, or a book half out of shot can confuse the system, because it sees only part of the object. The third is new looks. A system trained on photos of modern cars may fail on a vintage car, and a system trained on summer clothes may fail on winter coats.

There is also a deeper problem, which is that the system learns looks, not meanings. It can say a photo shows a person, but it does not know who that person is or what they intend. That gap matters most in safety jobs, such as driving or medical scans, where a mistake can hurt someone. In those jobs a person must stay in charge.

If you want to judge any vision tool, ask three questions. First, what photos did it train on, and do they look like the photos I will give it. Second, how was it tested, and did the test include hard cases such as night, rain and hidden objects. Third, what happens when it is wrong, and is a person there to catch the mistake. To place this lesson in the wider course, look back at {{link:CRS-017701|What Is Artificial Intelligence}} and {{link:CRS-017703|Types of Machine Learning}}.

## Vision in daily life

You already meet computer vision every day. Your phone uses it to unlock with your face and to sort your photos by person and place. A map app uses it to read street signs from camera photos. A shop uses it to let you scan a product with your phone instead of typing its name. A farm uses it to spot sick plants in drone photos so the farmer can treat one field instead of the whole farm. A hospital uses it to help a doctor look at scans, though the doctor always makes the final call.

One use that is easy to miss is help for people who cannot see well. A phone app can describe a photo out loud, read a menu, or say what is in front of the camera. Another quiet use is in factories, where a camera checks each product on a line and flags the ones with a crack or a missing part.

## Check what you learned

1. What is a pixel?
**Answer:** A pixel is one tiny dot in a photo grid, and it stores numbers for brightness and colour at that spot.
2. What are the four main jobs of computer vision?
**Answer:** Sorting a whole photo, finding objects with boxes, marking the exact edge of each object, and reading text from a photo.
3. In the car counting example, how many cars did the tool report, and what did the human check find?
**Answer:** The tool reported 1,240 cars, and the human check of 30 clips found 2 missed cars and 1 double count, giving a true total of about 1,241 cars.
4. Why can poor light or a hidden object confuse a vision tool?
**Answer:** Because the tool learns from edges and shapes in the numbers, and poor light or a hidden part removes the edges and shapes it needs to name the object.

You now know how a computer turns a grid of numbers into objects, faces and text, and where that skill is strong and where it needs a human. The next lesson moves from seeing and reading to making. In {{link:CRS-017709|Generative AI and Large Language Models}} you will learn how computers write text, make pictures and create new things from what they have learned.
