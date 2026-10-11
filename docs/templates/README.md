# docs/templates/ - fichiers de méthode à adopter plus tard

Chaque modèle s'adopte quand son déclencheur survient, pas avant
(PROJECT_GUIDE.md, « Faire grandir la méthode »). Les modèles restent ici,
tels quels ; on adopte une copie.

Pour adopter un modèle :

1. Copier le fichier à l'endroit indiqué ci-dessous.
2. Remplir les passages [entre crochets], puis les retirer.
3. Ajouter le nouveau fichier au tableau « Chemin | Rôle » de PROJECT_GUIDE.md,
   et à « À lire avant de modifier » s'il encadre un type de travail.
4. Noter l'adoption sous `## Unreleased` dans CHANGELOG.md, et fermer la ligne
   de ROADMAP.md qui la suivait, s'il y en a une.

| Modèle | Déclencheur | Copier vers | Remarques |
| --- | --- | --- | --- |
| [VOCABULARY.md](VOCABULARY.md) | D'autres personnes utilisent l'app | racine du dépôt | Les mots des utilisateurs face aux nôtres. |
| [ERRORS.md](ERRORS.md) | D'autres personnes utilisent l'app | racine du dépôt | Une référence stable par erreur affichée. |
| [TELEMETRY.md](TELEMETRY.md) | L'app recueille des données d'usage | racine du dépôt | À écrire avant le code qui les recueille. |
| [DESIGN_CONTRACT.md](DESIGN_CONTRACT.md) | Une refonte graphique, ou l'arrivée d'un designer | racine du dépôt, avec un dossier designs/ | Adopté le 2026-10-11 : voir DESIGN_CONTRACT.md à la racine. |
| [security.txt](security.txt) et [test_security_txt.py](test_security_txt.py) | L'app est servie depuis un domaine public | `.well-known/security.txt` du site publié, et `tests/test_security_txt.py` | Ajuster le chemin `SECURITY_TXT` du test si le site sert ses fichiers depuis un autre dossier. |
| [dependabot.yml](dependabot.yml) | Un gestionnaire de paquets est ajouté | `.github/dependabot.yml` | `setup` installe déjà les dépendances déclarées ; ce fichier ne fait que surveiller leurs mises à jour. |
| [catch-up.md](catch-up.md) | Plusieurs pull requests d'agents sont ouvertes en même temps | racine du dépôt, ou garder ici et y renvoyer depuis le guide | La procédure du coordinateur pour remettre les branches à jour. |

Le dernier déclencheur du guide (CHANGELOG.md dépasse environ 200 Ko) n'a pas
de modèle : déplacer les anciennes entrées dans docs/changelog-archive.md, en
gardant leur titre.
