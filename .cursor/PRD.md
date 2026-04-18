# Socrates PRD

## 1) Product Vision

Socrates is an open-source VS Code learning agent that helps developers understand code while building real features.  
Its core thesis: treat the IDE as a semantic engine (LSP, diagnostics, symbols, AST, debug state), and use the LLM primarily for pedagogy rather than parsing.

## 2) Problem

Current AI coding workflows optimize for answer speed, not durable understanding. Developers get outputs quickly but build weak mental models, especially in unfamiliar languages and systems.

## 3) Product Goals

1. Build compounding developer understanding, not just task completion.
2. Ground explanations in IDE-native semantic context, not raw text alone.
3. Keep interaction product-anchored and shippable.
4. Make reasoning transparent (what context was used, why this answer was given).
5. Stay language-agnostic by default, with Rust as the first stress test.

## 4) Core Principles

- Learning > answering
- Context > generic explanation
- Active thinking > passive consumption
- Explicit architecture > clever abstraction
- Composable services > monolithic agent design

## 5) Target User

Primary: product engineers learning by building in live codebases.  
Initial persona: TS-experienced developer learning Rust, then generalized to any language/domain.

## 6) Product Scope

### In Scope (near term)

- VS Code chat participant (`@socrates`)
- Selection-triggered explain flow from editor context menu
- Semantic context ingestion from LSP/diagnostics/symbol providers
- Architecture/webflow visualization via Mermaid webview
- Click-to-navigate from diagram nodes to source symbols

### Out of Scope (v0)

- Full autonomous coding agent behavior
- Persistent long-term learner intelligence beyond lightweight scaffolding
- Multi-language deep specialization beyond Rust-first baseline
- External dedicated backend service

## 7) Architecture

## 7.1 Runtime split

- `extension/` (Node.js extension host): all agent logic and privileged APIs
- `webview-ui/` (sandboxed iframe): rendering-only layer (Mermaid/chat visuals)
- Communication only via `postMessage`

## 7.2 Agent stack decision

**Chosen now**
- `@mariozechner/pi-agent` for agent loop
- `@mariozechner/pi-ai` for provider abstraction
- `effect@4` as structural layer (services/layers/errors/concurrency)

**Explicitly deferred**
- Full pure Effect `unstable/ai` loop replacement
- Clanka Node VM script execution model for core loop

Rationale: keep loop stable and predictable; invest iteration budget in Socrates-specific tools and pedagogy.

## 7.3 Effect runtime model

- One `ManagedRuntime` built at `activate()`, disposed at `deactivate()`
- Extension operations run through Effect services:
  - `LSPService`
  - `WorkspaceService`
  - `EditorService`
  - `AgentService`
- VS Code cancellation maps to Effect interruption semantics

## 7.4 Build and packaging constraints

- Monorepo via pnpm workspace
- Extension output must be CommonJS
- `vscode` must be marked external in esbuild
- Webview built via Vite into `extension/dist/webview`

## 8) Semantic Context Strategy

## 8.1 Primary context sources

- `executeHoverProvider`
- `executeDefinitionProvider`
- `executeReferenceProvider` (gated)
- `executeTypeDefinitionProvider`
- `executeCallHierarchyProvider`
- `executeDocumentSymbolProvider`
- diagnostics (`getDiagnostics`)
- workspace symbol provider

## 8.2 Context pipeline

Two-tier retrieval:
1. Hover/signature/inferred context (cheap, instant)
2. Definition/source snippets (surgical reads around symbol locations)

Never default to whole-file ingestion; prefer symbol/range-based extraction.

## 8.3 Multi-file navigation model

Treat codebase as a symbol graph with edge traversal (definition, references, type, implementations, call hierarchy).  
Use bounded expansion + scoring + token budget controls to avoid context blowup.

## 9) Pedagogical Behavior

- Guidance-first by default
- Ask-before-tell for low-confidence/new concepts
- Parameterize explanations by:
  - current file language (`document.languageId`)
  - expertise level
  - prior languages (analogy bridge)
- Escalate hint depth progressively (question -> scaffold -> fuller answer)

## 10) Discovery vs Grounding Modes

## 10.1 Grounding mode

When code exists: LSP/symbol graph/diagnostics first.

## 10.2 Discovery mode

When user asks “what should I use?” before writing code:
1. local `.socrates/knowledge` hits
2. package symbol index
3. official docs/API reference
4. targeted web search for failure patterns
5. save high-value findings back to local KB

## 11) Data and Storage

Planned local workspace data under `.socrates/`:
- knowledge entries + metadata index
- generated diagrams
- learner state snapshots (future)
- semantic index artifacts (future)

Possible additional use of VS Code storage primitives:
- `globalState`
- `workspaceState`
- `globalStorageUri`
- `storageUri`

## 12) V0 Definition (3-day ship target)

V0 is intentionally narrow and demo-oriented:

1. **Symbol-aware explanation**
   - Trigger from selection / symbol
   - Pull LSP hover + definition snippet
   - Return contextual explanation in chat
   - Show “context used” transparency panel

2. **Clickable architecture diagram**
   - Generate Mermaid from document symbols/impl relationships
   - Open webview and render
   - Click node -> navigate to code location

Not in V0: persistent learner model, full KB pipeline, deep discovery mode, multi-language optimization.

## 13) Milestones

### M0 Scaffold (current)
- Workspace and packages created
- Extension contributions wired
- Build/typecheck working
- Runtime/services stubbed with TODOs

### M1 Agent loop integration
- Replace placeholder chat flow with pi-agent turn orchestration
- Wire provider config and cancellation

### M2 Semantic tooling
- Implement live LSP and symbol graph context builder
- Add context budget manager

### M3 Visualization
- Diagram generation from symbols/edges
- Robust node-to-source navigation and message contracts

### M4 Learning system expansion
- Learner model persistence
- Discovery mode + local KB save/retrieve loop

## 14) Success Metrics

- First-use activation rate (`@socrates` usage in active sessions)
- Explanation quality signal (context-aware and concept-accurate feedback)
- Learning loop quality (repeat usage on same conceptual pain points)
- Demo clarity (can observer see why answer quality is better than generic AI)

## 15) Risks and Mitigations

1. Context overload / token explosion  
   - Mitigation: budget manager, edge gating, snippet-only extraction
2. Architectural churn (pi vs pure Effect loop)  
   - Mitigation: isolate loop behind `AgentService` seam
3. Native toolchain friction (tree-sitter/build deps)  
   - Mitigation: optional feature gates and progressive install path
4. Product drift toward “just another chatbot”  
   - Mitigation: enforce pedagogical response policy and context transparency

## 16) Resolved Conflicts From Source Chats

1. **Mastra vs Pi** -> Chosen: Pi (embedded/local, lightweight)
2. **Pure Effect loop now vs later** -> Chosen: later; keep pi-agent now
3. **Server now vs local-first** -> Chosen: local-first, no dedicated backend in v0
4. **Rust-only vs language-agnostic** -> Chosen: language-agnostic architecture, Rust-first validation
5. **Docs scraping vs IDE semantics** -> Chosen: IDE semantics first; docs/web as fallback/discovery

## 17) Current Repo Status Alignment

The repository scaffold aligns with this PRD at a structural level:
- monorepo layout exists
- extension + webview split exists
- chat participant + command scaffolding exists
- Effect service boundaries exist as stubs
- TODO-based implementation placeholders remain

Next critical gap: implement M1 and M2 runtime behavior without broadening scope.

## 18) Source Mapping

This PRD is consolidated from:
- `.cursor/perplexityChat.md`
- `.cursor/chatGPTChat.md`
- current repository scaffold and constraints

