---
id: AIT-0480
title: Stockfish
slug: stockfish
description: Stockfish is the strongest free open-source chess engine. It analyses positions, finds the best moves and powers Lichess and Chess.com, free forever.
category: ai-lifestyle-tools
subcategory: Gaming
kind: tool
vendor: Stockfish
officialUrl: https://stockfishchess.org
pricing:
  free: true
platforms: [web, windows, macos, linux, ios, android]
alternatives: [ai-dungeon, ludo-ai, chatgpt]
factsCheckedOn: 2026-12-06
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Stockfish free?
    a: Yes, completely free. Stockfish is open source under the GPLv3 licence, with no paid plan, no account and no limits.
  - q: Is Stockfish a chatbot?
    a: No. Stockfish is a chess engine, not a chatbot. It analyses chess positions and finds the best moves using search and a neural network. It does not hold conversations.
  - q: What is the latest version of Stockfish?
    a: Stockfish 19, released 5 September 2026. Stockfish 18 came out 31 January 2026 and Stockfish 17.1 on 30 March 2025.
  - q: How strong is Stockfish?
    a: It is one of the strongest chess engines in the world, a winner of the Top Chess Engine Championship and the Chess.com Computer Chess Championship, and it powers analysis on Lichess and Chess.com.
  - q: How do I use Stockfish?
    a: Download it from stockfishchess.org and load it into a chess app such as En Croissant, Arena or Nibbler, or use it built into Lichess or Chess.com analysis boards. It talks to apps through the UCI protocol.
  - q: Does Stockfish have a board to play on?
    a: No. Stockfish itself is a command line program with no board and no buttons. You need a chess app or website to show the board and send it positions.
  - q: Can Stockfish help me improve at chess?
    a: Yes. Analyse your games after you play them, find your biggest mistakes, check your openings and test endgames. Always guess the answer yourself first, then check the engine.
  - q: Can I use Stockfish during a rated game?
    a: No. Using an engine during a game is cheating, and chess sites will ban accounts that do it. Use Stockfish for analysis and learning only.
  - q: What is NNUE in Stockfish?
    a: NNUE stands for Efficiently Updatable Neural Network. It is the neural network that scores positions, trained on billions of chess positions, and it works with the alpha-beta search.
  - q: Which platforms does Stockfish run on?
    a: Windows, macOS, Linux, Android and iOS. It also runs in the browser through sites such as Lichess and Chess.com, and through WebAssembly builds.
---

## Summary

Stockfish is the strongest free open-source chess engine in the world. It analyses chess positions, finds the best moves and powers the analysis boards on Lichess and Chess.com. It is free forever, with no paid plan and no account. Stockfish is a chess engine, not a chatbot: it calculates, it does not chat.

## Key facts

| | |
|---|---|
| What it does | Open-source chess engine that analyses positions and finds the best moves |
| Vendor | Stockfish, a community project |
| Free plan | Yes, completely free, GPLv3 open source |
| Paid plans from | None |
| Latest version | Stockfish 19, 5 September 2026 |
| Platforms | Windows, macOS, Linux, Android, iOS, web |
| Official site | https://stockfishchess.org |
| Facts checked on | 6 December 2026 |

## What is Stockfish?

Stockfish is a chess engine. You give it a position, and it tells you the best move, how good the position is, and the line of play it expects. It is one of the strongest chess engines in the world, a winner of the Top Chess Engine Championship and the Chess.com Computer Chess Championship, and it is trusted by grandmasters and leading chess platforms worldwide.

Stockfish is built by a global community of chess enthusiasts and programmers, and it is released under the GPLv3 licence, so anyone can read the code, modify it and contribute back. Every change is tested by Fishtest, a distributed testing framework powered by community computers that validates each change across millions of test games.

Under the surface, Stockfish combines two ideas. The first is a highly optimised alpha-beta search with aggressive pruning and deep tactical exploration: it looks at a tree of moves and replies, and cuts away the branches that cannot matter. The second is NNUE, an Efficiently Updatable Neural Network that scores positions, trained on billions of chess positions. The search finds the moves, the network judges the positions at the end of each branch.

Stockfish has no board and no buttons. It is a command line program that talks to chess apps through the UCI protocol, a standard language for chess engines. To use it, you load it into a chess program such as En Croissant, Arena, Cute Chess or Nibbler, or you use it built into a website such as Lichess or Chess.com. You can also type commands directly: `position startpos`, then `go depth 20`, and Stockfish answers with an evaluation such as +0.30 and a best move such as e4.

Because Stockfish is free and open, it shows up almost everywhere chess is analysed. Lichess and Chess.com both use it for their analysis boards, ChessKid uses it for young players, and ChessBase, Chessify and En Croissant build on it too. On phones, the Stockfish site points iPhone users to the SmallFish app, while Android users can run it in apps such as DroidFish. The engine is the same everywhere, which means a line you check on your phone matches the line a grandmaster checks on a computer.

> **Tip:** Play your game first without the engine, then analyse it afterwards. Look at your two or three biggest mistakes, guess the right move yourself, and only then check what Stockfish says. That is how an engine makes you better.

## Features

1. **Best move analysis.** Give Stockfish any position and it returns the best move, the evaluation and the principal variation, the line it expects both sides to play.
2. **NNUE neural network evaluation.** Positions are scored by a neural network trained on billions of games, which gives fast and precise positional judgement.
3. **Deep alpha-beta search.** Highly optimised search with aggressive pruning explores tactics deeply, so it rarely misses a combination.
4. **Multi-line analysis.** Ask for the second and third best moves as well, so you can compare candidate moves instead of seeing only one answer.
5. **UCI protocol support.** Stockfish speaks UCI, the standard engine language, so it plugs into almost every chess app, database and website.
6. **Cross-platform and free.** It runs on Windows, macOS, Linux, Android and iOS, in the browser, and in the cloud, with no payment and no account.

## Use cases

1. **Checking a game after playing.** A club player loads a lost game into Lichess analysis, finds the two blunders, and learns what to play next time.
2. **Preparing an opening.** A player tests a new opening line against Stockfish at high depth before using it in a tournament.
3. **Solving a tactics puzzle.** A coach sets up a position and asks students to find the winning combination, then checks it with the engine.
4. **Testing an endgame.** A player checks whether a rook endgame is winning, drawn or lost, and learns the exact technique.
5. **Running engine matches.** A developer runs Stockfish against another engine to test a new idea, using tools such as Cute Chess.
6. **Building a chess app.** A developer embeds Stockfish in an app or website, because it is free, open source and speaks UCI.
7. **Studying a grandmaster game.** A student follows a famous game with the engine on, and sees where the evaluation shifted and why.
8. **Playing against the engine.** A beginner plays Stockfish at a low level in a chess app, to practise without the pressure of a rated game.

## Best for

1. **Chess players of all levels.** From beginners checking blunders to grandmasters preparing openings, the engine scales to the user.
2. **Coaches and teachers.** A free, trusted engine for lessons, puzzles and game review.
3. **Developers.** Anyone building a chess app, site or tool who needs a world class engine with no licence fee.
4. **Chess platforms.** Lichess, Chess.com, ChessKid, ChessBase and others already use Stockfish for analysis.

## How to use Stockfish

1. **Download it from stockfishchess.org.** Get the build for your system, Windows, macOS, Linux, Android or iOS. Download only from the official site.
2. **Load it into a chess app.** Open a free program such as En Croissant, Arena or Nibbler, and add Stockfish as a UCI engine. Stockfish has no board of its own.
3. **Or use it on a website.** Open the analysis board on Lichess or Chess.com, where Stockfish is already built in, and paste a game or set up a position.
4. **Ask it to analyse.** Play the moves or paste a FEN string, then start the engine. It shows the evaluation, the best move and the expected line.
5. **Read the numbers.** A plus score means White is better, a minus score means Black is better, and +0.30 means the position is close to equal with a small edge for White.

## How to get the best results

1. **Analyse after the game, not during it.** Using an engine during a rated game is cheating. The learning happens in the review afterwards.
2. **Guess first, then check.** Cover the engine's answer, decide your move, and then compare. Passive checking teaches nothing.
3. **Look at your biggest mistakes only.** Fixing two or three blunders per game improves you faster than studying twenty small inaccuracies.
4. **Use enough depth.** For a normal position, a depth of 18 to 22 is usually enough. Deeper search changes the answer only in sharp positions.
5. **Check the second and third lines.** The best move is not always the most instructive one. Comparing candidate moves teaches you why one is better.

## Prompts to try

Stockfish is not a chatbot, so these are analysis tasks, not chat prompts. Try them on the Lichess analysis board or in a chess app with Stockfish loaded.

1. **Find the blunder.** "Load my last game and show me the three moves where the evaluation changed most. For each one, show the best move and explain in one line what I missed." Good for post-game review.
2. **Test an opening.** "Set up this position after 1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6, and show the top three moves for White at depth 20." Good for opening preparation.
3. **Solve a tactic.** "Analyse this position to depth 25 and show the forced winning line, including the mate if there is one." Good for tactics training.
4. **Check an endgame.** "Set up a rook and pawn endgame with White to move and tell me if it is winning, drawn or lost, with the best line." Good for endgame study.

## Pros and cons

**Pros:** the strongest free engine in the world, completely free and open source with no account, powers the analysis on Lichess and Chess.com, works on every platform, speaks the standard UCI protocol, and is tested across millions of games by the community Fishtest framework.

**Cons:** it has no board or interface of its own, so beginners need a separate app or website. It is a command line program at heart, which can feel technical. It gives moves and numbers, not explanations, so you have to work out the why yourself. And it is so strong that playing against it at full strength is useless for learning; use a low level or analyse instead.

## Pricing

Stockfish is free. There are no paid plans, no account and no limits. It is released under the GPLv3 licence, so anyone can download it, use it and modify it. The project is run by a community of volunteers and funded by donations, not by subscriptions.

## Responsible use

> **Note:** Never use Stockfish or any engine during a rated game, online or over the board. That is cheating, and chess sites ban accounts that do it. Use engines for analysis, study and preparation only.

Engines are a learning tool, not a shortcut. If you check every move with Stockfish while you play, you stop thinking for yourself. Play first, analyse after, and let the engine show you what you missed. When you share an analysis, say that an engine helped, so nobody mistakes engine lines for your own calculation.

## Stockfish vs alternatives

**AI Dungeon** is an AI text adventure where the story is generated as you play. Stockfish is the opposite kind of tool: it does not generate stories, it calculates chess. If you want a game to play, AI Dungeon fits. If you want to get better at chess, Stockfish does.

**Ludo.ai** helps game developers design and prototype games with AI. Stockfish is not a design tool at all; it is a playing and analysis engine for one game, chess, and it does that job better than any general tool could.

**ChatGPT** can talk about chess, explain ideas and even play a casual game, but it cannot calculate like an engine and it sometimes makes illegal moves. Stockfish is exact: every move it suggests is legal, and its evaluation comes from real search, not from text patterns.

### Compare at a glance

| | Stockfish | AI Dungeon | Ludo.ai | ChatGPT |
|---|---|---|---|---|
| Free plan | Yes, completely free | Yes | Free trial only | Yes |
| Paid plans from | None | $14.99 a month | Paid plans vary | $8 a month (Go) |
| Best for | Chess analysis | AI text adventures | Game design | Any question, any topic |
| What it calculates | Best chess moves | Stories | Game concepts | Text answers |
| Open source | Yes, GPLv3 | No | No | No |
| Needs a separate app | Yes, UCI engine | No | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Stockfish in action

One video, checked 6 December 2026:

- **ChatGPT vs Stockfish: Building a Python Chess Match** (YouTube). A hands-on video that installs the official Stockfish engine on Linux and builds a Python referee that pits ChatGPT against it. [Watch on YouTube](https://www.youtube.com/watch?v=LFYpe2rK7m8)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, whether Stockfish is a chatbot, the latest version, its strength, how to use it, the lack of a board, improving at chess, cheating, NNUE and platforms.

## Source

Facts checked 6 December 2026 on the official site: https://stockfishchess.org
