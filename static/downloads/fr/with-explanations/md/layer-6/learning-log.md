**RCOS — Système d'Exploitation de Communauté Régénérative**

# Journal d'apprentissage

- **Modèle :** basé sur [RCOS-Core v0.1](https://rcos.ecohubs.community/fr/standard/core/0.1) (modèle du 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Couche :** 6 — Évolution et adaptation
- **Statut :** Modèle — à adapter pour ta communauté ; mis à jour lorsque des événements apprenants surviennent
- **Référence RCOS :** [§8.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.4), [§8.6](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6)

> Consigne les échecs majeurs, les adaptations, les retours en arrière et les apprentissages systémiques. Les schémas d'échec récurrents DOIVENT déclencher une revue structurelle, pas une mise en cause individuelle. Les entrées sont ajoutées en tête de liste (la plus récente en premier).

---

## Ce qui constitue un événement apprenant

*Clauses RCOS : [8.4.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.4.1), [8.4.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.4.4), [8.6.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6.5), [8.7.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.7.4)*

<details data-kind="rationale">
<summary>Pourquoi définir le déclencheur explicitement ?</summary>

Si « on devrait tirer des leçons de ceci » est laissé au jugement individuel, les leçons les plus difficiles — celles qui impliquent un conflit, un échec ou un embarras — sont celles qui ont le plus de chances de ne jamais être consignées. Nommer les événements spécifiques qui DOIVENT produire une entrée retire la question du moment présent et garantit que les apprentissages inconfortables sont capturés plutôt que discrètement oubliés.

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Les quatre premiers événements et la phrase sous la liste viennent du standard ; conserve-les et précise ce que « majeur » signifie pour vous. Ajoute d'autres événements, indique qui est responsable du journal et fixe la cadence de synthèse.

</details>

Une entrée DOIT être ajoutée lorsque l'un des événements suivants se produit :

- Une défaillance majeure. _<Ce qui compte, p. ex. une panne ayant causé un préjudice, de la confusion ou des dysfonctionnements récurrents.>_
- Une adaptation majeure. _<Ce qui compte, p. ex. un changement qui modifie significativement le fonctionnement d'une couche.>_
- Un retour en arrière. _<Ce qui compte, p. ex. une décision annulée, révoquée ou en contradiction avec une autre règle adoptée.>_
- Un enseignement systémique. _<Ce qui compte, p. ex. le même problème apparaît une deuxième fois ailleurs.>_
- _<Une expérimentation se conclut (succès, échec ou arrêt anticipé).>_
- _<Un conflit escalade jusqu'à l'étape de gouvernance de l'Échelle de résolution des conflits.>_
- _<Un quasi-incident : une situation qui aurait pu causer un préjudice significatif mais a été détectée à temps.>_
- _<Tout événement que la communauté identifie collectivement comme méritant d'en tirer des enseignements.>_

> Les défaillances et adaptations majeures ne sont jamais effacées ni cachées. Les schémas de défaillance répétés conduisent à un examen structurel, pas à la mise en cause d'individus.

_<Les ajustements opérationnels mineurs, les décisions de routine et les problèmes individuels entièrement résolus aux premières étapes de l'Échelle de résolution des conflits ne nécessitent pas d'entrée dans le Journal d'apprentissage.>_

**Responsable :** _<rôle chargé de s'assurer que les entrées sont créées et maintenues.>_

**Cadence de synthèse :** _<le Journal d'apprentissage est examiné lors de la réunion Réflexion et apprentissage ; le rôle désigné prépare une brève synthèse des entrées depuis la dernière revue, en relevant les schémas récurrents.>_

---

_Aucune entrée pour le moment. La première entrée sera ajoutée lorsque le premier événement apprenant surviendra._

---

## Format des entrées

*Clauses RCOS : [8.4.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.4.2), [8.4.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.4.3), [8.6.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-6-evolution-adaptation#8.6.5)*

<details data-kind="rationale">
<summary>Pourquoi un modèle d'entrée fixe ?</summary>

La réflexion libre a de la valeur, mais elle ne s'agrège pas. Un schéma cohérent — déclencheur, signaux, ce qui a changé, résultat, responsable du suivi — permet de parcourir des années d'entrées à la recherche de schémas récurrents et de transformer des incidents isolés en preuves structurelles. Il oblige aussi chaque entrée à nommer un responsable, pour que l'apprentissage ne s'arrête pas à « on a remarqué ».

</details>

<details data-kind="instructions">
<summary>Comment remplir cette section</summary>

Utilise le modèle ci-dessous pour chaque entrée. Chaque champ impose un angle différent sur l'événement ; ne saute pas le responsable du suivi. La phrase sous le modèle vient du standard ; conserve-la.

</details>

```markdown
## <AAAA-MM-JJ> — <Titre court>

- **Déclencheur :** <Ce qui s'est passé et a motivé cette entrée>
- **Couches/artefacts impliqués :** <p. ex. Couche 2 — Protocole de gouvernance>
- **Ce qui s'est produit et pourquoi c'était important :** <Récit court>
- **Signaux, preuves ou seuils ayant déclenché l'action :** <Ce qui a rendu le problème visible>
- **Ce qui a été changé, tenté ou arrêté :** <Décision, expérimentation ou modification de règle>
- **Résultat :** <Résultat après examen, si connu>
- **Responsable du suivi et échéance :** <Nom / rôle et date, ou « aucun »>
```

> Les membres peuvent lire les entrées selon les règles d'accès à l'information du Manuel opérationnel (Couche 5).
