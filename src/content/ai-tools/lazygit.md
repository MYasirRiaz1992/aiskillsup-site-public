---
id: AIT-2340
title: Lazygit
slug: lazygit
description: "Lazygit is a free open source terminal UI for git. Stage lines, rebase, cherry-pick and undo from the keyboard on macOS, Linux and Windows."
category: ai-coding-tools
subcategory: Git Clients
topics: [git, terminal, version-control, open-source, developer-tools]
entities: [lazygit, git, jesse-duffield, github]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
factsCheckedOn: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: Is Lazygit free?
    a: "Yes. Lazygit is free and open source under the MIT licence. There is no paid plan and no feature gate."
  - q: Is Lazygit an AI tool?
    a: "No. Lazygit has no AI at its core. It is a terminal interface that runs git commands for you and shows the result on screen."
  - q: Is Lazygit a graphical app?
    a: "No. Lazygit runs inside your terminal. It shows panels for files, branches, commits and stash, and you drive it with the keyboard."
  - q: Which systems does Lazygit run on?
    a: "Lazygit runs on macOS, Linux and Windows. The official project page lists binary releases and package options for each system."
  - q: Can Lazygit stage part of a file?
    a: "Yes. You can stage single hunks or single lines from a changed file. That makes it easy to split one messy edit into clean commits."
  - q: Can Lazygit do an interactive rebase?
    a: "Yes. You can squash, fix up, edit, drop and reorder commits with keys, then continue the rebase from a menu."
  - q: Can Lazygit undo a mistake?
    a: "Often, yes. Undo uses the git reflog, so it covers commits and branches. It cannot undo changes to the working tree or the stash."
  - q: Does Lazygit replace git?
    a: "No. Lazygit sits on top of git and runs real git commands. You still need git installed, and the same rules and risks apply."
  - q: Can I add my own commands to Lazygit?
    a: "Yes. The configuration file lets you bind keys to custom commands. Treat those commands with care, because they run with your own access."
  - q: Is Lazygit safe for beginners?
    a: "It can help beginners see what git is doing. It can also run destructive actions fast, so learn what each key does before you use it on important work."
vendor: Jesse Duffield
officialUrl: https://github.com/jesseduffield/lazygit
pricing:
  free: true
platforms: [macos, linux, windows]
alternatives: [gitkraken, github, visual-studio-code]
kind: tool
---

## Summary

Lazygit is a free open source terminal UI for git. You open it inside a repository and see your changed files, branches, commits and stash in panels on one screen. From there you stage lines, commit, rebase, cherry-pick and undo with a few keys. It runs on macOS, Linux and Windows. It is not an AI tool and it is not a graphical app. It is a fast keyboard driven way to use git without leaving the terminal.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Terminal user interface for git commands, with panels for files, branches, commits and stash |
| Vendor | Jesse Duffield, open source project |
| Price | Free, with no paid plan |
| Licence | MIT |
| AI features | None at its core |
| Platforms | macOS, Linux and Windows, inside a terminal |
| Official site | https://github.com/jesseduffield/lazygit |
| Facts checked on | 13 December 2026 |

## What is Lazygit?

Git is powerful, but many of its best features hide behind long commands. Partial staging, interactive rebase, bisect and worktrees are useful tools that many developers avoid because the syntax is easy to get wrong. Lazygit puts those actions on screen. You move between panels, read the diff of the item you selected, and press a key to act.

One side shows status, files, branches, commits and stash. The main view shows the detail for your selection, such as a file diff or a commit. Because the state of the repository stays visible, you spend less time running status and log commands to remind yourself where you are.

Lazygit does not replace git. It runs real git commands underneath, so your repository stays normal and you can drop back to the command line at any time. The same point cuts the other way. A force push, a dropped commit or a reset inside Lazygit has the same effect as typing it by hand. It makes git faster to drive. It does not make git forgiving.

Be plain about what it is not. It is not AI at its core, so it will not write code or suggest a commit message. It is not a GUI with windows and menus. It is a keyboard tool for people who work in a terminal.

## Features

1. **Stage hunks and lines.** Open a changed file, read its diff, and stage a whole file, one hunk or single lines. This is the fastest honest way to split a large edit into small commits that each tell one story.
2. **Interactive rebase.** Start a rebase from the commits panel, then squash, fix up, edit, drop or reorder commits with keys. You shape the history on screen instead of editing a todo file by hand.
3. **Cherry-pick by copy and paste.** Copy a commit from one branch, switch branches, and paste it where you need it. The copy and paste model makes a confusing command feel simple.
4. **Bisect and worktrees.** Mark good and bad commits to hunt the change that broke a build. Create worktrees so two branches can sit in two folders at once, with no stash and no half finished commit in the way.
5. **Undo and redo.** Press one key to undo the last action and another to redo it. Undo works through the git reflog, so it covers commits and branches, but not working tree changes or the stash.
6. **Custom commands.** Bind your own keys to shell commands in the configuration file. Teams use this for project scripts, test runs and release steps they repeat every day.

## Use cases

1. **Splitting a messy change.** A bug fix and a rename landed in one edit. Line staging commits the fix first and the rename second.
2. **Cleaning up before review.** Twelve small commits become four clear ones through an interactive rebase before the pull request opens.
3. **Moving one fix to a release branch.** Cherry-pick copies a single hotfix across without dragging the rest of the branch along.
4. **Finding the commit that broke a test.** Bisect walks the history, marking each step good or bad, until the faulty commit stands alone.
5. **Working on two branches at once.** Worktrees keep both branches in live folders, so switching costs no stash and no half finished commit.
6. **Reviewing AI written code.** A coding agent changed twenty files. The diff view lets you read each change and stage only the good parts.
7. **Amending an old commit.** A file that belonged in yesterday's commit goes into that commit, not into a new one.
8. **Learning git by sight.** Branches and commits move as you act, and undo covers many mistakes, so the model becomes clear fast.

## Best for

1. **Terminal based developers.** If your editor and tests already run in a terminal, Lazygit fits the same flow and keeps your hands on the keyboard.
2. **People who rebase often.** Squash, reorder and fixup actions are quick and visible, so history cleanup becomes a habit instead of a chore you put off.
3. **Reviewers of large changes.** Partial staging and clear diffs help you accept part of a change, question another part, and commit in clean pieces.
4. **Anyone who fears git mistakes.** The reflog based undo covers many common accidents, which makes it safer to try an action and learn from the result.

## How to use Lazygit

1. **Install it from the official project page.** The page lists binary releases and package options for macOS, Linux and Windows. Make sure git itself is installed first.
2. **Open a repository.** Move into a project folder that is a git repository and run the lazygit command.
3. **Read before you act.** Move through the files panel, read each diff, and check which branch you are on.
4. **Stage and commit in small pieces.** Stage a file, a hunk or single lines, then commit with a clear message.
5. **Learn the help key early.** Built in help lists the keys for your current panel. Use it before reset, drop or force actions.

## How to get the best results

1. **Commit smaller than feels natural.** Partial staging is so fast that one giant commit has little excuse. Small commits make rebase and review easier.
2. **Clean history before you share it.** Rebase your own branch before you push it. Rewriting commits other people build on causes pain.
3. **Know the limits of undo.** Undo covers commits and branches through the reflog. It cannot restore discarded working tree changes or a dropped stash.
4. **Add custom commands slowly.** One key for your test command saves time. A screen of half remembered custom keys creates new mistakes.
5. **Keep plain git skills alive.** Conflicts and broken hooks still need git knowledge. Use the tool to see more, not to understand less.

## Prompts to try

Lazygit is not a chat tool, so these are task briefs for a practice session in a test repository, or for work you ask a teammate or coding agent to prepare.

1. **Split one edit into two commits.** "Change one file in two places for two reasons. Stage the first change by lines, commit it, then stage and commit the second." Good for learning partial staging.
2. **Tidy a branch before review.** "Make five small commits on a test branch, then squash two, reword one and drop one with interactive rebase. Show the log before and after." Good for rebase confidence.
3. **Move a fix between branches.** "Commit a small fix on the main branch of a test repository, then cherry-pick only that commit onto a release branch." Good for release work practice.
4. **Hunt a broken commit.** "Add ten commits and break a simple check in the sixth. Use bisect until the broken commit is named." Good for learning bisect before you need it.

## Pros and cons

| Pros | Cons |
| --- | --- |
| Free and open source under the MIT licence, with no paid tier | Keyboard driven, so there is a real learning curve at the start |
| Partial staging by hunk and line is fast and clear | Not a GUI, which will not suit people who want windows and menus |
| Interactive rebase, cherry-pick, bisect and worktrees on one screen | No AI help with code, diffs or commit messages |
| Undo through the reflog covers many common mistakes | Undo cannot restore working tree changes or the stash |
| Runs on macOS, Linux and Windows inside any terminal | Destructive actions are one key away, so careless keys cost real work |
| Custom commands adapt it to your project scripts | Custom commands run with your access, so a bad script is your problem |

## Pricing

Lazygit is free. It is open source under the MIT licence, and there is no paid plan, no seat price and no locked feature set. Prices were checked on 13 December 2026.

| Plan | Price | What you get | Main limits |
| --- | --- | --- | --- |
| Open source release | $0 | The full terminal UI for git, including partial staging, interactive rebase, cherry-pick, bisect, worktrees, undo and custom commands | You install and update it yourself, and support comes from the project community |

The honest cost is time, not money. You will spend an hour or two learning keys before the speed arrives. Sponsorship is optional and unlocks nothing. If a site asks you to pay for Lazygit itself, go back to the official project page.

## Responsible use

Lazygit makes powerful git actions fast, and some destroy work. Reset options can clear a working tree. Dropping commits and force pushing can remove history your team needs. Read the menu before you confirm, keep important work pushed or backed up, and practise risky actions in a throwaway repository. Custom commands run with your own access, so check what a command does before you bind it to a key.

## Lazygit vs alternatives

**GitKraken** is a graphical git client with windows, menus and a visual commit graph. It suits people who prefer a mouse. Lazygit suits people who think in keys and work in a terminal. Both drive the same git underneath.

**GitHub** is mainly where repositories live online, with pull requests, issues and review in the browser. It is not a local git client in the same sense. Many developers use both. Lazygit handles local history work, and GitHub handles sharing and review.

**Visual Studio Code** is a code editor with source control built in. For simple staging and diffs beside your code, it may be all you need. Lazygit goes further on rebase, bisect and worktrees, and works with any editor.

### Compare at a glance

| Feature | Lazygit | GitKraken | GitHub | Visual Studio Code |
| --- | --- | --- | --- | --- |
| Main job | Terminal UI for git | Graphical git client | Hosted repositories and review | Code editor with source control |
| Price | Free, MIT licence | Check official site | Check official site | Check official site |
| Interface | Keyboard driven terminal panels | Windows and mouse | Web browser | Editor windows and panels |
| Partial staging | Hunks and single lines | Check official site | Not its main job | Check official site |
| Best for | Fast local git work in a terminal | Visual git work | Sharing and reviewing code | Editing and simple git tasks together |

Rival prices and features change often, so this page does not guess them. Check each official site before you buy.

## Watch

No video is linked here, because no current official video was verified for this page. Start with the feature list, installation steps and documentation on the official project page instead: [Lazygit official project page](https://github.com/jesseduffield/lazygit)

## Frequently asked questions

### Is Lazygit free?

Yes. Lazygit is free and open source under the MIT licence. There is no paid plan and no feature gate.

### Is Lazygit an AI tool?

No. Lazygit has no AI at its core. It is a terminal interface that runs git commands for you and shows the result on screen.

### Is Lazygit a graphical app?

No. Lazygit runs inside your terminal. It shows panels for files, branches, commits and stash, and you drive it with the keyboard.

### Which systems does Lazygit run on?

Lazygit runs on macOS, Linux and Windows. The official project page lists binary releases and package options for each system.

### Can Lazygit stage part of a file?

Yes. You can stage single hunks or single lines from a changed file. That makes it easy to split one messy edit into clean commits.

### Can Lazygit do an interactive rebase?

Yes. You can squash, fix up, edit, drop and reorder commits with keys, then continue the rebase from a menu.

### Can Lazygit undo a mistake?

Often, yes. Undo uses the git reflog, so it covers commits and branches. It cannot undo changes to the working tree or the stash.

### Does Lazygit replace git?

No. Lazygit sits on top of git and runs real git commands. You still need git installed, and the same rules and risks apply.

### Can I add my own commands to Lazygit?

Yes. The configuration file lets you bind keys to custom commands. Treat those commands with care, because they run with your own access.

### Is Lazygit safe for beginners?

It can help beginners see what git is doing. It can also run destructive actions fast, so learn what each key does before you use it on important work.

## Source

Facts checked 13 December 2026 against the official Lazygit project page. Official site: https://github.com/jesseduffield/lazygit Check that page again for the current release and installation steps for your system before you install.
