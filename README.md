# Socrates

A VS Code chat extension + coding tutor scaffold.

## Repo layout

- `extension/`: VS Code extension host (Node.js + CommonJS output via esbuild)
- `webview-ui/`: Vite + React webview UI (builds into `extension/dist/webview/`)

## Dev

Install:

```bash
pnpm install
```

Build everything:

```bash
pnpm build
```

Run the extension:

- Open `extension/` in VS Code
- Press F5 (Extension Development Host)
- In Copilot Chat, run: `@socrates hello`

