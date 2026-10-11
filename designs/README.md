# designs/ - fiches et maquettes du site

Les fiches de ce dossier décrivent, page par page, le site du classement
vérifié de bots (nom de travail « Receipts »). Elles servent à faire produire
les maquettes par Claude Design, puis à ranger ce qui revient. Les règles qui
priment sur toute maquette sont dans [DESIGN_CONTRACT.md](../DESIGN_CONTRACT.md).

Les fiches sont en français ; les textes de l'interface qu'elles citent sont
en anglais, comme la maquette d'accueil, tant que la langue du produit n'est
pas décidée (ROADMAP.md, R4).

## Ce qu'il y a ici

| Fichier | Contenu | État |
| --- | --- | --- |
| [00-contexte.md](00-contexte.md) | Le produit, les publics, le plan du site, l'en-tête, le pied de page, le ton | Fiche prête |
| [donnees-exemple.json](donnees-exemple.json) | Données fictives cohérentes pour toutes les maquettes | Prêt |
| [01-accueil.md](01-accueil.md) | Page d'accueil | Maquette v1 existante, à affiner |
| [02-classement.md](02-classement.md) | Classement complet | Fiche prête |
| [03-page-bot.md](03-page-bot.md) | Page publique d'un bot | Fiche prête |
| [04-profil-developpeur.md](04-profil-developpeur.md) | Profil public d'un développeur | Fiche prête |
| [05-methodologie.md](05-methodologie.md) | Méthodologie | Fiche prête |
| [06-connexion.md](06-connexion.md) | Connexion avec GitHub et premier accueil | Fiche prête |
| [07-compte-mes-bots.md](07-compte-mes-bots.md) | Compte : mes bots et création d'un bot | Fiche prête |
| [08-compte-gerer-un-bot.md](08-compte-gerer-un-bot.md) | Compte : gérer un bot (signaux, connexion, retrait) | Fiche prête |
| [09-compte-parametres.md](09-compte-parametres.md) | Compte : paramètres | Fiche prête |
| [10-docs-developpeur.md](10-docs-developpeur.md) | Documentation pour connecter un bot | Fiche prête |
| [11-pages-legales.md](11-pages-legales.md) | Avertissement, conditions, confidentialité | Fiche prête |

Mettre à jour la colonne « État » à chaque étape : fiche prête, maquette
reçue, validée.

## Envoyer à Claude Design

1. **Ouvrir un projet** et lui donner, une seule fois, le cadre commun :
   DESIGN_CONTRACT.md, 00-contexte.md et donnees-exemple.json. Si possible,
   joindre aussi la maquette d'accueil existante
   (https://claude.ai/artifact/SNRM4Z2Rb9RMKv8EFxZsrQ, privée : la partager
   d'abord depuis son menu Share).
2. **Coller ce message de départ :**

   > Tu vas concevoir les écrans d'un site qui vérifie les performances de
   > bots de trading. Les règles de DESIGN_CONTRACT.md priment sur tout : les
   > jetons, l'accessibilité et les dix règles du produit. Le contexte et le
   > plan du site sont dans 00-contexte.md. Utilise uniquement les chiffres de
   > donnees-exemple.json, sans en inventer d'autres. Pour chaque page, je
   > t'enverrai une fiche : produis la version bureau (1440 px) et la version
   > mobile (390 px), avec les états qu'elle liste. Textes de l'interface en
   > anglais.

3. **Envoyer les fiches une par une**, dans l'ordre des numéros : l'accueil
   et le classement fixent les composants que les pages suivantes
   réutilisent.
4. **Pour chaque fiche, vérifier** que la maquette respecte la liste « À
   vérifier » en bas de la fiche avant de passer à la suivante.

## Ranger ce qui revient

- Exporter chaque maquette dans un dossier au nom de sa fiche, par exemple
  `designs/03-page-bot/` (images ou HTML exportés, et le lien du projet).
- Reporter dans DESIGN_CONTRACT.md tout nouveau jeton ou composant retenu.
- Un écart voulu avec le contrat ou la spec devient une ligne de ROADMAP.md.
