---
id: TLS-1545
title: Road Trip Planner
slug: road-trip-planner
description: "Plan a road trip with driving time and stops. Enter distance, speed and stop time to see total travel time and the split between driving and stops."
category: travel-and-transport-tools
topics: [road trips, driving time, travel planning, trip stops, travel time]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: road-trip-planner
faq:
  - q: "How do I plan a road trip with this tool?"
    a: "Enter the distance in kilometres, your average speed, the number of stops and how long each stop lasts. Press Plan the trip and the tool shows driving time, stop time and total travel time."
  - q: "What speed should I enter?"
    a: "Enter the average speed you expect to keep on the road, not the top speed. If part of the route is slow, use a lower average so the time is more realistic."
  - q: "How does the tool work out stop time?"
    a: "It multiplies the number of stops by the length of each stop, then turns the minutes into hours. Two stops of 30 minutes add 1 hour to the trip."
  - q: "Can I plan a trip with no stops?"
    a: "Yes. Enter 0 for the number of stops and 0 for stop length. The total time is then the same as the driving time."
  - q: "What does the chart show?"
    a: "The chart shows two bars, one for driving hours and one for stop hours, so you can see at a glance how much of the trip is driving and how much is stops."
---

A road trip takes longer than the driving time alone, because stops for food, fuel and rest add up. This free road trip planner works out driving time and stops from distance, speed and stop length, so you know the full travel time before you set off. Enter your numbers and see the total time in one clear result.

## Try next

- {{link:TLS-1546}}
- {{link:TLS-0012}}

## How to use

Enter the distance in kilometres, your average speed in kilometres per hour, the number of stops and the length of each stop in minutes. Press Plan the trip and the tool shows driving time, stop time and total travel time. Press Try an example to check the tool with a 600 kilometre trip at 100 kilometres per hour with 2 stops of 30 minutes. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool divides distance by speed to get driving time in hours. It multiplies the number of stops by the stop length in minutes, then divides by 60 to turn minutes into hours. It adds driving hours and stop hours to get total travel time. The chart under the result shows two bars, one for driving hours and one for stop hours, scaled to the larger of the two.

## Worked example

Use the example: 600 kilometres at 100 kilometres per hour with 2 stops of 30 minutes each. Driving time is 600 divided by 100, which is 6 hours. Stop time is 2 times 30 minutes, which is 60 minutes, or 1 hour. Total travel time is 6 plus 1, which is 7 hours. The result reads: Driving time: 6 hours. Stop time: 1 hour. Total travel time: 7 hours.

## What the result means

Driving time is the time spent on the road. Stop time is the time spent off the road. Total travel time is the time from leaving to arriving, so use it to plan when to leave and when you expect to arrive. If the total time looks long, plan fewer stops or shorter stops, or split the trip over two days.
