import { useMemo } from "react";

declare global {
  interface Window {
    acquireVsCodeApi?: () => { postMessage: (message: unknown) => void };
  }
}

export function App() {
  const vscode = useMemo(() => window.acquireVsCodeApi?.(), []);

  return (
    <main className="container">
      <h1>Socrates Architecture</h1>
      <p className="hint">
        TODO: integrate mermaid rendering, clickable nodes, and extension navigation.
      </p>
      <button
        onClick={() => vscode?.postMessage({ type: "navigate", target: "agent" })}
      >
        TODO: post typed navigation event
      </button>
      <section className="diagram">TODO: Diagram canvas placeholder.</section>
    </main>
  );
}

