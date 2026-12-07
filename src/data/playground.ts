// Code Playground data. Language configs, starter examples and
// share-link encoding. No invented facts: every example is runnable code
// written for this page, not a claim about an outside tool or service.

export type PlaygroundLanguage =
  | 'python'
  | 'javascript'
  | 'html-css-js'
  | 'sql'
  | 'typescript';

export interface PlaygroundExample {
  id: string;
  label: string;
  code: string;
}

export interface PlaygroundLanguageConfig {
  id: PlaygroundLanguage;
  label: string;
  shortLabel: string;
  href: string;
  fileName: string;
  mimeType: string;
  description: string;
  stdinHint: string;
  examples: PlaygroundExample[];
}

const PYTHON_HELLO = `print("Hello from the AISkillsUp Playground")

# Add two numbers and show the answer.
first = 4
second = 6
print("4 + 6 =", first + second)

# Try changing the numbers, then press Run (Ctrl+Enter).
`;

const PYTHON_INPUT = `name = input("What is your name? ")
print("Hello, " + name + "!")

# Type a name in the "Input" box below, then press Run.
# Each line you type is one answer to input().
`;

const PYTHON_LOOP = `for number in range(1, 6):
    print(number, "squared is", number * number)
`;

const JS_HELLO = `console.log("Hello from the AISkillsUp Playground");

// Add two numbers and show the answer.
const first = 4;
const second = 6;
console.log("4 + 6 =", first + second);

// Try changing the numbers, then press Run (Ctrl+Enter).
`;

const JS_ARRAY = `const tools = ["ChatGPT", "Claude", "Gemini"];
const upper = tools.map((tool) => tool.toUpperCase());
console.log(upper);
console.log("There are", tools.length, "tools in the list.");
`;

const JS_READLINE = `// Type a line in the "Input" box below, then press Run.
// readline() reads one line at a time, like input() in Python.
const name = readline();
console.log("Hello, " + name + "!");
`;

const HTML_HELLO = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My first page</title>
  <style>
    body { font-family: system-ui, sans-serif; padding: 1rem; }
    h1 { color: #2563eb; }
    button { padding: 0.5rem 1rem; cursor: pointer; }
  </style>
</head>
<body>
  <h1>Hello from the Playground</h1>
  <p>You pressed the button <span id="count">0</span> times.</p>
  <button id="press">Press me</button>
  <script>
    let count = 0;
    document.getElementById("press").addEventListener("click", () => {
      count += 1;
      document.getElementById("count").textContent = count;
    });
  </script>
</body>
</html>
`;

const HTML_FORM = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Greet me</title>
  <style>
    body { font-family: system-ui, sans-serif; padding: 1rem; }
    input, button { padding: 0.5rem; font: inherit; }
  </style>
</head>
<body>
  <h1>Greet me</h1>
  <input id="name" type="text" placeholder="Your name">
  <button id="greet">Say hello</button>
  <p id="hello"></p>
  <script>
    document.getElementById("greet").addEventListener("click", () => {
      const name = document.getElementById("name").value || "friend";
      document.getElementById("hello").textContent = "Hello, " + name + "!";
    });
  </script>
</body>
</html>
`;

const SQL_HELLO = `-- A small table, made and read in your browser.
-- Every Run starts with a fresh, empty database.
CREATE TABLE tools (
  id INTEGER PRIMARY KEY,
  name TEXT,
  free TEXT
);

INSERT INTO tools (name, free) VALUES
  ('ChatGPT', 'yes'),
  ('Claude', 'yes'),
  ('Gemini', 'yes');

SELECT name FROM tools WHERE free = 'yes';
`;

const SQL_COUNT = `-- Count the rows in each group.
CREATE TABLE prompts (
  id INTEGER PRIMARY KEY,
  topic TEXT
);

INSERT INTO prompts (topic) VALUES
  ('Writing'), ('Writing'), ('Coding'), ('Learning');

SELECT topic, COUNT(*) AS total
FROM prompts
GROUP BY topic
ORDER BY total DESC;
`;

const TS_HELLO = `// TypeScript: types are checked when the code is changed
// into JavaScript, then the JavaScript runs in the browser.
function greet(name: string): string {
  return "Hello, " + name + "!";
}

console.log(greet("AISkillsUp"));

const scores: number[] = [10, 20, 30];
const total: number = scores.reduce((sum, n) => sum + n, 0);
console.log("Total:", total);
`;

const TS_INTERFACE = `interface Tool {
  name: string;
  free: boolean;
}

const tools: Tool[] = [
  { name: "ChatGPT", free: true },
  { name: "Claude", free: true },
];

for (const tool of tools) {
  console.log(tool.name, tool.free ? "is free" : "is paid");
}
`;

export const PLAYGROUND_LANGUAGES: PlaygroundLanguageConfig[] = [
  {
    id: 'python',
    label: 'Python',
    shortLabel: 'Python',
    href: '/playground/python/',
    fileName: 'playground.py',
    mimeType: 'text/x-python',
    description:
      'Run Python in your browser with Pyodide. Nothing is sent to a server.',
    stdinHint:
      'Type one answer per line. Each input() call in your code reads the next line.',
    examples: [
      { id: 'hello', label: 'Hello and add', code: PYTHON_HELLO },
      { id: 'input', label: 'Ask for a name', code: PYTHON_INPUT },
      { id: 'loop', label: 'Squares loop', code: PYTHON_LOOP },
    ],
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    shortLabel: 'JavaScript',
    href: '/playground/javascript/',
    fileName: 'playground.js',
    mimeType: 'text/javascript',
    description:
      'Run JavaScript in a sandboxed worker in your browser. Nothing is sent to a server.',
    stdinHint:
      'Type one answer per line. readline() in your code reads the next line.',
    examples: [
      { id: 'hello', label: 'Hello and add', code: JS_HELLO },
      { id: 'array', label: 'List of tools', code: JS_ARRAY },
      { id: 'readline', label: 'Ask for a name', code: JS_READLINE },
    ],
  },
  {
    id: 'html-css-js',
    label: 'HTML, CSS and JavaScript',
    shortLabel: 'HTML + CSS + JS',
    href: '/playground/html-css-js/',
    fileName: 'playground.html',
    mimeType: 'text/html',
    description:
      'Build a small web page and see it live in a sandboxed preview. Nothing is sent to a server.',
    stdinHint: 'This page has no console input. Use the preview below the editor.',
    examples: [
      { id: 'hello', label: 'Button counter', code: HTML_HELLO },
      { id: 'form', label: 'Greet me form', code: HTML_FORM },
    ],
  },
  {
    id: 'sql',
    label: 'SQL',
    shortLabel: 'SQL',
    href: '/playground/sql/',
    fileName: 'playground.sql',
    mimeType: 'text/x-sql',
    description:
      'Run SQL on a fresh in-memory database (SQLite) in your browser. Nothing is sent to a server.',
    stdinHint: 'This page has no console input. Write CREATE, INSERT and SELECT statements.',
    examples: [
      { id: 'hello', label: 'Tools table', code: SQL_HELLO },
      { id: 'count', label: 'Count by topic', code: SQL_COUNT },
    ],
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    shortLabel: 'TypeScript',
    href: '/playground/typescript/',
    fileName: 'playground.ts',
    mimeType: 'text/x-typescript',
    description:
      'Write TypeScript, change it into JavaScript in your browser, then run it. Nothing is sent to a server.',
    stdinHint:
      'Type one answer per line. readline() in your code reads the next line.',
    examples: [
      { id: 'hello', label: 'Greet and total', code: TS_HELLO },
      { id: 'interface', label: 'Tools list', code: TS_INTERFACE },
    ],
  },
];

export const PLAYGROUND_LANGUAGE_MAP: Record<
  PlaygroundLanguage,
  PlaygroundLanguageConfig
> = Object.fromEntries(
  PLAYGROUND_LANGUAGES.map((entry) => [entry.id, entry]),
) as Record<PlaygroundLanguage, PlaygroundLanguageConfig>;

/** Encode editor state for a share link hash: `#code=<base64url JSON>`. */
export function encodePlaygroundShare(payload: {
  code: string;
  stdin?: string;
}): string {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary)
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '');
}

/** Decode a share hash produced by encodePlaygroundShare. Returns null when invalid. */
export function decodePlaygroundShare(
  hash: string,
): { code: string; stdin?: string } | null {
  try {
    const cleaned = hash.replace(/^#code=/, '').replaceAll('-', '+').replaceAll('_', '/');
    const padded = cleaned + '='.repeat((4 - (cleaned.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof (parsed as { code?: unknown }).code === 'string'
    ) {
      return parsed as { code: string; stdin?: string };
    }
    return null;
  } catch {
    return null;
  }
}
