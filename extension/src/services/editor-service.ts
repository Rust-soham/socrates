import * as vscode from "vscode";
import { Effect } from "effect";

export class EditorService {
  activeEditorSelectionText(_editor?: vscode.TextEditor) {
    // TODO: Read the active editor selection and return selected source text.
    // TODO: Support injected editor for testing.
    return Effect.succeed<string | undefined>(undefined);
  }

  // TODO: Add navigation helpers and editor state snapshots.
}

