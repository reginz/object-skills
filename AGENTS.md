# Working on Object Skills

Read [PROJECT.md](PROJECT.md) before developing the library. It holds current work, decisions, evidence and open questions. The linked skill files define the exact behavior under test. Keep project context out of clean test sessions.

## Keep the project current

- Start from the latest repository version. Check the relevant files and recent changes before relying on a status claim.
- When the maker makes a decision, a test yields evidence or work changes state, update the affected sections of PROJECT.md in the same session. Refresh the date, current question and next action. Replace stale status and keep the reason behind important changes.
- For a trial, record the version, input, agent if known, observed behavior, maker feedback and resulting decision. Link shareable artifacts. Keep private chats, recordings and identifying details out of this public repo.
- Distinguish proposals, agent observations and maker approvals. Follow newer explicit guidance and record what changed. Never infer approval or silently replace a tested baseline.
- Keep recent changes short. Use Git history for older detail. Reconcile concurrent edits before saving. Verify links and the published revision. When a session cannot write to the repo, state what remains unsaved.

## Decisions that apply across skills

1. **Every skill works alone.** A short natural-language request is a valid starting point in a fresh chat. No prerequisite interview, file, template or Studio invocation.
2. **Combining skills should improve the work.** Read any supplied conversation, brief, photos or sketches. Carry forward the reasons behind decisions, constraints, rejected options and open questions. Use that context to go deeper and ask fewer questions. A structured output helps a collaborator start fresh. Never require that structure as input.
3. **Respect the requested stage.** Someone wondering whether a lamp would help a room may want discovery. Someone asking to explore lamps has chosen a creative task. The same noun can lead to different work. Honor explicit intent and allow people to skip or revisit stages.
4. **Exercise judgment.** Ask when the answer would materially change the work. Make reversible choices when useful, identify assumptions and update them when corrected. Preserve approved choices through revisions. Explain consequential tradeoffs in plain language.
5. **Keep the library small.** Prefer action-oriented `object-…` names. A separate skill should own a distinct decision and work independently. Reusable code belongs in assets. Studio can help route work when requested. Its future routing rules are open.
