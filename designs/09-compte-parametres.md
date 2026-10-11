# 09 - Compte : paramètres

URL : `/account/settings` · Public : développeur connecté · Compte : oui

## Demande

Une page de réglages simple, en sections empilées, sans surprise.

## Sections

1. **Profile** : avatar et login GitHub (lecture seule, « Synced from
   GitHub »), nom affiché, bio courte (160 caractères), site web. Bouton
   « Save ».
2. **Notifications** (fonction prévue après la v1, à dessiner mais marquée
   « Coming later » ou à omettre selon le choix du propriétaire) : e-mail
   quand des signaux commencent à être rejetés ; résumé hebdomadaire.
3. **Sign-in** : « Signed in with GitHub as kestrel_q », bouton « Sign out
   everywhere ».
4. **Your data** : bouton « Download my data (JSON) », avec la liste de ce
   que contient l'export.
5. **Delete account** : explication de ce qui disparaît (compte, profil,
   secrets) et de ce qui reste (records des bots, rendus anonymes). Le texte
   exact attend une décision juridique (spec, § 10) : écrire « [LEGAL TEXT
   PENDING] » à cet endroit. Confirmation en tapant le login.

## États

- **Enregistré** : message « Saved » près du bouton, qui disparaît seul.
- **Erreur de validation** : sous le champ concerné.

## Mobile (390 px)

Sections en pleine largeur, boutons en pleine largeur.

## Données

`signed_in_account` (login, nom affiché, date d'arrivée).

## À vérifier

- [ ] La suppression du compte dit clairement que les records restent.
- [ ] Aucune fonction marquée « Coming later » ne ressemble à un bouton
      actif.
