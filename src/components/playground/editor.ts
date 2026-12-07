// CodeMirror 6 editor for the Code Playground.
// Line numbers, history, bracket matching, autocompletion, Tab indent
// and Ctrl+Enter (or Cmd+Enter) to run. The dark theme follows the
// site theme toggle; the editor is only loaded on playground pages.

import { EditorState, Compartment } from '@codemirror/state';
import { EditorView, keymap, lineNumbers } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { bracketMatching } from '@codemirror/language';
import { autocompletion, closeBrackets } from '@codemirror/autocomplete';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { sql } from '@codemirror/lang-sql';
import { html } from '@codemirror/lang-html';
import { oneDark } from '@codemirror/theme-one-dark';
import type { PlaygroundLanguage } from '../../data/playground';

const lightTheme = EditorView.theme({
  '&': { fontSize: '0.95rem' },
  '.cm-content': { fontFamily: 'ui-monospace, "JetBrains Mono", Menlo, Consolas, monospace' },
  '.cm-gutters': { background: 'transparent', borderRight: '1px solid var(--color-border)' },
});

function languageExtension(language: PlaygroundLanguage) {
  switch (language) {
    case 'python':
      return python();
    case 'sql':
      return sql();
    case 'html-css-js':
      return html({ matchClosingTags: true, autoCloseTags: true });
    case 'typescript':
      return javascript({ typescript: true });
    default:
      return javascript();
  }
}

export interface PlaygroundEditor {
  getCode: () => string;
  setCode: (code: string) => void;
  focus: () => void;
}

export function createPlaygroundEditor(
  container: HTMLElement,
  options: {
    language: PlaygroundLanguage;
    code: string;
    onRun: () => void;
  },
): PlaygroundEditor {
  const themeCompartment = new Compartment();
  const themeFor = () =>
    document.documentElement.dataset.theme === 'dark' ? oneDark : lightTheme;

  const view = new EditorView({
    parent: container,
    state: EditorState.create({
      doc: options.code,
      extensions: [
        lineNumbers(),
        history(),
        bracketMatching(),
        closeBrackets(),
        autocompletion(),
        themeCompartment.of(themeFor()),
        languageExtension(options.language),
        keymap.of([
          {
            key: 'Mod-Enter',
            run: () => {
              options.onRun();
              return true;
            },
          },
          indentWithTab,
          ...defaultKeymap,
          ...historyKeymap,
        ]),
      ],
    }),
  });

  // The site theme toggle changes data-theme on <html>; follow it.
  const observer = new MutationObserver(() => {
    view.dispatch({ effects: themeCompartment.reconfigure(themeFor()) });
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  return {
    getCode: () => view.state.doc.toString(),
    setCode: (code: string) => {
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: code },
      });
    },
    focus: () => view.focus(),
  };
}
