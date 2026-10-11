# 13 - Chiffres de trading

Où : une section « How it trades » de la page d'un bot (fiche 03), après les
drawdowns (fiche 12) · Public : acheteurs · Compte : non

## Demande

Donner les chiffres qu'un trader regarde avant tout le reste : combien de
trades gagnent, combien rapporte un gain contre combien coûte une perte, à
quelle fréquence le bot trade, combien de temps il garde une position, et ce
que les frais mangent.

## Contenu

Phrase d'ouverture : « 92 closed trades since 14 Mar 2026, plus 2 open
positions (+318.40 USDT not yet realized). A trade runs from entry to full
exit. »

Une grille de tuiles, chacune avec une ligne d'explication en clair :

| Tuile | Valeur | Explication affichée |
| --- | --- | --- |
| Win rate | 51.1 % | Share of trades closed at a profit |
| Average win / average loss | +3.20 % / −1.66 % | What a typical win and a typical loss made, on the position |
| Profit factor | 1.86 | Money won divided by money lost; above 1 means it earns |
| Expectancy | +29.36 USDT per trade | Average result of one trade, after costs |
| Trades per week | 3.1 | How often it closes a trade |
| Average holding time | 3.8 days | How long a position stays open |
| Longest losing streak | 7 trades | The longest run of losing trades in a row (winning: 6) |
| Best and worst trade | +9.60 % / −3.99 % | On the position |
| Costs | 8.5 % of profit before costs | 280 USDT of fees and slippage |

Règles de présentation :

- Le taux de réussite ne s'affiche jamais seul : la tuile « Average win /
  average loss » est toujours à côté (un bot peut gagner 9 fois sur 10 et
  perdre de l'argent).
- Pas de comparaison BTC dans cette section : le buy-and-hold n'a pas de
  trades. Le dire en une ligne sous la grille : « Buy-and-hold BTC makes no
  trades, so there is nothing to compare here. »
- Chaque explication s'ouvre aussi dans une infobulle depuis le nom de la
  tuile, comme les définitions du classement (fiche 02).

## États

- **Moins de 20 trades fermés** : la grille s'affiche en gris avec « Too few
  trades to read much into these numbers yet. »
- **Bot sans trade fermé** : « No closed trade yet. »
- **Bot retiré** : chiffres figés à la date du retrait.
- **Autres bots que Momentum Ladder** : les données d'exemple n'ont pas leurs
  trades ; dessiner l'état de chargement pour eux.

## Mobile (390 px)

Tuiles sur deux colonnes ; l'explication passe sous la valeur, en petit.

## Données

`bot_detail.trading_stats` (fictif mais cohérent : la somme des résultats
réalisés et non réalisés égale le résultat du record).

## À vérifier

- [ ] Le taux de réussite est toujours à côté du rapport gain moyen / perte
      moyenne.
- [ ] Chaque tuile a son explication en une phrase simple.
- [ ] La ligne qui dit pourquoi il n'y a pas de comparaison BTC est visible.
