# 15 - Simulation personnelle

Où : un panneau « What would it have done for me? » sur la page d'un bot
(fiche 03), juste sous le graphique de capital · Public : acheteurs ·
Compte : non

## Demande

Laisser le trader rejouer le record avec son propre montant, sa date de
départ et ses frais, et voir le résultat en argent face à BTC, y compris la
pire baisse qu'il aurait vécue. C'est une simulation sur le record vérifié,
pas une prévision.

## Contenu

Entrées, sur une ligne au bureau :

- **Amount** : nombre, 5 000 par défaut ; devise EUR, USD ou USDT.
- **Start date** : sélecteur de date entre le début du record (14 Mar 2026)
  et aujourd'hui, avec trois raccourcis : « From the start », « 3 months
  ago », « Since on sale » (ce dernier grisé tant que la place de marché
  n'existe pas).
- **Fee per fill** : « Platform default (0.10% + slippage) » ou « Custom ».

Résultat, sous les entrées :

- Deux grandes valeurs côte à côte : « This bot: €6,509.61 (+€1,509.61,
  +30.2%) » et « Buy-and-hold BTC: €5,311.28 (+€311.28, +6.2%) ».
- La pire baisse en argent : « Worst drop: −€747.89 (−12.5%), 12 to 24 May
  2026. Back to its peak 64 days later. »
- Un petit graphique du montant dans le temps, bot contre BTC, avec la même
  convention que le graphique de capital (fiche 03).
- Trois mentions fixes, en petit, sous le résultat : « Simulation on the
  bot's verified paper record. Not a forecast. », « Currency moves are not
  included. », « Your amount stays in your browser. »

## États

- **Par défaut** : scénario 1 (5 000 € depuis le 14 Mar 2026).
- **Autre date** : scénario 2 (5 000 € depuis le 1 Jul 2026) : bot
  +€652.28 (+13.0 %), BTC −€354.96 (−7.1 %), pire baisse −€643.59 (−10.5 %),
  « Not back to its peak yet ».
- **Frais personnalisés** : le moteur recalcule ; dessiner l'état de
  chargement puis la même mise en page, sans autres chiffres.
- **Date avant le début du record** : « This bot's record starts on 14 Mar
  2026. Nothing before counts. »
- **Montant vide ou nul** : bouton « Show result » désactivé, raison écrite à
  côté.
- **Bot provisoire** : le panneau marche, avec la mention « Short record:
  weeks of results say little about skill. »

## Mobile (390 px)

Entrées empilées en pleine largeur ; résultat en deux cartes (bot, BTC) ;
graphique en pleine largeur.

## Données

`personal_simulation` (`earliest_start`, `scenarios`) ;
`bot_detail.equity_daily` pour le graphique (les deux courbes ramenées au
montant saisi).

## À vérifier

- [ ] BTC avec le même montant est toujours à côté du résultat du bot.
- [ ] La pire baisse en argent est aussi visible que le gain.
- [ ] Les trois mentions sont lisibles sans clic.
- [ ] Aucun bouton ne propose d'acheter, de copier ou de suivre le bot ici.
