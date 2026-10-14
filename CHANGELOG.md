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
- Nouveau : LICENSE (MIT, pour tout le dépôt), signalée dans README.md et
  PROJECT_GUIDE.md ; ferme R1 de ROADMAP.md.
- Nouveau : maquettes v1 de Claude Design dans designs/ (planches .dc.html des
  pages 01 à 11, en-tête et pied de page, kit et moteur d'affichage) et leurs
  aperçus dans designs/previews/ ; designs/README.md les relie aux fiches.
- DESIGN_CONTRACT.md : noms des variables `--rk-*`, jetons Négatif et bord
  d'alerte ajoutés par les maquettes ; rangement des maquettes mis à jour.
- tests/test_method_files.py comprend les liens vers des noms de fichiers
  avec espaces (`%20` ou `<…>`), ceux des planches de Claude Design.
- ROADMAP.md : R8 fermée, R14 ouverte (« Receipts » écarté comme nom).
- Nouveau : fiches designs/12 à 16 (drawdowns en argent et en temps,
  chiffres de trading, points de vigilance, simulation personnelle, alertes
  de suivi) et les données d'exemple qui vont avec ; renvois depuis les
  fiches 00, 02, 03 et 05 ; règles 11 et 12 de DESIGN_CONTRACT.md ; R15 ouverte.
- Nouveau : vercel.json, qui fait servir designs/ en statique par Vercel (le
  projet cherchait une application Python), et designs/index.html, la page
  d'accueil des maquettes ; R16 ouverte.
- ROADMAP.md : nouvelle section « Avant la mise en ligne officielle », avec
  R17 (garder privés la spec, les maquettes et le plan commercial).
- ROADMAP.md : R7, R14, R15 et R16 passent dans « Avant la mise en ligne
  officielle », sur décision du propriétaire du 2026-10-11.
- ROADMAP.md : R16 note les réglages faits dans le tableau de bord Vercel
  (preset « Other », constructions de main ignorées) et qu'il faut retirer la
  commande d'ignorance avant la mise en ligne.
- Retirés et déplacés dans le dépôt privé graymarkozor/ai-trading-tools-private :
  docs/specs/, designs/, DESIGN_CONTRACT.md et vercel.json, avec les points
  du site de ROADMAP.md (R3, R4, R7, R9, R14, R15, R16). R2 et R17 fermées.
  PROJECT_GUIDE.md et docs/templates/README.md suivent ; le contrôle des
  maquettes quitte tests/test_method_files.py, puisqu'il n'y a plus de
  maquettes ici.
- Le compte GitHub du propriétaire s'appelle désormais graymarkozor : les
  liens vers les deux dépôts (README.md, docs/01-setup-mac.md,
  PROJECT_GUIDE.md, ROADMAP.md) suivent.
- LICENSE : le titulaire des droits est graymarkozor, le nouveau nom du compte
  du propriétaire (décision du propriétaire du 2026-10-12).
- Nouveau : engine/, le moteur de fills du classement MarginBots (spec 5.2 et
  P0-4 du dépôt privé, demande du propriétaire du 2026-10-13). Un signal se
  remplit à l'ouverture de la première bougie d'une minute qui s'ouvre après
  lui ; slippage de 5 pb (BTC, ETH) ou 15 pb, frais de 0,10 %, changements
  sous 0,1 % de l'équité ignorés, ventes avant achats, jamais d'emprunt ;
  équité marquée chaque jour à 00:00 UTC, à côté du buy-and-hold BTC. La
  commande `python3 -m engine replay` refait tout depuis des CSV, et lit
  aussi les fichiers de data/fetch_candles.py. Bibliothèque standard
  uniquement, calculs en décimal à 28 chiffres. Nouvelle suite
  tests/test_engine.py ; invariant 6 dans PROJECT_GUIDE.md ; l'invariant 3
  couvre aussi engine/ ; README.md (« Replay a bot ») et R18 ouverte.
- Nouveau : engine/metrics.py, les chiffres d'une page de bot (spec 5.4 et
  P0-5 du dépôt privé, demande du propriétaire du 2026-10-13) avec les
  formules de la page de méthode : rendement, drawdown maximal et actuel,
  nombre de fills, frais et slippage payés, temps investi ; après 90 jours et
  20 fills seulement, rendement annualisé, volatilité, Sharpe, Sortino et
  Calmar (écart-type d'échantillon, 365 jours, taux sans risque nul ; un
  ratio sans diviseur reste vide). Statut Provisional, Ranked ou Retired.
  `replay` écrit aussi metrics.json, pour le bot et pour le buy-and-hold BTC,
  qui part désormais du premier fill du bot. Nouvelle suite
  tests/test_metrics.py ; invariant 6 étendu ; R18 fermée.
- Nouveau : engine/perps.py, la division Perps du classement (S8 du dépôt
  privé, feu vert du propriétaire du 2026-10-14) : contrats perpétuels avec
  ventes à découvert et levier, sur les bougies et les taux de financement
  publics de Hyperliquid. Quantités signées, exposition brute de 3× au plus,
  financement chaque heure, liquidation vérifiée sur chaque intervalle entre
  deux événements (un fill, l'heure), donc au moins une fois par heure, au
  pire prix atteint par chaque position (marge de maintenance de 5 %) ; la
  table des bougies sait donner ces extrêmes (candles.py, `extremes`) ;
  frais de 0,05 % ; repère :
  1× long BTC-PERP. Les règles spot ne changent pas ; les nouvelles sont
  dans engine/rules.py. Commande `python3 -m engine replay-perps`. Le temps
  investi (metrics.py) compte aussi une position courte, sans rien changer
  au spot. Nouvelle suite tests/test_perps.py ; invariant 6 et README.md
  (« Replay a Perps bot ») suivent ; R19 fermée.
- engine/perps.py : un intervalle n'est vérifié pour la liquidation qu'une
  fois fini (à un fill ou à l'heure). Avant, le dernier intervalle s'arrêtait
  où s'arrêtaient les données : deux calculs à quelques minutes d'écart
  pouvaient donner deux liquidations différentes, et le serveur aurait vu un
  record diverger. L'équité finale reste prise à la fin des données.
- engine/metrics.py : le rendement d'un jour qui suit une équité de 0 (un
  bot Perps liquidé jusqu'à 0) vaut 0 au lieu de diviser par 0, ce qui
  faisait échouer le rejeu. Rien ne change pour le spot, dont l'équité ne
  touche jamais 0.
