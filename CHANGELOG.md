# Changelog

Ce que chaque version change, la plus récente en haut. Les branches de
fonctionnalité ajoutent leurs notes sous `## Unreleased` ; seul le
coordinateur crée une entrée `## vN - Titre` (voir PROJECT_GUIDE.md,
« Coordination des versions » et « Une livraison »). Aucune version n'est
encore numérotée.

## Unreleased

- Nouveau : docs/specs/leaderboard-mvp.md, la spécification du MVP d'un
  classement vérifié de bots de trading (rien n'est encore construit).
- Nouveau : PROJECT_GUIDE.md, le guide de travail commun, avec AGENTS.md et
  CLAUDE.md qui y renvoient. La section « Ce projet » et les commandes
  « Construire » et « Lancer » sont remplies pour ce dépôt.
- Nouveau : tools/project.py, les commandes communes `setup`, `test` et
  `history` (bibliothèque standard uniquement).
- Nouveau : tests/test_project.py (les commandes communes) et
  tests/test_invariants.py (les invariants du projet).
- .gitignore exclut .cache/ (empreinte d'installation, journaux de tests en
  échec).
