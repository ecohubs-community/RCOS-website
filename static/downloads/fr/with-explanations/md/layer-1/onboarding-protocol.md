**RCOS — Système d'Exploitation de Communauté Régénérative**

# Protocole d'intégration

- **Modèle :** basé sur [RCOS-Core v0.1](https://rcos.ecohubs.community/fr/standard/core/0.1) (modèle du 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Couche :** 1 — Système d'adhésion
- **Statut :** Modèle — à adapter pour ta communauté
- **Référence RCOS :** [§3.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.2), [§3.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.3), [§3.8](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.8)

> Définit comment une personne devient membre : les critères d'admission, les étapes d'intégration, l'état d'adhésion de départ et la manière dont la période d'essai est évaluée et consignée.

---

## Critères d'admission

*Clauses RCOS : [3.2.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.2.3), [3.2.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.2.4)*

<details data-kind="rationale">
<summary>Pourquoi écrire qui est admis ?</summary>

L'admission est le moment où un inconnu devient lié par — et protégé par — les règles de la communauté. Si les critères sont informels, la décision se réduit à savoir si les présents apprécient le candidat. Des critères écrits font de l'admission un acte de gouvernance, pas une faveur sociale, et rendent un refus défendable sur des bases que la communauté peut invoquer.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Énonce les conditions explicites dans lesquelles une personne candidate peut être admise. Chaque critère devrait pouvoir être vérifié à partir de la candidature elle-même ou d'une vérification externe. Les phrases sous la liste viennent du standard ; conserve-les.

</details>

1. _<Critère 1, p. ex. alignement avec l'objectif principal et les contraintes d'identité de la Couche 0.>_
2. _<Critère 2, p. ex. volonté de contribuer activement dans au moins une catégorie reconnue.>_
3. _<Critère 3, p. ex. aucune sortie forcée ou rejet au cours des X derniers mois.>_
4. _<Critère 4, p. ex. formulaire de candidature rempli de bonne foi — pas de déclaration trompeuse.>_

L'adhésion ne commence que par ce processus d'intégration. L'adhésion informelle, implicite ou rétroactive n'est pas permise.

## Étapes d'intégration

*Clauses RCOS : [3.2.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.2.1), [3.2.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.2.2)*

<details data-kind="rationale">
<summary>Pourquoi imposer une séquence fixe ?</summary>

Le consentement à la gouvernance n'a de sens que si le membre a réellement vu la gouvernance. Une séquence fixe — examen, consentement, état enregistré, accès — garantit que chaque personne franchit le même seuil dans le même ordre. Une liste par état d'adhésion maintient les accès en phase avec les droits, de sorte que personne ne détient les clés d'un état dans lequel il n'est pas encore entré, et que personne ne passe à côté de ce qui lui revient.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Rédige une liste pour chaque état d'adhésion dans lequel une personne entre, et n'y mets que ce qui est nouveau dans cet état. Les trois premières étapes pour devenir Membre en période d'essai sont exigées par le standard (§3.2.2) ; conserve-les. N'accorde les accès qu'une fois le nouvel état enregistré. Le Registre des états d'adhésion fixe les droits de chaque état ; les étapes ci-dessous les mettent en pratique. Les accès liés à un rôle vont dans le Registre des rôles, pas ici. Si d'autres états sont possibles, ajoute une liste pour chacun.

</details>

### Devenir Membre en période d'essai

1. Examiner tous les artefacts RCOS-Core de la communauté (Couches 0 à 6), y compris ce protocole.
2. Consentir explicitement aux règles de la Couche 0 et de la Couche 1 en signant l'Accord d'adhésion.
3. L'état d'adhésion initial est déclaré et enregistré.
4. _<Étape 4, p. ex. être accompagné·e par un parrain ou une marraine et suivre l'orientation sur la sécurité et les processus de conflit.>_
5. _<Étape 5, p. ex. configurer les outils requis (portefeuille, comptes, identité).>_
6. _<Étape 6, p. ex. recevoir les accès dont disposent tous les membres : canaux des membres, clé de la salle commune.>_

### Devenir Membre à part entière

1. _<Membre à part entière, étape 1, p. ex. la période d'essai se termine par une décision positive (voir Période d'essai et évaluation).>_
2. _<Membre à part entière, étape 2, p. ex. signer l'exemplaire de l'Accord d'adhésion pour Membres à part entière, avec les nouveaux droits et obligations.>_
3. _<Membre à part entière, étape 3, p. ex. nouvel état d'adhésion enregistré.>_
4. _<Membre à part entière, étape 4, p. ex. recevoir les accès liés à l'adhésion à part entière : permissions de gouvernance, clé de la bibliothèque commune.>_
5. _<Membre à part entière, étape 5, p. ex. être initié·e à ce qui est nouveau : soumettre des propositions, voter, règles de la bibliothèque.>_

## État d'adhésion initial

*Clauses RCOS : [3.1.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.1.2), [3.1.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.1.4), [3.2.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.2.2)*

<details data-kind="rationale">
<summary>Pourquoi attribuer un état à la fin de l'intégration ?</summary>

Entre « candidat approuvé » et « pleinement intégré », il y a un vrai décalage — les permissions, les accès et les attentes changent tous. Déclarer l'état exact que détient un nouveau membre à chaque étape supprime toute ambiguïté sur ce qu'il peut faire à l'instant présent, et empêche l'octroi involontaire de droits avant la fin de l'intégration.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Indique les états d'adhésion par lesquels un membre transite pendant l'intégration, et ce qui déclenche chaque transition. Réfère-toi au Registre des états d'adhésion.

</details>

- Après examen et consentement (Devenir Membre en période d'essai, étape 3) : _<p. ex. Membre en période d'essai.>_
- À la fin de la période d'essai : _<p. ex. Membre à part entière, une fois la décision positive et le nouvel état enregistrés.>_

## Période d'essai et évaluation

*Clauses RCOS : [3.3.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.3.1), [3.3.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.3.2), [3.3.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.3.3), [3.3.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.3.4)*

<details data-kind="rationale">
<summary>Pourquoi limiter la période d'essai ?</summary>

Une période d'essai sans limite est une adhésion de seconde classe qui ne prend jamais fin — toutes les obligations, moins de droits. Fixer la durée, les critères et le parcours en cas d'échec impose un point de décision : soit le nouveau membre accède au statut plein, soit un processus de sortie défini s'exécute. Cela empêche la période d'essai de devenir un sas d'attente permanent.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Définis la durée, les critères d'évaluation, la décision de transition, le délai de grâce, le parcours en cas d'échec et les règles de prolongation éventuelles. Les droits pendant la période d'essai sont définis dans le Registre des états d'adhésion.

</details>

- **Durée :** _<p. ex. 30 jours à compter de la signature de l'Accord d'adhésion.>_
- **Critères d'évaluation :** _<p. ex. toutes les étapes prévues pour les Membres en période d'essai accomplies et enregistrées ; minimum de participation atteint.>_
- **Décision de transition :** _<p. ex. automatique à l'achèvement ; ou par vote.>_
- **Délai de grâce :** _<p. ex. X jours supplémentaires si l'intégration n'est pas terminée dans les temps.>_
- **Non-achèvement :** _<p. ex. processus de sortie déclenché automatiquement à l'expiration de la période totale.>_
- **Prolongation :** _<p. ex. une prolongation unique de X jours sur demande.>_
- **Droits pendant la période d'essai :** _<référence au Registre des états d'adhésion.>_
- **Obligations pendant la période d'essai :** _<référence à l'Accord d'adhésion pour les membres en période d'essai ; chaque obligation est explicite, même lorsque les droits sont limités.>_
- **Blocage de recandidature :** _<p. ex. les membres sortis pour intégration incomplète ne peuvent pas recandidater pendant X mois.>_

Une période d'essai ne se poursuit jamais sans décision. Si elle ne mène pas à l'adhésion complète, le processus de sortie ou de prolongation défini ci-dessus commence.

## Dossier d'achèvement

*Clauses RCOS : [3.8.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-1-membership-system#3.8.2)*

<details data-kind="rationale">
<summary>Pourquoi conserver le dossier de manière permanente ?</summary>

Le dossier d'achèvement est la preuve qu'un membre a consenti à une version spécifique des règles à une date spécifique. Le perdre ou le modifier rendrait impossible de répondre, des mois ou des années plus tard, à la question « à quoi exactement a-t-il consenti ? » — qui est la seule question qui compte lorsqu'un litige survient.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Indique où le dossier d'achèvement est conservé, ce qu'il capture à chaque changement d'état d'adhésion (horodatage, nouvel état, versions des artefacts auxquelles le membre a consenti), et la règle de conservation.

</details>

_<Description du dossier d'achèvement de l'intégration — où il est stocké, ce qu'il capture à chaque changement d'état d'adhésion, et qu'il est conservé de manière permanente après la sortie.>_

---

## Procès-verbal de ratification

- **Adopté le :** <AAAA-MM-JJ>
- **Type de décision :** Stratégique
- **Version :** <version>
- **Procès-verbal de décision :** <lien vers le procès-verbal de décision>
