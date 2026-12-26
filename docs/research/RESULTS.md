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

## Fondation F0 — 2026-11-29
- Commit 9441046 : deux anciens workflows verts, incluant la non-régression des callbacks et reconnexion ; suivi 2D ensuite archivé avec les autres essais non alignés (469b1b4).
- Commit b8482ce : [job Node](https://github.com/goldaj/japan-architecture-ar/actions/runs/46290776077/job/141433658827) **success** pour syntaxe, tests et doctor. Le [job navigateur](https://github.com/goldaj/japan-architecture-ar/actions/runs/46290776077/job/141433658008) n'a pas exécuté le smoke : installation Chromium échouée, ubuntu-latest (26.04) non supporté par Playwright 1.57.0. Runner épinglé à Ubuntu 24.04 ; nouvelle CI à vérifier. Aucun résultat caméra physique, IA ou visio.
- Contrôle local WebRTC, modules de fondation, télémétrie et scripts d'infrastructure implémentés. Le code de mémoire spatiale ne produit aucune pose ni image ; le moteur externe reste non validé. Les chiffres de la littérature ne sont pas des mesures locales.

**Validation F0 :** [workflow du commit 8947467](https://github.com/goldaj/japan-architecture-ar/actions/runs/46291071682), jobs Node et navigateur **success**. 17 modules vérifiés, 13 tests Node passés, 0 échec. Chromium avec caméra simulée a exécuté le transport WebRTC local, le retour brut, l'export de mesures, le retour sûr après absence de Scope et l'arrêt. Ce test n'a pas exercé un vrai moteur IA ou une caméra physique. Vérification des SHA des 26 fichiers de la branche photo procédurale, 24 de la branche photo IA et 5 du banc tracking : correspondance exacte des 55 blobs archivés. Les anciens web/ et tests/ ne sont plus présents à la racine. F1–F5 restent non validés.

## 26 décembre 2026 — contrôle de compatibilité

Trois estimations du déplacement local, un résumé et un relevé de télémétrie concordent. Les archives restent hors du runtime. [Versions et limites](../../PROJECT_TOOLKIT.md). Aucun résultat expérimental ajouté aux jalons.
