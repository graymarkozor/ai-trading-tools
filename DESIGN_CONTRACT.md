# DESIGN_CONTRACT.md - le contrat de design

Ce que toute interface du site respecte (le classement vérifié de bots,
nom de travail « Receipts »), que l'écran vienne d'un designer, de Claude
Design ou d'un agent de code. Le dossier designs/ contient les fiches de pages
et les maquettes ; ce fichier contient les règles qui priment sur elles.
Adopté le 2026-10-11 depuis docs/templates/DESIGN_CONTRACT.md.

## Source de vérité

- Fiches de pages, données d'exemple et maquettes : designs/ (mode d'emploi
  dans designs/README.md).
- Jetons : ce fichier, tant que le code du site n'existe pas.
- Règles du produit : docs/specs/leaderboard-mvp.md, § 4 « Integrity rules ».
- En cas de désaccord entre une maquette et ce contrat, le contrat gagne ;
  noter l'écart dans ROADMAP.md.

## Jetons

Thème clair uniquement pour l'instant (thème sombre : ROADMAP.md, R9). La
colonne « Variable » donne le nom que les maquettes de Claude Design utilisent
(designs/receipts-kit.js) ; le code du site reprendra ces noms.

| Rôle | Valeur | Variable | Usage |
| --- | --- | --- | --- |
| Fond | `#F2F3EF` | `--rk-bg` | Fond de page |
| Surface | `#FFFFFF` | `--rk-surface` | Cartes, tableaux, sections alternées |
| Surface douce | `#F7F8F5` | `--rk-subtle` | En-têtes de tableau, encadrés, survol de ligne |
| Encre | `#121513` | `--rk-ink` | Texte principal, boutons secondaires, bande sombre |
| Texte secondaire | `#555B56` | `--rk-soft` | Paragraphes, valeurs de comparaison |
| Texte tertiaire | `#6A706B` | `--rk-muted` | Légendes, en-têtes de colonnes, axes |
| Filet | `#D6D9D2` | `--rk-border` | Bordures de cartes et de sections |
| Filet léger | `#E6E8E2` | `--rk-line` | Séparateurs de lignes |
| Filet pointillé | `#B9BDB6` | `--rk-dash` | Séparateurs du « ticket » (carte de résultat vérifié) |
| Accent | `#2337C6` | `--rk-accent` | Liens, bouton principal, courbe du bot, onglet actif |
| Accent survol | `#16248A` | `--rk-accent-h` | Survol des liens et du bouton principal |
| Accent doux | `#E7EAFB` | `--rk-tint` | Fond de l'étiquette « Ahead » |
| Neutre doux | `#EEF0EB` | `--rk-chip` | Fond de l'étiquette « Behind », compteurs |
| Référence BTC | `#8C918B` | `--rk-gray` | Courbe pointillée du buy-and-hold BTC |
| Négatif | `#B42318` | `--rk-neg` | Valeurs négatives (drawdown, coûts), toujours avec le signe moins ; ajouté par les maquettes v1 |
| Alerte | `#B54708` sur `#FBEFE6`, bord `#EBCBB4` | `--rk-warn`, `--rk-warn-bg`, `--rk-warn-line` | Signal rejeté, avertissement, bandeau système (le bord est ajouté par les maquettes v1) |
| Bloc de code | `#121513` | `--rk-code` | Fond des blocs de code |
| Ombre | `rgb(18, 21, 19)` à faible opacité | `--rk-shadow` | Ombre du ticket et des menus |
| Bande sombre | `#121513`, panneau `#1C201D`, filet `#2E332F` | | Section développeurs |
| Sur sombre | texte `#F2F3EF`, secondaire `#A9AFA9`, accent `#9AA6FF`, alerte `#F5A35C` | | Section développeurs |

Typographie (Google Fonts) :

- **Archivo** (graisses 400 à 800, chasse 62 à 125) pour les titres et le
  texte. H1 : 46 à 82 px, graisse 800, chasse 88 %, interlettrage −0,035 em.
  H2 : 32 à 52 px, graisse 800, chasse 90 %. H3 : 22 à 28 px, graisse 700.
  Texte : 16 à 19 px, interligne 1,55.
- **IBM Plex Mono** (400, 500, 600) pour tous les chiffres, les étiquettes,
  les en-têtes de colonnes et le code, avec chiffres tabulaires.
  Sur-titres : 12 px, majuscules, interlettrage 0,1 em, couleur accent.

Espacements et rayons : conteneur de 1200 px maximum avec 24 px de marge
latérale ; sections de 88 à 96 px de haut en bas ; écarts de 8, 12, 16, 24,
32, 48 et 56 px. Rayons : 3 px (étiquettes), 4 px (boutons), 6 px (cartes et
tableaux), 999 px (pastilles de tri).

## Règles non négociables

Accessibilité :

- Contraste du texte au moins 4,5:1 (3:1 à partir de 24 px).
- Zones cliquables d'au moins 44 × 44 px ; focus clavier visible (contour
  accent de 2 px).
- Vrais boutons et vrais liens ; jamais un clic sur un bloc générique.
- Deux couleurs à distinguer diffèrent aussi en clarté, et le sens est aussi
  écrit (« Ahead », « Behind », « rejected »), jamais porté par la couleur
  seule.
- Chaque graphique a un résumé textuel, et ses données sont lisibles dans un
  tableau à côté ou un clic plus loin.

Tailles d'écran : chaque page se vérifie à 1440 px, 1280 px et 390 px. Les
tableaux larges défilent dans leur cadre, ou deviennent des cartes sur mobile
quand la fiche le demande.

Règles du produit (elles viennent de la spec et ne se négocient pas dans une
maquette) :

1. **Toujours une référence.** Chaque rendement, drawdown ou Sharpe est montré
   à côté de la même mesure pour le buy-and-hold BTC sur les mêmes jours.
2. **Le statut se voit toujours** : Provisional, Ranked, Retired, ou Waiting
   for first signal (compte seulement).
3. **Pas de chiffres annualisés ni de rang** pour un bot provisoire (moins de
   90 jours ou moins de 20 fills).
4. **Rien n'est à vendre dans le classement** : aucun emplacement sponsorisé,
   « mis en avant » ou « promu ».
5. **Aucun bouton pour copier, suivre, s'abonner ou payer** en v1.
6. **Les perdants restent visibles** : un bot qui a des fills peut être
   retiré, jamais supprimé ; un profil liste tous les bots du développeur.
7. **Le délai est annoncé** : tout journal public de trades dit qu'il est
   publié 24 h plus tard.
8. **Chiffres honnêtes** : signe explicite (« +30.2% », « −12.5% », vrai signe
   moins), police mono à chiffres tabulaires, alignés à droite dans les
   tableaux.
9. **Avertissement** en pied de chaque page : résultats de paper trading, pas
   un conseil financier.
10. **Pas de liens d'affiliation** en v1 ; plus tard, jamais sur un rang ni une
    page de bot (ROADMAP.md, R3).
11. **Les points de vigilance viennent de règles publiques**, identiques pour
    tous ; personne ne les ajoute, ne les retire ni ne les achète à la main.
    Chacun affiche sa valeur mesurée et sa règle (fiche 14).
12. **Une alerte ne dit jamais plus que la page publique** : pas de trade
    avant le délai de 24 h, pas de contenu promotionnel, et un arrêt en un
    clic depuis chaque message (fiche 16).

## Composants

Boutons (principal accent, secondaire contour encre, texte) ; onglets
soulignés avec compteur ; pastilles de tri ; tableau à lignes séparées par un
filet léger ; étiquette de statut ; étiquette « Ahead » / « Behind » ; tuile de
mesure (valeur du bot, valeur BTC en dessous) ; mini-courbe de 96 × 28 px ;
graphique de capital (bot en trait plein accent de 2,25 px, BTC en pointillé
gris de 1,5 px, axe des pourcentages à droite) ; graphique de drawdown ;
barre de progression vers le rang ; « ticket » de résultat vérifié (police
mono, séparateurs pointillés, bord déchiré), réservé aux résumés de bot ;
bloc de code sur fond encre ; journal de signaux (accepted / rejected avec
raison) ; bandeau d'information système.

## États

Chaque écran prévoit : chargement (squelettes, pas de spinner plein écran),
vide, erreur, et ces états propres au produit : lancement (aucun bot classé),
bot provisoire, bot retiré, bot en attente de son premier signal, et données
de marché en retard (bandeau qui dit depuis quand et pour quelle paire).

## Processus

1. Une fiche de designs/ décrit la page ; designs/README.md dit comment
   itérer avec Claude Design.
2. La maquette reçue est rangée à la racine de designs/, sous le nom que lui
   donne Claude Design (par exemple « 03 Bot Page.dc.html »), avec son aperçu
   dans designs/previews/.
3. Le propriétaire valide ; les choix retenus (nouveaux jetons, composants)
   entrent dans ce contrat.
4. Le code suit la maquette validée ; un écart passe par ROADMAP.md.
