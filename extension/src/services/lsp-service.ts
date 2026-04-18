import * as vscode from "vscode";
import { Effect } from "effect";

export class LSPService {
  hover(_uri: vscode.Uri, _position: vscode.Position) {
    // TODO: Call vscode.executeHoverProvider and map provider failures to typed errors.
    return Effect.succeed<vscode.Hover[] | undefined>(undefined);
  }

  // TODO: Add definition/references/symbol/diagnostics helpers as Effect-based methods.
}

