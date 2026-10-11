# catch-up.md - le rattrapage des branches ouvertes

À utiliser quand plusieurs pull requests d'agents (Claude, Codex) sont
ouvertes en même temps. Seul le coordinateur d'intégration la lance
(PROJECT_GUIDE.md, « Travail en parallèle » et « Coordination des
versions »).

## 1. Faire l'état des lieux

- Récupérer la branche de base et noter son SHA.
- Lister les pull requests ouvertes avec, pour chacune : sa branche, son SHA
  de base (fiche de passation), les fichiers visés et son état.
- Repérer les chevauchements : deux branches qui touchent le même fichier, ou
  un des gros fichiers partagés que le guide traite comme une seule unité.

## 2. Choisir l'ordre d'intégration

- D'abord ce dont les autres dépendent, puis le plus petit, puis le reste.
- Deux branches qui modifient la même logique dans des sens différents : ne
  pas choisir à la place du propriétaire ; lui poser la question.

## 3. Remettre chaque branche à jour, dans cet ordre

Pour chaque branche :

1. Fusionner la branche de base dans la branche (vrai commit de fusion ; ni
   rebase, ni push forcé).
2. Régénérer les fichiers générés avec leur outil, jamais à la main.
3. Lancer `python3 tools/project.py setup`, puis
   `python3 tools/project.py test`.
4. Mettre à jour la fiche de passation : nouveau SHA de base, SHA testé,
   résultat de la batterie, état.
5. Pousser, puis passer à la suivante seulement si la batterie est verte.

## 4. Intégrer

Quand plusieurs branches sont prêtes : les fusionner sur une seule branche
avec de vrais commits de fusion, relancer toute la batterie sur l'arbre
combiné, et noter ce SHA. Un SHA de fonctionnalité vérifié n'est pas le SHA
fusionné.

## 5. Rendre compte

Une ligne par branche : intégrée, remise à jour, ou bloquée (avec la raison et
la question posée au propriétaire).
