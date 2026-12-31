# Object Skills

Updated 2026-12-31 · Experiment 002 · Defining the first test

## Pick up here

**How can different concepts deliver the same practical change and feeling?** The ideal starting point for `object-explore-concepts` is a natural description of what the maker wants to make, what it should solve, why that matters and how it should feel. A previous Design Brief is welcome. No template or prior skill is required.

**Next conversation** — Agree on what the first creative response should do with that context. Use a richer request for the main trial. Keep “a cute desk lamp” as a separate test of how the agent handles missing context.

**Proposed success signal** — The maker can point to a difference that matters and say what to take further. A follow-up combines what they liked, preserves what they ruled out and adds something new. Compare the same request with and without the skill in fresh chats. No results yet.

| Work | State | Evidence or next decision |
| --- | --- | --- |
| 001 · Discover intent | V4 approved as a standalone baseline | [Tested files](https://github.com/reginz/object-skills/tree/feb555c11286790b11cf27dc766943102ef7845b/experiments/001/object-discover-intent) · [What changed](#experiment-001--discover-intent) |
| 002 · Explore concepts | Proposed, no implementation | [Entry cases and open questions](#experiment-002--explore-concepts) |
| [Object Studio](skills/object-studio/SKILL.md) | Existing bundle unchanged | Integration and future routing remain open |

## Decisions to carry forward

| Decision | Why it matters in the next session |
| --- | --- |
| Every skill works alone and gains depth from supplied context. | A brief saves questions. Requiring one blocks people who already know what they want. |
| Discovery and ideation have different jobs. | With “this room feels wrong, maybe a lamp,” the lamp may be a guess. With “explore lamps,” honor the chosen task. |
| The maker participates in manual testing. | A transcript can show what was asked. Only the maker can report which question revealed something or felt like work. |
| Preserve V4 and keep experiments separate from Studio. | A stable comparison lets us tell whether a change actually helps. |

## Experiment 002 · Explore concepts

**Working name** — `object-explore-concepts`. No implementation or output format has been approved.

**Proposed first test** — Can the agent offer genuinely different ways to solve the same problem and evoke the intended feeling? Start with one case and repeat it before expanding coverage.

| Entry | What to look for |
| --- | --- |
| Proposed primary case — “I want to make a desk lamp so I can sketch after dinner. The ceiling light makes the whole room feel like an office. I want my desk to feel like a little hideaway.” | Show how each concept supports sketching and creates that feeling. Keep the lamp commitment. |
| Sparse case — “I want to make a cute desk lamp.” | Offer creative momentum. Ask only if the answer would change the directions. Avoid an arbitrary finished lamp or a discovery questionnaire. |
| A translucent, 3D-printed lamp inspired by bioluminescent sea creatures | Preserve those commitments. Explore different ways light, form or interaction could create the desired experience. |
| A previous Design Brief | Use its insight and tension to generate stronger alternatives. Avoid repeating the interview. |

Try a revision that combines a quality from one idea with a rejection from another. Check whether the next round retains both. Changing where a camera clips may be shallow if the open question is how help begins. Form variations can be exactly right when the behavior is settled.

### Research note · 2026-12-31 · Proposed for testing

The [existing concepts skill](skills/object-concepts/SKILL.md) checks silhouette and action. Both can miss the effect on the surroundings. Two lamps can look different and light a desk identically. Two similar lamps can change the room in different ways.

- [Grcic on Mayday](https://professional.flos.com/en-US/us/stories/stories-mayday-anniversary/) drew possible placements and borrowed from mechanics’ lights. Sketch the object in use and look outside its category for a useful behavior.
- [Barber and Osgerby on Bellhop](https://flos.com/en/us/bellhop-glass.html) explain how changing where light bounces or glows changes the area that feels illuminated. [OXO on Good Grips](https://www.oxo.com/blog/behind-the-scenes/behind-design-oxos-iconic-good-grips-handles) shows how material properties and details invite a particular touch. Ask what physical effect creates the feeling.
- [Design Heuristics research](https://www.designheuristics.com/wp-content/uploads/2014/06/Design-Heuristics-as-a-Tool-to-Improve-Innovation.pdf) tracked changes between sketches. Try transforming one idea before discarding it.
- Emil’s get-creative separates fixed rules, alternative approaches and tunable values. Preserve that distinction. A generator is useful once the maker wants to refine a family of forms.

**Candidate trial** — Keep the scene and practical task constant. Explore different ways to produce the desired feeling. Hide concept names and persuasive descriptions. Can the maker tell what changes in use and which quality to develop? This is a hypothesis. No manual trial has run.

**Still open** — Conversation or visuals first, when to sketch, how many directions to show, how to converge, whether to end with a Concept Brief, and whether any later design stage needs its own skill. Do not turn proposals into requirements.

## What we are building

Help someone turn an ordinary idea into a thoughtful physical object, a useful interactive study and, when appropriate, a prototype they can make. Each real object should teach us a design decision we can reuse. Make that judgment accessible to designers, engineers and first-time makers.

The inspiration from Emil Kowalski is the practice of explaining how to make a decision, why it matters and how to see the difference in finished work. Teach a process. Keep personal taste, particular forms and favorite materials out of the defaults. Beauty, play, attachment and curiosity are valid reasons to make something.

### Why Nova matters

One carefully written prompt produced an interactive keychain study with control over form, expression, material appearance and assembly views. The maker printed a first enclosure. Three earlier iterations of the broader library did not reliably reproduce the quality of that experience. Those iterations are separate from the four discovery versions below.

Learn which decisions the prompt supplied and which an agent can infer, propose or ask about. A successful result need not resemble Nova or have the same controls. The available build report describes fit conflicts, assumed components and draft exports. Only the first enclosure print is confirmed. Full assembly, electronics fit and manufacturing readiness remain unverified. Retrieve the original prompt before attributing a decision to its wording.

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

**Source files** — [Interview and brief](experiments/001/object-discover-intent/SKILL.md) · [Design principles](experiments/001/object-discover-intent/principles.md). Revisit V4 if a failure recurs in fresh trials. Keep the approved snapshot available for comparison.

## How to learn from each experiment

- Choose one behavior and agree on success before rewriting. Give the maker the skill and a minimal prompt for manual trials in fresh chats across agents. Keep hidden project context and expected answers out. Do not automate the design evaluation.
- Compare the same short request with and without the relevant skill. Keep the handcrafted Nova prompt as a separate reference when available. Inspect the actual exchange, visuals, interactions and files. Record user effort and what surprised the maker.
- Assess only relevant dimensions. Across the library these include concept strength, visual character, meaningful variation, 3D interaction, mechanical plausibility, export integrity and user effort. Mark untested dimensions explicitly. Separate renders, simulations, file checks, printed parts and working assemblies.
- Locate the failure in the brief, reasoning, taste selection, geometry, renderer, interaction or routing. Change one thing, repeat the case and check for regressions. Use Nova, a lamp and a bedside jewelry box as familiar cases. Reserve an unfamiliar object for a holdout. Keep changes that generalize. One approved trial establishes a baseline.
- Public examples should be beautiful, runnable and honest about physical testing. Show how to try one skill and when Studio helps. Keep private transcripts, recordings and identifying details out of the repository.

## Evidence still missing

The original Nova prompt paired with its actual playground, controlled cross-agent comparisons and an unfamiliar holdout would strengthen the evidence. Retrieve those when the relevant comparison starts. None is required to discuss Experiment 002.

## Recent changes

- **2026-12-31 · 002** — Added design research and a proposed test of how each concept changes the experience. No skill changes.

- **2026-12-31 · 002** — The maker clarified that standalone use can include rich context. The primary test now exercises creative interpretation. The sparse case tests clarification.

- **2026-12-31 · Context** — Moved the live project record here. [AGENTS.md](AGENTS.md) tells contributors how to maintain it. Git tracks previous versions.
- **2026-12-31 · 002** — The maker corrected the assumption that ideation starts from a formal brief. The initial test proposal used the shortest standalone request.
- **2026-12-31 · 001** — The maker approved the companion trial. Preserved [V4](https://github.com/reginz/object-skills/commit/feb555c11286790b11cf27dc766943102ef7845b) independently of the existing library.
