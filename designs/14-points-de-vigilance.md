# 14 - Points de vigilance (red flags)

Où : un encadré sur la page d'un bot (fiche 03), sous les tuiles de mesures ;
une colonne dans le classement (fiche 02) ; une section dans la méthodologie
(fiche 05) · Public : acheteurs · Compte : non

## Demande

Signaler automatiquement ce qu'un trader expérimenté repérerait : record
trop court, trop peu de trades, profit venu de quelques trades, bot qui suit
BTC, résultats qui se dégradent. Les signaux viennent de règles publiques,
les mêmes pour tous : ce n'est ni une note ni une opinion, et personne ne
peut les ajouter, les retirer ou les acheter.

## Les règles (texte affiché tel quel)

| Signal | Règle |
| --- | --- |
| Short record | Under 180 days live |
| Few trades | Under 60 fills |
| Behind BTC | Sharpe below buy-and-hold BTC over the same days |
| Moves like BTC | Correlation of daily returns with BTC above 0.6 |
| Deep drawdown | Max drawdown worse than −30% |
| Getting worse | Last 90 days negative while the earlier record is positive |
| Near its worst now | Current drawdown at 80% or more of its max drawdown |
| Profit from a few trades | The 5 best trades make over 50% of realized profit |
| Costs eat the edge | Fees and slippage over 50% of profit before costs |

Les deux dernières règles ont besoin de la liste des trades : elles
apparaissent sur la page du bot, pas dans le classement.

## Page du bot : l'encadré « Red flags »

- Titre avec le compte : « Red flags · 1 ».
- Une ligne par signal levé : son nom, la valeur mesurée et la règle. Exemple
  pour Momentum Ladder : « Profit from a few trades. The 5 best trades made
  60.3% of realized profit (flag above 50%). »
- Repliée dessous : « 8 other checks passed », qui déplie la liste des règles
  passées avec leur valeur (par exemple « Moves like BTC: correlation 0.48,
  flag above 0.6 »).
- Lien « How red flags work » vers la méthodologie.
- Ton neutre : pas d'icône de danger, pas de rouge vif pour l'encadré entier ;
  l'étiquette de chaque signal levé utilise la couleur d'alerte du contrat.

## Classement : la colonne « Flags »

- Une pastille avec le nombre de signaux levés (0 s'affiche « None »).
- Au survol ou au toucher : la liste des signaux de ce bot.
- Un filtre « No red flags » dans la barre de filtres.
- Données d'exemple : Momentum Ladder 0 dans le classement (son seul signal
  vient des trades), Night Shift 1, Range Keeper 0, Volatility Gate 1, Quiet
  Carry 0, Slow Hand 3, Basis Drift 2, Trend Ferry 1.

## Méthodologie : la section « Red flags »

Le tableau des règles ci-dessus, et deux phrases : « Flags are computed by
these rules, the same way for every ranked bot. No one can add, remove or buy
them, us included. »

## États

- **Aucun signal** : « No red flags on our 9 checks. A clean record is not a
  promise. »
- **Bot provisoire** : « Checks start once a bot is ranked. »
- **Bot retiré** : signaux figés à la date du retrait.

## Mobile (390 px)

L'encadré en pleine largeur, replié par défaut avec son compte visible ; la
colonne du classement devient une ligne « Flags: 2 » dans chaque carte.

## Données

`red_flags.rules`, `red_flags.by_bot`, et dans `ranked_bots` :
`correlation_to_btc`, `current_drawdown_pct`, `return_last_90_days_pct` ;
`bot_detail.trading_stats` pour les deux règles sur les trades.

## À vérifier

- [ ] Chaque signal affiche sa valeur mesurée et sa règle, jamais un simple
      avertissement.
- [ ] Les contrôles passés restent accessibles en un clic.
- [ ] Rien ne laisse penser qu'un signal peut être retiré par le développeur.
