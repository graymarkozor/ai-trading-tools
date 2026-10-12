# ROADMAP.md - points ouverts et décisions du propriétaire

Ce fichier suit ce qui reste ouvert et ce que le propriétaire a décidé
(PROJECT_GUIDE.md, « Une livraison »). Une ligne se ferme par une
implémentation ou par une décision explicite du propriétaire, jamais en la
reformulant ; elle passe alors dans « Fermés » avec ce qui l'a fermée. Les
identifiants ne sont jamais réutilisés.

La feuille de route publique des outils (screener, alertes, backtests, bot de
paper trading) est dans README.md, section « Roadmap ».

## Ouverts

| ID | Point | Décision ou prochaine étape |
| --- | --- | --- |
| R1 | Choisir une licence. README.md parle d'open source, mais le dépôt n'a pas de fichier LICENSE : le code n'est pas encore réutilisable légalement. | Décision du propriétaire. Proposition : MIT ou Apache-2.0 pour ce dépôt (outils et moteur du classement). |
| R2 | Séparer la plateforme du classement dans un dépôt privé (modèle « open core » : le moteur reste ouvert ici, le site et l'API sont fermés). | Proposé le 2026-10-11 ; le propriétaire a apprécié les propositions. Reste à décider quoi déplacer, et quand. |
| R3 | Liens d'affiliation des exchanges. | Décision du propriétaire du 2026-10-11 : à ajouter plus tard. Avant de construire : les tenir à l'écart du classement (jamais sur un rang ni sur une page de bot), les signaler comme affiliés, et vérifier les règles de promotion des services crypto dans les pays visés (exchange autorisé sous MiCA, règles de publicité). La spec les exclut de la v1 (docs/specs/leaderboard-mvp.md, § 3). |
| R4 | Langue du produit (section « Registre » du guide). Le README, les scripts et la maquette d'accueil sont en anglais ; les fiches de designs/ gardent les textes de l'interface en anglais. | Décision du propriétaire. |
| R5 | Passages [entre crochets] encore à remplir dans PROJECT_GUIDE.md : domaine dans « À lire avant de modifier », gros fichiers partagés et fichiers à ne pas charger, tailles d'écran de « Vérification », fonction d'échappement de « Registre ». | À remplir quand le site existera. |
| R6 | Invariant 3 (le code ne sort jamais d'argent) : la permission « retrait » d'une clé API se règle chez l'exchange, et aucun test du dépôt ne la voit. | Piste : quand une clé privée servira, lire ses permissions par l'API de l'exchange au démarrage et refuser une clé qui peut retirer. |
| R7 | Questions ouvertes de la spec du classement : cadre légal, exchange de référence, frais et slippage, délai du journal public, etc. | Voir docs/specs/leaderboard-mvp.md, § 10. |
| R8 | Maquettes du site à faire produire par Claude Design à partir des fiches de designs/. | Envoyer les fiches (mode d'emploi dans designs/README.md), puis reporter les choix retenus dans DESIGN_CONTRACT.md et ranger les exports dans designs/. |
| R9 | Thème sombre du site. | Décision du propriétaire : en v1 ou plus tard. La maquette d'accueil n'existe qu'en thème clair. |
| R10 | Dependabot : requirements.txt (pip) existe déjà, le déclencheur « un gestionnaire de paquets est ajouté » est donc atteint. | Adopter docs/templates/dependabot.yml (pip et GitHub Actions) quand le propriétaire le souhaite. |
| R15 | Logo et accroche de la page d'accueil pensés pour l'ancien nom de travail « Receipts » : le logo est un ticket avec une coche (designs/00-contexte.md) et le titre d'accueil dit « Trading bots, with receipts. » (designs/01-accueil.md). | Décision du propriétaire : les garder avec le nom MarginBots, ou en demander de nouveaux à Claude Design. Le « ticket » de résultat vérifié (DESIGN_CONTRACT.md) est un élément d'interface, pas le nom : il peut rester dans les deux cas. |

## Fermés

| ID | Point | Fermé par |
| --- | --- | --- |
| R11 | Remplir « Ce projet » dans PROJECT_GUIDE.md. | Implémentation, commit eda5546, demande du propriétaire du 2026-10-11. |
| R12 | Créer tools/project.py et la batterie de tests. | Implémentation, commit eda5546, demande du propriétaire du 2026-10-11. |
| R13 | Hook SessionStart, CI, modèle de pull request, ROADMAP.md, docs/templates/, DESIGN_CONTRACT.md et designs/. | Implémentation sur la branche claude/dazzling-cray-lqcrvk, demande du propriétaire du 2026-10-11. |
| R14 | Nom du classement (docs/specs/leaderboard-mvp.md, § 10 « Name and domain »). | Décision du propriétaire du 2026-10-12 : MarginBots, qui remplace le nom de travail « Receipts » ; le propriétaire a acheté marginbots.com, et prévoit d'acheter aussi marginbots.app et marginbots.ai. |
