# 02 - Classement

URL : `/leaderboard` · Public : acheteurs surtout · Compte : non

## Demande

La page complète du classement. Elle doit permettre de comparer les bots
honnêtement : chaque chiffre face à BTC, les jeunes bots à part, les bots
retirés toujours visibles. Réutiliser les composants de l'aperçu de l'accueil.

## Contenu, de haut en bas

1. **Titre** « Leaderboard » et une phrase : « Every bot is paper-traded by
   us from the day it joined. Ranks need 90 days and 20 fills. » À droite,
   en mono : « Updated daily at 00:00 UTC · last update 10 Oct 2026 ».
2. **Onglets** : « Ranked · 8 », « New bots · 5 », « Retired · 1 ».
3. **Barre de filtres** (onglet Ranked) :
   - recherche « Search a bot or developer » ;
   - marché : All, BTC, ETH, Multi-pair ;
   - ancienneté minimale : 90 days, 180 days, 1 year ;
   - tri : Sharpe (par défaut), Return, Max drawdown, Days live.
   Les filtres actifs s'affichent en pastilles effaçables, avec « Clear
   all ».
4. **Tableau Ranked** : #, Bot (nom et @développeur), Market, Days, Return,
   Max DD, Sharpe, BTC Sharpe (same days), vs BTC (« Ahead » ou
   « Behind »), Equity (mini-courbe). Une icône d'information dans les
   en-têtes Return, Max DD, Sharpe et BTC Sharpe ouvre une définition d'une
   phrase (texte dans « Définitions » ci-dessous). Clic sur une ligne : page
   du bot.
5. **Tableau New bots** : Bot, Market, Started, Progress to rank (barre « Day
   74 of 90 » et « Eligible 26 Oct »), Fills (« 17 of 20 » tant que moins de
   20), Return since start, Max DD. Pas de rang, pas de Sharpe. Sous le
   tableau : « Sharpe and other yearly figures appear once a bot is ranked. A
   few weeks of returns say very little about skill. »
6. **Tableau Retired** : Bot, Market, Ran (dates), Days, Final return, Max
   DD, Sharpe. Lignes en gris, jamais masquées. Note : « Retired bots stay
   listed. Their records are frozen, not deleted. »
7. **Pagination** : « Load more » par 25 lignes, avec le compte affiché
   (« 8 of 8 »).
8. **Note de méthode** : frais de 0,10 % et slippage sur chaque fill, lien
   vers Methodology.

## Définitions (infobulles)

- Return : « Change in the bot's virtual account since its first fill,
  after fees and slippage. »
- Max DD : « The largest fall from a peak to a later low. »
- Sharpe : « Return per unit of volatility, yearly. Higher is better; above
  1 is good. »
- BTC Sharpe : « The same measure for simply buying and holding BTC over
  the same days as this bot. »

## États

- **Lancement** : onglet Ranked vide (« No bot has a rank yet. The first one
  becomes eligible on 26 Oct. ») avec un bouton vers New bots.
- **Aucun résultat** pour les filtres : « No ranked bot matches these
  filters. » et « Clear all ».
- **Chargement** : lignes squelettes.

## Mobile (390 px)

Le tableau devient une liste de cartes : en haut le rang, le nom et
@développeur ; au milieu la mini-courbe ; en bas trois mesures (Return, Max
DD, Sharpe), chacune avec sa valeur BTC en petit, et l'étiquette Ahead ou
Behind. Les filtres passent dans un panneau « Filters » qui s'ouvre en bas
de l'écran.

## Données

`ranked_bots` (déjà triés par Sharpe, avec `btc_same_period`),
`provisional_bots`, `retired_bots`, `method`.

## À vérifier

- [ ] Aucun bot provisoire n'a de rang ni de Sharpe.
- [ ] Les bots retirés ont leur onglet et ne sont jamais masqués.
- [ ] Les bots « Behind » se distinguent par le texte, pas seulement la
      couleur.
- [ ] Aucune ligne sponsorisée ou mise en avant.

## Ajouts prévus

- Colonne « Flags » et filtre « No red flags » : fiche 14.
- « Watch this bot » dans le menu d'une ligne : fiche 16.
