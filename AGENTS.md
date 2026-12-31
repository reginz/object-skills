# Object Skills · Project record

Last reviewed 2026-12-31 · Maintainer guide

Read this first when developing the library. This file is the source of truth for project decisions and experiment status. The linked skill files define the exact behavior under test. Keep this record out of clean test sessions.

## Where we are

- **Approved baseline** — Experiment 001, [object-discover-intent V4](experiments/001/object-discover-intent/SKILL.md) and its [principles](experiments/001/object-discover-intent/principles.md). [Frozen snapshot](https://github.com/reginz/object-skills/tree/feb555c11286790b11cf27dc766943102ef7845b/experiments/001/object-discover-intent). This is a standalone experiment. The existing [Studio](skills/object-studio/SKILL.md) bundle remains separate.
- **Current work** — Experiment 002, exploring solutions. The latest decision is that someone who knows what they want to design can start here in their own words. A Design Brief is optional.
- **Resume here** — Agree on what the first creative exchange should feel like and what would make it successful. Then write the smallest version that can test that behavior. Leave V4 intact.

## What we are building

Help someone turn an ordinary idea into a thoughtful physical object, a useful interactive study and, when appropriate, a prototype they can make. Each real object should teach us a design decision we can reuse. Make that judgment accessible to designers, engineers and first-time makers.

The inspiration from Emil Kowalski is the practice of explaining how to make a decision, why it matters and how to see the difference in finished work. Teach a process. Keep personal taste, particular forms and favorite materials out of the defaults. Beauty, play, attachment and curiosity are valid reasons to make something.

### Why Nova matters

One carefully written prompt produced an interactive keychain study with control over form, expression, material appearance and assembly views. The maker printed a first enclosure. Three earlier iterations of the broader library did not reliably reproduce the quality of that experience. Those iterations are separate from the four discovery versions below.

Learn which decisions the prompt supplied and which an agent can infer, propose or ask about. A successful result need not resemble Nova or have the same controls. The available build report describes fit conflicts, assumed components and draft exports. Only the first enclosure print is confirmed. Full assembly, electronics fit and manufacturing readiness remain unverified. Retrieve the original prompt before attributing a decision to its wording.

## Decisions that apply across skills

1. **Every skill works alone.** A short natural-language request is a valid starting point in a fresh chat. No prerequisite interview, file, template or Studio invocation.
2. **Combining skills should improve the work.** Read any supplied conversation, brief, photos or sketches. Carry forward the reasons behind decisions, constraints, rejected options and open questions. Use that context to go deeper and ask fewer questions. A structured output helps a collaborator start fresh. Never require that structure as input.
3. **Respect the requested stage.** Someone wondering whether a lamp would help a room may want discovery. Someone asking to explore lamps has chosen a creative task. The same noun can lead to different work. Honor explicit intent and allow people to skip or revisit stages.
4. **Exercise judgment.** Ask when the answer would materially change the work. Make reversible choices when useful, identify assumptions and update them when corrected. Preserve approved choices through revisions. Explain consequential tradeoffs in plain language.
5. **Keep the library small.** Prefer action-oriented `object-…` names. A separate skill should own a distinct decision and work independently. Reusable code belongs in assets. Studio can help route work when requested. Its future routing rules are open.

## Experiment 001 · Discover intent

**Job** — Help someone who senses an opportunity understand what is worth designing. A proposed object may be a guess or a commitment. Find out which.

| Version | What we learned |
| --- | --- |
| V1 | The interview uncovered something the tester had missed. Some questions were hard to parse. The closing analysis left the designer unsure what to make. |
| V2 | A generic next action could turn into personal homework. The user wanted a decision about the project. |
| V3 | A concrete assignment helped, but it could settle construction before the evidence warranted it. |
| V4 | The maker approved the manual trial. Preserve the interview, the recommendation and the first design experiment together. |

Ask one short, neutral question per turn. Follow the answer, look for concrete moments and useful exceptions, and hold solutions until the interview ends. Confirm the interpretation. Then exercise design judgment. The brief covers design intent, the insight, what the design must achieve, the design tension, a recommended direction and a first design experiment. A fresh collaborator should know what to make, what to leave rough and how to judge the result.

**Regression case** — In the companion trial, asking why pointing and asking worked in one situation but not another revealed that sometimes the person cannot form a question yet. The design needs to offer help while the person controls when it starts. The approved brief proposed comparing continuous observation after an invitation with a single look. This was a proposed study, not a tested device. A separate assistant trial drifted into comparing camera positions. Check whether the proposed experiment actually resolves the central uncertainty about useful intervention.

## Experiment 002 · Explore concepts

**Working name** — `object-explore-concepts`. No implementation or output format has been approved.

**Proposed first test** — Can the agent open up meaningfully different solutions from a short request while respecting what the person has already decided? Start with one case and repeat it before expanding coverage.

| Entry | What to look for |
| --- | --- |
| “I want to make a cute desk lamp.” | Offer creative momentum. Ask only if the answer would change the directions. Avoid an arbitrary finished lamp or a discovery questionnaire. |
| A translucent, 3D-printed lamp inspired by bioluminescent sea creatures | Preserve those commitments. Explore different ways light, form or interaction could create the desired experience. |
| A previous Design Brief | Use its insight and tension to generate stronger alternatives. Avoid repeating the interview. |

Try a revision that combines a quality from one idea with a rejection from another. Check whether the next round retains both. Changing where a camera clips may be shallow if the open question is how help begins. Form variations can be exactly right when the behavior is settled.

**Still open** — Conversation or visuals first, when to sketch, how many directions to show, how to converge, whether to end with a Concept Brief, and whether any later design stage needs its own skill. Do not turn proposals into requirements.

## How to learn from each experiment

- Choose one behavior and agree on success before rewriting. Give the maker the skill and a minimal prompt for manual trials in fresh chats across agents. Keep hidden project context and expected answers out. Do not automate the design evaluation.
- Compare the same short request with and without the relevant skill. Keep the handcrafted Nova prompt as a separate reference when available. Inspect the actual exchange, visuals, interactions and files. Record user effort and what surprised the maker.
- Assess only relevant dimensions. Across the library these include concept strength, visual character, meaningful variation, 3D interaction, mechanical plausibility, export integrity and user effort. Mark untested dimensions explicitly. Separate renders, simulations, file checks, printed parts and working assemblies.
- Locate the failure in the brief, reasoning, taste selection, geometry, renderer, interaction or routing. Change one thing, repeat the case and check for regressions. Use Nova, a lamp and a bedside jewelry box as familiar cases. Reserve an unfamiliar object for a holdout. Keep changes that generalize. One approved trial establishes a baseline.
- Public examples should be beautiful, runnable and honest about physical testing. Show how to try one skill and when Studio helps. Keep private transcripts, recordings and identifying details out of the repository.

## Maintaining this file

After a material project decision or manual trial, update the current state and relevant experiment here in the same working session. Record the date, evidence, decision, reason and next unresolved question. Link the exact version where possible. Mark proposals, assistant observations and maker approvals distinctly. Preserve the reason behind superseded decisions. Use Git history for old wording.

If newer user guidance conflicts with this record, follow the user and update the affected decision. Keep a single current account here. Never silently rewrite a tested baseline or infer approval from a suggestion.
