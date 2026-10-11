# ROADMAP.md - points ouverts et décisions du propriétaire

Ce fichier suit ce qui reste ouvert et ce que le propriétaire a décidé
(PROJECT_GUIDE.md, « Une livraison »). Une ligne se ferme par une
implémentation ou par une décision explicite du propriétaire, jamais en la
reformulant ; elle passe alors dans « Fermés » avec ce qui l'a fermée. Les
identifiants ne sont jamais réutilisés.

La feuille de route publique des outils (screener, alertes, backtests, bot de
paper trading) est dans README.md, section « Roadmap ».

## Avant la mise en ligne officielle

Ce qui doit être fait avant d'ouvrir le site au public. Une ligne de cette
section se ferme comme les autres et passe alors dans « Fermés ».

| ID | Point | Décision ou prochaine étape |
| --- | --- | --- |
| R7 | Questions ouvertes de la spec du classement : cadre légal, exchange de référence, frais et slippage, délai du journal public, etc. | Voir docs/specs/leaderboard-mvp.md, § 10. Décision du propriétaire du 2026-10-11 : à faire avant la mise en ligne officielle. |
| R14 | Nom du produit. | Décision du propriétaire du 2026-10-11 : « Receipts » est déjà pris et ne sera pas le nom. Il reste le nom de travail de la spec, de DESIGN_CONTRACT.md, des fiches et des maquettes de designs/ ; le remplacer partout quand le nom sera choisi. Décision du propriétaire du 2026-10-11 : à faire avant la mise en ligne officielle. |
| R15 | Intégrer à la spec du classement (docs/specs/leaderboard-mvp.md) les fonctions des fiches 12 à 16 : drawdowns en argent, chiffres de trading, points de vigilance, simulation personnelle, alertes. Les alertes ajoutent des données personnelles (adresses e-mail, comptes Telegram) à couvrir aussi dans la page Privacy. | Demande du propriétaire du 2026-10-11 : fiches écrites. Reste à les passer dans la spec et à les faire dessiner. Décision du propriétaire du 2026-10-11 : à faire avant la mise en ligne officielle. |
| R16 | Déploiement Vercel. Le projet Vercel détectait du Python (requirements.txt) et cherchait un serveur qui n'existe pas. vercel.json le fait servir designs/ en statique ; Vercel Authentication réserve toutes les adresses aux membres de l'équipe, sauf un domaine personnalisé. | Le 2026-10-11, à la demande du propriétaire. Les constructions de main sont ignorées (réglage plus bas) tant que la branche n'est pas fusionnée ; remplacer cette configuration par la construction du vrai site quand il existera. Réglages faits dans le tableau de bord Vercel le 2026-10-11, à la demande du propriétaire, hors du dépôt : Framework Preset « Other », et Ignored Build Step `[ "$VERCEL_GIT_COMMIT_REF" = "main" ] && exit 0 || exit 1`, qui ignore les constructions de main. Retirer cette commande avant la mise en ligne, sinon le vrai site sur main ne se construira jamais. Décision du propriétaire du 2026-10-11 : à faire avant la mise en ligne officielle. |
| R17 | Garder privés la spec, les maquettes et le plan commercial : déplacer docs/specs/ et designs/ dans un dépôt privé, avec la plateforme (R2), et ne laisser dans ce dépôt public que les outils et le moteur ouverts. Le projet Vercel suivra (R16). | Décision du propriétaire du 2026-10-11 : à faire avant la mise en ligne officielle. L'ordre compte : faire le déplacement avant de fusionner dans main la licence MIT (branche claude/dazzling-cray-lqcrvk) ; une fois fusionnés sous MIT, ces fichiers restent réutilisables par tous dans les versions publiées. Ce qui est déjà public reste lisible dans l'historique Git, sans droit de réutilisation. |

## Ouverts

| ID | Point | Décision ou prochaine étape |
| --- | --- | --- |
| R2 | Séparer la plateforme du classement dans un dépôt privé (modèle « open core » : le moteur reste ouvert ici, le site et l'API sont fermés). | Proposé le 2026-10-11 ; le propriétaire a apprécié les propositions. Reste à décider quoi déplacer, et quand. |
| R3 | Liens d'affiliation des exchanges. | Décision du propriétaire du 2026-10-11 : à ajouter plus tard. Avant de construire : les tenir à l'écart du classement (jamais sur un rang ni sur une page de bot), les signaler comme affiliés, et vérifier les règles de promotion des services crypto dans les pays visés (exchange autorisé sous MiCA, règles de publicité). La spec les exclut de la v1 (docs/specs/leaderboard-mvp.md, § 3). |
| R4 | Langue du produit (section « Registre » du guide). Le README, les scripts et la maquette d'accueil sont en anglais ; les fiches de designs/ gardent les textes de l'interface en anglais. | Décision du propriétaire. |
| R5 | Passages [entre crochets] encore à remplir dans PROJECT_GUIDE.md : domaine dans « À lire avant de modifier », gros fichiers partagés, tailles d'écran de « Vérification », fonction d'échappement de « Registre ». | À remplir quand le site existera. |
| R6 | Invariant 3 (le code ne sort jamais d'argent) : la permission « retrait » d'une clé API se règle chez l'exchange, et aucun test du dépôt ne la voit. | Piste : quand une clé privée servira, lire ses permissions par l'API de l'exchange au démarrage et refuser une clé qui peut retirer. |
| R9 | Thème sombre du site. | Décision du propriétaire : en v1 ou plus tard. La maquette d'accueil n'existe qu'en thème clair. |
| R10 | Dependabot : requirements.txt (pip) existe déjà, le déclencheur « un gestionnaire de paquets est ajouté » est donc atteint. | Adopter docs/templates/dependabot.yml (pip et GitHub Actions) quand le propriétaire le souhaite. |

## Fermés

| ID | Point | Fermé par |
| --- | --- | --- |
| R1 | Choisir une licence. README.md parlait d'open source, mais le dépôt n'avait pas de fichier LICENSE. | Décision du propriétaire du 2026-10-11 : licence MIT pour tout le dépôt ; fichier LICENSE ajouté. |
| R8 | Maquettes du site à faire produire par Claude Design à partir des fiches de designs/. | Implémentation : maquettes v1 des pages 01 à 11 reçues et intégrées dans designs/ le 2026-10-11, à la demande du propriétaire ; jetons reportés dans DESIGN_CONTRACT.md. |
| R11 | Remplir « Ce projet » dans PROJECT_GUIDE.md. | Implémentation, commit eda5546, demande du propriétaire du 2026-10-11. |
| R12 | Créer tools/project.py et la batterie de tests. | Implémentation, commit eda5546, demande du propriétaire du 2026-10-11. |
| R13 | Hook SessionStart, CI, modèle de pull request, ROADMAP.md, docs/templates/, DESIGN_CONTRACT.md et designs/. | Implémentation, fusionnée dans main par 2e3679d (pull request #1), demande du propriétaire du 2026-10-11. |
