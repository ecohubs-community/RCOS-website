**RCOS – Regenerative Community Operating System**

# Lernprotokoll

- **Vorlage:** basiert auf [RCOS-Core v0.1](https://rcos.ecohubs.community/de/standard/core/0.1) (Vorlage vom 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Schicht:** 6 — Evolution & Anpassung
- **Status:** Vorlage — an deine Gemeinschaft anpassen; wird aktualisiert, wenn lernrelevante Ereignisse eintreten
- **RCOS-Referenz:** [§8.4](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.4), [§8.6](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6)

> Dokumentiert größere Fehler, Anpassungen, Rücknahmen und systemische Erkenntnisse. Wiederkehrende Fehlermuster müssen eine strukturelle Überprüfung auslösen, keine individuelle Schuldzuweisung. Einträge werden vorangestellt (neueste zuerst).

---

## Was ein lernrelevantes Ereignis ausmacht

*RCOS-Klauseln: [8.4.1](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.4.1), [8.4.4](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.4.4), [8.6.5](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6.5), [8.7.4](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.7.4)*

<details data-kind="rationale">
<summary>Warum den Auslöser explizit definieren?</summary>

Wenn „daraus sollten wir lernen" dem individuellen Ermessen überlassen wird, sind die härtesten Lektionen — jene, die mit Konflikten, Scheitern oder Peinlichkeit verbunden sind — am ehesten diejenigen, die undokumentiert bleiben. Die konkreten Ereignisse zu benennen, die einen Eintrag erzeugen MÜSSEN, nimmt die Frage aus dem Moment heraus und stellt sicher, dass unbequeme Erkenntnisse festgehalten werden, anstatt stillschweigend unter den Tisch zu fallen.

</details>

<details data-kind="instructions">
<summary>Wie du das ausfüllst</summary>

Die ersten vier Ereignisse und der Satz unter der Liste stammen aus dem Standard; behalte sie bei und lege fest, was „größer“ für euch bedeutet. Ergänze weitere Ereignisse, benenne, wer das Protokoll pflegt, und lege den Rhythmus der Zusammenfassung fest.

</details>

Ein Eintrag MUSS erstellt werden, wenn eines der folgenden Ereignisse eintritt:

- Ein größeres Versagen. _<Was zählt, z. B. ein Ausfall, der Schaden, Verwirrung oder wiederholten Prozesszusammenbruch verursacht hat.>_
- Eine größere Anpassung. _<Was zählt, z. B. eine Änderung, die die Funktionsweise einer Schicht erheblich verändert.>_
- Eine Rücknahme. _<Was zählt, z. B. eine Entscheidung, die rückgängig gemacht oder zurückgenommen wird oder einer anderen verabschiedeten Regel widerspricht.>_
- Eine systemische Erkenntnis. _<Was zählt, z. B. dasselbe Problem taucht an anderer Stelle ein zweites Mal auf.>_
- _<Ein Experiment wird abgeschlossen (Erfolg, Misserfolg oder vorzeitiger Abbruch).>_
- _<Ein Konflikt eskaliert bis zur Governance-Stufe der Konfliktlösungsleiter.>_
- _<Ein Beinahe-Vorfall: eine Situation, die erheblichen Schaden hätte verursachen können, aber rechtzeitig erkannt wurde.>_
- _<Jedes Ereignis, das die Gemeinschaft gemeinsam als lernwürdig einstuft.>_

> Größeres Versagen und größere Anpassungen werden nie gelöscht oder verborgen. Wiederholte Fehlermuster führen zu einer strukturellen Überprüfung, nicht zu individueller Schuldzuweisung.

_<Kleinere betriebliche Anpassungen, Routineentscheidungen und individuelle Probleme, die in den frühen Stufen der Konfliktlösungsleiter vollständig gelöst werden, erfordern keinen Eintrag im Lernprotokoll.>_

**Verantwortlichkeit:** _<Rolle, die dafür verantwortlich ist, dass Einträge erstellt und gepflegt werden.>_

**Zusammenfassungsrhythmus:** _<Das Lernprotokoll wird beim Reflexions- & Lerntreffen überprüft; die benannte Rolle bereitet eine kurze Zusammenfassung der Einträge seit der letzten Überprüfung vor und weist auf wiederkehrende Muster hin.>_

---

_Noch keine Einträge. Der erste Eintrag wird hinzugefügt, wenn das erste lernrelevante Ereignis eintritt._

---

## Eintragsformat

*RCOS-Klauseln: [8.4.2](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.4.2), [8.4.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.4.3), [8.6.5](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6.5)*

<details data-kind="rationale">
<summary>Warum eine feste Eintragsvorlage?</summary>

Freie Reflexion ist wertvoll, lässt sich aber nicht aggregieren. Ein einheitliches Schema — Auslöser, Signale, was sich geändert hat, Ergebnis, Verantwortliche*r für die Nachverfolgung — ermöglicht es, Einträge über Jahre hinweg nach wiederkehrenden Mustern zu durchsuchen und einzelne Vorfälle in strukturelle Erkenntnisse umzuwandeln. Es zwingt außerdem jeden Eintrag, eine verantwortliche Person zu benennen, damit Lernen nicht bei „wir haben es bemerkt" endet.

</details>

<details data-kind="instructions">
<summary>Wie du das ausfüllst</summary>

Verwende die unten stehende Vorlage für jeden Eintrag. Jedes Feld erzwingt einen anderen Blickwinkel auf das Ereignis; überspringe nicht die verantwortliche Person für die Nachverfolgung. Der Satz unter der Vorlage stammt aus dem Standard; behalte ihn bei.

</details>

```markdown
## <JJJJ-MM-TT> — <Kurztitel>

- **Auslöser:** <Was ist passiert, das diesen Eintrag veranlasst hat>
- **Betroffene Schichten/Artefakte:** <z. B. Schicht 2 — Governance-Protokoll>
- **Was geschehen ist und warum es wichtig war:** <Kurze Beschreibung>
- **Signale, Belege oder Schwellen, die zum Handeln geführt haben:** <Woran das Problem sichtbar wurde>
- **Was geändert, versucht oder beendet wurde:** <Entscheidung, Experiment oder Regeländerung>
- **Ergebnis:** <Resultat nach Überprüfung, falls bekannt>
- **Verantwortliche*r für Nachverfolgung und Frist:** <Name / Rolle und Datum, oder „keine">
```

> Mitglieder können Einträge gemäß den Regeln zum Informationszugang im Betriebshandbuch (Schicht 5) lesen.
