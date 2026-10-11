# designs/ - fiches et maquettes du site

Ce dossier contient, page par page, la fiche qui décrit le site du classement
vérifié de bots et la maquette que Claude Design en a tirée (v1, reçue le
2026-10-11). Les règles qui priment sur toute maquette sont dans
[DESIGN_CONTRACT.md](../DESIGN_CONTRACT.md).

Les fiches sont en français ; les textes de l'interface sont en anglais tant
que la langue du produit n'est pas décidée (ROADMAP.md, R4). Les maquettes
portent encore le nom de travail « Receipts », écarté par le propriétaire le
2026-10-11 : il sera remplacé partout quand le nom sera choisi (ROADMAP.md,
R14).

## Pages

| Fiche | Maquette | Aperçu | État |
| --- | --- | --- | --- |
| [00-contexte.md](00-contexte.md) | [Site Header](Site%20Header.dc.html), [Site Footer](Site%20Footer.dc.html) | dans chaque aperçu | Maquette reçue |
| [01-accueil.md](01-accueil.md) | [01 Home](01%20Home.dc.html) | [01-home.jpg](previews/01-home.jpg) | Maquette reçue |
| [02-classement.md](02-classement.md) | [02 Leaderboard](02%20Leaderboard.dc.html) | [02-leaderboard.jpg](previews/02-leaderboard.jpg) | Maquette reçue |
| [03-page-bot.md](03-page-bot.md) | [03 Bot Page](03%20Bot%20Page.dc.html) | [03-bot-page.jpg](previews/03-bot-page.jpg) | Maquette reçue |
| [04-profil-developpeur.md](04-profil-developpeur.md) | [04 Developer Profile](04%20Developer%20Profile.dc.html) | [04-developer-profile.jpg](previews/04-developer-profile.jpg) | Maquette reçue |
| [05-methodologie.md](05-methodologie.md) | [05 Methodology](05%20Methodology.dc.html) | [05-methodology.jpg](previews/05-methodology.jpg) | Maquette reçue |
| [06-connexion.md](06-connexion.md) | [06 Sign In](06%20Sign%20In.dc.html) | [06-sign-in.jpg](previews/06-sign-in.jpg) | Maquette reçue |
| [07-compte-mes-bots.md](07-compte-mes-bots.md) | [07 Your Bots](07%20Your%20Bots.dc.html) | [07-your-bots.jpg](previews/07-your-bots.jpg) | Maquette reçue |
| [08-compte-gerer-un-bot.md](08-compte-gerer-un-bot.md) | [08 Manage Bot](08%20Manage%20Bot.dc.html) | [08-manage-bot.jpg](previews/08-manage-bot.jpg) | Maquette reçue |
| [09-compte-parametres.md](09-compte-parametres.md) | [09 Settings](09%20Settings.dc.html) | [09-settings.jpg](previews/09-settings.jpg) | Maquette reçue |
| [10-docs-developpeur.md](10-docs-developpeur.md) | [10 Docs](10%20Docs.dc.html) | [10-docs.jpg](previews/10-docs.jpg) | Maquette reçue |
| [11-pages-legales.md](11-pages-legales.md) | [11 Legal](11%20Legal.dc.html) | [11-legal.jpg](previews/11-legal.jpg) | Maquette reçue |
| [12-drawdowns-en-argent.md](12-drawdowns-en-argent.md) | à produire (section de 03 Bot Page) | | Fiche prête |
| [13-chiffres-de-trading.md](13-chiffres-de-trading.md) | à produire (section de 03 Bot Page) | | Fiche prête |
| [14-points-de-vigilance.md](14-points-de-vigilance.md) | à produire (03 Bot Page, 02 Leaderboard, 05 Methodology) | | Fiche prête |
| [15-simulation-personnelle.md](15-simulation-personnelle.md) | à produire (panneau de 03 Bot Page) | | Fiche prête |
| [16-alertes-de-suivi.md](16-alertes-de-suivi.md) | à produire (fenêtre, e-mails, page Your alerts) | | Fiche prête |

Les fiches 12 à 16 ajoutent ce qu'un trader cherche en premier : le risque
en argent et en temps, les chiffres de trading, des points de vigilance
calculés, une simulation avec son propre montant et des alertes. Elles
complètent les planches 02, 03 et 05 et seront dessinées au prochain tour
de Claude Design.

Chaque maquette est une planche : version bureau (1440 px) et version mobile
(390 px) côte à côte, puis les états demandés par la fiche (lancement,
chargement, vide, variantes).

Autres fichiers :

| Fichier | Rôle |
| --- | --- |
| [donnees-exemple.json](donnees-exemple.json) | Données fictives cohérentes, communes à toutes les maquettes ; complétées pour les fiches 12 à 16 (drawdowns, trades, points de vigilance, simulation, alertes) |
| [receipts-kit.js](receipts-kit.js) | Kit de Claude Design : ces données recopiées telles quelles, formats des nombres, géométrie des graphiques, jetons de couleur `--rk-*` |
| [support.js](support.js) | Moteur d'affichage des fichiers `.dc.html` (fourni par Claude Design, ne pas modifier) |
| [github.md](github.md) | Note de synchronisation de Claude Design : quel écran correspond à quelle fiche |
| [ref/home-v1-extracted.html](ref/home-v1-extracted.html) | La première maquette d'accueil, dont Claude Design est parti |
| [previews/](previews/) | Aperçus pleine page des planches, à demi-échelle, pour les voir sur GitHub |
| [index.html](index.html) | Page d'accueil du site de prévisualisation sur Vercel : les planches et leurs aperçus |

## Ouvrir une maquette

GitHub n'affiche pas les `.dc.html` : regarder l'aperçu, ouvrir le site de
prévisualisation sur Vercel (`vercel.json` y sert ce dossier, réservé aux
membres de l'équipe Vercel), ou ouvrir la planche en local. Il faut une connexion internet (React et Babel viennent de
unpkg.com, les polices de Google Fonts) :

```bash
cd designs
python3 -m http.server 8000
# puis ouvrir http://localhost:8000/01%20Home.dc.html dans un navigateur
```

Les liens entre planches (boutons, menus) mènent d'une page à l'autre.

## Itérer avec Claude Design

Le projet Claude Design lit ce dossier sur GitHub (github.md). Pour une
nouvelle version :

1. Modifier la fiche concernée (ou DESIGN_CONTRACT.md), puis la pousser.
2. Demander à Claude Design de mettre à jour la planche correspondante, en
   rappelant que DESIGN_CONTRACT.md prime et que seuls les chiffres de
   donnees-exemple.json sont permis.
3. Remplacer ici les fichiers reçus, sous le même nom, et refaire leur
   aperçu (capture pleine page de la planche, à demi-échelle, en JPEG).
4. Reporter dans DESIGN_CONTRACT.md tout jeton ou composant nouveau ; un écart
   voulu avec le contrat ou la spec devient une ligne de ROADMAP.md.
