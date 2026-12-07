---
id: TLS-1327
title: Graph Theory Path Finder
slug: graph-theory-path-finder
description: "Find the shortest path in a small graph. Type an edge list with weights, pick a start and an end, and see the shortest route and its length."
category: all-mathematics-tools
topics: [graph theory, shortest path, dijkstra, nodes, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: graph-theory-path-finder
faq:
  - q: "What is a graph in maths?"
    a: "A graph is a set of nodes joined by edges. Each edge can carry a weight, which is a number like a distance, a time or a cost."
  - q: "What is the shortest path problem?"
    a: "It asks for the route from a start node to an end node whose edge weights add up to the smallest total. A route with fewer edges is not always shorter if its edges are heavy."
  - q: "How does Dijkstra's method work?"
    a: "It keeps the best known distance to each node, always visits the unvisited node with the smallest distance next, and updates the distances of its neighbours. Once the end node is visited, its distance is the shortest possible."
  - q: "What if there is no path between the two nodes?"
    a: "Then the tool says so plainly. Two nodes with no chain of edges joining them have no path, and no length can be given."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A graph is a simple way to picture connections: places joined by roads, computers joined by cables, or stops joined by train lines. When each connection has a weight, like a distance or a cost, the natural question is which route from one place to another adds up to the least. This tool answers that question with Dijkstra's method, and it also shows the order in which the nodes were visited, so you can follow how the answer was found.

## Try next

- {{link:TLS-0406}}
- {{link:TLS-0420}}

## How to use

Type your edge list in the box, one edge per line, in the form A-B 1, where the number is the weight of the edge. You can use up to 6 nodes, and every weight must be a positive number. Type the start node and the end node, then press Calculate shortest path. The answer gives the shortest path, its total length and the visited order. Press Try an example to test the triangle graph, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Dijkstra's method starts at the start node with distance 0 and every other node at infinity. At each step it visits the unvisited node with the smallest known distance, because no later route can beat that distance. From that node it looks at each neighbour and asks whether going through the current node gives a shorter distance than the one already known. If it does, the distance and the previous node are updated. The method stops when the end node is visited, and the path is traced back through the previous nodes. Edge weights must be positive, because a negative weight could break the rule that the smallest unvisited distance is final.

## Worked example

Enter the edges A-B 1, B-C 2 and A-C 5, with start A and end C, then press Calculate shortest path. The direct edge A-C has length 5, but the route through B adds up to 1 plus 2, which is 3. So the shortest path is A-B-C with length 3. The visited order is A, then B, then C: A is first with distance 0, B is next with distance 1, and C is reached through B with distance 3, which beats the direct distance of 5.

## What the result means

The shortest path is the route with the smallest total weight, not always the route with the fewest edges. The length is the sum of the weights along that route. The visited order shows the order in which Dijkstra's method settled each node, which is also the order of increasing distance from the start. If the tool says there is no path, the start and end sit in separate parts of the graph with no chain of edges joining them.
