**RCOS — Système d'Exploitation de Communauté Régénérative**

# Règles de trésorerie

- **Modèle :** basé sur [RCOS-Core v0.1](https://rcos.ecohubs.community/fr/standard/core/0.1) (modèle du 2026-12-25, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/))

---
- **Couche :** 3 — Système économique et des ressources
- **Statut :** Modèle — à adapter pour ta communauté
- **Référence RCOS :** [§5.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.3), [§5.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.5)

> Fixe les règles de l'argent commun de la communauté : ce que couvre la trésorerie, d'où viennent les revenus, qui peut dépenser et jusqu'à quelle limite, comment on en rend compte, et les limites en matière de réserves, de risque, de dette et de conflits d'intérêts.

---

## Périmètre de la trésorerie

*Clauses RCOS : [5.3.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.3.1), [5.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.5.4)*

_<Définis quels comptes constituent la trésorerie communautaire — adresses de portefeuille explicites, comptes bancaires, etc. Indique que tout nouveau compte de trésorerie DOIT être déclaré et approuvé par une décision Stratégique avant que des fonds y soient reçus. Indique que les fonds personnels couvrant des coûts opérationnels ne sont pas de la trésorerie et n'ouvrent aucun droit à remboursement communautaire.>_

## Sources de revenus

*Clauses RCOS : [5.3.2](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.3.2), [5.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.5.4)*

_<Liste les sources de revenus actuelles, ou indique qu'il n'y en a aucune. Renvoie à la section Interfaces de revenus externes du Protocole d'économie interne.>_

## Autorité de dépense

*Clauses RCOS : [5.3.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.3.3), [5.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.5.4), [5.7.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.7.1)*

| Montant | Type de décision | Organe autorisé | Mécanisme | Escalade |
|---:|---|---|---|---|
| _<Jusqu'à la limite déléguée (p. ex. X €)>_ | _<Opérationnel>_ | _<Intendant·e des finances>_ | _<Délégué>_ | _<p. ex. Membres à part entière en cas de contestation>_ |
| _<Tout montant au-delà de la limite déléguée>_ | _<Stratégique>_ | _<Membres à part entière>_ | _<Vote>_ | _<...>_ |
| _<Contrats pluriannuels, dette ou obligations financières structurelles>_ | _<Constitutionnel>_ | _<Membres à part entière>_ | _<Supermajorité + ratification>_ | _<...>_ |

- **Tenue des registres :** _<ce qui est consigné pour chaque paiement (montant, objet, approbation, justificatif), par qui et dans quel délai.>_

## Transparence et rapports

*Clauses RCOS : [5.3.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.3.4), [5.3.5](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.3.5), [5.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.5.4), [5.6.1](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.6.1)*

- Les soldes, les revenus, les dépenses, les obligations et les engagements sont visibles par défaut pour tous les membres.
- _<Trésorerie principale (p. ex. multi-sig Safe) : tous les membres disposent au minimum d'un accès en lecture ; visibilité en temps réel.>_
- _<Autres comptes déclarés : accès en lecture multi-utilisateur direct si possible ; sinon, résumé périodique des soldes et transactions.>_
- _<Toutes les décisions de dépense font référence à l'enregistrement de gouvernance associé (identifiant de vote ou journal des décisions déléguées).>_
- **Exceptions :** _<ce qui n'est pas visible, pourquoi et jusqu'à quand ; ou « aucune ».>_ Chaque exception a un motif et une date de fin, et n'empêche jamais les membres de vérifier que ces règles sont respectées.

## Réserve, risque et contraintes d'endettement

*Clauses RCOS : [5.3.6](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.3.6), [5.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.5.4)*

- **Dette :** _<autorisée uniquement par une décision Constitutionnelle ; plafond.>_
- **Engagements à long terme :** _<contrats pluriannuels et coûts récurrents autorisés uniquement par une décision Constitutionnelle.>_
- **Réserve de contingence :** _<objectif de réserve, ou indiquer qu'il n'est pas encore défini.>_
- **Instruments hors trésorerie :** _<prêts, investissements, garanties uniquement par une décision Constitutionnelle.>_

## Règles relatives aux conflits d'intérêts

*Clauses RCOS : [5.4.3](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.4.3), [5.5.4](https://rcos.ecohubs.community/fr/standard/core/0.1/layer-3-economic-resource-system#5.5.4)*

- _<Les demandeur·euse·s NE DOIVENT PAS approuver leurs propres demandes de dépense.>_
- _<Les membres ayant un intérêt financier direct dans une décision de dépense ou d'achat doivent le déclarer et s'abstenir.>_
- _<Les titulaires de rôles de trésorerie NE DOIVENT PAS autoriser de dépense unilatérale au-delà de la limite déléguée.>_

---

## Procès-verbal de ratification

- **Adopté le :** <AAAA-MM-JJ>
- **Type de décision :** Stratégique
- **Version :** <version>
- **Registre de décision :** <lien vers le registre de décision>
