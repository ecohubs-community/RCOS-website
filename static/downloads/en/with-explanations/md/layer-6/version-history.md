**RCOS — Regenerative Community Operating System**

# Version History

- **Template:** based on [RCOS-Core v0.1](https://rcos.ecohubs.community/standard/core/0.1) (template dated 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Layer:** 6 — Evolution & Adaptation
- **Status:** Template — adapt for your community; updated with each adopted change
- **RCOS reference:** [§8.2](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.2), [§8.6](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.6)

> The authoritative human-readable record of all adopted changes to your community's RCOS implementation. It shows which version is in force and keeps superseded rules accessible, with the dates during which they applied.

---

## Entry Format

*RCOS clauses: [8.2.1](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.2.1), [8.2.2](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.3](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.2.3), [8.2.4](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.2.4), [8.2.5](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.2.5), [8.6.4](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.6.4), [8.7.2](https://rcos.ecohubs.community/standard/core/0.1/layer-6-evolution-adaptation#8.7.2)*

<details data-kind="rationale">
<summary>Why record every adopted change?</summary>

Governance that cannot point to "what changed, when, and why" is indistinguishable from governance by whoever speaks loudest. A single append-only ledger of adopted changes — with the superseded versions preserved in version control — makes the current state of the rules unambiguous and gives members, auditors, and future stewards a way to reconstruct the path that got us here.

</details>

<details data-kind="instructions">
<summary>How to fill this in</summary>

First define how versions are numbered, how members tell which one is in force, and where superseded versions are kept. Then use the entry template below for every adopted change; the standard requires all of its fields except the decision type, layers, and artifacts, which are useful to have. New entries are prepended above the most recent. Do not edit historical entries — corrections are recorded as new entries.

</details>

- **Version identifiers:** _<numbering scheme, e.g. v1.0, v1.1, v2.0, and when each number goes up.>_
- **Version in force:** _<how it is determined, e.g. the most recent entry whose effective date has been reached.>_
- **Authoritative artifacts:** _<which documents count for compliance, and where they are.>_
- **Superseded versions:** Superseded rules stay accessible, together with the dates during which they were in force. _<Where they are kept.>_

```markdown
## <version> — <Short title>

- **Adopted:** <YYYY-MM-DD>
- **Effective date:** <YYYY-MM-DD>
- **Decision record:** <link to decision record>
- **Decision type:** <Operational / Strategic / Constitutional>
- **Authority:** <role or body that decided>
- **Mechanism and threshold:** <vote mechanism and threshold / delegated authority>
- **Summary:** <one to three sentences describing what changed.>
- **Layers affected:** <e.g. Layer 2, Layer 5>
- **Artifacts changed:** <list of artifacts>
- **Migration and compatibility:** <any transition rules or compatibility constraints; "none" if not applicable>
- **Supersedes:** <previous version and the dates it was in force>
```

---

## Current Version: v0.0 — Repository Initialized

- **Adopted:** N/A
- **Effective date:** <YYYY-MM-DD>
- **Decision record:** N/A — initial scaffold
- **Decision type:** N/A
- **Authority:** N/A
- **Mechanism and threshold:** N/A
- **Summary:** Templates initialized. All artifacts are templates — no rules are yet adopted.
- **Layers affected:** All (scaffold only)
- **Artifacts changed:** All files created as templates
- **Migration and compatibility:** None — initial state
- **Supersedes:** None

---

_New entries are prepended above this line._
