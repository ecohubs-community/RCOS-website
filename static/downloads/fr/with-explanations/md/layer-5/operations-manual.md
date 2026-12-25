**RCOS — Système d'Exploitation de Communauté Régénérative**

# Manuel opérationnel

- **Modèle :** basé sur [RCOS-Core v0.1](https://rcos.ecohubs.community/fr/standard/core/0.1) (modèle du 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Couche :** 5 — Opérations et coordination
- **Statut :** Modèle — à adapter pour ta communauté
- **Référence RCOS :** [§7.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.1), [§7.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.3), [§7.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.4), [§7.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.5), [§7.6](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.6)

> Décrit comment le travail quotidien se fait : les processus essentiels, les responsabilités ponctuelles, la façon dont les rôles se transmettent le travail, les limites de charge, la continuité en cas d'absence et l'emplacement de la documentation.

---

## Processus opérationnels essentiels

*Clauses RCOS : [7.3.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.3.4), [7.7.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.7.2), [7.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.6.3)*

<details data-kind="rationale">
<summary>Pourquoi documenter les processus critiques ?</summary>

Si un processus n'existe que dans la tête d'une seule personne, la communauté dépend de la présence de cette personne — indéfiniment. Mettre par écrit les processus critiques, avec des responsables nommés, c'est ce qui transforme un savoir privé en un bien commun capable de survivre aux passations, aux absences et aux départs.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Pour chaque processus critique récurrent (intégration, départ, publication de propositions, enregistrement des contributions, cadence des réunions, gestion de la trésorerie, revue des accès aux plateformes), nomme un·e responsable et renvoie à la procédure documentée. Si aucun autre artefact ne décrit les étapes, écris-les ici. La phrase sous le tableau vient du standard ; conserve-la.

</details>

| Processus | Qui | Procédure documentée |
|---|---|---|
| _<Intégration des membres>_ | _<rôle>_ | _<voir Protocole d'intégration (Couche 1)>_ |
| _<Départ des membres>_ | _<rôle>_ | _<voir Protocole de départ et séparation (Couche 1)>_ |
| _<Publication des propositions>_ | _<rôle>_ | _<voir Protocole de gouvernance (Couche 2)>_ |
| _<Enregistrement des contributions>_ | _<rôle>_ | _<voir Protocole d'économie interne (Couche 3)>_ |
| _<Réunion récurrente>_ | _<facilitateur·rice>_ | _<publication de l'ordre du jour ; notes ; suivi des actions>_ |
| _<Gestion de la trésorerie>_ | _<intendant·e finances>_ | _<voir Règles de trésorerie (Couche 3)>_ |
| _<Revue des accès aux plateformes>_ | _<intendant·e infrastructure>_ | _<cadence de revue ; révocation des accès pour les membres sortis>_ |

> Chaque processus critique est documenté de manière à continuer de fonctionner sans dépendre de la mémoire, de la bonne volonté ou du savoir informel de personnes précises.

## Responsabilités temporaires et ponctuelles

*Clauses RCOS : [7.1.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.1.5), [7.1.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.1.4), [7.7.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.7.1)*

<details data-kind="rationale">
<summary>Pourquoi limiter les responsabilités temporaires dans le temps ?</summary>

Les tâches ponctuelles se transforment silencieusement en postes permanents non rémunérés — généralement portés par la personne qui a dit oui une fois. Une durée maximale stricte et une revue obligatoire font la différence entre « j'ai assuré le relais pendant une semaine » et « apparemment c'est mon rôle maintenant. »

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Le premier point et la dernière phrase viennent du standard ; conserve-les. Indique ensuite comment les responsabilités temporaires sont documentées et revues, et leur durée maximale.

</details>

Lorsqu'une tâche ou une responsabilité est attribuée temporairement, elle DOIT être :

- Explicitement limitée dans le temps dès le départ, avec une date de fin ou une condition d'achèvement précise.
- _<Documentée comme temporaire au moment de l'attribution.>_
- _<Revue avant la date de fin, et par qui.>_

_<Durée maximale de toute responsabilité temporaire — p. ex. 90 jours.>_ À sa date de fin, une responsabilité temporaire devient un rôle formel du Registre des rôles ou prend fin. Elle ne devient jamais permanente d'elle-même.

---

## Interfaces entre rôles et domaines

*Clauses RCOS : [7.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.6.3), [7.3.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.3.4)*

<details data-kind="rationale">
<summary>Pourquoi cartographier explicitement les passations ?</summary>

La plupart des défaillances opérationnelles ne surviennent pas à l'intérieur d'un rôle mais entre les rôles — aux frontières où le travail passe d'un·e responsable à l'autre. Nommer les passations transforme des dépendances invisibles en dépendances vérifiables, et prévient les échecs du type « je pensais que c'était toi qui t'en occupais ».

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Pour chaque paire de rôles, de domaines ou de types de réunion qui se transmettent du travail, nomme la passation et le type de travail transféré.

</details>

| De | Vers | Passation |
|---|---|---|
| _<rôle>_ | _<rôle>_ | _<ce qui est transmis>_ |
| _<p. ex. réunion opérationnelle>_ | _<p. ex. réunion de gouvernance>_ | _<p. ex. sujets qui exigent une décision Stratégique>_ |

## Limites de charge de travail

*Clauses RCOS : [7.4.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.4.1), [7.4.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.4.2), [7.4.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.4.3), [7.4.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.4.4), [7.7.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.7.3)*

<details data-kind="rationale">
<summary>Pourquoi rendre les limites de charge explicites ?</summary>

Une charge de coordination illimitée est le mode de défaillance par défaut des communautés bénévoles — elle épuise silencieusement les membres les plus engagés jusqu'à ce qu'ils partent. Des limites explicites et vérifiables font de la capacité une préoccupation collective plutôt qu'un fardeau individuel.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Définis des limites pour la charge de réunions et la charge par rôle, les attentes en termes de temps de réponse et le processus de renégociation des responsabilités. Le standard exige une limite pour la charge de réunions comme pour la charge par rôle, et que la surcharge persistante passe à la révision ou à la réparation de la Couche 4 ; conserve cette phrase.

</details>

- **Charge de réunions :** _<cadence des réunions récurrentes et durée maximale ; règles pour les réunions extraordinaires.>_
- **Charge par rôle :** _<limite du nombre de rôles, du périmètre ou des heures attendues par personne ; règle pour signaler une surcharge.>_
- **Attentes en termes de temps de réponse :** _<asynchrone non urgent ; opérationnel urgent ; critique pour la sécurité.>_
- **Renégociation et allègement :** _<processus de redistribution des responsabilités ou d'organisation d'un remplacement ; délai de résolution.>_
- **Surcharge persistante :** La surcharge persistante, le risque d'épuisement, la non-participation chronique ou la dépendance envers des personnes en sur-fonctionnement passent au processus de révision ou de réparation de la Couche 4. _<Comment ils sont détectés et qui les transmet.>_
- **Révision de ces limites :** _<à quelle fréquence et par quelle décision elles sont modifiées.>_

## Continuité opérationnelle

*Clauses RCOS : [7.5.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.5.1), [7.5.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.5.2), [7.5.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.5.3)*

<details data-kind="rationale">
<summary>Pourquoi planifier la continuité dès maintenant ?</summary>

Une communauté qui dépend d'une personne irremplaçable n'est qu'à une maladie, un conflit ou un départ de l'effondrement. Nommer honnêtement les points de défaillance uniques — et intégrer la passation dans chaque rôle — c'est ce qui permet à la communauté de survivre à ses fondateur·rices.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Nomme honnêtement les points de défaillance uniques actuels. Indique les exigences de passation et le remplacement prévu pour chaque rôle et la cadence de revue de continuité. La première phrase vient du standard ; conserve-la.

</details>

- Aucune opération essentielle ne dépend d'une seule personne.
- **État actuel :** _<liste honnête des points de défaillance uniques ; plan et date pour supprimer chacun.>_
- **Mécanismes de passation :** _<référence aux exigences de passation par rôle dans le Registre des rôles ; la passation DOIT être achevée avant qu'un rôle ne soit libéré.>_
- **Remplacements :** _<qui peut prendre le relais pour chaque rôle essentiel, ou pourquoi un remplacement n'est pas encore possible.>_
- **Cadence de revue de continuité :** _<trimestrielle ; ponctuelle lors d'un changement de rôle.>_

## Flux d'information et anti-verrouillage

*Clauses RCOS : [7.3.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.3.5), [7.7.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.7.4), [7.3.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.3.2)*

<details data-kind="rationale">
<summary>Pourquoi traiter l'accès à l'information comme un enjeu de gouvernance ?</summary>

Quiconque contrôle l'accès à l'information contrôle la communauté, intentionnellement ou non. Rendre les règles d'accès explicites — et interdire les points d'accès uniques — c'est ce qui empêche les gardien·nes informel·les d'accumuler le type de pouvoir que le système de gouvernance est censé contrôler.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Indique quels registres sont accessibles à quels membres, le délai de réponse aux demandes d'information et ce qui se passe lorsque l'accès est refusé. Le premier point vient du standard ; conserve-le.

</details>

- Aucun rôle ni aucune personne n'est le seul point d'accès à une information dont d'autres ont besoin. L'information ne dépend pas d'intermédiaires informels.
- _<Décisions de gouvernance accessibles à tou·tes les Membres actifs.>_
- _<Notes de réunion publiées dans un délai de X heures.>_
- _<État des adhésions et affectations de rôles accessibles.>_
- _<Registres de contributions accessibles.>_
- _<Délai de réponse aux demandes d'information.>_
- _<Retenir l'accès à des informations auxquelles les membres ont droit déclenche le processus de responsabilité prévu par la Couche 4.>_

---

## Emplacements de la documentation et procédures de mise à jour

*Clauses RCOS : [7.3.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.3.1), [7.3.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.3.2), [7.3.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.3.3), [7.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.6.3), [7.8.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-5-operations-coordination#7.8.1)*

<details data-kind="rationale">
<summary>Pourquoi nommer l'emplacement de chaque document ?</summary>

Si personne ne peut dire où se trouve la version canonique d'un document, il n'y a pas de version canonique. Nommer l'emplacement, le ou la responsable et la cadence de revue pour chaque type de document, c'est ce qui rend la mémoire de la communauté auditable plutôt que folklorique.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Pour chaque type de document, nomme l'emplacement canonique, qui y a accès, le ou la responsable et la cadence de revue. Indique ensuite quels registres sont à accès restreint. Ce que contient un registre de décision vient du standard ; conserve-le.

</details>

| Type de document | Emplacement | Accès | Responsable | Cadence de revue |
|---|---|---|---|---|
| _<Artefacts RCOS>_ | _<emplacement>_ | _<qui peut le lire>_ | _<responsable>_ | _<cadence>_ |
| _<Registre des membres>_ | _<emplacement>_ | _<qui peut le lire>_ | _<responsable>_ | _<cadence>_ |
| _<Notes de réunion>_ | _<emplacement>_ | _<qui peut le lire>_ | _<responsable>_ | _<cadence>_ |
| _<Propositions de gouvernance>_ | _<emplacement>_ | _<qui peut le lire>_ | _<responsable>_ | _<cadence>_ |
| _<Registres de contributions>_ | _<emplacement>_ | _<qui peut le lire>_ | _<responsable>_ | _<cadence>_ |

- **Registres de décision :** Chaque registre de décision indique le type et le domaine de la décision, le rôle ou l'organe autorisé, le mécanisme et le seuil, le résultat et la date d'effet.
- **Publication :** _<quand les registres sont publiés et qui est informé.>_
- **Registres restreints :** _<quels registres ne sont pas ouverts à tous les membres, pourquoi et à quelles conditions on y accède.>_

---

## Registre de ratification

- **Adopté le :** <AAAA-MM-JJ>
- **Type de décision :** Stratégique
- **Version :** <version>
- **Registre de décision :** <lien vers le registre de décision>
