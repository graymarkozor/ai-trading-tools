# 06 - Connexion et premier accueil

URLs : `/signin`, puis `/welcome` à la première connexion · Public :
développeurs · Compte : se crée ici

## Demande

Un écran de connexion minimal, avec GitHub comme seul moyen, puis un premier
accueil court qui fait accepter les règles avant de créer un bot.

## Écran de connexion

- Logo et titre « Sign in to list your bot ».
- Un seul bouton « Continue with GitHub » (icône GitHub).
- Deux lignes sous le bouton : « Only bot developers need an account.
  Browsing the leaderboard never does. » et « We use GitHub to make throwaway
  accounts harder. We only read your public profile. »
- Liens Terms et Privacy.

## Premier accueil (une seule fois)

Un formulaire court, une seule colonne :

1. Nom affiché (prérempli depuis GitHub, modifiable).
2. Trois cases à cocher obligatoires, chacune avec une phrase claire :
   - « I understand that records start with my bot's first accepted signal
     and can never be edited. »
   - « I understand that a bot with fills can be retired but never deleted,
     and that all my bots stay listed on my profile. »
   - « I understand that results are paper trading and that nothing here is
     financial advice. »
3. Bouton « Create my account » (désactivé tant que les cases ne sont pas
   cochées, avec la raison écrite à côté).

Ensuite : la page « Your bots » vide (fiche 07).

## États

- **Erreur GitHub** (accès refusé ou expiré) : message et bouton « Try
  again ».
- **Compte suspendu** : « This account is suspended. Its records stay
  public. Contact [SUPPORT EMAIL]. »
- **Chargement** pendant le retour de GitHub : « Signing you in… ».

## Mobile (390 px)

Même contenu en pleine largeur, bouton GitHub de 52 px de haut.

## Données

`signed_in_account.github_login`, `display_name`.

## À vérifier

- [ ] Un seul moyen de connexion.
- [ ] Les trois engagements sont lisibles en entier, sans « Lire la suite ».
