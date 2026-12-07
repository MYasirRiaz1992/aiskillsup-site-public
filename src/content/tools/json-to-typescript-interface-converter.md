---
id: TLS-0214
title: JSON to TypeScript Interface Converter
slug: json-to-typescript-interface-converter
description: "Paste sample JSON and get ready to use TypeScript interfaces, with nested objects turned into their own named interfaces automatically."
category: web-development-tools
subcategory: ""
topics: [json, typescript, interface, converter, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: json-to-typescript-interface-converter
faq:
  - q: "What does the tool make from my JSON?"
    a: "It makes one TypeScript interface for the top object, plus one more interface for each nested object it finds. Each field gets a type based on its value."
  - q: "How are nested objects named?"
    a: "A nested object gets an interface named after its key, with the first letter in capitals. An address object becomes an interface called Address."
  - q: "What type does an array get?"
    a: "An array of strings becomes string with square brackets, an array of numbers becomes number with square brackets, and an array of objects becomes an array of the nested interface."
  - q: "What happens with a null value?"
    a: "A null value becomes the type any, because null on its own does not say what type the field should hold. Replace it with a real value in your sample if you can."
  - q: "What happens with bad JSON?"
    a: "The tool shows a plain error message that asks you to check the brackets and quotes. It never crashes or shows a blank page."
---

When you work with JSON data in TypeScript, you need an interface that describes the shape of that data. This tool reads a sample of your JSON and writes the interfaces for you, including one for each nested object, so you can paste them into your code and start using typed data right away.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Paste your sample JSON into the box and type a name for the root interface if you want one other than Root. The interfaces appear at once in the result area. Press Try an example to see a person with a nested address object. Press Copy result to copy the code, or Download result to save it as a text file. Press Clear to empty both boxes. If the JSON is not valid, the tool shows a plain error message instead of interfaces.

## The logic

The tool reads your JSON and looks at each field. A string value becomes the type string, a number becomes number, and a true or false value becomes boolean. An object value becomes a new interface named after its key, and an array becomes a list of the type of its first item. The root object becomes the interface you named, and the nested interfaces are listed before it so you can read the whole shape from top to bottom.

## Worked example

Press Try an example. The input is this JSON:

```
{"name":"Ana","age":30,"address":{"city":"Lahore","zip":"54000"}}
```

The result is these interfaces:

```
interface Address {
  city: string;
  zip: string;
}

interface Root {
  name: string;
  age: number;
  address: Address;
}
```

## What the result means

The result is TypeScript code you can paste into a .ts file. The Root interface describes your top level data, and the Address interface describes the nested address object. The address field in Root points to Address, so TypeScript knows the full shape. If a field shows the type any, it means the sample value was null or an empty array, so give a real example value and convert again.
