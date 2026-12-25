**RCOS — Système d'Exploitation de Communauté Régénérative**

# Protocole de changement

- **Modèle :** basé sur [RCOS-Core v0.1](https://rcos.ecohubs.community/fr/standard/core/0.1) (modèle du 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Couche :** 6 — Évolution et adaptation
- **Statut :** Modèle — à adapter pour ta communauté
- **Référence RCOS :** [§8.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.1), [§8.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.5), [§8.6](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6)

> Définit comment les règles de la communauté changent : comment un changement est proposé, classifié, examiné, adopté ou rejeté, mis en place et annulé — ainsi que les voies étroites pour les changements d'urgence et les expérimentations.

---

## Comment les changements sont proposés

*Clauses RCOS : [8.1.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.1.1), [8.1.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.1.3), [8.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6.3), [8.8.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.8.1)*

<details data-kind="rationale">
<summary>Pourquoi exiger une proposition structurée ?</summary>

Un changement qui arrive sous forme d'idée vague dans une discussion ne peut être ni évalué, ni contesté, ni annulé par la suite. Imposer à chaque proposition la même structure minimale — artefacts concernés, justification, risques, retour en arrière — transforme une opinion en artefact vérifiable et rend impossible de faire passer un changement de règle inaperçu au sein de la communauté.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Indique qui peut proposer et où les propositions sont soumises. Relie ceci au Protocole de gouvernance (Couche 2). Les points sans espace à remplir viennent du standard ; conserve-les. Les autres points sont des ajouts utiles.

</details>

_<Tout Membre de plein droit peut proposer un changement à tout artefact RCOS. Indique le canal de soumission.>_ Chaque proposition doit inclure :

- _<Résumé du changement et pourquoi il est nécessaire.>_
- Artefacts, couches et sections concernés (avec liens).
- S'il s'agit d'un changement permanent ou d'une expérimentation limitée dans le temps.
- Type de décision et chemin de décision autorisé (selon la Matrice de décision, Couche 2).
- Effet attendu, périmètre et risques connus.
- Date d'entrée en vigueur et période de transition éventuelle.
- Ce qui doit être migré dans les rôles, accords ou registres existants.
- _<Plan de retour en arrière et ce qui le déclencherait.>_

## Comment les propositions sont classifiées

*Clauses RCOS : [8.1.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.1.2), [8.1.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.1.4), [8.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Pourquoi classifier selon l'impact ?</summary>

Tous les changements ne méritent pas le même niveau de friction. Les corrections de coquilles ne devraient pas nécessiter une supermajorité ; les changements constitutionnels ne devraient pas passer en silence. Associer les propositions aux types de décision — et classer par défaut les cas ambigus vers le type supérieur — rend le coût d'un changement proportionnel à sa portée et protège la Couche 0 contre l'érosion par petites touches.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Définis ce qui relève de l'Opérationnel et du Stratégique, en cohérence avec la Matrice de décision. Ce qui compte comme Constitutionnel et les règles sous la liste viennent du standard ; conserve-les.

</details>

- **Opérationnel :** _<corrections de formulation, mise en forme, mises à jour mineures de contenu ; aucun vote requis ; exécuté par le rôle responsable dans les limites de sa délégation.>_
- **Stratégique :** _<changements du contenu des Couches 1, 3, 4 ou 5 qui affectent les droits des membres, les processus ou les structures.>_
- **Constitutionnel :** changements de la Couche 0 (raison d'être, périmètre, invariants, contraintes d'identité) ou du système de gouvernance lui-même (Couche 2).

> En cas de doute sur la classification, le type à impact supérieur s'applique par défaut.
> Chaque proposition est soit un changement permanent, soit une expérimentation limitée dans le temps. Les expérimentations suivent la section « Expérimentations » ci-dessous.

## Examen et délibération

*Clauses RCOS : [8.1.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.1.2), [8.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6.3), [8.7.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.7.1)*

<details data-kind="rationale">
<summary>Pourquoi imposer des périodes minimales de délibération ?</summary>

Sans durée minimale de délibération, tout changement peut être adopté à la hâte un jour calme où peu de membres sont attentifs. Des minimums obligatoires — plus longs pour les changements à fort impact — garantissent que les membres en déplacement, malades ou simplement occupés disposent d'une vraie chance de lire, d'objecter ou de se manifester.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Définis les périodes minimales de délibération pour chaque type de décision, ainsi qu'une période de ratification pour les changements constitutionnels. Les changements opérationnels peuvent se passer de délibération, mais les membres doivent pouvoir les voir et les questionner. La phrase sous la liste vient du standard ; conserve-la.

</details>

- **Opérationnel :** _<aucune délibération requise ; publié X jours avant l'entrée en vigueur.>_
- **Stratégique :** _<délibération minimale de X jours ; lieu de délibération.>_
- **Constitutionnel :** _<délibération minimale de Y jours ; période de ratification de Z jours après l'adoption du vote.>_

> Aucun changement ne prend effet de façon instantanée ou implicite, et tout changement peut être réexaminé.

## Adoption et publication

*Clauses RCOS : [8.2.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.2.1), [8.2.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.2.5), [8.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Pourquoi des étapes de publication fixes ?</summary>

Un vote qui passe mais n'est jamais consigné par écrit équivaut à une absence de vote — et pire, il crée un vide où quiconque se souvient du résultat peut le définir à sa guise. Des étapes de publication rigoureuses et ordonnées comblent ce vide et font de « ce qui a été adopté » une question d'archive, non de mémoire.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Indique les étapes ordonnées, avec leurs délais, qui doivent être exécutées après l'adoption d'une proposition. L'entrée dans l'Historique des versions et la phrase sous la liste viennent du standard ; conserve-les.

</details>

Lorsqu'une proposition est adoptée :

1. _<Fichier de proposition déplacé vers l'archive des propositions adoptées dans un délai de X jours.>_
2. _<Artefacts concernés mis à jour dans un délai de X jours.>_
3. Une entrée est ajoutée à l'Historique des versions. _<Par qui, dans un délai de X jours.>_
4. _<Champs de statut mis à jour sur les artefacts concernés.>_
5. _<Tous les membres sont informés de ce qui change et à partir de quand.>_

> Les changements de règles informels, non documentés ou « sous-entendus » ne sont pas valides.

## Rejet

*Clauses RCOS : [8.2.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.2.4), [8.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Pourquoi archiver les propositions rejetées ?</summary>

Les idées rejetées portent autant de signal que celles acceptées — elles montrent ce que la communauté a examiné et refusé. Garder les rejets classés et accessibles empêche la même proposition de réapparaître sous un nouveau nom tous les six mois et offre aux futurs membres une vue des chemins non empruntés.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Indique l'emplacement de l'archive pour les propositions rejetées et les conditions de nouveau vote pour rouvrir la question.

</details>

Lorsqu'une proposition est rejetée :

1. _<Fichier de proposition déplacé vers l'archive des propositions rejetées dans un délai de X jours.>_
2. _<Aucune modification d'artefact effectuée.>_
3. _<Le mécanisme de nouveau vote s'applique si de nouvelles informations émergent (selon la Matrice de décision, Couche 2).>_

## Transition et migration

*Clauses RCOS : [8.5.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.5.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.5.2), [8.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Pourquoi protéger les droits existants pendant les transitions ?</summary>

Si de nouvelles règles pouvaient réécrire silencieusement des accords existants, l'adhésion n'aurait aucun sens — ce à quoi tu as souscrit pourrait être modifié sans que tu t'en aperçoives. Des règles de transition explicites garantissent que les droits ne sont pas réduits rétroactivement et que les personnes opérant sous les anciennes règles disposent de temps et d'un préavis avant que le terrain ne change.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Indique les règles protégeant les titulaires de rôles existants, les membres et les registres lorsqu'un changement de règle prend effet, et comment les anciennes règles sont retirées. La première phrase sous la liste vient du standard ; conserve-la et définis ce que fort impact signifie pour vous.

</details>

Lorsqu'un changement de règle affecte des rôles, accords ou registres existants :

- _<Les titulaires de rôles existants sont notifiés avant l'entrée en vigueur du changement.>_
- _<Les droits des membres existants ne peuvent pas être réduits sans consentement ou vote constitutionnel.>_
- _<Les registres antérieurs au changement ne sont pas modifiés rétroactivement, sauf si cela fait explicitement partie de la proposition.>_
- _<Une période de transition peut être définie dans la proposition elle-même.>_
- _<Comment les anciennes règles sont retirées : à partir de quand elles ne s'appliquent plus, et si anciennes et nouvelles règles coexistent un temps.>_

**Les changements irréversibles ou à fort impact** bénéficient d'une période de délibération ou d'examen plus longue, d'un seuil de décision plus élevé le cas échéant et d'un énoncé explicite des risques. _<Ce qui compte comme fort impact ; combien de temps en plus ; quel seuil.>_

## Retour en arrière

*Clauses RCOS : [8.1.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.1.5), [8.5.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.5.1), [8.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Pourquoi rendre le retour en arrière symétrique à l'adoption ?</summary>

Un changement qui ne peut pas être annulé par le même chemin qui l'a créé est un piège. Exiger que le retour en arrière utilise le même type de décision que l'original maintient la porte ouverte à la correction sans permettre à un seul membre d'inverser discrètement une décision communautaire en l'appelant une « correction ».

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Indique comment les changements adoptés sont réexaminés, et comment ils sont révisés ou annulés. Utiliser le même type de décision et le même processus que l'adoption originale est un bon choix par défaut. La dernière phrase vient du standard ; conserve-la.

</details>

**Examen des changements adoptés :** _<quand et par qui un changement adopté est évalué, p. ex. après X mois ; ce qui conduit à une révision ou à un retour en arrière, p. ex. un préjudice, de l'instabilité ou une concentration de pouvoir non voulue.>_

_<Toute décision adoptée peut être annulée par le même processus que l'original. Tout Membre de plein droit peut déclencher un nouveau vote en soumettant une objection écrite et motivée qui n'a pas été prise en compte lors de la délibération originale. Le retour en arrière utilise le même type de décision que l'original.>_

> Lorsque c'est possible, un changement réversible est préféré à un changement irréversible.

## Changements d'urgence

*Clauses RCOS : [8.5.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.5.3), [8.6.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6.3)*

<details data-kind="rationale">
<summary>Pourquoi autoriser les changements d'urgence ?</summary>

Certains dommages se produisent plus vite qu'un vote ne peut être convoqué. Un chemin d'urgence étroit et bien encadré permet à la communauté de répondre à de véritables problèmes de sécurité ou défaillances de plateforme sans accorder à quiconque un pouvoir de dérogation général. Le cycle obligatoire de signalement, examen et ratification-ou-retour-en-arrière est ce qui empêche les pouvoirs d'urgence de devenir des pouvoirs ordinaires.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Si vous n'autorisez pas les changements d'urgence, écris-le et supprime le reste. Sinon, définis qui peut en faire et dans quelles conditions. Le texte hors des espaces à remplir vient du standard ; conserve-le et complète les délais et les organes.

</details>

Un changement opérationnel d'urgence peut être effectué par _<rôle>_ uniquement si toutes les conditions suivantes sont réunies :

1. _<Action immédiate requise pour prévenir un préjudice à la sécurité ou une défaillance de plateforme.>_
2. _<Un vote des Membres de plein droit ne peut pas être convoqué à temps.>_
3. Le changement ne contrevient pas à un invariant de la Couche 0.

Les changements d'urgence doivent être :

- _<Signalés à tous les Membres de plein droit dans un délai de X heures.>_
- Limités dans le temps dès le départ. _<Durée maximale, p. ex. X jours.>_
- Examinés a posteriori. _<Par qui et quand, p. ex. lors de la prochaine réunion communautaire.>_
- Ratifiés ou annulés. _<Via quel type de décision et dans quel délai ; p. ex. annulation automatique après Y jours.>_

## Expérimentations

*Clauses RCOS : [8.3.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.3.1), [8.3.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.3.2), [8.3.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.3.3), [8.3.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.3.4), [8.3.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.3.5), [8.7.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.7.3)*

<details data-kind="rationale">
<summary>Pourquoi traiter les expérimentations comme un mécanisme distinct ?</summary>

La communauté a besoin d'un moyen d'essayer de nouvelles choses sans devoir les adopter définitivement pour les tester. Les expérimentations créent cet espace — mais seulement si elles sont limitées dans le temps, étiquetées et à expiration automatique. Sans ces garde-fous, une « expérimentation » devient le moyen le plus rapide d'installer une règle permanente sans véritable délibération.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Indique qui peut proposer une expérimentation et sa durée maximale, et réfère-toi au Modèle d'expérimentation pour la structure complète de soumission. Les règles sans espace à remplir viennent du standard ; conserve-les. Si vous n'autorisez pas les expérimentations, écris-le.

</details>

_<Qui peut proposer une expérimentation et comment elle est décidée, p. ex. tout Membre de plein droit via une décision stratégique ; durée maximale, p. ex. X mois. Voir le Modèle d'expérimentation pour les champs obligatoires.>_

- Chaque expérimentation définit son périmètre (ce qui change et ce qui ne change pas), sa durée et ses points de contrôle, les critères de succès et d'échec, les conditions et le processus de retour en arrière, et qui peut la démarrer, la prolonger, la modifier ou y mettre fin.
- Une expérimentation ne contrevient jamais à un invariant de la Couche 0 et ne contourne jamais les règles de gouvernance de la Couche 2.
- Tous les artefacts concernés sont explicitement étiquetés comme expérimentaux.
- Chaque expérimentation a une date d'expiration fixe et prend fin à cette date, sauf si une décision autorisée la renouvelle.
- Si une expérimentation introduit un risque pour la sécurité, de la coercition ou un préjudice durable, elle est immédiatement suspendue ou arrêtée par une mesure de protection, puis examinée. _<Qui peut prendre la mesure de protection.>_
- _<Les résultats et enseignements sont consignés dans le Journal d'apprentissage.>_

---

## Registre de ratification

- **Adopté :** <AAAA-MM-JJ>
- **Type de décision :** Constitutionnel
- **Version :** <version>
- **Registre de décision :** <lien vers le registre de décision>
