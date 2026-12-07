---
id: GLS-0041
title: Data Type
slug: data-type
description: "A data type tells a program what kind of value it is holding. Learn the common types, why they matter, and what happens when types do not match."
category: programming
topics: [data-type, programming, data]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Data Type
shortDefinition: "A label that tells a program what kind of value it is holding, such as text or a number."
related: [variable, array, object, function]
faq:
  - q: "What are the most common data types?"
    a: "Numbers, text, true or false values, and lists are the most common. Most languages also have types for dates, decimal numbers, and values that can be empty."
  - q: "Can a value change its data type?"
    a: "In some languages yes, the same variable can hold a number now and text later. In others the type is fixed when the variable is made. When you need a new type, you convert the value."
---

## What it means

A data type tells a program what kind of value it is holding. Common types are numbers, text, true or false values, and lists. The type decides what you can do with the value.

Types matter because each type has its own rules. You can add two numbers, but adding a number to a piece of text means something different, or fails. The program uses the type to pick the right behaviour.

Some languages check types before the program runs, and others check them while it runs. Either way, a mistake with types is one of the most common errors a beginner meets, and the error message usually names the types involved.

## Example

A form asks for a user's age. The user types 25, but the program reads it as the text 25. Adding 5 gives 255 instead of 30. The fix is to turn the text into a number first, so the maths works as planned.

## Common confusion

People mix up a data type with a value. The value is the real data, such as 42 or hello. The data type is the label that says what kind of data it is, such as a number or text. The type tells the program what it can do with the value.

## Learn more

To learn data types in real code, take {{link:CRS-0027}}.

## Related terms

- {{link:GLS-0027}}
- {{link:GLS-0030}}
- {{link:GLS-0031}}
- {{link:GLS-0028}}
