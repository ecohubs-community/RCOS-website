**RCOS — Regenerative Community Operating System**

# Onboarding Protocol

- **Generated:** 2026-12-25
- **Source (latest version):** [https://rcos.ecohubs.community/articles/rcos-templates/layer-1/onboarding-protocol](https://rcos.ecohubs.community/articles/rcos-templates/layer-1/onboarding-protocol)
- **All RCOS templates:** [https://rcos.ecohubs.community/articles/rcos-templates](https://rcos.ecohubs.community/articles/rcos-templates)

---
- **Layer:** 1 — Membership System
- **Status:** Template — adapt for your community
- **RCOS reference:** [§3.2](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.2), [§3.3](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.3), [§3.8](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.8)

> Defines how a person becomes a member: the admission criteria, the onboarding steps, the membership state they start in, and how the trial period is evaluated and recorded.

---

## Admission Criteria

*RCOS clauses: [3.2.3](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.2.3), [3.2.4](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.2.4)*

<details data-kind="rationale">
<summary>Why write down who gets in?</summary>

Admission is the moment a stranger becomes bound by — and protected by — the community's rules. If the criteria are informal, the decision collapses into whoever happens to like the applicant. Written criteria make admission a governance act, not a social favor, and make rejection defensible on grounds the community can point to.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

State the explicit conditions under which an applicant may be admitted. Each criterion should be testable from the application itself or from an external check. The sentences below the list come from the standard; keep them.

</details>

1. _<Criterion 1, e.g. alignment with the primary purpose and Layer 0 identity constraints.>_
2. _<Criterion 2, e.g. willingness to actively contribute in at least one recognized category.>_
3. _<Criterion 3, e.g. no prior forced exit or rejection within the last X months.>_
4. _<Criterion 4, e.g. completion of the application form in good faith — no misrepresentation.>_

Membership starts only through this onboarding process. Informal, implicit, or retroactive membership is not permitted.

## Onboarding Steps

*RCOS clauses: [3.2.1](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.2.1), [3.2.2](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.2.2)*

<details data-kind="rationale">
<summary>Why make the process a fixed sequence?</summary>

Consent to governance only means something if the member has actually seen the governance. A fixed sequence — review, consent, technical setup — ensures every Full Member crossed the same threshold in the same order, so nobody slips into full rights without having encountered the constraints that come with them.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

The first three steps are required by the standard (§3.2.2); keep them. Then list, in order, the remaining steps every new member must complete to move from applicant to Full Member, including any tooling and access.

</details>

1. Review all RCOS-Core artifacts of the community (Layers 0–6), including this protocol.
2. Explicitly consent to the Layer 0 and Layer 1 rules by signing the Membership Agreement.
3. Have the initial membership state declared and recorded.
4. _<Step 4, e.g. get an onboarding buddy and complete the orientation on safety and conflict processes.>_
5. _<Step 5, e.g. set up required tooling (wallet, accounts, identity).>_
6. _<Step 6, e.g. join member-only communication channels.>_
7. _<Step 7, e.g. be granted any required permissions for governance participation.>_
8. _<Step 8, e.g. onboarding completion recorded — membership state transitions to Full Member.>_

## Initial Membership State

*RCOS clauses: [3.1.2](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.1.2), [3.1.4](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.1.4), [3.2.2](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.2.2)*

<details data-kind="rationale">
<summary>Why assign a state at the end of onboarding?</summary>

Between "applicant approved" and "fully integrated" there is a real gap — permissions, access, and expectations all change. Declaring the exact state a new member holds at each step removes ambiguity about what they can do right now, and prevents unintentional grants of rights before onboarding is complete.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

State the membership states a member transitions through during onboarding, and what triggers each transition. Reference the Membership State Registry.

</details>

- After review and consent (step 3): _<e.g. Trial Member.>_
- On onboarding completion: _<e.g. Full Member (automatic upon completion).>_

## Trial and Evaluation

*RCOS clauses: [3.3.1](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.3.1), [3.3.2](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.3.2), [3.3.3](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.3.3), [3.3.4](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.3.4)*

<details data-kind="rationale">
<summary>Why bound the trial period?</summary>

An unbounded trial is a second-class membership that never ends — all obligations, fewer rights. Fixing the duration, the criteria, and the failure path forces a decision point: either the new member transitions into full standing or a defined exit runs. It prevents the trial state from becoming a permanent holding pen.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

Define the duration, evaluation criteria, transition decision, grace period, failure path, and any extension rules. Trial rights are defined in the Membership State Registry.

</details>

- **Duration:** _<e.g. 30 days from signing the Membership Agreement.>_
- **Evaluation criteria:** _<e.g. all onboarding steps completed and recorded.>_
- **Transition decision:** _<e.g. automatic on completion; or vote-based.>_
- **Grace period:** _<e.g. additional X days if onboarding not complete on time.>_
- **Failure to complete:** _<e.g. exit process triggered automatically after total period elapses.>_
- **Extension:** _<e.g. one-time X-day extension on request.>_
- **Rights during trial:** _<reference Membership State Registry.>_
- **Obligations during trial:** _<reference Membership Agreement for Trial Members; every obligation is explicit, even where rights are limited.>_
- **Re-application block:** _<e.g. members exited due to incomplete onboarding may not reapply for X months.>_

A trial never continues without a decision. If it does not lead to full membership, the exit or extension process defined above starts.

## Completion Record

*RCOS clauses: [3.8.2](https://rcos.ecohubs.community/standard/core/0.1/layer-1-membership-system#3.8.2)*

<details data-kind="rationale">
<summary>Why keep the record permanent?</summary>

The completion record is the evidence that a member consented to a specific version of the rules on a specific date. Losing or editing it would make it impossible to answer, months or years later, "what exactly did they agree to?" — which is the only question that matters when a dispute arrives.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

State where the completion record is kept, what it captures (timestamp, artifact versions consented to), and the retention rule.

</details>

_<Description of the onboarding completion record — where it lives, what it captures, and that it is retained permanently after exit.>_

---

## Ratification Record

- **Adopted:** <YYYY-MM-DD>
- **Decision type:** Strategic
- **Version:** <version>
- **Decision record:** <link to decision record>
