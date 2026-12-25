**RCOS – Regenerative Community Operating System**

# Experiment-Vorlage

- **Vorlage:** basiert auf [RCOS-Core v0.1](https://rcos.ecohubs.community/de/standard/core/0.1) (Vorlage vom 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Schicht:** 6 — Evolution & Anpassung
- **Status:** Vorlage — verwende sie, um ein zeitlich begrenztes Experiment vorzuschlagen
- **RCOS-Referenz:** [§8.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3), [§8.7](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.7)

> Experimente erlauben es der Gemeinschaft, eine Änderung auszuprobieren, ohne sie dauerhaft zu übernehmen. Damit das sicher bleibt, muss jedes Experiment zeitlich begrenzt, gekennzeichnet und automatisch ablaufend sein — und seine Ergebnisse im Lernprotokoll festhalten.

---

## Pflichtfelder

*RCOS-Klauseln: [8.3.1](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3.1), [8.3.2](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3.2), [8.3.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3.3), [8.3.4](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3.4), [8.3.5](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3.5), [8.7.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.7.3)*

<details data-kind="rationale">
<summary>Warum sind diese Felder erforderlich?</summary>

Ohne Umfang, Dauer, Erfolgskriterien und Rollback ist ein „Experiment" nur eine dauerhafte Änderung mit freundlicherem Etikett. Indem jeder Vorschlag angeben muss, was er ändert, wann er endet, wie er überprüft wird und wie er rückgängig gemacht wird, bleibt Experimentieren umkehrbar — und das Experiment-Label kann nicht dazu verwendet werden, die Beratung zu umgehen.

</details>

<details data-kind="instructions">
<summary>Wie du das ausfüllst</summary>

Fülle jedes Feld aus. Die maximale Dauer wird durch dein Änderungsprotokoll festgelegt. Entscheidungstyp und Entscheidungsbefugnis müssen aus der Entscheidungsmatrix stammen. Die Sätze ohne Platzhalter stammen aus dem Standard; behalte sie bei.

</details>

- **Titel:** _<kurzer Experimentname.>_
- **Vorschlagende Person:** _<Name des Mitglieds.>_
- **Entscheidungstyp:** _<gemäß der Entscheidungsmatrix, z. B. Strategisch.>_
- **Umfang:** _<was genau ausprobiert wird und was ausdrücklich unverändert bleibt; welche Artefakte und Verhaltensweisen betroffen sind.>_
- **Dauer:** _<Startdatum — Enddatum; maximale Dauer gemäß Änderungsprotokoll.>_
- **Überprüfungszeitpunkte:** _<mindestens ein Zwischencheck; gib Termine und Prüfgegenstände an.>_
- **Erfolgskriterien:** _<beobachtbare Bedingungen, die eine dauerhafte Übernahme der Änderung rechtfertigen würden.>_
- **Abbruchkriterien:** _<beobachtbare Bedingungen, die das Experiment vorzeitig beenden würden.>_
- **Rollback-Bedingungen und -Prozess:** _<was ein Rollback auslöst und wie es durchgeführt wird.>_
- **Autorisierter Entscheidungspfad:** _<wer das Experiment gemäß der Entscheidungsmatrix starten, verlängern, ändern oder beenden darf.>_
- **Grenzen:** Dieses Experiment setzt keine Invariante der Schicht 0 außer Kraft und umgeht nicht die Governance-Regeln der Schicht 2.
- **Kennzeichnung:** Alle vom Experiment betroffenen Artefakte sind für dessen Dauer ausdrücklich als experimentell gekennzeichnet.
- **Sicherheitsaussetzung:** Verursacht das Experiment ein Sicherheitsrisiko, Zwang oder anhaltenden Schaden, wird es sofort ausgesetzt oder beendet und danach überprüft. _<Wer das darf, gemäß Änderungsprotokoll.>_

## Ablauf und Verlängerung

*RCOS-Klauseln: [8.3.4](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3.4)*

<details data-kind="rationale">
<summary>Warum müssen Experimente ablaufen?</summary>

Die Gemeinschaft braucht die Möglichkeit, Änderungen rückgängig zu machen. Automatisches Ablaufen erzwingt eine bewusste Entscheidung, die Änderung dauerhaft zu übernehmen — statt eines schleichenden Drifts, bei dem sich niemand mehr erinnert, dass sie jemals vorläufig war.

</details>

<details data-kind="instructions">
<summary>Wie du das ausfüllst</summary>

Der erste Satz stammt aus dem Standard; behalte ihn bei. Halte danach den Verlängerungsmechanismus und die Pflicht zur Ergebniserfassung im Lernprotokoll fest.

</details>

- Das Experiment endet an seinem Ablaufdatum, sofern es nicht durch eine autorisierte Entscheidung verlängert wird. _<Wie über eine Verlängerung entschieden wird, z. B. neuer Vorschlag und neue strategische Abstimmung.>_
- _<Ergebnisse und Erkenntnisse werden im Lernprotokoll festgehalten.>_

---

## Ergebnisprotokoll (wird am Ende des Experiments ausgefüllt)

- **Enddatum:**
- **Ergebnis:** _<Dauerhaft übernommen / Rückgängig gemacht / Angepasst und erneut durchgeführt / Vorzeitig beendet>_
- **Entscheidungsnachweis:** _<Link zur Abstimmung oder Entscheidung>_
- **Lernprotokoll-Eintrag:** _<Link>_
- **Zusammenfassung:** _<zwei bis vier Sätze darüber, was ausprobiert wurde, was beobachtet wurde und was entschieden wurde.>_
