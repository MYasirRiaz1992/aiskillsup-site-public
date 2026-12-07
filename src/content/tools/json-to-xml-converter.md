---
id: TLS-0196
title: JSON to XML Converter
slug: json-to-xml-converter
description: "Turn JSON into clean XML with one click, with list items repeated as elements and a root name you can change, all in your browser with no upload."
category: web-development-tools
subcategory: ""
topics: [json, xml, converter, developer, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: json-to-xml-converter
faq:
  - q: "What does the JSON to XML Converter do?"
    a: "It turns JSON into XML. Each key becomes an element, each value becomes the text inside that element, and nested objects become nested elements."
  - q: "What happens to a list in the JSON?"
    a: "Each item in the list becomes its own element with the same tag name, one after the other. A list of two skills gives two skills elements."
  - q: "Can I change the root element name?"
    a: "Yes. Type a name in the root element box. The default is root. Names with spaces or odd characters are cleaned up so the XML stays valid."
  - q: "How are special characters handled?"
    a: "Characters that mean something in XML, like the less than sign and the ampersand, are escaped to their safe forms, so the output is still valid XML."
  - q: "What happens if my JSON is not valid?"
    a: "The tool shows a plain message that the JSON is not valid and asks you to check for a missing comma, quote or bracket. It does not crash."
---

Some older systems still want XML, and some feeds only accept it. This tool turns your JSON into clean, indented XML, with list items repeated as elements and a root name you can change.

## Try next

- {{link:TLS-0186}}
- {{link:TLS-0057}}

## How to use

Paste your JSON into the first box and type a root element name in the second box, or leave it as root. The XML appears at once. Press Try an example to see a sample with a name, an age and a list of skills. Press Copy result to copy the XML, or Download result to save it as an XML file. Press Clear to empty the boxes. If the JSON is not valid, the tool shows a plain message that tells you to check for a missing comma, quote or bracket.

## The logic

The tool reads the JSON with the built in JSON parser and stops with a plain message if it is not valid. Then it walks the value and writes XML: each key becomes an element with the key as its tag, each plain value becomes the text inside its element, and each nested object becomes a nested element. A list writes one element per item, all with the same tag. Keys with spaces or odd characters are cleaned to safe tag names, and the characters that mean something in XML, such as the less than sign, the greater than sign, the ampersand and quotes, are escaped to their safe forms. The output is indented with two spaces per level so it is easy to read.

## Worked example

Press Try an example. The sample JSON is:

```json
{
  "name": "Aisha",
  "age": 25,
  "skills": ["html", "css"]
}
```

The XML is:

```xml
<root>
  <name>Aisha</name>
  <age>25</age>
  <skills>html</skills>
  <skills>css</skills>
</root>
```

The name and age are single elements, and the two skills are two separate skills elements, one per item in the list.

## What the result means

The XML holds the same data as the JSON, only in element form. The root element wraps everything, and each field is an element inside it. A list shows up as repeated elements with the same tag, which is the normal way XML holds a list. The bars show how many elements the XML has, how many lines it runs to, and how long the text is. If a tag name looks different from your key, it was cleaned to a safe XML name, and you can rename the key in the JSON and run it again.
