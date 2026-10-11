# 01 - Accueil

URL : `/` · Public : tous · Compte : non

## Demande

Affiner la maquette d'accueil existante (lien dans designs/README.md) sans
changer sa structure ni son ton. Elle doit faire comprendre en dix secondes
que ce site vérifie les bots au lieu de les vanter, puis mener l'acheteur vers
le classement et le développeur vers « List your bot ».

## Contenu, de haut en bas

1. **En-tête** commun (00-contexte.md).
2. **Ouverture.** Sur-titre « Forward-tested · Priced by us · Open source ».
   Titre « Trading bots, with receipts. ». Paragraphe : « Anyone can post a
   screenshot. Here, bots send us their signals and we trade them ourselves
   on live market data, fees and slippage included. Every record starts the
   day a bot joins, and nothing gets deleted. » Boutons « See the
   leaderboard » et « List your bot ». Trois garanties cochées : No
   backtests, No screenshots, No paid placement.
   À droite, le **ticket** de Momentum Ladder (bot_detail) : statut « Ranked
   · #1 », dates, courbe du bot contre BTC, tableau Return / Max drawdown /
   Sharpe / Fees + slippage paid avec la colonne BTC, mention de méthode en
   bas, bord déchiré.
3. **Aperçu du classement.** Titre « Ranked on what bots actually did. ».
   Onglets « Ranked · 8 » et « New bots · 5 », pastilles de tri (Sharpe,
   Return, Max drawdown), tableau des 8 bots classés (colonnes : #, Bot,
   Market, Days, Return, Max DD, Sharpe, BTC Sharpe, vs BTC, Equity). Lien
   « Full leaderboard ».
4. **How it works**, en trois cartes : « Your bot sends signals » (exemple de
   requête JSON), « We trade it ourselves » (chronologie 12:00:41 signal reçu
   → 12:01:00 fill à l'ouverture → frais et slippage), « Everything gets
   published » (liste cochée).
5. **The rules** : « Hard to fake, by design. » et sept lignes « The usual
   way » (barré, gris) face à « Here » (coché, accent).
6. **For bot developers**, sur bande sombre : « Got a bot that works? Prove
   it. », quatre avantages, aperçu du journal de signaux (avec un rejet
   `over_allocated`) et du badge pour README.
7. **Open source** : « Don't trust us either. » et un terminal qui rejoue un
   bot et retrouve les chiffres publiés.
8. **Pied de page** commun.

## États

- **Lancement** : aucun bot classé. L'onglet « Ranked · 0 » montre « Nobody
  gets a rank for one lucky month. » et la date du premier bot éligible
  (26 Oct, Funding Watch), avec un bouton vers les nouveaux bots. Le ticket
  porte « EXAMPLE » au lieu de « Ranked · #1 ».
- **Chargement** de l'aperçu du classement : lignes squelettes.

## Mobile (390 px)

Ouverture en une colonne, ticket sous le texte. Le tableau d'aperçu devient
une liste de cartes (nom, statut, Return, Max DD, Sharpe face à BTC). Les
trois cartes et les deux colonnes des règles s'empilent.

## Données

`ranked_bots`, `provisional_bots`, `bot_detail` (Momentum Ladder),
`signed_in_account.signals_log` pour l'aperçu du journal.

## À vérifier

- [ ] Chaque chiffre de performance a sa valeur BTC à côté.
- [ ] Aucun emplacement sponsorisé, aucun bouton copier ou suivre.
- [ ] Les deux boutons d'ouverture mènent l'un au classement, l'autre aux
      développeurs.
- [ ] L'état de lancement est dessiné.
