---
id: AIT-2156
title: Pandoc
slug: pandoc
description: "Pandoc is a free open source command line tool that converts documents between Markdown, Word, HTML, LaTeX, EPUB and many other formats."
category: ai-writing-tools
subcategory: Document Conversion Tools
topics: [document conversion, markdown, writing, publishing]
entities: [pandoc]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Pandoc free?"
    a: "Yes. Pandoc is free and open source software. There is no paid plan and no account to create. You download it and use it on your own computer."
  - q: "Is Pandoc an AI tool?"
    a: "No. Pandoc does not use AI and it does not write text for you. It converts a document you already have from one file format to another format."
  - q: "Does Pandoc have a graphical interface?"
    a: "No. Pandoc has no graphical interface of its own. You run it by typing commands in a terminal, although other apps can call it in the background."
  - q: "Which formats can Pandoc convert?"
    a: "Pandoc works with many formats, including Markdown, HTML, LaTeX, Microsoft Word docx, EPUB, Typst, wiki formats and slide formats. Check the official site for the full current list."
  - q: "Can Pandoc make PDF files?"
    a: "Yes, but PDF output needs an extra tool called a PDF engine. A common choice is a LaTeX system such as MiKTeX, BasicTeX or TeX Live. Other PDF engines can also be used."
  - q: "How do I install Pandoc?"
    a: "Use the installer for Windows or macOS from the official site, a Linux package, or a package manager such as Homebrew, MacPorts, Chocolatey, winget or Conda Forge. Docker images are also available."
  - q: "Can Pandoc handle citations and references?"
    a: "Yes. Pandoc supports citations with CSL styles and bibliography files such as BibTeX, so academic writers can format references in the style a journal or university asks for."
  - q: "Will my document look exactly the same after conversion?"
    a: "Not always. Pandoc keeps the structure and meaning of a document well, but complex layout can change or be lost. Always open the output and check it before you share it."
  - q: "What are templates and filters in Pandoc?"
    a: "Templates control how the output document is built, and filters change the document during conversion. Lua filters are a common way to add custom steps to a conversion."
  - q: "Why does my Pandoc version seem old?"
    a: "Some package managers carry an older version than the official release. Check your version, and use the official installer if you need the newest features or fixes."
vendor: Pandoc project
officialUrl: https://pandoc.org
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-13
alternatives: [overleaf, scrivener, ulysses]
kind: tool
---

## Summary

Pandoc is a free and open source command line tool that converts documents from one format to another. You write in a simple format such as Markdown, then turn that same file into a Word document, a web page, an EPUB ebook, slides or a PDF. It has no graphical interface, so you run it by typing commands in a terminal. Pandoc is not an AI tool and it does not write for you. Its strength is faithful conversion, with support for citations, templates and filters for people who publish the same content in more than one place.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Converts documents between many file formats |
| Vendor | Pandoc project |
| Price | Free and open source, with no paid plan |
| Interface | Command line only, with no graphical interface |
| Platforms | Windows, macOS and Linux |
| PDF output | Needs an extra PDF engine, often a LaTeX system |
| Official site | https://pandoc.org |
| Facts checked on | 13 December 2026 |

## What is Pandoc?

Pandoc is a document converter that runs on your own computer. You give it a file in one format and tell it which format you want out. Pandoc reads the document, understands its structure, and writes a new file in the target format. Headings stay headings, lists stay lists, links stay links, and tables, footnotes, images and citations are carried across where the target format supports them.

The formats cover most of what writers and researchers use. Pandoc works with Markdown, HTML, LaTeX, Microsoft Word docx files, EPUB ebooks, Typst, several wiki formats and slide formats, among many others. That range is why people call it a universal document converter. One source file can become a web page for readers, a Word file for an editor, and a PDF for print, without copying and pasting between apps.

Pandoc is honest about what it is. It does not generate text, summarise documents or fix your writing. It does one job, conversion, and it does that job in a way you can repeat and automate. Because it runs from the command line, you can convert one file by hand or convert a whole folder with a script, and you get the same result every time.

The trade off is the learning curve. There are no buttons to click. You type a command, and small mistakes in that command give you an error message instead of a document. Most people learn the few commands they need in an afternoon, but the first hour can feel slow if you have never used a terminal.

## Features

1. **Many input and output formats.** Convert between Markdown, HTML, LaTeX, Word docx, EPUB, Typst, wiki formats, slide formats and many more, all from one tool.
2. **Citations and bibliographies.** Use CSL citation styles with bibliography files such as BibTeX, so references are formatted to match a journal, university or publisher style.
3. **Templates.** Control the shape of the output document with a template, so every report, letter or article you produce follows the same structure and styling.
4. **Filters, including Lua filters.** Change the document during conversion with a filter, for example to add a table of contents, adjust headings or insert standard text.
5. **Standalone documents and slides.** Produce complete documents with headers and metadata, or turn a structured text file into a slide deck in a supported slide format.
6. **Automation friendly.** Run Pandoc inside scripts and build systems, so a website, book or set of course notes can be rebuilt from source files with one command.

## Use cases

1. **One source, many outputs.** A researcher writes a paper in Markdown and produces a PDF for submission, a Word file for a co author and HTML for a personal website.
2. **Academic writing with references.** A student keeps references in a BibTeX file and lets Pandoc format citations and the bibliography in the required CSL style.
3. **Ebook publishing.** An author turns a manuscript into an EPUB for ebook readers and a PDF for print from the same source files.
4. **Course notes and documentation.** A teacher writes notes once and publishes them as web pages for students and as a printable handout for class.
5. **Moving content between systems.** A team converts wiki pages or HTML articles into Word documents that managers can review and comment on.
6. **Slide decks from notes.** A speaker writes an outline in Markdown and converts it into slides, then edits the text instead of dragging boxes around.
7. **Reports that repeat every month.** An analyst scripts a monthly report so the same command rebuilds the document with fresh data and the same layout.
8. **Cleaning up manuscripts.** An editor converts a messy Word file into Markdown, fixes the structure in plain text, then converts it back into a tidy document.

## Best for

1. **Researchers and students.** Citations, bibliographies, footnotes and LaTeX support make Pandoc a strong fit for academic writing and theses.
2. **Writers who publish in more than one format.** If the same work must appear as a web page, an ebook and a printable file, one source file saves hours of copying.
3. **Technical writers and developers.** Plain text source files work well with version control, and conversions can run automatically as part of a build.
4. **Anyone who values free and open tools.** Pandoc costs nothing, needs no account, works offline and keeps your documents on your own computer.

## How to use Pandoc

1. **Install Pandoc.** Download the installer for Windows or macOS from the official installing page, use a Linux package, or install through Homebrew, MacPorts, Chocolatey, winget or Conda Forge. Docker images named pandoc/core and pandoc/latex are also available if you prefer containers.
2. **Check the install.** Open a terminal and run the version command to confirm Pandoc is ready and to see which version you have. If the command is not found, the install folder may not be on your system path yet.
3. **Prepare a simple source file.** Start with a short Markdown file that has a heading, a paragraph and a list. Simple structure converts cleanly and makes problems easy to spot while you learn.
4. **Run your first conversion.** Tell Pandoc the input file and the output file, and let the file endings guide the formats. Convert your test file to HTML first, then open the result in a browser to see what happened.
5. **Add options step by step.** Once the basic command works, add one option at a time, such as a standalone document, a table of contents, a template or citation processing. Check the output after each change so you know which option caused any problem.

## How to get the best results

1. **Write clean structure.** Use real headings, lists and links in your source file instead of faking them with bold text and blank lines. Pandoc converts structure, so clean structure gives clean output in every format.
2. **Keep one source of truth.** Edit only the source file and regenerate the other formats. If you fix a typo in the Word copy by hand, that fix will vanish the next time you convert.
3. **Check the output every time.** Conversion can lose complex layout, move images or change table widths. Open the result and read it before you send it to anyone, every time.
4. **Use a reference document or template for Word and PDF.** A prepared template carries your fonts, spacing and heading styles into the output, so documents look like yours instead of looking like defaults.
5. **Mind your install.** Package manager versions can be older than the official release, and having more than one install can cause confusion about which copy is running. Check the version, and remove old copies you no longer use.

## Prompts to try

Pandoc takes commands, not prompts. These four commands are ready to adapt. Replace the file names with your own.

1. **Markdown to HTML.** `pandoc notes.md -o notes.html` creates a web page from a Markdown file. Good for a first test and for simple publishing.
2. **Markdown to Word.** `pandoc report.md -o report.docx` creates a Word document an editor or manager can open and comment on.
3. **Markdown to EPUB.** `pandoc book.md -o book.epub` builds an ebook from a manuscript, ready to read on an ebook reader or tablet.
4. **Markdown to PDF.** `pandoc paper.md -o paper.pdf` builds a PDF, and it needs a PDF engine installed, such as a LaTeX system like MiKTeX, BasicTeX or TeX Live.

## Pros and cons

**Pros:** Pandoc is free and open source with no account and no limits on use. It covers many formats in one tool, handles citations and bibliographies well, and fits scripts and automated builds. Your files stay on your computer, and plain text sources are easy to back up and track over time.

**Cons:** There is no graphical interface, so the terminal learning curve is real for beginners. Conversion can lose complex layout, especially with heavily formatted Word files, so output always needs checking. PDF output needs an extra engine, and a full LaTeX install is large. Static binaries cannot use Lua filters that rely on C Lua modules, so some advanced filters need a different install. Package manager versions may be outdated, and multiple installs on one machine cause confusion about which version is actually running.

## Pricing

Pandoc is free. It is open source software with no paid plan, no subscription and no account. You download it, install it and use it as much as you like, including for commercial work, under its open source licence.

| Plan | Price | What you get |
| --- | --- | --- |
| Pandoc | Free | The full converter for Windows, macOS and Linux, with every format, template and filter feature included |

The only costs to plan for are your time and, for PDF output, the disk space for a PDF engine such as a LaTeX system. Prices checked on the official site on 13 December 2026.

## Responsible use

Pandoc runs locally and does not send your documents anywhere, which makes it a safe choice for private or sensitive material. Keep that advantage by downloading it only from the official site or a trusted package manager, so you know the software is genuine.

Conversion is not proofreading. A converted document can drop a footnote, break a table or change a reference without any warning, so read the output before you submit, publish or sign anything based on it. If you convert work by other people, respect their rights in that work, and credit sources as you would in any other format.

## Pandoc vs alternatives

**Overleaf** is an online LaTeX editor. It is better if you want to write LaTeX in a browser with live preview and easy sharing with co authors. Pandoc is better when your source is Markdown or another format and you need several outputs, not only a LaTeX PDF. Check official site for current Overleaf pricing.

**Scrivener** is a writing app built for long projects such as novels and theses. It is better for planning, organising and drafting a large manuscript in one place. Pandoc is better at the final step, turning a finished text into many formats with citations and templates. Check official site for current Scrivener pricing.

**Ulysses** is a writing app for Apple devices with a calm editor and publishing options. It is better for drafting and organising everyday writing on a Mac, iPhone or iPad. Pandoc is better when you need formats and automation that a writing app does not offer, on any platform. Check official site for current Ulysses pricing.

### Compare at a glance

| Feature | Pandoc | Overleaf | Scrivener | Ulysses |
| --- | --- | --- | --- | --- |
| Main job | Document conversion | Online LaTeX editing | Long form writing | Writing and publishing |
| Price | Free | Check official site | Check official site | Check official site |
| Interface | Command line | Web browser | Desktop app | Apple apps |
| Platforms | Windows, macOS, Linux | Web | Check official site | Check official site |
| Best for | Many formats from one source | Shared LaTeX papers | Books and theses | Drafting on Apple devices |

Rival prices change, so check the official site for each product before you pay. Pandoc pricing checked 13 December 2026.

## Watch: Pandoc in action

No video is embedded on this page. For official guidance, start with the getting started page and the installing page on the Pandoc website: https://pandoc.org

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering price, whether Pandoc is an AI tool, the lack of a graphical interface, supported formats, PDF engines, installation, citations, layout loss, templates and filters, and old package versions.

## Source

Facts checked 13 December 2026 against the official Pandoc website, including the installing page at https://pandoc.org/installing.html and the getting started guidance at https://pandoc.org. Re check the official site before relying on install steps, because package versions and instructions change over time.
