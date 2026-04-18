import * as vscode from "vscode";
import { Effect } from "effect";

import { createManagedRuntime, type ManagedRuntime } from "./runtime/managed-runtime";
import { showArchitecturePanel } from "./webview/architecture-panel";

let runtime: ManagedRuntime | undefined;

export async function activate(context: vscode.ExtensionContext): Promise<void> {
  // TODO: Bootstrap full Effect runtime graph at extension activation.
  runtime = await createManagedRuntime();

  const participant = vscode.chat.createChatParticipant(
    "socrates.tutor",
    async (request, chatContext, stream, token) => {
      void chatContext;
      if (!runtime) {
        stream.markdown("Socrates runtime is not ready.");
        return;
      }
      if (token.isCancellationRequested) {
        return;
      }

      // TODO: Replace placeholder handling with multi-turn tutor orchestration.
      stream.progress("TODO: Tutor loop is not implemented yet.");
      const response = await Effect.runPromise(runtime.agent.streamTutorReply(request.prompt));
      if (token.isCancellationRequested) {
        return;
      }
      stream.markdown(response);
    }
  );
  context.subscriptions.push(participant);

  context.subscriptions.push(
    vscode.commands.registerCommand("socrates.askSocrates", async () => {
      // TODO: Push selected code context into chat input once API contract is finalized.
      const selection = await Effect.runPromise(
        runtime?.editor.activeEditorSelectionText() ?? Effect.succeed(undefined)
      );
      void selection;
      void vscode.window.showInformationMessage(
        "TODO: Ask Socrates command flow is not fully implemented yet."
      );
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("socrates.showArchitectureDiagram", () => {
      showArchitecturePanel(context.extensionUri);
    })
  );
}

export async function deactivate(): Promise<void> {
  // TODO: Dispose runtime scope and cancel all running fibers.
  if (runtime) {
    await runtime.dispose();
    runtime = undefined;
  }
}

