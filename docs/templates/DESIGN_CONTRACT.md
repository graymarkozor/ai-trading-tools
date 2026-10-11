# DESIGN_CONTRACT.md - le contrat de design

Ce que toute interface de [nom du produit] respecte, que l'écran vienne d'un
designer, d'un outil de design ou d'un agent de code. Le dossier designs/
contient les fiches et les maquettes ; ce fichier contient les règles qui
priment sur elles.

## Source de vérité

- Fiches de pages et maquettes : designs/.
- Jetons (couleurs, typographie, espacements) : [ce fichier, ou le fichier de
  jetons du code].
- En cas de désaccord entre une maquette et ce contrat, le contrat gagne ;
  noter l'écart dans ROADMAP.md.

## Jetons

| Rôle | Valeur | Usage |
| --- | --- | --- |
| [fond] | [#hex] | [où] |

Typographie : [familles, tailles, graisses].
Espacements et rayons : [échelle].

## Règles non négociables

- Contraste du texte au moins 4,5:1 (3:1 à partir de 24 px).
- Zones cliquables d'au moins 44 × 44 px ; focus clavier visible.
- Deux couleurs à distinguer diffèrent aussi en clarté, pas seulement en
  teinte.
- Écrans vérifiés à [tailles] et dans chaque thème proposé.
- [Règles propres au produit.]

## Composants

[Liste des composants partagés, avec leurs états.]

## États

Chaque écran prévoit : chargement, vide, erreur, et [états propres au
produit].

## Processus

1. Une fiche de designs/ décrit la page.
2. La maquette produite est rangée dans designs/ à côté de sa fiche.
3. Le propriétaire valide ; les choix retenus entrent dans ce contrat.
4. Le code suit la maquette validée ; un écart passe par ROADMAP.md.
