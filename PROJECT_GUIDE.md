# PROJECT_GUIDE.md - guide de travail commun

La méthode de travail des personnes et des agents de code (Claude, Codex) sur
ce dépôt. Les sections générales conviennent à n'importe quel type
d'application ; tout ce qui est propre à celle-ci se trouve dans « Ce projet ».
Quand l'application change de forme (un serveur, un gestionnaire de paquets,
une deuxième personne qui contribue), mettre à jour « Ce projet » et le tableau
« À lire avant de modifier » plutôt que les sections générales.

Les passages entre crochets [comme ceci] sont à remplir pour ce projet, puis à
retirer.

## Procédure obligatoire

Ce fichier est le seul guide de méthode pour Claude, Codex et les personnes qui
contribuent. AGENTS.md et CLAUDE.md ne sont que des renvois ; toute
modification de méthode se fait ici. Les documents de domaine cités plus bas
restent la référence pour ce qu'ils couvrent. Observer le code établit le
comportement actuel, pas le comportement voulu : préserver les décisions
explicites du propriétaire, examiner les désaccords, et ne jamais réécrire une
exigence pour justifier un bug. Les instructions explicites de l'utilisateur
priment.

Lire cette section et « Comment utiliser ce fichier » au début de chaque tâche,
puis uniquement les sections utiles. Réutiliser ce qui a déjà été lu sauf si
les fichiers ont changé. Avant un commit ou un push, lire aussi « Travail en
parallèle », « Une livraison » et « Git ».

En début de tâche, avant les tests, lancer la commande de préparation. Elle
n'installe que si une dépendance déclarée a changé, et le dit quand il n'y a
rien à installer. Utiliser ensuite les commandes communes plutôt que de
retrouver les étapes à chaque fois.

| Besoin | Commande commune |
| --- | --- |
| Préparer la copie de travail | `python3 tools/project.py setup` |
| Vérifier sans installer | `python3 tools/project.py setup --check` |
| Lancer toute la batterie | `python3 tools/project.py test` |
| Lancer une suite, résultat court | `python3 tools/project.py test NOM` |
| Lister les derniers titres de version | `python3 tools/project.py history` |
| Lire une entrée de version | `python3 tools/project.py history --version v1` |
| Construire l'app | Rien à construire : ce sont des scripts Python |
| Lancer un outil en local | `.venv/bin/python -m data.fetch_price` (ou `source .venv/bin/activate`, puis `python3 -m data.fetch_price`) |

| Travail | À lire avant de modifier |
| --- | --- |
| Comportement de l'app | Ce projet, La batterie, Vérification |
| [Domaine : contenus, API, paiement…] | [document de référence], [invariant concerné] |
| Données stockées, migrations | [invariants concernés], Vérification |
| Interface et textes | Vérification, Registre ; les règles de design du site sont dans le dépôt privé du site |
| Travail d'audit | audit/README.md et la ligne correspondante de ROADMAP.md |
| Version ou historique | Une livraison, la dernière entrée de CHANGELOG.md |
| Cette méthode | Ce fichier, Faire grandir la méthode |

## Ce projet

ai-trading-tools rassemble des outils de trading crypto open source (licence
MIT, voir LICENSE), construits en public et expliqués pas à pas pour des
débutants. Ce sont des scripts Python en ligne de commande qui lisent les
données de marché publiques des exchanges avec la bibliothèque ccxt (MEXC par
défaut ; la variable `EXCHANGE` du fichier .env en choisit un autre). Il n'y
a ni serveur, ni base de données, ni hébergement : les données téléchargées
sont écrites en CSV dans data/output/, et les éventuelles clés API restent
dans .env ; git ignore les deux. Le README, les guides et les messages des
scripts sont en anglais. Le futur classement vérifié de bots de trading
(spécification, maquettes, site) se prépare dans le dépôt privé
graymarkozor/ai-trading-tools-private ; son moteur de calcul est ici, dans
engine/ : il transforme les signaux d'un bot en fills et en équité
quotidienne à partir des seules bougies publiques, et n'utilise que la
bibliothèque standard pour que chacun puisse refaire les calculs.

Prérequis : Python 3.9 ou plus récent (le code reste compatible 3.9) et git.
Node.js et bash ne servent qu'aux suites de tests .js et .sh, qui n'existent
pas encore. Les bibliothèques (ccxt ≥ 4.3, python-dotenv ≥ 1.0) sont déclarées
dans requirements.txt ; `python3 tools/project.py setup` les installe dans
.venv.

| Chemin | Rôle |
| --- | --- |
| core/exchange.py | Le seul point de connexion à un exchange : `get_exchange()`, public par défaut, privé (clés de .env) sur demande |
| data/ | Scripts de données de marché : fetch_price.py (prix en direct), fetch_candles.py (historique en CSV dans data/output/) |
| engine/ | Le moteur du classement : rules.py (frais, slippage, seuils), candles.py, fills.py, metrics.py (les chiffres d'une page de bot), replay.py (`python3 -m engine replay`), perps.py (la division Perps : découvert, levier, financement, liquidation ; `python3 -m engine replay-perps`) |
| docs/ | Guides pour débutants (01-setup-mac.md) |
| .env.example | Modèle des réglages secrets ; sa copie .env n'est jamais commitée |
| requirements.txt | Dépendances Python |
| LICENSE | Licence MIT de tout le dépôt |
| tools/project.py, tests/ | Commandes communes et batterie de tests |
| CHANGELOG.md, ROADMAP.md | Notes de version ; points ouverts et décisions du propriétaire |
| .github/ | CI de la batterie (workflows/battery.yml) et modèle de pull request |
| .claude/ | Hook SessionStart qui lance `setup` dans les sessions Claude Code dans le cloud |
| docs/templates/ | Fichiers de méthode à adopter plus tard ; voir Faire grandir la méthode |

### Invariants du projet

Ce sont des contraintes connues, pas une liste de recette complète. Chacune
nomme le test qui la fait respecter, ou indique qu'il n'en existe pas encore
(et une ligne de ROADMAP.md le suit).

1. **Les secrets ne vont jamais sur GitHub.** Les vraies clés vivent dans .env,
   que .gitignore exclut ; .env.example laisse `API_KEY` et `API_SECRET` vides,
   et aucun fichier .env n'est suivi par git. Vérifié par
   tests/test_invariants.py. Pour corriger : vider la valeur dans
   .env.example ou `git rm --cached .env`, puis révoquer la clé chez
   l'exchange, car une clé poussée une fois est compromise.
2. **Les données publiques d'abord.** `get_exchange()` est public par défaut,
   et aucun script de data/ ne demande le mode privé : ils marchent sans clé.
   Vérifié par tests/test_invariants.py. Pour corriger : appeler
   `get_exchange()` sans `private=True`, ou sortir le script de data/ s'il a
   vraiment besoin de clés.
3. **Le code ne sort jamais d'argent d'un compte.** Aucun appel aux fonctions
   de retrait ou de transfert de ccxt (`withdraw`, `transfer`) dans core/,
   data/ et engine/. Vérifié par tests/test_invariants.py. La permission « retrait » d'une
   clé API, toujours désactivée, se règle chez l'exchange : aucun test du dépôt
   ne la voit.
4. **Les commandes communes n'utilisent que la bibliothèque standard.**
   tools/project.py doit tourner avant toute installation. Vérifié par
   tests/test_invariants.py. Pour corriger : remplacer l'import par un module
   standard.
5. **Les fichiers de méthode disent vrai.** Les liens entre fichiers Markdown
   mènent quelque part, les chemins du tableau ci-dessus existent, et le hook,
   la CI, le modèle de pull request et l'index de docs/templates/
   correspondent à ce que décrit ce guide. Vérifié par
   tests/test_method_files.py. Pour corriger : réparer le lien ou le fichier,
   ou corriger ce guide.
6. **Le moteur rend toujours les mêmes chiffres.** Les mêmes signaux et les
   mêmes bougies donnent les mêmes fills et la même équité, au dernier
   chiffre près, quel que soit l'ordre des fichiers ; ses règles (frais de
   0,10 %, slippage de 5 et 15 pb, seuil de 0,1 % de l'équité, 10 000 USDT au
   départ) vivent dans engine/rules.py, et il n'utilise que la bibliothèque
   standard. Ses métriques (engine/metrics.py) suivent les formules de la
   page de méthode, et les chiffres annualisés n'apparaissent qu'après 90
   jours et 20 fills. La division Perps (engine/perps.py) a ses propres
   règles dans rules.py (frais de 0,05 %, 3× d'exposition brute, marge de
   maintenance de 5 %, financement horaire) et ne change rien au spot.
   Vérifié par tests/test_engine.py, tests/test_metrics.py et
   tests/test_perps.py, sur des exemples calculés à la main. Pour corriger :
   ne changer une règle ou une formule qu'avec la page de méthode du
   classement et les exemples des tests, dans le même commit.

Exemples de règles qui reviennent souvent : les fichiers générés ne se
modifient jamais à la main ; les données des utilisateurs survivent aux mises
à jour (migration à chaque changement de format) ; aucun texte saisi ou
importé n'est inséré en HTML sans échappement ; la version affichée suit la
dernière entrée de CHANGELOG.md.

## Travail en parallèle

- Récupérer (fetch) la branche de base et la branche de travail avant de
  commencer, et noter le SHA du commit de base. Ne pas supposer que main ou
  une branche dont on se souvient est à jour.
- Donner à chaque tâche sa propre copie de travail (ou worktree) et une branche
  au nom unique. Ne jamais écrire sur la branche d'une autre tâche. Une mise à
  jour d'une branche existante demandée par l'utilisateur est permise, après
  avoir vérifié sa tête actuelle et en préservant le travail des autres.
- La description de la pull request brouillon de la tâche sert de fiche de
  passation : responsable (outil et tâche), branche et SHA de base, fichiers
  et symboles visés, identifiant d'audit ou « aucun », dépendances,
  vérification, et état (en cours / prête / intégrée).
  .github/pull_request_template.md demande chaque champ. S'il n'y a pas encore
  de pull request, garder la même fiche dans la tâche. Ne pas supposer qu'un
  autre outil peut lire cette conversation.
- Un seul coordinateur d'intégration (Claude, Codex ou le propriétaire) tient
  les attributions pour une cible et règle les chevauchements avant toute
  modification. Traiter les plus gros fichiers partagés ([lesquels]) chacun
  comme une seule unité de modification exclusive, sauf si le coordinateur
  note des sections disjointes et un ordre d'intégration.
- Avant de pousser, relire le diff et la tête distante. Ne jamais forcer un
  push, faire un reset, mettre de côté (stash) ou écraser le travail d'une
  autre tâche. Si la branche distante a avancé, la fusionner et refaire les
  vérifications concernées.

## Coordination des versions

- Le coordinateur est le seul à écrire une version : il choisit la suivante
  et finalise l'entrée du haut de CHANGELOG.md, ainsi que tout numéro de
  version présent dans le code. Les branches de fonctionnalité gardent la
  version actuelle et ajoutent leurs notes sous `## Unreleased`.
- Quand plusieurs branches sont prêtes, les intégrer sur une seule branche
  avec de vrais commits de fusion, puis lancer toute la batterie sur l'arbre
  combiné et noter le SHA testé. Un SHA de fonctionnalité vérifié n'est pas le
  SHA fusionné.
- La numérotation des versions ne change qu'avec l'autorisation explicite du
  propriétaire.
- Un travail purement documentaire demande une relecture du contenu, des liens
  et du diff, pas de changement de version ni de vérification dans le
  navigateur. Un changement exécutable ou de configuration n'est jamais
  purement documentaire, même s'il sert l'outillage.

## Comment utiliser ce fichier

Utiliser les tableaux ci-dessus comme carte. Lire le document de domaine
concerné et le code actuel avant de changer un comportement. Corriger ce guide
quand une affirmation se révèle fausse ; noter les désaccords non résolus dans
ROADMAP.md au lieu de changer en silence une règle du produit. Aucun numéro de
ligne ni nombre de tests cité dans un document n'est une cible à préserver.

## À lire avant d'ouvrir un fichier

- Chercher d'abord les noms et les chemins (`rg`, `git grep`), puis ne lire
  que les plages correspondantes. Élargir quand les dépendances ou un doute
  l'exigent.
- Ne jamais charger dans le contexte les fichiers générés ou très volumineux
  (aucun pour l'instant). Lire plutôt leur source, ou chercher un nom précis.
- Pour un gros fichier de code, le cartographier par ses déclarations de
  premier niveau, puis lire par plages :

      rg -n '^(function|const|let|class|def) [A-Za-z_]+' [fichier]

- Garder le code de sortie d'une commande quand on raccourcit sa sortie, et
  montrer les échecs, pas seulement la dernière ligne.

## La batterie

- `python3 tools/project.py test` lance en parallèle tous les fichiers
  tests/test_*.py, .js, .mjs, .cjs et .sh (`BATTERY_JOBS=N` fixe le nombre) et
  les rapporte dans l'ordre des noms de fichier. Les suites Python tournent
  avec l'interpréteur courant (ou celui de .venv, s'il existe), JavaScript
  avec node, shell avec bash. Un interpréteur absent fait échouer la suite ;
  rien n'est sauté en silence.
- Une suite échoue sur un code de sortie non nul ou sur le jeton exact
  `  FAIL  ` dans sa sortie ; les réussites sont comptées par le jeton exact
  `  PASS  `. Garder ce protocole dans les nouvelles suites et ne jamais
  afficher ces jetons dans un simple libellé. Suivre la forme d'une suite
  existante.
- Les suites tournent côte à côte : elles ne doivent pas partager de fichiers
  ou de ports fixes. Écrire les fichiers temporaires dans un dossier
  temporaire.
- Pour un plantage ou un résumé peu clair, lancer la suite directement avec
  son interpréteur pour voir toute la sortie. `test NOM` garde le journal
  complet d'une suite en échec et affiche son chemin.
- Un test qui échoue impose de vérifier l'exigence voulue. Ne modifier une
  valeur figée par un test que pour un changement d'exigence voulu, en disant
  pourquoi ; jamais pour faire passer une régression.
- La CI (.github/workflows/battery.yml) lance la même commande à chaque push
  sur chaque branche. Elle publie une vérification ; elle ne déploie pas, et
  rien ici ne prouve qu'une fusion l'a attendue.

## Vérification

Choisir les preuves selon ce qui a changé, pas selon l'outil qu'on utilise.

- Changement de comportement : lancer d'abord les suites concernées, puis
  toute la batterie pour une version. Ajouter une suite pour le comportement
  modifié.
- Changement d'interface : afficher l'app dans un vrai navigateur ou sur un
  vrai appareil, aux tailles d'écran qui comptent ([par exemple 1280 px et
  390 px]) et dans chaque thème proposé. Vérifier les débordements, les zones
  cliquables, le focus et les erreurs de console.
- Partir de données de test, jamais de vraies données. Fixer la date pour tout
  ce qui dépend du jour.
- Changement des données stockées : charger un état enregistré par la version
  précédente, et vérifier que rien n'est perdu.
- Indiquer ce qui est simulé ou émulé. Une intégration (authentification,
  paiement, service externe, appareil réel) ne se prouve qu'avec le vrai
  environnement ; un rapport dit quand elle n'a pas été vérifiée.
- Si un environnement requis manque, terminer les autres vérifications et
  dire laquelle manque. Ne pas déclarer le travail vérifié tant qu'une
  vérification requise reste à faire.
- La passation note le SHA testé, les commandes et leurs résultats, la
  couverture navigateur, taille d'écran et thème, ce qui a été simulé, et les
  manques. Ne rapporter que les preuves réellement obtenues.

## Une livraison

Le coordinateur prépare les versions selon Coordination des versions. Lire le
préambule de CHANGELOG.md et sa première entrée, en les repérant par leur
titre.

- Déplacer les notes de `## Unreleased` dans une nouvelle entrée
  `## vN - Titre`, et mettre à jour dans le même commit tout numéro de version
  présent dans le code.
- Noter un état honnête, les identifiants d'audit ou de feuille de route
  qu'elle clôt, et la consigne du propriétaire avec sa date. Un travail non
  numéroté le reste explicitement.
- Lister les chemins touchés (en signalant les nouveaux fichiers), les
  changements de comportement et la vérification réellement faite.
- Le déploiement est un fait distinct. Ne le noter que lorsqu'il a été
  constaté, avec son commit ou son lien.

ROADMAP.md porte les points ouverts et les décisions du propriétaire. Une ligne
se ferme par une implémentation ou une décision explicite du propriétaire,
jamais en la reformulant. Préserver les entrées historiques.

## Git

- Claude utilise claude/<nom-de-tâche> ; Codex utilise codex/<nom-de-tâche>.
  Garder un nom de branche fourni explicitement.
- Intégrer par de vrais commits de fusion. Ne pas rebaser, ne pas fusionner en
  avance rapide (fast-forward), ne pas forcer le push d'un historique partagé.
  Les push ordinaires qui font avancer sa propre branche sont permis.
- Écrire des titres de commit lisibles et factuels qui nomment le changement,
  avec une version seulement pour une livraison.
- Relire l'état et le diff indexé, et n'indexer que les fichiers voulus.
- Un push, une fusion, une vérification verte et un déploiement sont des
  événements distincts. Ne rapporter chacun que lorsqu'il a été constaté, avec
  son SHA et son lien.

## Registre

Tout ce que lit l'utilisateur est en [langue du produit] : l'interface, les
contenus, les messages d'erreur et les états vides. Suivre la formulation
existante. Les documents du dépôt destinés aux contributeurs peuvent être en
français ou en anglais.

Échapper tout texte non fiable (saisi par l'utilisateur, importé ou reçu d'un
service) à chaque insertion en HTML, avec [la fonction d'échappement du
projet] ou une API DOM qui n'insère que du texte. L'échappement ne valide pas
une URL ; vérifier le schéma d'un lien avant de l'insérer.

## Commandes

Les commandes communes vivent dans tools/project.py, n'utilisent que la
bibliothèque standard de Python, et ne poussent, ne déploient ni ne
choisissent jamais de version.

- `setup [--check]` installe les dépendances déclarées quand elles ont
  changé : package.json avec npm (npm ci quand un package-lock.json existe) et
  requirements.txt dans .venv. Il garde une empreinte des manifestes et des
  versions d'interpréteur dans .cache/setup-stamp.json (ignoré par git) et
  saute l'installation quand rien n'a changé. Sans rien de déclaré, il le dit
  et sort avec 0. `--check` rapporte sans installer et sort avec 1 quand une
  installation est nécessaire. Dans les sessions Claude Code dans le cloud,
  le hook SessionStart (.claude/settings.json, qui appelle
  .claude/hooks/session-start.sh) le lance, puis met .venv en tête du PATH ;
  sur un ordinateur local, ce hook ne fait rien.
- `test [NOM]` lance la batterie, ou une seule suite avec un résultat d'une
  ligne. NOM accepte `exemple`, `test_exemple.py` ou `tests/test_exemple.py`.
- `history` affiche les dix derniers titres de version. `--search TEXTE`,
  `--version V`, `--lines N` (80 par défaut, 1000 au plus) et `--limit N`
  (10 par défaut, 100 au plus) affinent le résultat. Sans résultat, il sort
  avec 1.

## Faire grandir la méthode

Ajouter ces éléments quand leur déclencheur survient, pas avant. Les modèles
sont dans docs/templates/ ; docs/templates/README.md explique comment adopter
chacun.

| Déclencheur | Ajouter |
| --- | --- |
| D'autres personnes utilisent l'app | VOCABULARY.md (leurs mots et les nôtres), ERRORS.md (références d'erreur) |
| L'app recueille des données d'usage | TELEMETRY.md, écrit avant le code qui les recueille |
| Une refonte graphique, ou l'arrivée d'un designer | DESIGN_CONTRACT.md et un dossier designs/ |
| L'app est servie depuis un domaine public | .well-known/security.txt et un test sur sa date d'expiration |
| Un gestionnaire de paquets est ajouté | Son écosystème dans .github/dependabot.yml ; setup l'installe déjà |
| Plusieurs pull requests d'agents sont ouvertes en même temps | Le workflow de rattrapage (docs/templates/catch-up.md) |
| CHANGELOG.md dépasse environ 200 Ko | Déplacer les anciennes entrées dans docs/changelog-archive.md |

Revérifier ce guide face au code tous les quelques mois, et chaque fois
qu'une règle s'y révèle fausse.
