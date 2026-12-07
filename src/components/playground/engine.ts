// Browser-only code runners for the Code Playground.
// Every runner keeps code on the visitor's own device. No code, input or
// output is sent to a server. Heavy engines load lazily, only when the
// visitor presses Run on that language page: Pyodide for Python (from
// the jsDelivr copy named in CONTRIBUTING.md), sql.js for SQL and
// Sucrase for TypeScript. JavaScript and HTML need no heavy engine.

// The sql.js WebAssembly file is bundled as an asset by Vite, so it is
// only requested when the SQL runner is used.
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';

export interface RunnerCallbacks {
  onOutput: (text: string) => void;
  onStatus: (text: string) => void;
}

export const RUN_LIMIT_MS = 5000;
export const OUTPUT_LIMIT = 8000;

function appendLimited(
  current: string,
  next: string,
  onOutput: RunnerCallbacks['onOutput'],
): string {
  const combined = current + next;
  if (combined.length <= OUTPUT_LIMIT) {
    onOutput(next);
    return combined;
  }
  const allowed = combined.slice(0, OUTPUT_LIMIT);
  onOutput(allowed.slice(current.length) + '\nOutput cut short (8,000 characters).');
  return allowed;
}

/** JavaScript worker source: console capture, readline/prompt from stdin. */
function javascriptWorkerSource(stdin: string): string {
  return `
    const lines = ${JSON.stringify(stdin.split('\n'))};
    let index = 0;
    globalThis.readline = function () { return index < lines.length ? lines[index++] : null; };
    globalThis.prompt = function () { return globalThis.readline(); };
    const send = (type, value) => self.postMessage({ type, value: String(value) });
    ["log", "info", "warn", "error"].forEach((kind) => {
      const original = console[kind].bind(console);
      console[kind] = (...args) => {
        send(kind, args.map((a) => { try { return typeof a === "object" && a !== null ? JSON.stringify(a) : String(a); } catch { return String(a); } }).join(" "));
      };
    });
    self.onerror = (message) => send("error", message);
    self.onmessage = (event) => {
      try {
        const result = eval(event.data.code);
        if (result !== undefined) send("result", result);
      } catch (error) {
        send("error", error && error.message ? error.message : String(error));
      }
      send("done", "");
    };
  `;
}

export async function runJavaScriptCode(
  code: string,
  stdin: string,
  callbacks: RunnerCallbacks,
): Promise<void> {
  const worker = new Worker(
    URL.createObjectURL(
      new Blob([javascriptWorkerSource(stdin)], { type: 'text/javascript' }),
    ),
  );
  let output = '';
  const stop = () => worker.terminate();
  const timer = window.setTimeout(() => {
    output = appendLimited(output, 'Stopped after 5 seconds.\n', callbacks.onOutput);
    stop();
  }, RUN_LIMIT_MS);
  await new Promise<void>((resolve) => {
    worker.onmessage = (event: MessageEvent) => {
      const data = event.data as { type: string; value: string };
      if (data.type === 'done') {
        window.clearTimeout(timer);
        stop();
        resolve();
        return;
      }
      output = appendLimited(
        output,
        data.type === 'result' ? `${data.value}\n` : `${data.value}\n`,
        callbacks.onOutput,
      );
    };
    worker.onerror = () => {
      window.clearTimeout(timer);
      stop();
      resolve();
    };
    worker.postMessage({ code });
  });
}

/** TypeScript: strip types with Sucrase in the browser, then run the JavaScript. */
export async function runTypeScriptCode(
  code: string,
  stdin: string,
  callbacks: RunnerCallbacks,
): Promise<void> {
  callbacks.onStatus('Changing TypeScript into JavaScript…');
  try {
    const { transform } = await import('sucrase');
    const { code: javascript } = transform(code, {
      transforms: ['typescript'],
    });
    await runJavaScriptCode(javascript, stdin, callbacks);
  } catch (error) {
    callbacks.onOutput(
      `TypeScript error: ${error instanceof Error ? error.message : String(error)}\n`,
    );
  }
}

const PYODIDE_VERSION = '0.26.4';
const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

/** Python worker source: loads Pyodide from the CDN copy, then runs code. */
function pythonWorkerSource(stdin: string): string {
  return `
    const chars = Array.from(${JSON.stringify(stdin)});
    let index = 0;
    self.onmessage = async (event) => {
      try {
        importScripts(${JSON.stringify(`${PYODIDE_URL}pyodide.js`)});
        const pyodide = await loadPyodide({ indexURL: ${JSON.stringify(PYODIDE_URL)} });
        pyodide.setStdout({ batched: (text) => self.postMessage({ type: "log", value: text + "\\n" }) });
        pyodide.setStderr({ batched: (text) => self.postMessage({ type: "error", value: text + "\\n" }) });
        pyodide.setStdin({
          isatty: false,
          stdin: () => {
            if (index >= chars.length) return null;
            return chars[index++].codePointAt(0);
          },
        });
        const result = await pyodide.runPythonAsync(event.data.code);
        if (result !== undefined) self.postMessage({ type: "result", value: String(result) + "\\n" });
      } catch (error) {
        self.postMessage({ type: "error", value: (error && error.message ? error.message : String(error)) + "\\n" });
      }
      self.postMessage({ type: "done", value: "" });
    };
  `;
}

export async function runPythonCode(
  code: string,
  stdin: string,
  callbacks: RunnerCallbacks,
): Promise<void> {
  callbacks.onStatus('Loading Python (first run downloads the engine)…');
  const worker = new Worker(
    URL.createObjectURL(
      new Blob([pythonWorkerSource(stdin)], { type: 'text/javascript' }),
    ),
  );
  let output = '';
  const stop = () => worker.terminate();
  const timer = window.setTimeout(() => {
    output = appendLimited(output, 'Stopped after 5 seconds.\n', callbacks.onOutput);
    stop();
  }, RUN_LIMIT_MS);
  await new Promise<void>((resolve) => {
    worker.onmessage = (event: MessageEvent) => {
      const data = event.data as { type: string; value: string };
      if (data.type === 'done') {
        window.clearTimeout(timer);
        stop();
        resolve();
        return;
      }
      output = appendLimited(output, data.value, callbacks.onOutput);
    };
    worker.onerror = (event) => {
      window.clearTimeout(timer);
      output = appendLimited(
        output,
        `Python could not start: ${event.message || 'the engine failed to load.'}\n`,
        callbacks.onOutput,
      );
      stop();
      resolve();
    };
    worker.postMessage({ code });
  });
}

let sqlPromise: Promise<unknown> | null = null;

interface SqlJsLike {
  Database: new () => {
    exec: (sql: string) => Array<{
      columns: string[];
      values: Array<Array<string | number | null>>;
    }>;
    close: () => void;
  };
}

function formatSqlResults(
  results: Array<{ columns: string[]; values: Array<Array<string | number | null>> }>,
): string {
  if (results.length === 0) return 'Done. No rows returned.\n';
  return results
    .map((result) => {
      const header = result.columns.join(' | ');
      const rows = result.values
        .slice(0, 100)
        .map((row) =>
          row.map((value) => (value === null ? 'NULL' : String(value))).join(' | '),
        )
        .join('\n');
      const extra =
        result.values.length > 100
          ? `\n… and ${result.values.length - 100} more rows (first 100 shown).`
          : '';
      return `${header}\n${rows}${extra}`;
    })
    .join('\n\n');
}

/** SQL: a fresh in-memory SQLite database on every Run. */
export async function runSqlCode(
  code: string,
  callbacks: RunnerCallbacks,
): Promise<void> {
  callbacks.onStatus('Starting the database…');
  try {
    if (!sqlPromise) {
      sqlPromise = import('sql.js').then(async (module) => {
        const initSqlJs = module.default;
        return initSqlJs({ locateFile: () => wasmUrl });
      });
    }
    const SQL = (await sqlPromise) as SqlJsLike;
    const db = new SQL.Database();
    try {
      const results = db.exec(code);
      callbacks.onOutput(formatSqlResults(results));
    } finally {
      db.close();
    }
  } catch (error) {
    callbacks.onOutput(
      `SQL error: ${error instanceof Error ? error.message : String(error)}\n`,
    );
  }
}
