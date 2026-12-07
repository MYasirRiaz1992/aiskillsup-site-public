---
id: TLS-0160
title: Keyboard Key Codes Finder
slug: keyboard-key-codes-finder
description: "Press any key to see its name, its code and its key code number. The key press is read in your browser only and is never sent anywhere."
category: web-development-tools
subcategory: ""
topics: [keyboard, key codes, keys, web, reference]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: keyboard-key-codes-finder
faq:
  - q: "What is the key name?"
    a: "It is the name of the key you pressed, like Enter, a, or ArrowUp. For the space bar it shows Space, so it is easy to read."
  - q: "What is the code?"
    a: "It is the code that says where the key sits on the keyboard, like KeyA for the A key or Enter for the Enter key. It stays the same even if your keyboard layout changes."
  - q: "What is the key code number?"
    a: "It is the old number for the key, like 13 for Enter and 27 for Escape. Many old scripts still use these numbers, so this tool shows them too."
  - q: "What if I cannot use a keyboard?"
    a: "Press the Focus the key area button to put the focus in the key area, then use any switch or on screen keyboard you have. The Try an example button also shows a sample key without a keyboard."
  - q: "Does the tool send my key presses anywhere?"
    a: "No. It reads the key press in the browser and never sends it anywhere. Your key presses stay on your own device."
---

When you write code that reacts to a key press, you need to know the name, the code and the number for that key. The Enter key, the arrow keys and the letters all have their own values, and they are easy to mix up. This tool shows all three at once: press a key and it shows the key name, the code and the key code number, right in your browser.

## Try next

- {{link:TLS-0094}}
- {{link:TLS-0096}}

## How to use

Click in the key area, or press the Focus the key area button to put the focus there, then press any key on your keyboard. The tool shows the key name, the code and the key code number below the area, and a large display of the key with bars for its values. The Focus the key area button is there for users who cannot use a keyboard in the usual way, so they can still reach the key area and use an on screen keyboard. Press Try an example to see the Enter key without pressing anything. Press Copy result to copy the key details as plain text, or Download result to save them as a text file. Press Clear to start again. The tool reads the key press in the browser and never sends it anywhere.

## The logic

When a key is pressed in the key area, the browser gives the tool three values: the key name, the code for the physical key, and the key code number. The tool reads those three values and shows them as they are. The space bar shows the name Space instead of a blank space, so it is easy to read. The visual shows the key in large text and two bars: one for the key code number out of 255, and one for the length of the key name. The Tab key is not stopped by the tool, so you can still move away from the key area with Tab.

## Worked example

Press the Try an example button. The tool shows the Enter key: the key name is Enter, the code is Enter, and the key code number is 13. The large display shows Enter, and the bar for the key code number shows 13. Press a real key next, like the letter a, and the tool shows the key name a, the code KeyA, and the key code number 65.

## What the result means

The key name tells you which key was pressed, the code tells you where the key sits on the keyboard, and the key code number is the old number many scripts still use. Use the code in new code, because it does not change with the keyboard layout, and use the key code number only when old code asks for it. If the code is empty, the key has no set code in your browser, and the key name is the value to use.
