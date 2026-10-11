# 16 - Alertes de suivi

Où : un bouton « Watch this bot » sur la page d'un bot (fiche 03) et dans le
menu d'une ligne du classement (fiche 02) ; une page « Your alerts »
(`/alerts`, ouverte depuis le lien de chaque e-mail) ; les e-mails et
messages Telegram · Public : acheteurs · Compte : non (une adresse e-mail
confirmée ou un compte Telegram suffit)

## Demande

Prévenir le trader quand un bot qu'il suit tourne mal, sans qu'il ait à
revenir voir la page. Les alertes ne disent jamais plus que la page
publique : les drawdowns se vérifient sur la valeur du jour à 00:00 UTC,
jamais sur des trades en direct.

## Les alertes proposées

| Alerte | Réglage |
| --- | --- |
| Falls past its worst drawdown so far | Cochée par défaut ; seuil = la pire baisse du record (−12.5 % pour Momentum Ladder) |
| Falls past a drawdown you choose | Seuil saisi, −10 % par défaut |
| Sends no signal for 7 days | Cochée par défaut |
| Is retired by its developer | Toujours active |

## Écrans

1. **Fenêtre « Watch Momentum Ladder »** : les alertes ci-dessus, avec la
   situation actuelle (« Current drawdown: −7.8%. Worst so far: −12.5%. »),
   puis le canal : « Email » (champ adresse) ou « Telegram » (bouton « Connect
   Telegram », qui ouvre notre bot Telegram). Phrase sous le bouton : « We
   only send what the public page shows. Drawdowns are checked daily at 00:00
   UTC. » Bouton « Start watching ».
2. **« Check your inbox »** : confirmation envoyée ; rien n'est actif avant le
   clic sur le lien (double confirmation).
3. **E-mail de confirmation** : une phrase, un bouton « Confirm alerts », et
   ce qui sera envoyé.
4. **E-mail d'alerte**, un modèle par type, avec les exemples des données :
   - seuil choisi franchi (Momentum Ladder, 21 May 2026 : « Down 10.0% from
     its peak; your alert was set at -10%. ») ;
   - silence (Slow Hand, 8 Oct 2026 : aucun signal depuis le 1 Oct 2026,
     14:20 UTC) ;
   - retrait (Ladder v1, 20 Feb 2026).
   Chaque e-mail : le fait en une phrase, la valeur BTC sur les mêmes jours
   quand c'est un drawdown, un lien vers la page du bot, « Manage alerts » et
   « Stop all alerts » (un clic, sans connexion).
5. **Message Telegram** : le même contenu en quatre lignes au plus, avec le
   lien vers la page du bot.
6. **Page « Your alerts »** : la liste des bots suivis, leurs réglages
   modifiables, « Pause » et « Remove » par bot, et « Stop all alerts ».
   Jusqu'à 10 bots suivis.

## États

- **Déjà suivi** : le bouton devient « Watching · Manage ».
- **Adresse non confirmée** : bandeau « Confirm your email to start
  alerts », avec « Resend ».
- **Telegram non relié** : bouton « Connect Telegram » et la raison.
- **Limite de 10 bots atteinte** : le bouton dit pourquoi il est désactivé.
- **Lien expiré** sur la page « Your alerts » : « This link has expired. We
  sent a new one to your email. »

## Règles

- Aucune alerte ne révèle un trade avant le délai public de 24 h.
- Aucun lien d'affiliation ni contenu promotionnel dans les alertes.
- Arrêter toutes les alertes se fait en un clic depuis chaque message.
- Gratuit en v1 (la v1 n'a pas de paiement). Ne dessiner ni prix ni verrou.

## Mobile (390 px)

La fenêtre devient une feuille qui monte du bas de l'écran ; la page « Your
alerts » liste les bots en cartes.

## Données

`alerts` (`kinds`, `watch_example`, `sent_examples`) ; dans `ranked_bots` :
`last_signal_utc`, `max_drawdown_pct`, `current_drawdown_pct` ;
`retired_bots`.

## Questions ouvertes

- Les adresses e-mail des alertes sont de nouvelles données personnelles : la
  page Privacy doit les lister (fiche 11), et la spec du classement doit les
  couvrir (ROADMAP.md, R15).

## À vérifier

- [ ] Rien n'est actif avant la confirmation de l'adresse.
- [ ] « Stop all alerts » est présent sur chaque e-mail et chaque message.
- [ ] Les alertes de drawdown rappellent la valeur BTC sur les mêmes jours.
