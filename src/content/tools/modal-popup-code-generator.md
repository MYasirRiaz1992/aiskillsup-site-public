---
id: TLS-0135
title: Modal Popup Code Generator
slug: modal-popup-code-generator
description: Build a modal popup from a title and body text, see a live preview, then copy or download the HTML and CSS code for your site.
category: web-development-tools
subcategory: ""
topics: [modal, popup, html, css, javascript, code generator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: modal-popup-code-generator
faq:
  - q: "What is a modal popup?"
    a: "A modal popup is a box that opens on top of the page and dims the rest of the screen. It is used for offers, sign up forms and short messages that need attention."
  - q: "How does the popup open and close?"
    a: "The code has an open button and a close button. Clicking the open button adds a class that shows the popup, and clicking the close button takes it away again."
  - q: "What is in the code I copy?"
    a: "The code has three parts. The HTML for the open button and the popup box, a short script that opens and closes it, and the CSS that styles it."
  - q: "Can I change the button colour?"
    a: "Yes. Pick an accent colour and both the open button and the close button use it. The preview updates at once, so you see the result before you copy the code."
  - q: "Does the tool save or send my text?"
    a: "No. The code is built in your browser only, and your title and body text never leave your device."
---

A modal popup is a small box that opens on top of a page to share an offer, ask visitors to join a list, or show a short message. It dims the rest of the page so the message gets full attention, and a close button lets visitors carry on. Writing the HTML, CSS and script for a popup by hand is easy to get wrong, because the box must stay hidden until it is opened. This tool builds the full code from a title and body text, shows a live preview you can open and close, and lets you copy or download the result.

## Try next

- {{link:TLS-0116}}
- {{link:TLS-0111}}

## How to use

Type the popup title, the body text and the label for the open button. Pick an accent colour for the buttons. The preview below updates as you type. Press the open button in the preview to see the popup, and press Close to hide it again. The code box holds the full HTML, script and CSS. Press Copy result to copy it, or Download result to save it as a text file. Press Try an example to load a sample discount offer. Press Clear to go back to the starting popup. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The HTML has an open button and a popup box that holds the title, the body text and a close button. The CSS hides the popup box by default and shows it as a centred box on a dimmed background only when it has the open class. The script listens for clicks. When the open button is clicked, it adds the open class to the popup. When the close button is clicked, it takes the open class away, so the popup hides again. The accent colour you pick is used for both buttons. If a field is empty, the tool uses a plain starting value so the code is never broken.

## Worked example

Type the title Get 20 percent off and the body text Join our mailing list today and we will send you a 20 percent discount code for your first order. Set the open button label to Show the offer and pick purple #7c3aed as the accent colour. The title is 18 characters long and the body is 97 characters long, and the tool builds 58 lines of code in total. Open the preview popup and the box shows the title, the body text and a Close button on a dimmed background. The CSS that shows the popup looks like this:

```css
.modal.open {
  display: flex;
}
```

## What the result means

The code box holds everything you need to add a popup to a page: the HTML for the button and the box, the script that opens and closes it, and the CSS that styles it. Paste all three parts into your page in the same order. The bars below the code show the length of your title and body text and the total lines of code, so you can see at a glance how big the result is. If the body text gets long, keep it short enough to fit on a phone screen, because the popup box has a limited width.
