# 10 - Docs développeur

URL : `/docs` (et ses sous-pages) · Public : développeurs · Compte : non

## Demande

Une documentation technique sobre, du type documentation d'API : navigation
à gauche, contenu au centre, exemples de code copiables. Un développeur doit
pouvoir connecter un bot en cinq minutes.

## Navigation et pages

1. **Quickstart** : trois étapes numérotées (créer un bot, envoyer un
   signal, le voir accepté), chacune avec son bloc de code.
2. **Signal format** : la requête `POST /v1/signals`, champs (`bot_id`,
   `secret`, `targets`, `client_ref`), règles des poids (0 à 1, total au plus
   1, symboles absents inchangés), exemple complet.
3. **Responses and errors** : `202 Accepted` avec `signal_id` et
   `received_at`, puis le tableau des raisons de rejet (code en mono,
   phrase, que faire).
4. **TradingView alerts** : pas à pas illustré (où coller l'URL du webhook,
   message d'alerte prêt à copier).
5. **How fills work** : résumé et lien vers Methodology.
6. **Limits** : 60 signaux par heure, idempotence avec `client_ref`.
7. **Badge** : comment intégrer le badge dans un README (aperçu du badge et
   code Markdown à copier). Fonction prévue juste après la v1.
8. **FAQ** : « Can I delete a bot? », « Why 90 days? », « Can I trade
   shorts? » (pas en v1), « Why can't I import my history? ».

Les blocs de code ont un bouton « Copy » et des onglets de langage (curl,
Python, TradingView).

## États

- **Recherche** dans la documentation, avec « No results » si rien.
- **Lien d'ancre copié** : retour visuel discret.

## Mobile (390 px)

Navigation repliée dans un menu « Docs » en haut ; blocs de code qui
défilent horizontalement.

## Données

`reject_reasons`, `signed_in_account.webhook_url` (pour l'URL d'exemple),
`method`.

## À vérifier

- [ ] Chaque bloc de code se copie en un clic.
- [ ] Le tableau des erreurs reprend exactement les codes de
      donnees-exemple.json.
