# 08 - Compte : gérer un bot

URL : `/account/bots/{slug}`, exemple `/account/bots/momentum-ladder` ·
Public : le développeur propriétaire · Compte : oui

## Demande

L'espace privé d'un bot. Le développeur y voit ses signaux en temps réel (le
public ne les voit qu'avec 24 h de retard), corrige ses erreurs
d'intégration, gère son secret et peut retirer le bot.

## Contenu

En-tête : nom, statut, lien « View public page ». Quatre onglets :

1. **Signals** (par défaut) : journal en temps réel des 100 derniers
   signaux, acceptés ou rejetés. Colonnes : Received (heure du serveur),
   Targets (par exemple `ETH/USDT → 0.60`), Status, Reason. Un rejet montre
   son code en mono (`over_allocated`) et sa phrase (« Targets would add up
   to 1.05; the maximum is 1.00. »). Filtres : All, Accepted, Rejected.
   Bandeau d'alerte si des signaux sont rejetés aujourd'hui. Mention : « Only
   you see this live. The public log is delayed by 24 hours. »
2. **Connection** : webhook URL, `bot_id`, secret masqué
   (`rcpt_sk_live_••••••••••b51e`), bouton « Rotate secret ». Exemple de
   requête et modèle d'alerte TradingView, avec bouton copier. Tableau des
   raisons de rejet possibles.
3. **Details** : description et lien modifiables ; le nom affiché en lecture
   seule avec « Names are fixed after the first fill. »
4. **Retire** : explication des conséquences, puis bouton « Retire this
   bot ».

## Fenêtres de confirmation

- **Rotate secret** : « The current secret stops working immediately. Any
  bot or alert still using it will be rejected with `bad_secret`. » Boutons
  « Rotate » et « Cancel ». Ensuite, le nouveau secret s'affiche une seule
  fois, comme à la création.
- **Retire** : liste des conséquences (positions fermées à l'ouverture de la
  bougie suivante, record figé et public pour toujours, une place active
  libérée, irréversible) ; il faut taper le nom du bot pour activer
  « Retire permanently ».
- **Supprimer** : seulement pour un bot sans aucun signal accepté (Ladder
  Lab), dans l'onglet Details : « Delete this bot. It has no record yet, so
  nothing public is lost. »

## États

- **Journal vide** : « No signals yet. Send your first one: » et l'exemple de
  requête.
- **Bot retiré** : onglets en lecture seule, bandeau « Retired on 20 Feb
  2026 ».

## Mobile (390 px)

Onglets en défilement horizontal ; journal en cartes (heure, cibles,
statut) ; codes et secrets avec retour à la ligne permis partout.

## Données

`signed_in_account` (`signals_log`, `secret_masked`, `webhook_url`, bots),
`reject_reasons`.

## À vérifier

- [ ] Le rejet est lisible sans la couleur (texte « rejected » et raison).
- [ ] Le retrait demande une vraie confirmation, et dit qu'il est
      irréversible.
- [ ] Aucune suppression possible pour un bot qui a des fills.
