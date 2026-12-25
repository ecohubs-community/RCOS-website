**RCOS — Regenerative Community Operating System**

# Change Protocol

- **Template:** based on [RCOS-Core v0.1](https://rcos.ecohubs.community/standard/core/0.1) (template dated 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Layer:** 6 — Evolution & Adaptation
- **Status:** Template — adapt for your community
- **RCOS reference:** [§8.1](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.1), [§8.5](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.5), [§8.6](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.6)

> Defines how the community's rules change: how a change is proposed, classified, reviewed, adopted or rejected, rolled out and rolled back — plus the narrow paths for emergency changes and experiments.

---

## How Changes Are Proposed

*RCOS clauses: [8.1.1](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.1.1), [8.1.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.1.3), [8.6.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.6.3), [8.8.1](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.8.1)*

<details data-kind="rationale">
<summary>Why require a structured proposal?</summary>

A change that arrives as a vague idea in chat cannot be evaluated, challenged, or rolled back later. Forcing every proposal through the same minimum shape — affected artifacts, rationale, risks, rollback — turns an opinion into a reviewable artifact and makes it impossible to slip a rule change past the community by accident.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

State who may propose and where proposals are submitted. Tie this to the Governance Protocol (Layer 2). The plain-text items in the list come from the standard; keep them. The other items are useful additions.

</details>

_<Any Full Member may propose a change to any RCOS artifact. State the submission channel.>_ Every proposal must include:

- _<Summary of the change and why it is needed.>_
- Affected artifacts, layers, and sections (with links).
- Whether it is a permanent change or a time-bounded experiment.
- Decision type and authorized decision path (per the Decision Matrix, Layer 2).
- Intended effect, scope, and known risks.
- Effective date and any transition period.
- What has to be migrated in existing roles, agreements, or records.
- _<Rollback plan and what would trigger it.>_

## How Proposals Are Classified

*RCOS clauses: [8.1.2](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.1.2), [8.1.4](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.1.4), [8.6.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Why classify by impact?</summary>

Not every change deserves the same friction. Typo fixes should not need a supermajority; constitutional shifts should not pass quietly. Mapping proposals to decision types — and defaulting unclear cases upward — makes the cost of a change proportional to its blast radius and protects Layer 0 from being eroded through small moves.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

Define what falls under Operational and Strategic, consistent with the Decision Matrix. What counts as Constitutional and the rules below the list come from the standard; keep them.

</details>

- **Operational:** _<wording corrections, formatting, minor content updates; no vote required; executed by the responsible role within delegated limits.>_
- **Strategic:** _<changes to Layer 1, 3, 4, or 5 content that affect member rights, processes, or structures.>_
- **Constitutional:** changes to Layer 0 (purpose, scope, invariants, identity constraints) or to the governance system itself (Layer 2).

> If classification is unclear, it defaults to the higher-impact type.
> Every proposal is either a permanent change or a time-bounded experiment. Experiments follow the Experiments section below.

## Review and Deliberation

*RCOS clauses: [8.1.2](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.1.2), [8.6.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.6.3), [8.7.1](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.7.1)*

<details data-kind="rationale">
<summary>Why enforce minimum deliberation windows?</summary>

Without a floor on deliberation time, any change can be rushed through on a slow day when few members are paying attention. Mandatory minimums — longer for higher-impact changes — guarantee that members who are travelling, ill, or simply busy still get a real chance to read, object, or show up.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

Set minimum deliberation periods for each decision type, and a ratification period for Constitutional changes. Operational changes can skip deliberation, but members must be able to see and question them. The sentence below the list comes from the standard; keep it.

</details>

- **Operational:** _<no deliberation required; published X days before it takes effect.>_
- **Strategic:** _<minimum X-day deliberation; deliberation venue.>_
- **Constitutional:** _<minimum Y-day deliberation; Z-day ratification period after the vote passes.>_

> No change takes effect instantly or implicitly, and every change can be reviewed.

## Adoption and Publication

*RCOS clauses: [8.2.1](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.2.1), [8.2.2](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.5](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.2.5), [8.6.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Why fixed publication steps?</summary>

A vote that passes but is never written down is the same as no vote at all — and worse, it creates a gap where whoever remembers the outcome gets to define it. Tight, ordered publication steps close that gap and make "what was adopted" a matter of record, not of memory.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

State the ordered steps that must run after a proposal passes, with time bounds. The Version History entry and the sentence below the list come from the standard; keep them.

</details>

When a proposal passes:

1. _<Proposal file moved to the passed-proposals archive within X days.>_
2. _<Affected artifacts updated within X days.>_
3. An entry is added to the Version History. _<By whom, within X days.>_
4. _<Status fields updated on affected artifacts.>_
5. _<All members are told what changes and from when.>_

> Informal, undocumented, or "understood" rule changes are not valid.

## Rejection

*RCOS clauses: [8.2.2](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.4](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.2.4), [8.6.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Why archive rejected proposals?</summary>

Rejected ideas carry as much signal as accepted ones — they show what the community considered and declined. Keeping rejections filed and accessible prevents the same proposal from reappearing under a new name every six months and gives future members a view of the paths not taken.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

State the archive location for rejected proposals and the re-vote conditions for revisiting the question.

</details>

When a proposal is rejected:

1. _<Proposal file moved to the rejected-proposals archive within X days.>_
2. _<No artifact changes made.>_
3. _<Re-vote mechanism applies if new information emerges (per the Decision Matrix, Layer 2).>_

## Transition and Migration

*RCOS clauses: [8.5.1](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.5.2](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.5.2), [8.6.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Why protect existing rights during transitions?</summary>

If new rules could silently rewrite existing agreements, membership would be meaningless — what you signed up for could be changed out from under you. Explicit transition rules guarantee that rights are not reduced retroactively and that people operating under the old rules are given time and notice before the ground shifts.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

State the rules protecting existing role holders, members, and records when a rule change takes effect, and how old rules are phased out. The first sentence below the list comes from the standard; keep it and define what high-impact means for you.

</details>

When a rule change affects existing roles, agreements, or records:

- _<Existing role holders notified before the change takes effect.>_
- _<Existing members' rights may not be reduced without consent or a Constitutional vote.>_
- _<Records that predate the change are not retroactively altered unless explicitly part of the proposal.>_
- _<A transition period may be defined in the proposal itself.>_
- _<How old rules are phased out: from when they no longer apply, and whether old and new rules apply side by side for a time.>_

**Irreversible or high-impact changes** get a longer deliberation or review period, a higher decision threshold where appropriate, and an explicit statement of the risks. _<What counts as high-impact; how much longer; which threshold.>_

## Rollback

*RCOS clauses: [8.1.5](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.1.5), [8.5.1](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.6.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Why make rollback symmetrical with adoption?</summary>

A change that cannot be undone through the same path that created it is a trap. Requiring rollback to use the original decision type keeps the door open for correction without letting a single member quietly reverse a community-level decision by calling it a "fix."

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

State how adopted changes are reviewed, and how they are revised or reverted. Using the same decision type and process as the original adoption is a good default. The last sentence comes from the standard; keep it.

</details>

**Review of adopted changes:** _<when and by whom an adopted change is evaluated, e.g. after X months; what leads to a revision or rollback, e.g. harm, instability, or an unintended concentration of power.>_

_<Any passed decision can be reversed through the same process as the original. Any Full Member may trigger a re-vote by submitting a written reasoned objection that was not considered during the original deliberation. Rollback uses the same decision type as the original.>_

> Where possible, a reversible change is preferred over an irreversible one.

## Emergency Changes

*RCOS clauses: [8.5.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.5.3), [8.6.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Why allow emergency changes at all?</summary>

Some harms unfold faster than a vote can be convened. A narrow, well-guarded emergency path lets the community respond to genuine safety or platform failures without handing anyone a general-purpose override. The mandatory report, review, and ratification-or-rollback cycle is what keeps emergency powers from becoming ordinary powers.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

If you do not allow emergency changes, say so and delete the rest. Otherwise define who can make one and under which conditions. The plain-text items come from the standard; keep them and fill in the time limits and bodies.

</details>

An emergency operational change may be made by _<role>_ only if all of the following conditions are met:

1. _<Immediate action required to prevent safety harm or platform failure.>_
2. _<A Full Member vote cannot be convened in time.>_
3. The change does not override a Layer 0 invariant.

Emergency changes must be:

- _<Reported to all Full Members within X hours.>_
- Time-bounded from the start. _<Maximum duration, e.g. X days.>_
- Reviewed afterwards. _<By whom and when, e.g. at the next community meeting.>_
- Ratified or rolled back. _<Through which decision type and within how many days; e.g. automatic rollback after Y days.>_

## Experiments

*RCOS clauses: [8.3.1](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3.1), [8.3.2](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3.2), [8.3.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3.3), [8.3.4](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3.4), [8.3.5](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.3.5), [8.7.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.7.3)*

<details data-kind="rationale">
<summary>Why treat experiments as a distinct mechanism?</summary>

The community needs a way to try new things without having to permanently adopt them to test them. Experiments create that space — but only if they are time-bounded, labeled, and auto-expiring. Without those guardrails, an "experiment" becomes the fastest way to install a permanent rule with no real deliberation.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

State who may propose an experiment and its maximum duration, and reference the Experiment Template for the full submission shape. The plain-text rules come from the standard; keep them. If you do not allow experiments, say so.

</details>

_<Who may propose an experiment, and how it is decided, e.g. any Full Member via a Strategic decision; maximum duration, e.g. X months. See the Experiment Template for the required fields.>_

- Every experiment defines its scope (what changes and what does not), its duration and review checkpoints, success and failure criteria, rollback conditions and process, and who may start, extend, modify, or end it.
- An experiment never overrides a Layer 0 invariant and never bypasses the governance rules of Layer 2.
- All affected artifacts are explicitly labeled as experimental.
- Every experiment has a fixed expiration date and ends on it unless an authorized decision renews it.
- If an experiment brings a safety risk, coercion, or sustained harm, it is suspended or ended immediately through a protective action and reviewed afterwards. _<Who may take the protective action.>_
- _<Results and learnings are recorded in the Learning Log.>_

---

## Ratification Record

- **Adopted:** <YYYY-MM-DD>
- **Decision type:** Constitutional
- **Version:** <version>
- **Decision record:** <link to decision record>
