---
id: TLS-0193
title: JSON Schema Generator
slug: json-schema-generator
description: "Paste sample JSON and get a JSON Schema that describes its types, fields and required keys, ready to use for checks in your own code or forms."
category: web-development-tools
subcategory: ""
topics: [json, schema, validation, developer, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: json-schema-generator
faq:
  - q: "What is a JSON Schema?"
    a: "It is a document that describes the shape of JSON data: which fields exist, what type each field is, and which fields are required. Code can use it to check new data before accepting it."
  - q: "How does the tool work out the type of a value?"
    a: "It looks at the sample. Text becomes string, a whole number becomes integer, a number with a decimal part becomes number, true or false becomes boolean, and null becomes null."
  - q: "What does it do with lists?"
    a: "It makes an array type and works out the item type from the first item in the list. An empty list gives an array with no item type, because there is no item to learn from."
  - q: "Are all fields marked required?"
    a: "Yes. Every field in the sample is listed as required, because the schema is built from that one sample. You can edit the result and remove fields that should be optional."
  - q: "What happens if my JSON is not valid?"
    a: "The tool shows a plain message that the JSON is not valid and asks you to check for a missing comma, quote or bracket. It does not crash."
---

When you build an API or a form, you often need a schema that says what good data looks like. This tool builds one from a sample of real JSON, with the type of every field and a list of required keys.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Paste sample JSON into the box. The schema appears at once. Press Try an example to see a sample with a name, an age, a true or false flag and a list of tags. Press Copy result to copy the schema, or Download result to save it as a text file. Press Clear to empty the box. If the JSON is not valid, the tool shows a plain message that tells you to check for a missing comma, quote or bracket.

## The logic

The tool reads the sample with the built in JSON parser and stops with a plain message if it is not valid. Then it walks the sample and builds a schema for each value: text gives string, a whole number gives integer, a number with a decimal part gives number, true or false gives boolean, and null gives null. A list gives an array, with the item type taken from the first item. An object gives an object with a property for each key and a required list that holds every key in the sample. The walk repeats for nested objects, so deep data gives a deep schema.

## Worked example

Press Try an example. The sample is:

```json
{
  "name": "Aisha",
  "age": 25,
  "active": true,
  "tags": ["html"]
}
```

The schema is:

```json
{
  "type": "object",
  "properties": {
    "name": {
      "type": "string"
    },
    "age": {
      "type": "integer"
    },
    "active": {
      "type": "boolean"
    },
    "tags": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  },
  "required": ["name", "age", "active", "tags"]
}
```

The name is a string, the age is an integer because it has no decimal part, active is a boolean, and tags is an array of strings.

## What the result means

The schema is a starting point, not a final rule. It describes the sample you gave it, so if your real data has more shapes, such as a field that is sometimes a number and sometimes text, the schema will only show the shape from the sample. Check the types it picked, change any field that should be optional by removing it from the required list, and add rules like a minimum length or a pattern where you need them. The bars show how many properties the schema has, how many fields are required, and how long the schema text is.
