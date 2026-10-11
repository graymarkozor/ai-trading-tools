# 12 - Drawdowns en argent et en temps

Où : une section de la page d'un bot (fiche 03), entre le graphique de
drawdown et les rendements mensuels · Public : acheteurs · Compte : non

## Demande

Rendre le risque concret. Un trader lit mal « −12.5 % » ; il comprend
« 747,89 € perdus au pire moment, et 64 jours pour revenir au sommet ».
La section dit combien le bot a fait perdre, pendant combien de temps, et
comment c'était pour BTC sur les mêmes jours.

## Contenu, de haut en bas

1. **Titre** « Drawdowns » et une phrase de synthèse, construite depuis les
   données : « Its worst drop was −12.5% (12 to 24 May 2026). It took 64 days
   to get back to its peak. Over the same days, BTC's worst drop was −28.4%,
   and it has not recovered yet. »
2. **« In your money »** : un champ montant (5 000 € par défaut, le même
   montant que la simulation de la fiche 15 ; changer l'un change l'autre).
   Phrase : « With €5,000 invested on 14 Mar 2026, the worst drop took
   −€747.89 at its deepest (12 to 24 May 2026). » Mention fixe sous la phrase :
   « Simulation on the bot's verified paper record. Not a forecast. »
3. **Trois tuiles** :
   - Current drawdown : −7.8 %, « 34 days since its peak » ;
   - Drops deeper than 5 % : 4 ;
   - Longest recovery : 64 days.
4. **Tableau « Five worst drawdowns »** : Depth, From peak, To low, Days down,
   Back to peak, Days to recover. Une baisse en cours s'écrit « Not yet » dans
   « Back to peak » et dans « Days to recover », avec l'étiquette « Ongoing ».
   Sous le tableau, une ligne de comparaison : « BTC, same days: worst drop
   −28.4% (26 Jun to 24 Sep 2026), not recovered yet. »
5. **Le graphique de drawdown existant** (fiche 03) marque les cinq périodes
   du tableau : une bande légère par période, numérotée de 1 à 5 comme les
   lignes. Survoler une ligne du tableau met sa bande en avant, et
   inversement.

## États

- **Baisse en cours** (cas de Momentum Ladder) : la ligne en cours en tête de
  ses semblables, étiquette « Ongoing ».
- **Bot provisoire** : la section s'affiche (ce sont des faits, pas des
  chiffres annualisés), avec « Short record: few drops to learn from yet. »
- **Bot retiré** : la section est figée à la date du retrait.
- **Aucune baisse de plus de 1 %** : « No drop worth listing yet. »
- **Montant vide ou nul** : la phrase en argent disparaît, le reste reste.

## Mobile (390 px)

Phrase de synthèse, champ montant en pleine largeur, tuiles sur une colonne,
tableau en cartes (une par période : profondeur en gros, dates et durées
dessous).

## Données

`bot_detail.drawdowns` (`worst_five`, `episodes_deeper_than_5_pct`,
`current_drawdown_pct`, `days_since_peak`, `longest_recovery_days`,
`btc_worst`) ;
`personal_simulation.scenarios[0]` pour la phrase en argent.

## À vérifier

- [ ] La comparaison BTC est visible sans clic.
- [ ] Une baisse en cours ne ressemble jamais à une baisse terminée.
- [ ] Les montants en argent sont présentés comme une simulation, pas une
      promesse.
- [ ] Valeurs négatives en rouge négatif, toujours avec le signe moins.
