import { Effect } from "effect";

import { AgentService } from "../services/agent-service";
import { EditorService } from "../services/editor-service";
import { LSPService } from "../services/lsp-service";
import { WorkspaceService } from "../services/workspace-service";

export interface ManagedRuntime {
  readonly lsp: LSPService;
  readonly workspace: WorkspaceService;
  readonly editor: EditorService;
  readonly agent: AgentService;
  dispose: () => Promise<void>;
}

export async function createManagedRuntime(): Promise<ManagedRuntime> {
  // TODO: Assemble full Effect layer graph and ManagedRuntime using Effect v4 services.
  // TODO: Replace direct construction with Effect-managed service provisioning.
  const lsp = new LSPService();
  const workspace = new WorkspaceService();
  const editor = new EditorService();
  const agent = new AgentService();

  // TODO: Move lifecycle initialization into a managed resource scope.
  await Effect.runPromise(agent.initialize());

  return {
    lsp,
    workspace,
    editor,
    agent,
    dispose: () => Effect.runPromise(agent.dispose())
  };
}

