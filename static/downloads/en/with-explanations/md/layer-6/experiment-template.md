**RCOS — Regenerative Community Operating System**

# Experiment Template

- **Template:** based on [RCOS-Core v0.1](https://rcos.ecohubs.community/standard/core/0.1) (template dated 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Layer:** 6 — Evolution & Adaptation
- **Status:** Template — use to propose a time-bounded experiment
- **RCOS reference:** [§8.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3), [§8.7](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.7)

> Experiments let the community try a change without permanently adopting it. To stay safe, every experiment must be time-bounded, labeled, and auto-expiring — and must record its results in the Learning Log.

---

## Required Fields

*RCOS clauses: [8.3.1](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3.1), [8.3.2](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3.2), [8.3.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3.3), [8.3.4](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3.4), [8.3.5](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3.5), [8.7.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.7.3)*

<details data-kind="rationale">
<summary>Why require these fields?</summary>

Without scope, duration, success criteria, and rollback, an "experiment" is just a permanent change with friendlier branding. Forcing every proposal to specify what it changes, when it ends, how it will be reviewed, and how it will be rolled back keeps experimentation reversible — and prevents the experiment label from being used to bypass deliberation.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

Fill each field. Maximum duration is set by your Change Protocol. The decision type and authority must come from the Decision Matrix. The plain-text sentences come from the standard; keep them.

</details>

- **Title:** _<short experiment name.>_
- **Proposer:** _<member name.>_
- **Decision type:** _<per the Decision Matrix, e.g. Strategic.>_
- **Scope:** _<exactly what is being tried, and what explicitly stays unchanged; which artifacts and behaviors are affected.>_
- **Duration:** _<start date — end date; maximum duration as set by the Change Protocol.>_
- **Review checkpoints:** _<at minimum one midpoint check-in; specify dates and what is reviewed.>_
- **Success criteria:** _<observable conditions that would justify making the change permanent.>_
- **Failure criteria:** _<observable conditions that would terminate the experiment early.>_
- **Rollback conditions and process:** _<what triggers rollback and how it is executed.>_
- **Authorized decision path:** _<who may start, extend, modify, or terminate the experiment, per the Decision Matrix.>_
- **Limits:** This experiment does not override any Layer 0 invariant and does not bypass the governance rules of Layer 2.
- **Labelling:** All artifacts affected by the experiment are explicitly labelled as experimental for its duration.
- **Safety suspension:** If the experiment brings a safety risk, coercion, or sustained harm, it is suspended or ended immediately and reviewed afterwards. _<Who may do this, per the Change Protocol.>_

## Expiry and Renewal

*RCOS clauses: [8.3.4](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3.4)*

<details data-kind="rationale">
<summary>Why must experiments expire?</summary>

The community needs the option to revert. Auto-expiry forces a deliberate decision to make the change permanent — not a slow drift in which nobody remembers it was ever conditional.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

The first sentence comes from the standard; keep it. Then state the renewal mechanism and the obligation to record results in the Learning Log.

</details>

- The experiment ends on its expiration date unless an authorized decision renews it. _<How a renewal is decided, e.g. a new proposal and a new Strategic vote.>_
- _<Results and learnings are recorded in the Learning Log.>_

---

## Outcome Record (filled in at experiment end)

- **End date:**
- **Outcome:** _<Adopted permanently / Rolled back / Modified and re-run / Terminated early>_
- **Decision record:** _<link to vote or decision>_
- **Learning Log entry:** _<link>_
- **Summary:** _<two to four sentences on what was tried, what was observed, and what was decided.>_
