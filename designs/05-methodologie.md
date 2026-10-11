# 05 - Méthodologie

URL : `/methodology` · Public : acheteurs prudents, développeurs, curieux ·
Compte : non

## Demande

Une page de lecture longue, sérieuse et agréable, qui explique comment chaque
chiffre est produit. Le visiteur doit pouvoir vérifier une règle précise
vite (sommaire, ancres) et refaire un calcul lui-même.

## Contenu

Sommaire à gauche sur bureau (il défile avec la page, sans rester collé),
texte à droite sur 720 px de large au plus. En haut : « Methodology v1 · in
force since [LAUNCH DATE] » et un lien vers l'historique des versions.

1. **The rules** : les neuf règles d'intégrité de la spec (forward-only,
   prix fixé par la plateforme, heure du serveur, rien ne se modifie, pas de
   suppression, trois bots actifs au plus, coûts toujours comptés, rang
   mérité, toujours une référence), une ligne chacune.
2. **How a signal becomes a fill**, avec un exemple chiffré pas à pas en
   bloc mono : signal reçu à 12:00:41, bougie de 12:01, ouverture, calcul
   de la quantité (`target_weight × equity − current position`), 5 bps de
   slippage, 0,10 % de frais, fill enregistré.
3. **Costs** : tableau des frais et du slippage par groupe de paires.
4. **Metrics** : une carte par mesure (Return, Max drawdown, Volatility,
   Sharpe, Sortino, Calmar), avec une phrase simple, la formule en mono et
   quand elle s'affiche (certaines seulement après 90 jours).
5. **Ranking** : seuils (90 jours, 20 fills), tri par défaut, ce qui arrive à
   un bot qui se tait, à un bot retiré.
6. **The benchmark** : le buy-and-hold BTC sur les mêmes jours, avec ses
   propres frais d'entrée.
7. **Delayed trade log** : pourquoi 24 h.
8. **Known limitations** : paper trading et non vrais ordres, résolution
   d'une minute, long uniquement en v1, un seul exchange de référence. Ton
   franc.
9. **Check it yourself** : les commandes du replay en bloc de code, avec
   bouton copier, et le lien vers le code open source.

## États

Aucun état particulier. Chaque titre a une ancre copiable (icône de lien au
survol et au focus).

## Mobile (390 px)

Sommaire replié en tête de page (« On this page »), formules en blocs qui
défilent horizontalement.

## Données

`method` dans donnees-exemple.json ; l'exemple de fill peut reprendre le
premier élément de `bot_detail.recent_fills_public`.

## À vérifier

- [ ] Les limites sont aussi visibles que les points forts.
- [ ] Les formules restent lisibles à 390 px.

## Ajouts prévus

- Section « Red flags » avec le tableau des règles : fiche 14.
