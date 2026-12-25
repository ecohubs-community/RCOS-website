**RCOS — Regenerative Community Operating System**

# Operations Manual

- **Template:** based on [RCOS-Core v0.1](https://rcos.ecohubs.community/standard/core/0.1) (template dated 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Layer:** 5 — Operations & Coordination
- **Status:** Template — adapt for your community
- **RCOS reference:** [§7.1](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.1), [§7.3](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.3), [§7.4](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.4), [§7.5](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.5), [§7.6](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.6)

> Describes how day-to-day work gets done: the core processes, ad-hoc responsibilities, how roles hand work to each other, workload limits, continuity when people are away, and where the documentation lives.

---

## Core Operational Processes

*RCOS clauses: [7.3.4](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.3.4), [7.7.2](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.7.2), [7.6.3](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.6.3)*

<details data-kind="rationale">
<summary>Why document critical processes?</summary>

If a process only lives in one person's head, the community depends on that person showing up — forever. Writing the critical processes down, with named owners, is what converts private knowledge into a community asset that survives handovers, absences, and exits.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

For every recurring critical process (onboarding, exit, proposal publication, contribution recording, meeting cadence, treasury management, platform access review), name an owner and link the documented procedure. Where no other artifact describes the steps, write them here. The sentence below the table comes from the standard; keep it.

</details>

| Process | Who | Documented procedure |
|---|---|---|
| _<Member onboarding>_ | _<role>_ | _<see Onboarding Protocol (Layer 1)>_ |
| _<Member exit>_ | _<role>_ | _<see Exit & Separation Protocol (Layer 1)>_ |
| _<Proposal publication>_ | _<role>_ | _<see Governance Protocol (Layer 2)>_ |
| _<Contribution recording>_ | _<role>_ | _<see Internal Economy Protocol (Layer 3)>_ |
| _<Recurring meeting>_ | _<facilitator>_ | _<agenda publication; notes; action tracking>_ |
| _<Treasury management>_ | _<finance steward>_ | _<see Treasury Ruleset (Layer 3)>_ |
| _<Platform access review>_ | _<infrastructure steward>_ | _<review cadence; access revocation for exited members>_ |

> Every critical process is documented so that it keeps running without the memory, goodwill, or informal knowledge of specific people.

## Temporary and Ad-Hoc Responsibilities

*RCOS clauses: [7.1.5](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.1.5), [7.1.4](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.1.4), [7.7.1](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.7.1)*

<details data-kind="rationale">
<summary>Why cap temporary responsibilities?</summary>

Ad-hoc tasks quietly calcify into permanent unpaid jobs — usually on whoever said yes once. A hard time-box and a forced review make the difference between "I covered for a week" and "apparently this is my role now."

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

The first point and the last sentence come from the standard; keep them. Then state how temporary responsibilities are documented and reviewed, and their maximum duration.

</details>

When a task or responsibility is assigned temporarily, it must be:

- Explicitly time-bounded from the outset, with a specific end date or completion condition.
- _<Documented as temporary at the time of assignment.>_
- _<Reviewed before the end date, and by whom.>_

_<Maximum duration of any temporary responsibility — e.g. 90 days.>_ At its end date a temporary responsibility either becomes a formal role in the Role Registry or ends. It never becomes ongoing by itself.

---

## Role and Domain Interfaces

*RCOS clauses: [7.6.3](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.6.3), [7.3.4](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.3.4)*

<details data-kind="rationale">
<summary>Why map handoffs explicitly?</summary>

Most operational failures happen not inside a role but between roles — at the boundaries where work moves from one owner to the next. Naming the handoffs turns invisible dependencies into reviewable ones, and prevents "I thought you had it" failures.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

For each pair of roles, domains, or meeting types that pass work to each other, name the handoff and the type of work transferred.

</details>

| From | To | Handoff |
|---|---|---|
| _<role>_ | _<role>_ | _<what is handed off>_ |
| _<e.g. Operations meeting>_ | _<e.g. Governance meeting>_ | _<e.g. topics that need a Strategic decision>_ |

## Workload Boundaries

*RCOS clauses: [7.4.1](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.4.1), [7.4.2](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.4.2), [7.4.3](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.4.3), [7.4.4](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.4.4), [7.7.3](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.7.3)*

<details data-kind="rationale">
<summary>Why make workload limits explicit?</summary>

Unbounded coordination load is the default failure mode of volunteer communities — it quietly burns out the most committed members until they leave. Explicit, reviewable limits make capacity a shared concern rather than a private burden.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

Set limits on meeting load and role load, response-time expectations, and the path for renegotiating responsibilities. The standard requires a limit for both meeting and role load, and that persistent overload goes to Layer 4 review or repair; keep that sentence.

</details>

- **Meeting load:** _<recurring meeting cadence and maximum duration; rules for extraordinary meetings.>_
- **Role load:** _<limit on the number of roles, scope, or expected hours per person; rule for flagging overload.>_
- **Response time expectations:** _<non-urgent async; urgent operational; safety-critical.>_
- **Renegotiation and relief:** _<process for redistributing responsibilities or arranging a substitute; resolution window.>_
- **Persistent overload:** Persistent overload, burnout risk, chronic non-participation, or dependency on over-functioning individuals goes to the Layer 4 review or repair process. _<How it is detected and who refers it.>_
- **Reviewing these limits:** _<how often, and through which decision they are changed.>_

## Operational Continuity

*RCOS clauses: [7.5.1](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.5.1), [7.5.2](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.5.2), [7.5.3](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.5.3)*

<details data-kind="rationale">
<summary>Why plan for continuity now?</summary>

A community that depends on one irreplaceable person is one illness, one conflict, or one exit away from collapse. Naming the single points of failure — honestly — and building handover into every role is what keeps the community surviving its founders.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

Name current single points of failure honestly. State the handover requirement and backup for each role and the cadence of continuity review. The first sentence comes from the standard; keep it.

</details>

- No core operation depends on a single person.
- **Current state:** _<honest list of single points of failure; plan and date to remove each one.>_
- **Handover mechanisms:** _<reference handover requirements per role in the Role Registry; handover must be completed before a role is vacated.>_
- **Backups:** _<who can step in for each core role, or why a backup is not feasible yet.>_
- **Continuity review cadence:** _<quarterly; ad hoc on role change.>_

## Information Flow and Anti-Gatekeeping

*RCOS clauses: [7.3.5](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.3.5), [7.7.4](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.7.4), [7.3.2](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.3.2)*

<details data-kind="rationale">
<summary>Why treat information access as a governance issue?</summary>

Whoever controls access to information controls the community, whether they mean to or not. Making access rules explicit — and disallowing sole points of access — is what prevents informal gatekeepers from accumulating the kind of power the governance system is supposed to check.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

State which records are open to which members, the response window for information requests, and what happens when access is withheld. The first point comes from the standard; keep it.

</details>

- No role or person is the sole point of access to information that others need. Information does not depend on informal intermediaries.
- _<Governance decisions accessible to all Full Members.>_
- _<Meeting notes published within X hours.>_
- _<Membership state and role assignments accessible.>_
- _<Contribution records accessible.>_
- _<Information request response window.>_
- _<Withholding access to information members are entitled to is an accountability trigger under Layer 4.>_

---

## Documentation Locations and Update Procedures

*RCOS clauses: [7.3.1](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.3.1), [7.3.2](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.3.2), [7.3.3](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.3.3), [7.6.3](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.6.3), [7.8.1](https://rcos.ecohubs.community/standard/core/0.1/layer-5-operations-coordination#7.8.1)*

<details data-kind="rationale">
<summary>Why name where every document lives?</summary>

If no one can say where the canonical version of something lives, there is no canonical version. Naming the location, owner, and review cadence for each document type is what makes the community's memory auditable rather than folkloric.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

For each document type, name the canonical location, who has access, the owner, and the review cadence. Then state which records are restricted. What a decision record contains comes from the standard; keep it.

</details>

| Document type | Location | Access | Owner | Review cadence |
|---|---|---|---|---|
| _<RCOS artifacts>_ | _<location>_ | _<who can read it>_ | _<owner>_ | _<cadence>_ |
| _<Member registry>_ | _<location>_ | _<who can read it>_ | _<owner>_ | _<cadence>_ |
| _<Meeting notes>_ | _<location>_ | _<who can read it>_ | _<owner>_ | _<cadence>_ |
| _<Governance proposals>_ | _<location>_ | _<who can read it>_ | _<owner>_ | _<cadence>_ |
| _<Contribution records>_ | _<location>_ | _<who can read it>_ | _<owner>_ | _<cadence>_ |

- **Decision records:** Every decision record shows the decision type and domain, the authorized role or body, the mechanism and threshold, the outcome, and the effective date.
- **Publication:** _<when records are published and who is notified.>_
- **Restricted records:** _<which records are not open to all members, why, and under what conditions someone gets access.>_

---

## Ratification Record

- **Adopted:** <YYYY-MM-DD>
- **Decision type:** Strategic
- **Version:** <version>
- **Decision record:** <link to decision record>
