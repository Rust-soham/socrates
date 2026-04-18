import { Effect } from "effect";

export class AgentService {
  initialize() {
    // TODO: Initialize pi-agent runtime, model provider, and tool registry.
    return Effect.void;
  }

  streamTutorReply(_prompt: string) {
    // TODO: Replace with @mariozechner/pi-agent + @mariozechner/pi-ai orchestration.
    // TODO: Support streaming tokens/events instead of returning one final string.
    return Effect.succeed("TODO: Tutor response pipeline is not implemented yet.");
  }

  dispose() {
    // TODO: Release agent resources, running fibers, and provider clients.
    return Effect.void;
  }
}

