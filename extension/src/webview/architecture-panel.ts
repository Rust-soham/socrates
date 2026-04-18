import * as vscode from "vscode";

export function showArchitecturePanel(extensionUri: vscode.Uri): void {
  // TODO: Build final architecture panel with message bridge and diagram interactions.
  const panel = vscode.window.createWebviewPanel(
    "socrates.architecture",
    "Socrates Architecture Diagram",
    vscode.ViewColumn.Beside,
    {
      enableScripts: true
    }
  );

  // TODO: Replace with robust webview asset resolution and CSP hardening.
  const scriptUri = panel.webview.asWebviewUri(
    vscode.Uri.joinPath(extensionUri, "dist", "webview", "assets", "index.js")
  );
  const styleUri = panel.webview.asWebviewUri(
    vscode.Uri.joinPath(extensionUri, "dist", "webview", "assets", "index.css")
  );

  panel.webview.html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      http-equiv="Content-Security-Policy"
      content="default-src 'none'; style-src ${panel.webview.cspSource} 'unsafe-inline'; script-src ${panel.webview.cspSource}; img-src ${panel.webview.cspSource} https: data:;"
    />
    <link rel="stylesheet" href="${styleUri}" />
    <title>Socrates Architecture</title>
  </head>
  <body>
    <div id="root">TODO: Webview UI integration pending.</div>
    <!-- TODO: Load bundled script when architecture panel implementation starts. -->
    <script src="${scriptUri}"></script>
  </body>
</html>`;
}

