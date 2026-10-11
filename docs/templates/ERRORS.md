# ERRORS.md - références d'erreur

Chaque erreur montrée à un utilisateur porte une référence stable, pour que le
support et les contributeurs la retrouvent dans le code et ici. Le message
affiché suit la section « Registre » de PROJECT_GUIDE.md.

| Référence | Où | Message affiché | Cause | Que faire |
| --- | --- | --- | --- | --- |
| [E-ZONE-001] | [écran ou point d'API] | [texte exact] | [ce qui la déclenche] | [ce que l'utilisateur ou le support peut faire] |

Règles :

- Une référence n'est jamais réutilisée, même si l'erreur disparaît : marquer
  la ligne « retirée » et sa date.
- Un message ne contient ni secret, ni chemin de fichier, ni trace technique.
- Le code cite la référence à l'endroit qui produit l'erreur, et un test
  vérifie que chaque référence du code existe dans ce fichier.
