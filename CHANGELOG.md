# Changelog

Ce que chaque version change, la plus récente en haut. Les branches de
fonctionnalité ajoutent leurs notes sous `## Unreleased` ; seul le
coordinateur crée une entrée `## vN - Titre` (voir PROJECT_GUIDE.md,
« Coordination des versions » et « Une livraison »). Aucune version n'est
encore numérotée.

## Unreleased

- Le classement s'appelle MarginBots, sur marginbots.com (décision du
  propriétaire du 2026-10-12) : le nom de travail « Receipts » est remplacé dans
  DESIGN_CONTRACT.md, designs/README.md, designs/00-contexte.md,
  docs/specs/leaderboard-mvp.md et PROJECT_GUIDE.md ; ROADMAP.md note la
  décision (R14) et la question du logo et de l'accroche (R15).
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
- Nouveau : hook SessionStart (.claude/settings.json et
  .claude/hooks/session-start.sh) qui lance `setup` dans les sessions Claude
  Code dans le cloud et met .venv en tête du PATH ; il ne fait rien en local.
- Nouveau : CI .github/workflows/battery.yml, qui lance `setup` puis la
  batterie à chaque push, sous Python 3.9 et 3.13.
- Nouveau : .github/pull_request_template.md, la fiche de passation du guide.
- Nouveau : ROADMAP.md, avec la décision du propriétaire du 2026-10-11 sur les
  liens d'affiliation (à ajouter plus tard, R3).
- Nouveau : docs/templates/ (VOCABULARY, ERRORS, TELEMETRY, DESIGN_CONTRACT,
  security.txt et son test, dependabot.yml, catch-up), avec son README.
- Nouveau : DESIGN_CONTRACT.md (adopté depuis le modèle) et designs/ : une fiche
  de contexte, onze fiches de pages pour Claude Design et des données
  d'exemple cohérentes.
- Nouveau : tests/test_method_files.py (invariant 5 : les fichiers de
  méthode disent vrai).
- PROJECT_GUIDE.md : chemins de « Ce projet » et ligne « Interface et
  textes » mis à jour ; la phrase sur le hook SessionStart précise qu'il ne
  tourne que dans le cloud.
