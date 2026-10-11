# 00 - Contexte et plan du site

À envoyer une fois, avec DESIGN_CONTRACT.md et donnees-exemple.json, avant
les fiches de pages.

## Le produit en bref

Un classement neutre de bots de trading crypto, où personne n'a à croire les
chiffres d'un développeur : les bots envoient leurs signaux (« 50 % de mon
capital en BTC »), et la plateforme les exécute elle-même en paper trading,
au prix public de la bougie d'une minute suivante, frais et slippage compris.
Les résultats ne comptent qu'à partir du jour où le bot arrive ; rien ne se
modifie ni ne se supprime ; un bot n'est classé qu'après 90 jours et 20
fills ; chaque chiffre est montré à côté du simple buy-and-hold BTC sur les
mêmes jours. Le moteur de calcul est open source : chacun peut refaire les
calculs. Détails : docs/specs/leaderboard-mvp.md.

Positionnement : le vérificateur anti-arnaque, pas une vitrine publicitaire.
La confiance est le produit.

## Les publics

- **L'acheteur de bot** : un trader particulier qui a vu un bot vanté
  quelque part et veut savoir si c'est sérieux. Il arrive souvent par un lien
  direct vers une page de bot. Il n'a pas de compte et n'en a pas besoin.
- **Le développeur de bot** : un développeur indépendant ou un quant amateur
  qui veut prouver son track record. Il se connecte avec GitHub, crée un bot,
  le branche par webhook ou alerte TradingView, et partage sa page.

## Plan du site

| Page | URL | Fiche | Compte requis |
| --- | --- | --- | --- |
| Accueil | `/` | 01 | non |
| Classement | `/leaderboard` | 02 | non |
| Page d'un bot | `/bots/{slug}` | 03 | non |
| Profil d'un développeur | `/developers/{login}` | 04 | non |
| Méthodologie | `/methodology` | 05 | non |
| Connexion | `/signin` | 06 | non |
| Premier accueil | `/welcome` | 06 | oui, une seule fois |
| Mes bots | `/account` | 07 | oui |
| Nouveau bot | `/account/bots/new` | 07 | oui |
| Gérer un bot | `/account/bots/{slug}` | 08 | oui |
| Paramètres | `/account/settings` | 09 | oui |
| Docs développeur | `/docs` | 10 | non |
| Mes alertes | `/alerts` (lien reçu par e-mail) | 16 | non |
| Pages légales | `/legal/...` | 11 | non |

## En-tête et pied de page (toutes les pages)

En-tête :

- À gauche : le logo (un ticket bleu avec une coche) et « Receipts ».
- Au centre : Leaderboard, How it works, Methodology, For developers, Docs.
- À droite, déconnecté : « Sign in » (lien) et « List your bot » (bouton
  principal).
- À droite, connecté : « Your bots » et un menu avatar GitHub (Your bots,
  Settings, Sign out).
- Mobile : logo et un bouton menu qui ouvre la navigation en pleine largeur.

Pied de page : le logo, l'avertissement complet (« All results come from paper
trading on public market data, with fees and slippage. Past results don't
predict future returns. Nothing on this site is financial advice, and no bot
here is an offer to invest. »), puis les liens Leaderboard, Methodology, For
developers, Docs, Open source, Terms, Privacy, Disclaimer.

Bandeau système, au-dessus de l'en-tête, seulement quand c'est vrai : « Market
data for BTC/USDT is delayed since 12:03 UTC. Fills wait for the data;
records are not affected. »

## Ton des textes

- Clair, direct, factuel. Phrases courtes. Aucun superlatif ni jargon de
  « to the moon » ; aucun emoji.
- Montrer plutôt que promettre : un chiffre avec sa référence vaut mieux
  qu'un adjectif.
- Dire les limites franchement (paper trading, résolution d'une minute, un
  seul exchange de référence).
- Les mots du produit : bot, signal, fill, record, Ranked, Provisional,
  Retired, buy-and-hold BTC, max drawdown, Sharpe.

## Ce que le site ne contient pas en v1

Copy trading, abonnements, paiements, liens d'affiliation, commentaires,
messages privés, abonnés. Ne pas les dessiner, même en « bientôt ».
