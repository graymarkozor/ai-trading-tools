# ROADMAP.md - points ouverts et décisions du propriétaire

Ce fichier suit ce qui reste ouvert et ce que le propriétaire a décidé
(PROJECT_GUIDE.md, « Une livraison »). Une ligne se ferme par une
implémentation ou par une décision explicite du propriétaire, jamais en la
reformulant ; elle passe alors dans « Fermés » avec ce qui l'a fermée. Les
identifiants ne sont jamais réutilisés.

La feuille de route publique des outils (screener, alertes, backtests, bot de
paper trading) est dans README.md, section « Roadmap ».

## Points du site

Les points du site (R3, R4, R7, R9, R14, R15, R16), dont ceux à faire avant
la mise en ligne officielle, ont été déplacés le 2026-10-11 dans le
ROADMAP.md du dépôt privé graymarkozor/ai-trading-tools-private, avec les mêmes
identifiants. Les nouveaux points de ce dépôt-ci continuent à partir de
R18.

## Ouverts

| ID | Point | Décision ou prochaine étape |
| --- | --- | --- |
| R5 | Passages [entre crochets] encore à remplir dans PROJECT_GUIDE.md : domaine dans « À lire avant de modifier », gros fichiers partagés, tailles d'écran de « Vérification », fonction d'échappement de « Registre ». | À remplir quand le site existera. |
| R6 | Invariant 3 (le code ne sort jamais d'argent) : la permission « retrait » d'une clé API se règle chez l'exchange, et aucun test du dépôt ne la voit. | Piste : quand une clé privée servira, lire ses permissions par l'API de l'exchange au démarrage et refuser une clé qui peut retirer. |
| R18 | Moteur du classement (spec P0-4 et P0-5 du dépôt privé). Fait le 2026-10-13, à la demande du propriétaire : les fills, l'équité quotidienne, le buy-and-hold BTC et la commande `replay` (engine/, tests/test_engine.py). | Reste : les métriques de la spec 5.4 (rendement, drawdowns, volatilité, Sharpe, Sortino, Calmar), avec leurs exemples calculés à la main ; puis le serveur du dépôt privé fait tourner le moteur. La spec veut ce moteur dans un dépôt public, et ce dépôt est privé : voir S4 du dépôt privé. |
| R10 | Dependabot : requirements.txt (pip) existe déjà, le déclencheur « un gestionnaire de paquets est ajouté » est donc atteint. | Adopter docs/templates/dependabot.yml (pip et GitHub Actions) quand le propriétaire le souhaite. |

## Fermés

| ID | Point | Fermé par |
| --- | --- | --- |
| R2 | Séparer la plateforme du classement dans un dépôt privé (modèle « open core » : le moteur reste ouvert ici, le site et l'API sont fermés). | Implémentation le 2026-10-11, à la demande du propriétaire : dépôt privé graymarkozor/ai-trading-tools-private créé par le propriétaire ; la spec et les maquettes y sont ; le code du site y commencera. Le moteur sera open source ici. |
| R1 | Choisir une licence. README.md parlait d'open source, mais le dépôt n'avait pas de fichier LICENSE. | Décision du propriétaire du 2026-10-11 : licence MIT pour tout le dépôt ; fichier LICENSE ajouté. |
| R8 | Maquettes du site à faire produire par Claude Design à partir des fiches de designs/. | Implémentation : maquettes v1 des pages 01 à 11 reçues et intégrées dans designs/ le 2026-10-11, à la demande du propriétaire ; jetons reportés dans DESIGN_CONTRACT.md. |
| R11 | Remplir « Ce projet » dans PROJECT_GUIDE.md. | Implémentation, commit eda5546, demande du propriétaire du 2026-10-11. |
| R12 | Créer tools/project.py et la batterie de tests. | Implémentation, commit eda5546, demande du propriétaire du 2026-10-11. |
| R13 | Hook SessionStart, CI, modèle de pull request, ROADMAP.md, docs/templates/, DESIGN_CONTRACT.md et designs/. | Implémentation, fusionnée dans main par 2e3679d (pull request #1), demande du propriétaire du 2026-10-11. |
| R17 | Garder privés la spec, les maquettes et le plan commercial avant la mise en ligne officielle. | Implémentation le 2026-10-11, à la demande du propriétaire : docs/specs/, designs/, DESIGN_CONTRACT.md et vercel.json retirés de ce dépôt et déplacés dans graymarkozor/ai-trading-tools-private. Les versions déjà publiées restent lisibles dans l'historique Git de ce dépôt. |
