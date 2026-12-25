**RCOS — Système d'Exploitation de Communauté Régénérative**

# Historique des versions

- **Modèle :** basé sur [RCOS-Core v0.1](https://rcos.ecohubs.community/fr/standard/core/0.1) (modèle du 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Couche :** 6 — Évolution et adaptation
- **Statut :** Modèle — à adapter pour ta communauté ; mis à jour à chaque changement adopté
- **Référence RCOS :** [§8.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.2), [§8.6](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6)

> Le registre officiel lisible par les humains de tous les changements adoptés dans l'implémentation RCOS de ta communauté. Il montre quelle version est en vigueur et garde accessibles les règles remplacées, avec les dates pendant lesquelles elles s'appliquaient.

---

## Format des entrées

*Clauses RCOS : [8.2.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.2.1), [8.2.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.2.2), [8.2.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.2.3), [8.2.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.2.4), [8.2.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.2.5), [8.6.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6.4), [8.7.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.7.2)*

<details data-kind="rationale">
<summary>Pourquoi enregistrer chaque changement adopté ?</summary>

Une gouvernance qui ne peut pas indiquer « ce qui a changé, quand et pourquoi » est indiscernable d'une gouvernance par celui qui parle le plus fort. Un registre unique en ajout seul des changements adoptés — avec les versions remplacées conservées dans le contrôle de version — rend l'état actuel des règles sans ambiguïté et donne aux membres, aux auditeurs et aux futurs responsables un moyen de reconstituer le chemin qui nous a menés ici.

</details>

<details data-kind="instructions">
<summary>Comment remplir ce document</summary>

Définis d'abord comment les versions sont numérotées, comment les membres savent laquelle est en vigueur et où les versions remplacées sont conservées. Utilise ensuite le modèle d'entrée ci-dessous pour chaque changement adopté ; le standard exige tous ses champs sauf le type de décision, les couches et les artefacts, qui restent utiles. Les nouvelles entrées sont ajoutées au-dessus de la plus récente. Ne modifie pas les entrées historiques — les corrections sont enregistrées comme de nouvelles entrées.

</details>

- **Identifiants de version :** _<schéma de numérotation, p. ex. v1.0, v1.1, v2.0, et quand chaque numéro augmente.>_
- **Version en vigueur :** _<comment elle est déterminée, p. ex. l'entrée la plus récente dont la date d'entrée en vigueur est atteinte.>_
- **Artefacts faisant autorité :** _<quels documents comptent pour la conformité, et où ils se trouvent.>_
- **Versions remplacées :** Les règles remplacées restent accessibles, avec les dates pendant lesquelles elles étaient en vigueur. _<Où elles sont conservées.>_

```markdown
## <version> — <Titre court>

- **Adopté le :** <AAAA-MM-JJ>
- **Date d'entrée en vigueur :** <AAAA-MM-JJ>
- **Registre de décision :** <lien vers le registre de décision>
- **Type de décision :** <Opérationnelle / Stratégique / Constitutionnelle>
- **Autorité :** <rôle ou organe qui a décidé>
- **Mécanisme et seuil :** <mécanisme de vote et seuil / autorité déléguée>
- **Résumé :** <une à trois phrases décrivant ce qui a changé.>
- **Couches concernées :** <p. ex. Couche 2, Couche 5>
- **Artefacts modifiés :** <liste des artefacts>
- **Migration et compatibilité :** <éventuelles règles de transition ou contraintes de compatibilité ; « aucune » si non applicable>
- **Remplace :** <version précédente et dates pendant lesquelles elle était en vigueur>
```

---

## Version actuelle : v0.0 — Dépôt initialisé

- **Adopté le :** N/A
- **Date d'entrée en vigueur :** <AAAA-MM-JJ>
- **Registre de décision :** N/A — structure initiale
- **Type de décision :** N/A
- **Autorité :** N/A
- **Mécanisme et seuil :** N/A
- **Résumé :** Modèles initialisés. Tous les artefacts sont des modèles — aucune règle n'est encore adoptée.
- **Couches concernées :** Toutes (structure uniquement)
- **Artefacts modifiés :** Tous les fichiers créés en tant que modèles
- **Migration et compatibilité :** Aucune — état initial
- **Remplace :** Aucune

---

_Les nouvelles entrées sont ajoutées au-dessus de cette ligne._
