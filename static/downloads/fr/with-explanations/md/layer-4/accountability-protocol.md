**RCOS — Système d'Exploitation de Communauté Régénérative**

# Protocole de responsabilisation

- **Modèle :** basé sur [RCOS-Core v0.1](https://rcos.ecohubs.community/fr/standard/core/0.1) (modèle du 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Couche :** 4 — Conflit, réparation et responsabilisation
- **Statut :** Modèle — à adapter pour ta communauté
- **Référence RCOS :** [§6.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4), [§6.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.5)

> Définit ce qui se passe lorsqu'un accord est rompu : ce qui déclenche un examen, comment l'enquête se déroule, les garanties de procédure régulière et contre les représailles, les options de réparation et de sanction, et comment les droits sont rétablis.

---

## Déclencheurs

*Clauses RCOS : [6.4.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.1), [6.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.5.4)*

<details data-kind="rationale">
<summary>Pourquoi énumérer ce qui déclenche un contrôle de responsabilisation ?</summary>

Si les contrôles de responsabilisation ne se produisent que lorsque quelqu'un se sent suffisamment motivé pour insister, ils deviennent politiques. Nommer les déclencheurs exacts — inactivité, manquement, violation d'un invariant, renvoi — signifie que le processus démarre à partir d'une condition que n'importe qui peut vérifier, et non à partir d'un jugement sur une personne.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Liste les déclencheurs spécifiques et vérifiables qui initient un contrôle de responsabilisation. Chaque déclencheur doit être observable à partir de registres ou d'un renvoi direct.

</details>

Un contrôle de responsabilisation est initié lorsque :

1. _<Un membre n'a pas effectué de contribution reconnue pendant X mois consécutifs.>_
2. _<Un membre a manqué à une obligation de l'Accord d'adhésion.>_
3. _<Un membre a violé une contrainte d'identité ou un invariant de la Couche 0.>_
4. _<Un renvoi est effectué depuis l'Échelle de résolution des conflits (étape 3 ou supérieure).>_

## Enquête et examen

*Clauses RCOS : [6.4.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.2), [6.4.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.3), [6.4.6](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.6), [6.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.5.4)*

<details data-kind="rationale">
<summary>Pourquoi graduer la réponse selon la gravité ?</summary>

Traiter une contribution manquée de la même façon qu'une violation d'invariant soit écrase les cas mineurs sous un processus lourd, soit laisse les cas graves passer par une simple conversation privée. Des parcours gradués — vérification informelle, avis écrit de niveau intermédiaire, escalade directe pour les manquements graves — ajustent le poids de la réponse au poids du manquement et maintiennent la réparation comme option par défaut là où la réparation est encore possible.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Définis les parcours léger (inactivité), intermédiaire (manquement à une obligation) et grave (violation d'invariant, sécurité). Indique qui initie le processus, le délai de réponse et la voie d'escalade pour chacun.

</details>

> **Guide de gravité des manquements :** _<intermédiaire = non-respect d'une obligation de l'Accord d'adhésion qui ne menace pas la sécurité des membres ni l'intégrité de la communauté ; grave = violation d'un invariant de la Couche 0, préoccupation crédible de sécurité, conduite persistante de mauvaise foi.>_

- **Inactivité (manquement léger) :** _<qui contacte le membre ; délai de réponse ; issues possibles.>_
- **Manquement à une obligation (intermédiaire) :** _<avis écrit ; délai de réponse ; voies de résolution / escalade.>_
- **Manquement grave / violation d'invariant :** _<escalade directe vers l'étape appropriée de l'Échelle de résolution des conflits.>_

## Garanties de procédure régulière

*Clauses RCOS : [6.4.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.2), [6.4.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.4), [6.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.5.4)*

<details data-kind="rationale">
<summary>Pourquoi expliciter les droits de notification, de réponse et d'appel ?</summary>

La responsabilisation sans procédure régulière n'est que de la punition avec de la paperasse. Un membre faisant face à une sanction doit connaître le motif de préoccupation, disposer d'un délai réel pour répondre, et avoir une instance à laquelle faire appel — sinon la décision de l'organe compétent est définitive par défaut, ce qui concentre le pouvoir exactement là où il ne devrait pas se concentrer.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Indique le droit à une notification écrite, un délai de réponse minimum et une voie d'appel explicite. Que toute sanction puisse être réexaminée et faire l'objet d'un appel vient du standard ; conserve-le.

</details>

- **Droit à la notification :** _<le membre est notifié par écrit du motif de préoccupation avant tout examen ou sanction.>_
- **Droit de réponse :** _<comment, par ex. par écrit ou en personne, avec une personne de soutien ; délai de réponse minimum, par ex. 30 jours.>_
- **Droit d'appel :** Toute sanction peut être réexaminée et faire l'objet d'un appel. _<Auprès de qui, comment et jusqu'à quand, par ex. auprès des Membres titulaires par un vote stratégique dans un délai de X jours.>_

## Protections contre les représailles

*Clauses RCOS : [6.3.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.3.2), [6.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.5.4)*

<details data-kind="rationale">
<summary>Pourquoi protéger explicitement les participants ?</summary>

Si le fait de soulever une préoccupation ou de fournir des informations peut coûter à un membre son statut, ses relations ou son accès, les gens garderont le silence et le système de responsabilisation s'effondrera dans la pratique. Qualifier les représailles elles-mêmes comme déclencheur rend le coût de la suppression plus élevé que le coût du signalement.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

La première phrase vient du standard ; conserve-la. Indique ensuite ce qui se passe en cas de représailles et combien de temps dure la protection.

</details>

Personne ne subit de représailles pour avoir soulevé une préoccupation, demandé une médiation, apporté un témoignage ou des preuves, ou participé à un examen ou à un appel. _<Conséquence, par ex. les représailles constituent elles-mêmes un déclencheur de responsabilisation ; durée de la protection, par ex. X mois après la clôture du dossier.>_

## Options de sanction et de réparation

*Clauses RCOS : [6.4.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.1), [6.4.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.2), [6.4.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.3), [6.4.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.5), [6.4.6](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.6), [6.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.5.4), [6.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.6.3)*

<details data-kind="rationale">
<summary>Pourquoi prédéfinir le catalogue de sanctions ?</summary>

Des sanctions improvisées en cours de processus reflètent la voix la plus forte dans la salle, pas ce que le manquement justifie. Un catalogue fixe — avec des conditions préalables, l'organe habilité et la voie d'appel pour chaque sanction — maintient la proportionnalité des réponses, empêche l'exclusion informelle de devenir la punition par défaut, et rend évident quand une sanction dépasse le périmètre de l'organe qui l'applique.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Les règles au-dessus du tableau viennent du standard ; conserve-les. Pour chaque type de réparation ou de sanction, définis les conditions préalables et les preuves nécessaires, l'organe habilité, la limite de temps et la voie de réexamen et d'appel.

</details>

> La réparation et la restauration passent avant la punition, sauf lorsque la sécurité immédiate est en jeu.
> Chaque mesure de réparation et chaque sanction est proportionnelle au manquement, documentée, limitée dans le temps le cas échéant, et peut être réexaminée et faire l'objet d'un appel.
> Les sanctions ne sont jamais appliquées par l'exclusion informelle, la pression sociale, le silence ou le retrait implicite de droits.

| Type | Conditions préalables et preuves | Organe habilité | Limite de temps | Réexamen et appel |
|---|---|---|---|---|
| _<Vérification privée / rappel>_ | _<inactivité ou manquement mineur>_ | _<rôle>_ | _<...>_ | _<...>_ |
| _<Accord de réparation>_ | _<manquement reconnu ; réparation possible>_ | _<rôle, avec les deux parties>_ | _<date d'échéance de la réparation>_ | _<...>_ |
| _<Avertissement écrit>_ | _<manquement à une obligation non résolu après vérification>_ | _<rôle>_ | _<expire après X mois>_ | _<...>_ |
| _<Restriction d'accès temporaire>_ | _<situation critique pour la sécurité>_ | _<rôle>_ | _<réexamen dans un délai de X jours>_ | _<...>_ |
| _<Exclusion forcée>_ | _<manquement grave ou non résolu, après une procédure régulière>_ | _<Membres titulaires>_ | _<période de blocage de candidature>_ | _<nouveau vote>_ |

## Conditions de rétablissement des droits

*Clauses RCOS : [6.4.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.3), [6.4.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.4)*

<details data-kind="rationale">
<summary>Pourquoi rendre explicites les conditions de rétablissement ?</summary>

S'il n'existe pas de chemin de retour défini, chaque sanction devient effectivement permanente et chaque sortie devient une condamnation à vie. Des conditions de rétablissement explicites signalent que la responsabilisation vise la réparation là où la réparation est possible, et elles empêchent un filtrage a posteriori pour décider si quelqu'un est « vraiment » le bienvenu de retour.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Pour chaque catégorie de sanction, indique le chemin vers le rétablissement des droits, des rôles ou de la participation — nouvelle candidature après un départ volontaire, période de blocage de candidature après une exclusion forcée, rétablissement après une restriction temporaire ou une suspension de rôle.

</details>

- **Après un départ volontaire :** _<nouvelle candidature via le Protocole d'intégration ; pas de rétablissement automatique.>_
- **Après une exclusion forcée :** _<période minimale de blocage de candidature ; le processus d'admission standard s'applique.>_
- **Après une restriction d'accès temporaire :** _<droits rétablis après confirmation de la résolution dans la fenêtre d'examen.>_
- **Après une suspension de rôle :** _<quand et par décision de qui le rôle est rétabli ou réattribué.>_

## Coordination avec la Couche 1

*Clauses RCOS : [6.4.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.4.4), [6.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-4-conflict-repair-accountability#6.5.4)*

<details data-kind="rationale">
<summary>Pourquoi relier cela au Protocole de sortie et de séparation ?</summary>

Les règles de sortie se trouvent dans la Couche 1 pour une bonne raison — elles régissent qui est et qui n'est pas membre. Si les actions de responsabilisation créaient leur propre chemin de sortie parallèle, il y aurait deux ensembles de règles, deux ensembles de registres, et une faille pour contourner la procédure régulière. Un seul protocole de sortie canonique comble cette lacune.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

La première phrase vient du standard ; conserve-la. Précise ensuite en quoi une restriction temporaire diffère d'une sortie.

</details>

Toute séparation, suspension ou révocation suit une procédure régulière et le Protocole de sortie et de séparation (Couche 1). _<Comment une restriction d'accès temporaire est traitée, par ex. elle ne constitue pas une sortie et ne déclenche pas la période de blocage de candidature, sauf si les Membres titulaires votent ensuite une exclusion forcée.>_

---

## Registre de ratification

- **Adopté le :** <AAAA-MM-JJ>
- **Type de décision :** Stratégique
- **Version :** <version>
- **Registre de décision :** <lien vers le registre de décision>
