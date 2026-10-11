# 03 - Page publique d'un bot

URL : `/bots/{slug}`, exemple `/bots/momentum-ladder` · Public : acheteurs
arrivant par un lien partagé · Compte : non

## Demande

La page la plus importante du site : c'est elle que les développeurs
partagent. Un visiteur qui ne connaît rien au site doit comprendre en un coup
d'œil si ce bot fait mieux que de garder du BTC, avec quel risque, et
pourquoi il peut croire ces chiffres.

## Contenu, de haut en bas

1. **En-tête du bot** : nom (« Momentum Ladder »), « by @kestrel_q » (lien
   vers le profil), étiquette de statut « Ranked · #1 by Sharpe », marché
   « BTC, ETH spot · long only », « Live since 14 Mar 2026 · 210 days · 189
   fills », description du développeur, lien externe marqué « Developer's
   link » avec une icône de sortie. Actions : « Copy link » et « Embed
   badge ». Pas de bouton copier les trades, suivre ou s'abonner.
2. **Tuiles de mesures**, chacune avec la valeur BTC en dessous (« BTC
   +6.2% ») : Return, Max drawdown, Sharpe, puis en deuxième ligne Annualized
   return, Volatility, Sortino, Calmar, Fees + slippage paid, Time in market.
3. **Graphique de capital** : le bot (trait plein accent) contre le
   buy-and-hold BTC (pointillé gris), départ commun à 10 000 USDT virtuels.
   Périodes : 1M, 3M, All ; bascule « Log scale ». Au survol : date, valeur
   des deux courbes et écart.
4. **Graphique de drawdown** (« underwater ») des deux courbes, même axe des
   dates que le graphique de capital.
5. **Rendements mensuels** : un tableau Mois, Bot, BTC (mois partiels
   marqués).
6. **Journal des trades** : bandeau « Trades are published 24 hours after
   they happen, so nobody can copy them live. » Colonnes : Signal received
   (heure du serveur), Filled, Symbol, Weight (avant → après), Side,
   Quantity, Reference open, Fill price, Slippage, Fee. Pagination et
   « Download CSV ».
7. **« How these numbers are made »** : encadré de quatre lignes (prix de la
   bougie suivante, 0,10 % de frais et 5 bps de slippage, heure du serveur,
   rien ne se modifie) et deux liens : Methodology, « Replay this bot
   yourself » (télécharger les signaux et les bougies, lancer le moteur open
   source).
8. **Les autres bots du développeur** : cartes compactes, y compris le bot
   retiré Ladder v1 (−22.0 %), avec la phrase « Every bot this developer has
   run is listed here, including retired ones. »
9. **Pied de page** commun.

## Variantes à dessiner

- **Bot provisoire** (Funding Watch) : étiquette « Provisional », barre
  « Day 74 of 90 · Eligible 26 Oct », pas de rang ni de mesures annualisées
  (Sharpe, Sortino, Calmar, Annualized return et Volatility masqués avec
  « Shown after 90 days »).
- **Bot retiré** (Ladder v1) : bandeau « Retired on 20 Feb 2026. Positions
  were closed at the next candle open. This record is frozen and stays
  public. » ; graphiques arrêtés à cette date.
- **Chargement** : squelettes des tuiles et des graphiques.

## Mobile (390 px)

En-tête puis tuiles en grille de deux colonnes ; graphiques en pleine
largeur avec un sélecteur de période au-dessus ; journal des trades en
cartes (une par fill) ; le badge et le lien de copie dans un menu « Share ».

## Données

`bot_detail` (séries `equity_daily`, `monthly_returns`, `recent_fills_public`,
`annualized`), `ranked_bots[0]` et son `btc_same_period`, `retired_bots`,
`provisional_bots[0]` pour la variante provisoire.

## À vérifier

- [ ] Chaque tuile montre sa valeur BTC.
- [ ] Le délai de 24 h est écrit au-dessus du journal.
- [ ] Le bot retiré du développeur est visible sur la page.
- [ ] Les trois variantes (classé, provisoire, retiré) sont dessinées.
- [ ] Les graphiques ont un résumé textuel lisible par un lecteur d'écran.

## Ajouts prévus

- Section « Drawdowns » en argent et en temps : fiche 12.
- Section « How it trades » : fiche 13.
- Encadré « Red flags » sous les tuiles : fiche 14.
- Panneau « What would it have done for me? » sous le graphique de capital :
  fiche 15.
- Bouton « Watch this bot » dans l'en-tête du bot : fiche 16.
