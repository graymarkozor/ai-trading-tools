# 04 - Profil public d'un développeur

URL : `/developers/{login}`, exemple `/developers/kestrel_q` · Public :
acheteurs qui vérifient qui est derrière un bot · Compte : non

## Demande

Une page sobre qui montre tout ce qu'un développeur a lancé, y compris ses
échecs. C'est la parade au « on lance dix bots et on n'affiche que le
gagnant » : rien ici ne doit ressembler à une vitrine.

## Contenu, de haut en bas

1. **Identité** : avatar GitHub, « kestrel_q », nom affiché « Kestrel Q. »,
   « Member since 27 Feb 2026 », lien vers le profil GitHub.
2. **Résumé en mono** : « 2 bots with a public record · 1 ranked · 1
   retired ». Phrase fixe : « Every bot this developer has run is listed
   here, including retired ones. Bots can't be deleted once they have a
   fill. »
3. **Liste des bots**, un par ligne ou par carte : nom, statut, marché,
   dates, jours, Return, Max DD, Sharpe, chacun avec sa valeur BTC, et la
   mini-courbe. Ordre : actifs d'abord, puis retirés ; les retirés en gris
   mais complets.
4. **Pied de page** commun.

Pas de compteur d'abonnés, pas de messagerie, pas de bouton suivre.

## États

- **Développeur sans bot public** : « This developer has no bot with a
  public record yet. A record starts with the bot's first accepted signal. »
- **Compte suspendu** : bandeau « This account is suspended. Its records
  stay public. »

## Mobile (390 px)

Identité centrée, résumé dessous, bots en cartes empilées.

## Données

`signed_in_account` (identité), `ranked_bots[0]` (Momentum Ladder),
`retired_bots[0]` (Ladder v1). Ladder Lab n'apparaît pas : il n'a pas encore
de signal accepté, donc pas de record public.

## À vérifier

- [ ] Le bot retiré à −22.0 % est aussi lisible que le bot classé.
- [ ] Rien qui ressemble à un réseau social (abonnés, mentions j'aime).
