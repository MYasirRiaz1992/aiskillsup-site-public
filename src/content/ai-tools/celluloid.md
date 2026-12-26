---
id: AIT-2288
title: Celluloid
slug: celluloid
description: "Celluloid is a free open source GTK media player for Linux that gives mpv a simple desktop interface with playlists, keybindings and Wayland support."
category: ai-video-tools
subcategory: Media Player Software
topics: [media-player, video-playback, linux]
entities: [celluloid, mpv, gtk]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Celluloid free?"
    a: "Yes. Celluloid is free software under the GNU General Public License version 3 or later. The project offers stable releases through Flathub and Snapcraft with no paid plan listed."
  - q: "What does Celluloid do?"
    a: "Celluloid plays media on Linux through a simple GTK interface. It uses mpv through libmpv, so mpv handles playback while Celluloid provides the window, menus and playlist."
  - q: "Is Celluloid an AI video tool?"
    a: "No. Celluloid is not an AI generator, editor or chatbot. It is media playback software, and the project even states that AI generated code is not accepted in its contributions."
  - q: "Which system does Celluloid need?"
    a: "Celluloid is made for Linux desktop systems. Current source builds list GTK 4.16 or newer, libadwaita 1.8.0 or newer and mpv 0.32 or newer among the dependencies."
  - q: "What is mpv in Celluloid?"
    a: "mpv is the playback engine. Celluloid talks to it through the client API in libmpv, which gives the GTK interface access to mpv playback capabilities and configuration options."
  - q: "How do I install Celluloid?"
    a: "Use your Linux distribution package if one is offered, or install the stable Flatpak from Flathub or the stable Snap from Snapcraft. The official project page links to the project resources."
  - q: "Can Celluloid use mpv configuration files?"
    a: "Yes. Celluloid can use mpv configuration files as they are. You point it to an mpv.conf file in Preferences, and keybindings can come from an mpv input.conf file."
  - q: "Does Celluloid work on Wayland?"
    a: "Yes. The official site says Celluloid is fully functional on Wayland. It also supports the MPRIS D-Bus interface for desktop media controls."
  - q: "Can Celluloid play playlists?"
    a: "Yes. You can add, remove and rearrange playlist entries with drag and drop. Playlist files and online playlists are expanded into individual items when loaded."
  - q: "Can I add scripts to Celluloid?"
    a: "Yes. Celluloid can use most mpv user scripts as they are. You add them from the Plugins tab in Preferences, and you may need to fix keybindings that clash with Celluloid."
vendor: Celluloid project
officialUrl: https://celluloid-player.github.io/
pricing:
  free: true
  currency: USD
platforms: [linux]
factsCheckedOn: 2026-12-13
alternatives: [vlc, mpv, kodi]
kind: tool
---

## Summary

Celluloid is a free and open source media player for Linux. Formerly called GNOME MPV, it is a simple GTK frontend for mpv. The aim, in the words of the official site, is to be easy to use while keeping a high level of configurability. mpv does the playback work through libmpv, and Celluloid provides the window, menus, playlist and preferences that make that power approachable on a desktop.

Celluloid is not an AI tool in any core sense. It does not generate or edit video. It plays media you open, so you can watch, check or present finished media on Linux.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Plays media on Linux through a GTK interface for mpv |
| Vendor | Celluloid project |
| Price | Free and open source, no paid plan listed |
| Licence | GNU General Public License version 3 or later |
| Playback engine | mpv, through the libmpv client API |
| Install routes | Distribution packages, Flathub Flatpak, Snapcraft Snap, source build |
| Desktop support | GTK desktop, fully functional on Wayland, MPRIS support |
| Platforms | Linux |
| Official site | https://celluloid-player.github.io/ |
| Facts checked on | 13 December 2026 |

## What is Celluloid?

Celluloid is a desktop front end for mpv. mpv is a capable playback engine with deep configuration, but many people prefer a normal window with menus, a file chooser and a visible playlist. Celluloid supplies that layer through the libmpv client API, so playback comes from mpv while daily controls feel like a regular GTK app.

The official site lists four headline features. Celluloid can use mpv configuration files as they are, with keybindings from an mpv input file. Playlist entries can be added, removed or rearranged with drag and drop. It implements the MPRIS D-Bus interface for desktop media controls, and it is fully functional on Wayland.

Configuration is where Celluloid earns its place for technical users. A preferences dialog covers common options. mpv options can come from an mpv.conf file enabled in Preferences or from an Extra MPV Options box. Most mpv user scripts work as they are, added from the Plugins tab. If a script keybinding clashes with Celluloid, you resolve it in input.conf.

The limits are honest. Celluloid is for Linux only. Current source builds need GTK 4.16 or newer, libadwaita 1.8.0 or newer and mpv 0.32 or newer, so old distributions may only offer older builds. It is a player, not a media server or television style media centre.

## Features

1. **mpv playback through libmpv.** Celluloid connects to mpv through the libmpv client API, giving a simple GTK window access to mpv playback without terminal commands.
2. **mpv configuration files.** Celluloid can use mpv configuration files as they are. Point Preferences at an mpv.conf file, and set keybindings with an input.conf file.
3. **Drag and drop playlist.** Entries can be added, removed or rearranged with drag and drop. The playlist opens from the menu or with F9, and playlist files expand into items.
4. **MPRIS desktop integration.** Celluloid implements the MPRIS D-Bus interface, so compatible desktop environments can show and control playback.
5. **Wayland support.** The official site says Celluloid is fully functional on Wayland, suiting current Linux desktops.
6. **Preferences, scripts and keybindings.** Preferences cover common settings, extra mpv options can be typed in, and most mpv user scripts can be added from the Plugins tab.

## Use cases

1. **Watching video files on Linux.** Open a film, lecture or export in a clean GTK window with a playlist and desktop media controls.
2. **Checking a finished export.** Play a final edit before sharing it, confirming picture and sound.
3. **Studying recorded lessons.** Work through lesson recordings in playlist order without reopening files one by one.
4. **Presenting a clip.** Open a clip by drag and drop or file chooser, then control playback with familiar keys.
5. **Reviewing many short clips.** Line up clips in the playlist, rearrange them and remove items as the review moves on.
6. **Opening a stream or online playlist.** Use the Open Location dialog. Online playlists expand into individual items when loaded.
7. **Using an existing mpv setup.** Point Celluloid at your mpv.conf and input.conf files and keep the same options and keybindings.
8. **Adding mpv scripts.** Install user scripts from the Plugins tab to extend playback, then fix any keybinding clash.

## Best for

1. **Linux users who want mpv with a window.** Celluloid gives mpv playback a normal GTK interface with menus, a file chooser and a playlist, without terminal commands for everyday viewing.
2. **GNOME and GTK desktop users.** The interface, preferences dialog and MPRIS support fit GTK desktops, and Wayland support suits current sessions.
3. **People with mpv configuration already written.** Existing mpv.conf files, input.conf keybindings and most user scripts carry over, so prior tuning is not wasted.
4. **Viewers who work through playlists.** Drag and drop ordering, quick removal and automatic expansion of playlist files suit lessons, reviews and clip collections.

## How to use Celluloid

1. **Choose an install route.** Check whether your Linux distribution packages Celluloid. If not, use the stable Flatpak from Flathub or the stable Snap from Snapcraft, as listed by the project.
2. **Install the player.** For Flatpak, add the Flathub remote if needed and install io.github.celluloid_player.Celluloid. For Snap, run the install command the project lists, or use your distribution package manager.
3. **Open a media file.** Drag a file onto Celluloid, use the Open menu item and file chooser, type a location in Open Location, or pass files as command line arguments.
4. **Build a playlist.** Press F9 or use the Playlist menu item to show the playlist. Drag files onto it to add them, drag entries to reorder them and press Delete to remove a selected item.
5. **Tune the setup.** Open Preferences to set common options, enable an mpv.conf file, add extra mpv options, set a keybindings file or add user scripts from the Plugins tab.

## How to get the best results

1. **Install a stable release first.** Distribution packages, the Flathub Flatpak and the Snapcraft Snap are the stable routes the project lists.
2. **Check library versions on old systems.** Current builds need recent GTK, libadwaita and mpv. On an older distribution, expect an older build or use the Flatpak.
3. **Reuse mpv files with care.** Enable an existing mpv.conf in Preferences, test with a familiar file and adjust one option at a time.
4. **Resolve script keybinding clashes.** Define the binding you want in input.conf so playback keys stay predictable.
5. **Keep the playlist tidy.** Drop files onto the playlist to add them. Dropping onto the video area replaces the playlist content.

## Prompts to try

Celluloid has no chat box and does not take AI prompts. These four example workflows show practical ways to use it. Replace the bracketed parts with your own files and needs.

1. **Review an export.** Open [final video file], play it from start to finish and note any picture or sound problem before you share the file.
2. **Study a lesson set.** Add [lesson recordings] to the playlist in order, watch one lesson and write one sentence of notes before moving to the next item.
3. **Prepare a presentation clip.** Open [clip file], check it plays from the start, then keep Celluloid ready with the playlist hidden until the moment you need it.
4. **Test a configuration change.** Enable [mpv.conf file] in Preferences, reopen [familiar video file] and confirm the change does what you expected before you rely on it.

## Pros and cons

**Pros:** Celluloid is free and open source under the GNU General Public License version 3 or later, with no paid plan listed. It pairs mpv playback with a simple GTK interface, drag and drop playlists, MPRIS desktop controls and full Wayland support. Existing mpv configuration files, keybindings and most user scripts carry over. Stable releases are available through distribution packages, Flathub and Snapcraft.

**Cons:** Celluloid is for Linux only, so it does not cover Windows, macOS or mobile viewing. Current builds need recent GTK, libadwaita and mpv libraries, which older distributions may not provide. It is not an AI video generator, editor or media server. Script keybindings can clash with built in bindings until you resolve them in input.conf.

## Pricing

Celluloid is free. The project describes it as free software under the GNU General Public License version 3 or later, and stable releases are hosted on Flathub and Snapcraft with no purchase step. There is no paid tier or feature unlock in the facts checked for this page. Indirect costs are only disk space, updates and, for a source build, your time.

| Option | Price | What you get |
| --- | --- | --- |
| Distribution package | Free | Celluloid packaged for your Linux distribution |
| Flathub Flatpak | Free | Stable release, sandboxed, across distributions |
| Snapcraft Snap | Free | Stable release through Snap |
| Source build | Free | Build and install from source with Meson and Ninja |

Prices checked on 13 December 2026. Check the official site before you install, because packaging and dependency versions can change.

## Responsible use

Use Celluloid to play media you have the right to watch or share. A player does not grant rights to copy or publish films, music or course material. Follow the licence and your organisation rules when presenting clips to a group.

Take care with scripts and configuration you download. User scripts run inside your player setup, so only add scripts you understand and trust, and review mpv options copied from forums before enabling them. Keep Celluloid, mpv and your Linux system updated through your chosen install route.

## Celluloid vs alternatives

**VLC** is the broad cross platform player many people already know. It suits viewers who move between Linux, Windows and macOS and want one familiar player everywhere. Celluloid suits Linux users who want mpv playback in a GTK window. Check official site for VLC pricing and platforms.

**mpv** is the engine underneath Celluloid, used directly. It suits technical users who are happy with its own controls, configuration files and scripting. Celluloid adds menus, a file chooser, preferences and a visible playlist around the same core. Check official site for mpv pricing and platforms.

**Kodi** is a media centre built around a library interface for a big screen. It suits a television or dedicated media setup. Celluloid is a focused desktop player for opening and watching files. Check official site for Kodi pricing and platforms.

### Compare at a glance

| Feature | Celluloid | VLC | mpv | Kodi |
| --- | --- | --- | --- | --- |
| Main job | GTK player for mpv on Linux | Cross platform media player | Playback engine and player | Media centre |
| Best for | mpv playback with a desktop window | One player across systems | Technical users and scripting | Library viewing on a big screen |
| Price | Free and open source | Check official site | Check official site | Check official site |
| Playlists | Drag and drop playlist | Check official site | Check official site | Check official site |
| AI video generation | No | No | No | No |

Check official site for rival prices, platform support and plan limits before you choose. The right pick depends on whether you need a Linux desktop player, a cross platform player, the raw engine or a media centre.

## Watch: Celluloid in action

The official site shows the Celluloid overview and its headline features, including configuration files, the drag and drop playlist, MPRIS support and Wayland support. Start there before installing, then use the project resources to confirm the install route that fits your distribution.

[Visit the official Celluloid site](https://celluloid-player.github.io/)

## Frequently asked questions

### Is Celluloid free?

Yes. Celluloid is free software under the GNU General Public License version 3 or later. The project offers stable releases through Flathub and Snapcraft with no paid plan listed.

### What does Celluloid do?

Celluloid plays media on Linux through a simple GTK interface. It uses mpv through libmpv, so mpv handles playback while Celluloid provides the window, menus and playlist.

### Is Celluloid an AI video tool?

No. Celluloid is not an AI generator, editor or chatbot. It is media playback software, and the project even states that AI generated code is not accepted in its contributions.

### Which system does Celluloid need?

Celluloid is made for Linux desktop systems. Current source builds list GTK 4.16 or newer, libadwaita 1.8.0 or newer and mpv 0.32 or newer among the dependencies.

### What is mpv in Celluloid?

mpv is the playback engine. Celluloid talks to it through the client API in libmpv, which gives the GTK interface access to mpv playback capabilities and configuration options.

### How do I install Celluloid?

Use your Linux distribution package if one is offered, or install the stable Flatpak from Flathub or the stable Snap from Snapcraft. The official project page links to the project resources.

### Can Celluloid use mpv configuration files?

Yes. Celluloid can use mpv configuration files as they are. You point it to an mpv.conf file in Preferences, and keybindings can come from an mpv input.conf file.

### Does Celluloid work on Wayland?

Yes. The official site says Celluloid is fully functional on Wayland. It also supports the MPRIS D-Bus interface for desktop media controls.

### Can Celluloid play playlists?

Yes. You can add, remove and rearrange playlist entries with drag and drop. Playlist files and online playlists are expanded into individual items when loaded.

### Can I add scripts to Celluloid?

Yes. Celluloid can use most mpv user scripts as they are. You add them from the Plugins tab in Preferences, and you may need to fix keybindings that clash with Celluloid.

## Source

Facts, features, install routes and licence checked on 13 December 2026 against the official Celluloid site and project readme: https://celluloid-player.github.io/
