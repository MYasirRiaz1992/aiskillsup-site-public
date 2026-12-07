---
id: GLS-0031
title: Object
slug: object
description: "An object groups data and actions that belong together. Learn how objects store values by name, how they differ from arrays, and see a simple example."
category: programming
topics: [object, programming, data]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Object
shortDefinition: "A group of named values and actions that belong together in a program."
related: [class, variable, data-type, function]
faq:
  - q: "What is the difference between an object and an array?"
    a: "An array stores values in order and you reach them by position. An object stores values by name and you reach them by their label. Use an array for a list of similar things, and an object for one thing with several named parts."
  - q: "Can an object hold another object inside it?"
    a: "Yes. An object can hold other objects as values. For example, a student object can hold an address object, which itself holds a street, a city and a country."
---

## What it means

An object is a way to group data that belongs together. It stores values by name, so you can reach each one with its label instead of remembering a position in a list.

For example, a student object can hold a name, an age, and a grade, all in one place. Each value has a name, so the code reads clearly: the name of the student, the age of the student, and the grade of the student.

Objects can also hold actions, called methods, that work with the data inside. An object is the basic building block of object oriented programming, and it appears in almost every modern language.

## Example

A shop keeps each product as an object. The object holds the product name, the price, and how many are in stock. When a customer buys one, the program lowers the stock number inside that product object.

## Common confusion

People mix up an object with a class. A class is the plan or template. An object is one thing built from that plan. You can build many objects from one class, and each one holds its own data.

## Learn more

To learn how objects work in real programs, take {{link:CRS-0030}}.

## Related terms

- {{link:GLS-0032}}
- {{link:GLS-0027}}
- {{link:GLS-0041}}
- {{link:GLS-0028}}
