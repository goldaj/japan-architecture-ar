# Journal des expérimentations et preuves

Aucune valeur de FPS/latence GPU, revisite ou visio mesurée sur le matériel du projet à cette date. Une absence de résultat n'est ni un succès ni un échec scientifique.

| Date | ID | Preuve | Résultat et limites |
|---|---|---|---|
| 2026-10-26 | H-photo1 / H-photo2 | Code historique PR #1/#5 | Prototypes photo procédural et IA, non fusionnés. Hors livrable direct ; historique conservé. |
| 2026-10-26 | B0 | Code PR #8, tests simulés présents | Client et proxy WebRTC, choix brut/IA ; pas de vrai Scope ni GPU validé. |
| 2026-10-29 | A0 | Code PR #12 et tests synthétiques présents | Corrélation de bloc locale et calque écran. Pas de validation caméra réelle ni 3D. |
| 2026-10-30 | Audit | Revue historique | Tests CI rapportés par audit antérieur, aucune démonstration IA. |
| 2026-11-29 | R0 | Revue code/doc, recherche bibliographique et comparaison Git | Pistes V2V et mémoire recensées ; priorités et protocoles renouvelés. Aucun benchmark modèle, aucun essai caméra/visio/mobile. |

Pour chaque futur essai utiliser le formulaire E0–E5 de [EXPERIMENTS](../EXPERIMENTS.md). Rapporter erreurs, dépendances manquantes, résultat négatif et dépenses. Les métriques des auteurs sont dans les fiches de recherche, jamais dans les colonnes de mesures locales.

Correction technique du 2026-11-29 : déclenchement des deux CI sur main/develop ; les deux workflows du commit documentaire c6d7fee sont verts (tests Node, pas de matériel). Banc A : callbacks vidéo au lieu des dessins répétés pour le suivi, mode séparé, fenêtre de métriques glissante, fallback sans suivi si callback non supporté. Banc B : étiquetage explicite sortie moteur (contenu non validé), arrêt caméra, retour brut et libération de session après arrêt/échec distant, test mock de reconnexion. Validation CI de ces correctifs à consulter sur le SHA correspondant. Essais navigateur et GPU encore à réaliser.

Validation GitHub Actions du commit bf07d97 : [banc caméra](https://github.com/goldaj/japan-architecture-ar/actions/runs/46289809456) et [client live](https://github.com/goldaj/japan-architecture-ar/actions/runs/46289809466) : success. Tests supplémentaires du banc navigateur en environnement simulé : comptage par callbacks, séparation des modes, fallback et arrêt pendant autorisation ; aucun appareil réel.
