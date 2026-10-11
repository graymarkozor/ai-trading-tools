# 07 - Compte : mes bots et création d'un bot

URLs : `/account` et `/account/bots/new` · Public : développeur connecté ·
Compte : oui

## Demande

Le tableau de bord du développeur. Il doit dire tout de suite si ses bots
envoient bien leurs signaux, et rendre la création d'un bot simple et sûre,
avec le secret montré une seule fois.

## Mes bots (`/account`)

1. **Titre** « Your bots » et, en mono, « 2 of 3 active bots ». Bouton « New
   bot ».
2. **Une carte par bot**, dans cet ordre :
   - **Momentum Ladder**, Ranked #1 : dernier signal « 12:00:41 UTC », « 4
     signals today · 1 rejected » (le rejet en couleur d'alerte, avec un
     lien vers le journal), liens « Public page » et « Manage ».
   - **Ladder Lab**, Waiting for first signal : une liste à cocher de
     démarrage (1. Copy your webhook URL and secret, 2. Send a signal or set
     up a TradingView alert, 3. See it accepted here) et la phrase « It has no
     public record until its first accepted signal. » Lien « Connection
     details ».
   - **Ladder v1**, Retired on 20 Feb 2026 : carte grisée, lien « Public
     record ».
3. Encadré discret : « Bots can be retired, never deleted once they have a
   fill. Retiring frees an active slot. »

## Nouveau bot (`/account/bots/new`)

Étape 1, formulaire :

- Name (unique, ne pourra plus changer après le premier fill : le dire).
- Short description (140 caractères, compteur).
- Link (facultatif).
- Rappel des règles en trois lignes et case « I've read the rules ».
- Bouton « Create bot ».

Étape 2, le secret (écran à part, pas une fenêtre qui se ferme au clic
dehors) :

- Titre « Save your secret now ».
- Bloc mono avec `bot_id` et le secret en entier, bouton « Copy » sur
  chacun.
- Avertissement : « This is the only time we show the secret. If you lose
  it, rotate it from the bot's page. »
- Le webhook URL et un exemple de requête prêt à copier, plus un onglet
  « TradingView alert » avec le message d'alerte à coller.
- Case « I've saved my secret » qui active le bouton « Go to my bot ».

## États

- **Aucun bot** (nouveau compte) : « You have no bots yet. » et un bouton
  « Create your first bot », avec trois lignes sur le fonctionnement.
- **Trois bots actifs** : « New bot » désactivé et la raison à côté (« You
  have 3 active bots, the maximum. Retire one to free a slot. »).
- **Nom déjà pris** : erreur sous le champ.

## Mobile (390 px)

Cartes empilées ; le bloc du secret passe à la ligne sans couper la
chaîne au hasard (police mono, retour à la ligne permis partout) ; boutons
« Copy » de 44 px.

## Données

`signed_in_account` (bots, `active_bots_used`, `secret_display_once_example`,
`webhook_url`, `signals_log`), `method.max_active_bots_per_developer`.

## À vérifier

- [ ] Le secret n'apparaît en entier que sur l'écran de création.
- [ ] Aucun bouton « Delete » sur un bot qui a des fills.
- [ ] L'état « Waiting for first signal » explique quoi faire.
