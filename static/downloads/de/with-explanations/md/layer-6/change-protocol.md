**RCOS – Regenerative Community Operating System**

# Änderungsprotokoll

- **Vorlage:** basiert auf [RCOS-Core v0.1](https://rcos.ecohubs.community/de/standard/core/0.1) (Vorlage vom 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Schicht:** 6 — Evolution & Anpassung
- **Status:** Vorlage — an eure Gemeinschaft anpassen
- **RCOS-Referenz:** [§8.1](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.1), [§8.5](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.5), [§8.6](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6)

> Legt fest, wie sich die Regeln der Gemeinschaft ändern: wie eine Änderung vorgeschlagen, eingestuft, geprüft, angenommen oder abgelehnt, eingeführt und zurückgenommen wird — dazu die engen Wege für Notfalländerungen und Experimente.

---

## Wie Änderungen vorgeschlagen werden

*RCOS-Klauseln: [8.1.1](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.1.1), [8.1.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.1.3), [8.6.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6.3), [8.8.1](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.8.1)*

<details data-kind="rationale">
<summary>Warum ein strukturierter Vorschlag?</summary>

Eine Änderung, die als vage Idee im Chat auftaucht, kann nicht bewertet, angefochten oder später zurückgenommen werden. Indem jeder Vorschlag durch dieselbe Mindestform geleitet wird — betroffene Artefakte, Begründung, Risiken, Rücknahmeplan — wird eine Meinung zu einem überprüfbaren Artefakt, und es wird unmöglich, eine Regeländerung versehentlich an der Gemeinschaft vorbeizuschleusen.

</details>

<details data-kind="instructions">
<summary>Wie ihr das ausfüllt</summary>

Legt fest, wer vorschlagen darf und wo Vorschläge eingereicht werden. Verknüpft dies mit dem Governance-Protokoll (Schicht 2). Die Punkte ohne Platzhalter stammen aus dem Standard; behaltet sie bei. Die übrigen Punkte sind nützliche Ergänzungen.

</details>

_<Jedes Vollmitglied darf eine Änderung an jedem RCOS-Artefakt vorschlagen. Gebt den Einreichungskanal an.>_ Jeder Vorschlag muss enthalten:

- _<Zusammenfassung der Änderung und warum sie nötig ist.>_
- Betroffene Artefakte, Schichten und Abschnitte (mit Links).
- Ob es sich um eine dauerhafte Änderung oder ein zeitlich begrenztes Experiment handelt.
- Entscheidungstyp und autorisierter Entscheidungsweg (gemäß der Entscheidungsmatrix, Schicht 2).
- Beabsichtigte Wirkung, Umfang und bekannte Risiken.
- Datum des Inkrafttretens und etwaige Übergangsfrist.
- Was an bestehenden Rollen, Vereinbarungen oder Aufzeichnungen angepasst werden muss.
- _<Rücknahmeplan und was ihn auslösen würde.>_

## Wie Vorschläge klassifiziert werden

*RCOS-Klauseln: [8.1.2](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.1.2), [8.1.4](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.1.4), [8.6.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Warum nach Auswirkung klassifizieren?</summary>

Nicht jede Änderung verdient denselben Aufwand. Tippfehlerkorrekturen sollten keine Supermehrheit erfordern; verfassungsändernde Eingriffe sollten nicht still und leise durchgehen. Indem Vorschläge Entscheidungstypen zugeordnet werden — und unklare Fälle standardmäßig nach oben gestuft werden — wird der Aufwand einer Änderung proportional zu ihrem Wirkungsradius, und Schicht 0 wird davor geschützt, durch kleine Schritte ausgehöhlt zu werden.

</details>

<details data-kind="instructions">
<summary>Wie ihr das ausfüllt</summary>

Definiert, was unter „Operativ“ und „Strategisch“ fällt, passend zur Entscheidungsmatrix. Was als konstitutionell gilt und die Regeln unter der Liste stammen aus dem Standard; behaltet sie bei.

</details>

- **Operativ:** _<Formulierungskorrekturen, Formatierung, kleinere inhaltliche Aktualisierungen; keine Abstimmung erforderlich; wird von der zuständigen Rolle im Rahmen delegierter Befugnisse umgesetzt.>_
- **Strategisch:** _<Änderungen an Inhalten der Schichten 1, 3, 4 oder 5, die Mitgliedsrechte, Prozesse oder Strukturen betreffen.>_
- **Konstitutionell:** Änderungen an Schicht 0 (Zweck, Geltungsbereich, Invarianten, Identitätsbeschränkungen) oder am Governance-System selbst (Schicht 2).

> Wenn die Klassifikation unklar ist, wird standardmäßig der höhere Auswirkungstyp angenommen.
> Jeder Vorschlag ist entweder eine dauerhafte Änderung oder ein zeitlich begrenztes Experiment. Für Experimente gilt der Abschnitt „Experimente“ weiter unten.

## Prüfung und Beratung

*RCOS-Klauseln: [8.1.2](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.1.2), [8.6.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6.3), [8.7.1](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.7.1)*

<details data-kind="rationale">
<summary>Warum Mindestberatungsfristen vorschreiben?</summary>

Ohne eine Mindestberatungszeit kann jede Änderung an einem ruhigen Tag durchgepeitscht werden, wenn nur wenige Mitglieder aufpassen. Verbindliche Mindestfristen — länger bei größerer Tragweite — garantieren, dass Mitglieder, die verreist, krank oder einfach beschäftigt sind, eine echte Chance bekommen, zu lesen, Einwände zu erheben oder teilzunehmen.

</details>

<details data-kind="instructions">
<summary>Wie ihr das ausfüllt</summary>

Legt Mindestberatungsfristen für jeden Entscheidungstyp fest sowie eine Ratifizierungsfrist für konstitutionelle Änderungen. Operative Änderungen können ohne Beratung auskommen, aber Mitglieder müssen sie sehen und hinterfragen können. Der Satz unter der Liste stammt aus dem Standard; behaltet ihn bei.

</details>

- **Operativ:** _<Keine Beratung erforderlich; X Tage vor Inkrafttreten veröffentlicht.>_
- **Strategisch:** _<Mindestens X Tage Beratung; Beratungsort.>_
- **Konstitutionell:** _<Mindestens Y Tage Beratung; Z Tage Ratifizierungsfrist nach erfolgreicher Abstimmung.>_

> Keine Änderung tritt augenblicklich oder stillschweigend in Kraft, und jede Änderung kann überprüft werden.

## Annahme und Veröffentlichung

*RCOS-Klauseln: [8.2.1](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.2.1), [8.2.2](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.5](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.2.5), [8.6.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Warum feste Veröffentlichungsschritte?</summary>

Eine Abstimmung, die bestanden wird, aber nie schriftlich festgehalten wird, ist so gut wie keine Abstimmung — und schlimmer noch, sie schafft eine Lücke, in der derjenige, der sich an das Ergebnis erinnert, es definieren darf. Strikte, geordnete Veröffentlichungsschritte schließen diese Lücke und machen „was wurde beschlossen" zu einer Frage der Akten, nicht des Gedächtnisses.

</details>

<details data-kind="instructions">
<summary>Wie ihr das ausfüllt</summary>

Legt die geordneten Schritte mit Fristen fest, die nach Annahme eines Vorschlags durchlaufen werden müssen. Der Eintrag in der Versionshistorie und der Satz unter der Liste stammen aus dem Standard; behaltet sie bei.

</details>

Wenn ein Vorschlag angenommen wird:

1. _<Vorschlagsdatei wird innerhalb von X Tagen ins Archiv für angenommene Vorschläge verschoben.>_
2. _<Betroffene Artefakte werden innerhalb von X Tagen aktualisiert.>_
3. Ein Eintrag in der Versionshistorie wird hinzugefügt. _<Durch wen, innerhalb von X Tagen.>_
4. _<Statusfelder der betroffenen Artefakte werden aktualisiert.>_
5. _<Alle Mitglieder erfahren, was sich ändert und ab wann.>_

> Informelle, undokumentierte oder „stillschweigend verstandene“ Regeländerungen sind nicht gültig.

## Ablehnung

*RCOS-Klauseln: [8.2.2](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.4](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.2.4), [8.6.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Warum abgelehnte Vorschläge archivieren?</summary>

Abgelehnte Ideen sind ebenso aufschlussreich wie angenommene — sie zeigen, was die Gemeinschaft in Betracht gezogen und verworfen hat. Das Aufbewahren und Zugänglichmachen von Ablehnungen verhindert, dass derselbe Vorschlag alle sechs Monate unter neuem Namen wieder auftaucht, und gibt zukünftigen Mitgliedern einen Blick auf die nicht eingeschlagenen Wege.

</details>

<details data-kind="instructions">
<summary>Wie ihr das ausfüllt</summary>

Gebt den Archivort für abgelehnte Vorschläge und die Bedingungen für eine erneute Abstimmung an.

</details>

Wenn ein Vorschlag abgelehnt wird:

1. _<Vorschlagsdatei wird innerhalb von X Tagen ins Archiv für abgelehnte Vorschläge verschoben.>_
2. _<Keine Artefaktänderungen werden vorgenommen.>_
3. _<Mechanismus zur erneuten Abstimmung greift, wenn neue Informationen vorliegen (gemäß der Entscheidungsmatrix, Schicht 2).>_

## Übergang und Migration

*RCOS-Klauseln: [8.5.1](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.5.2](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.5.2), [8.6.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Warum bestehende Rechte während Übergängen schützen?</summary>

Wenn neue Regeln bestehende Vereinbarungen stillschweigend umschreiben könnten, wäre die Mitgliedschaft bedeutungslos — das, wofür ihr euch angemeldet habt, könnte unter euren Füßen geändert werden. Explizite Übergangsregeln garantieren, dass Rechte nicht rückwirkend eingeschränkt werden und dass Personen, die unter den alten Regeln arbeiten, Zeit und Vorankündigung erhalten, bevor sich die Grundlage ändert.

</details>

<details data-kind="instructions">
<summary>Wie ihr das ausfüllt</summary>

Legt die Regeln fest, die bestehende Rolleninhaber, Mitglieder und Aufzeichnungen schützen, wenn eine Regeländerung in Kraft tritt, und wie alte Regeln auslaufen. Der erste Satz unter der Liste stammt aus dem Standard; behaltet ihn bei und legt fest, was für euch weitreichend bedeutet.

</details>

Wenn eine Regeländerung bestehende Rollen, Vereinbarungen oder Aufzeichnungen betrifft:

- _<Bestehende Rolleninhaber werden vor Inkrafttreten der Änderung benachrichtigt.>_
- _<Bestehende Mitgliedsrechte dürfen nicht ohne Zustimmung oder eine konstitutionelle Abstimmung eingeschränkt werden.>_
- _<Aufzeichnungen, die vor der Änderung entstanden sind, werden nicht rückwirkend geändert, es sei denn, dies ist ausdrücklich Teil des Vorschlags.>_
- _<Eine Übergangsfrist kann im Vorschlag selbst festgelegt werden.>_
- _<Wie alte Regeln auslaufen: ab wann sie nicht mehr gelten und ob alte und neue Regeln eine Zeit lang nebeneinander gelten.>_

**Unumkehrbare oder weitreichende Änderungen** erhalten eine längere Beratungs- oder Prüfungsfrist, wo angemessen eine höhere Entscheidungsschwelle und eine ausdrückliche Benennung der Risiken. _<Was als weitreichend gilt; wie viel länger; welche Schwelle.>_

## Rücknahme

*RCOS-Klauseln: [8.1.5](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.1.5), [8.5.1](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.6.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Warum soll die Rücknahme symmetrisch zur Annahme sein?</summary>

Eine Änderung, die nicht auf demselben Weg rückgängig gemacht werden kann, auf dem sie entstanden ist, ist eine Falle. Indem die Rücknahme denselben Entscheidungstyp verwenden muss, bleibt die Tür für Korrekturen offen, ohne dass ein einzelnes Mitglied eine Entscheidung auf Gemeinschaftsebene stillschweigend rückgängig machen kann, indem es sie als „Korrektur" bezeichnet.

</details>

<details data-kind="instructions">
<summary>Wie ihr das ausfüllt</summary>

Legt fest, wie angenommene Änderungen überprüft und wie sie überarbeitet oder zurückgenommen werden. Derselbe Entscheidungstyp und Prozess wie bei der ursprünglichen Annahme ist ein guter Standardfall. Der letzte Satz stammt aus dem Standard; behaltet ihn bei.

</details>

**Überprüfung angenommener Änderungen:** _<wann und durch wen eine angenommene Änderung bewertet wird, z. B. nach X Monaten; was zu einer Überarbeitung oder Rücknahme führt, z. B. Schaden, Instabilität oder eine ungewollte Machtkonzentration.>_

_<Jede angenommene Entscheidung kann über denselben Prozess wie die ursprüngliche rückgängig gemacht werden. Jedes Vollmitglied kann eine erneute Abstimmung auslösen, indem es einen schriftlichen begründeten Einwand einreicht, der in der ursprünglichen Beratung nicht berücksichtigt wurde. Die Rücknahme verwendet denselben Entscheidungstyp wie das Original.>_

> Wo möglich, wird eine umkehrbare Änderung einer unumkehrbaren vorgezogen.

## Notfalländerungen

*RCOS-Klauseln: [8.5.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.5.3), [8.6.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Warum überhaupt Notfalländerungen zulassen?</summary>

Manche Schäden entfalten sich schneller, als eine Abstimmung einberufen werden kann. Ein enger, gut abgesicherter Notfallpfad ermöglicht es der Gemeinschaft, auf echte Sicherheitsrisiken oder Plattformausfälle zu reagieren, ohne jemandem einen allgemeinen Überstimmungsmechanismus in die Hand zu geben. Der verpflichtende Zyklus aus Bericht, Prüfung und Ratifizierung-oder-Rücknahme verhindert, dass Notfallbefugnisse zu gewöhnlichen Befugnissen werden.

</details>

<details data-kind="instructions">
<summary>Wie ihr das ausfüllt</summary>

Wenn ihr keine Notfalländerungen erlaubt, haltet das fest und löscht den Rest. Andernfalls definiert, wer sie unter welchen Bedingungen vornehmen darf. Die Punkte ohne Platzhalter stammen aus dem Standard; behaltet sie bei und ergänzt Fristen und Gremien.

</details>

Eine operative Notfalländerung darf von _<Rolle>_ nur vorgenommen werden, wenn alle folgenden Bedingungen erfüllt sind:

1. _<Sofortiges Handeln ist erforderlich, um Sicherheitsschäden oder Plattformausfälle zu verhindern.>_
2. _<Eine Abstimmung der Vollmitglieder kann nicht rechtzeitig einberufen werden.>_
3. Die Änderung setzt keine Invariante der Schicht 0 außer Kraft.

Notfalländerungen müssen:

- _<Allen Vollmitgliedern innerhalb von X Stunden gemeldet werden.>_
- Von Anfang an zeitlich begrenzt sein. _<Höchstdauer, z. B. X Tage.>_
- Im Nachhinein geprüft werden. _<Durch wen und wann, z. B. beim nächsten Gemeinschaftstreffen.>_
- Ratifiziert oder zurückgenommen werden. _<Über welchen Entscheidungstyp und innerhalb von wie vielen Tagen; z. B. automatische Rücknahme nach Y Tagen.>_

## Experimente

*RCOS-Klauseln: [8.3.1](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3.1), [8.3.2](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3.2), [8.3.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3.3), [8.3.4](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3.4), [8.3.5](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.3.5), [8.7.3](https://rcos.ecohubs.community/de/standard/core/0.1/layer-6-evolution-adaptation#8.7.3)*

<details data-kind="rationale">
<summary>Warum Experimente als eigenständigen Mechanismus behandeln?</summary>

Die Gemeinschaft braucht eine Möglichkeit, Neues auszuprobieren, ohne es dauerhaft übernehmen zu müssen, um es zu testen. Experimente schaffen diesen Raum — aber nur, wenn sie zeitlich begrenzt, gekennzeichnet und automatisch ablaufend sind. Ohne diese Leitplanken wird ein „Experiment" zum schnellsten Weg, eine dauerhafte Regel ohne echte Beratung einzuführen.

</details>

<details data-kind="instructions">
<summary>Wie ihr das ausfüllt</summary>

Legt fest, wer ein Experiment vorschlagen darf und wie lange es höchstens dauert, und verweist auf die Experiment-Vorlage für die vollständige Einreichungsform. Die Regeln ohne Platzhalter stammen aus dem Standard; behaltet sie bei. Wenn ihr keine Experimente erlaubt, haltet das fest.

</details>

_<Wer ein Experiment vorschlagen darf und wie darüber entschieden wird, z. B. jedes Vollmitglied per strategischer Entscheidung; Höchstdauer, z. B. X Monate. Siehe die Experiment-Vorlage für die erforderlichen Felder.>_

- Jedes Experiment legt Folgendes fest: Umfang (was sich ändert und was nicht), Dauer und Überprüfungszeitpunkte, Erfolgs- und Abbruchkriterien, Bedingungen und Ablauf der Rücknahme sowie wer es starten, verlängern, ändern oder beenden darf.
- Ein Experiment setzt nie eine Invariante der Schicht 0 außer Kraft und umgeht nie die Governance-Regeln der Schicht 2.
- Alle betroffenen Artefakte sind ausdrücklich als experimentell gekennzeichnet.
- Jedes Experiment hat ein festes Ablaufdatum und endet an diesem Tag, sofern es nicht durch eine autorisierte Entscheidung verlängert wird.
- Verursacht ein Experiment ein Sicherheitsrisiko, Zwang oder anhaltenden Schaden, wird es sofort durch eine Schutzmaßnahme ausgesetzt oder beendet und danach überprüft. _<Wer die Schutzmaßnahme ergreifen darf.>_
- _<Ergebnisse und Erkenntnisse werden im Lernprotokoll festgehalten.>_

---

## Ratifizierungsprotokoll

- **Angenommen:** <JJJJ-MM-TT>
- **Entscheidungstyp:** Konstitutionell
- **Version:** <Version>
- **Entscheidungsprotokoll:** <Link zum Entscheidungsprotokoll>
