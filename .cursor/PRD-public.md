# Socrates Public PRD

## Product

**Socrates** is a VS Code learning agent designed to help developers understand code deeply while building real software.

Most AI coding tools optimize for speed. Socrates optimizes for skill compounding.

## Why This Exists

Developers can now generate code faster than they can reason about it.  
That creates shallow understanding, weaker debugging instincts, and fragile architecture decisions.

Socrates addresses this by combining:

1. **IDE-native semantic context** (types, definitions, diagnostics, symbols)
2. **Pedagogical interaction** (guided questions, layered explanations, concept bridges)

In short: the IDE does the parsing, the model does the teaching.

## Core Value Proposition

Socrates is not “chat over source files.”  
It is a tutor that explains your actual code state using the same semantic engine your IDE and compiler already trust.

### What makes it different

- Uses LSP/IDE semantics as primary context (not just text chunks)
- Explains with call-site specificity and version-pinned source context
- Promotes active reasoning (Socratic style), not passive copy/paste answers
- Provides visual architecture understanding through clickable diagrams

## Target Users

- Product engineers learning unfamiliar languages/frameworks in live projects
- Developers who want to improve debugging and systems intuition, not just ship faster
- Teams interested in AI that improves engineering judgment over time

## Product Experience

### 1) In-editor tutoring (`@socrates`)

Developers ask questions in VS Code chat and receive context-aware explanations grounded in current code, symbols, and diagnostics.

### 2) Selection-first flow

Highlight code and ask Socrates directly from editor context actions for zero-friction explanation in place.

### 3) Visual architecture companion

Generate Mermaid architecture/workflow diagrams and navigate from nodes back to source.

## V0 (Public Demo Scope)

Socrates v0 intentionally focuses on two high-signal capabilities:

1. **Symbol-aware explanation**
   - Pull hover + definition-level context for the selected symbol
   - Explain what it does and why it matters in this code path
   - Show context transparency (“what the agent looked at”)

2. **Clickable architecture diagram**
   - Generate structure view from code symbols
   - Render diagram in webview
   - Click nodes to jump to source

## What V0 Is Not

- Not an autonomous coding agent
- Not full long-term learner memory yet
- Not multi-language depth tuning in first release
- Not trying to replace Copilot/chat products

## Design Principles

- **Learning-first**: prioritize understanding over output volume
- **Context fidelity**: trust semantic signals over heuristics
- **Transparency**: show what data informed the explanation
- **Incremental depth**: guide, then explain, then deepen
- **Language-agnostic architecture**: Rust-first validation, generalizable core

## Technical Direction (High-Level)

- VS Code extension host for agent/runtime logic
- Webview UI for rich visual interactions
- Local-first architecture (no required external backend for v0)
- Agent loop + tooling built as composable services

## Roadmap

### Phase 1: Core tutoring loop
- Robust symbol-aware explanations
- Better diagnostic-aware guidance

### Phase 2: Semantic navigation at scale
- Multi-file symbol graph traversal
- Context budget management for larger repositories

### Phase 3: Learning system
- Personalized learner model
- Concept progression and prerequisite-aware guidance

### Phase 4: Discovery + knowledge flywheel
- “What should I use?” discovery mode
- Save reusable findings to project-local knowledge base

## Success Criteria

- Developers report better understanding, not just faster output
- Repeat usage in active coding sessions
- Explanations are perceived as more specific than generic AI chat
- Visual/code navigation becomes part of regular debugging/learning flow

## North Star

Socrates helps developers think better while coding.

