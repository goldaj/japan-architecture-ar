# Archives et décisions remplacées

Les fichiers sous 2026-10/ sont des instantanés **historiques** conservés à l'identique (contenu de la tête main avant la reprise du 29 novembre 2026). Ils ne sont pas des instructions actives. Les chemins relatifs anciens peuvent être résolus dans [l'arbre d'origine](https://github.com/goldaj/japan-architecture-ar/tree/e43e4cfd5d225bfc72b16a6c2944c5a3b32a6d15). Les guides de fusion précédemment stockés dans [merge-archive](../merge-archive/) restent des archives.

## Prototypes en sommeil
| Référence | Motif | Conservation |
|---|---|---|
| PR #1 / feat/chatgpt-photo-mvp | Éditeur photo procédural et Lens, incompatible comme livrable visio | [SHA a1cef270](https://github.com/goldaj/japan-architecture-ar/tree/a1cef27023c07bda1593631e1e02f5dc6a23f28d), branche inchangée |
| PR #5 / feat/ai-photo-transform | Édition photo IA, pas flux causal live | [SHA 0dd851c0](https://github.com/goldaj/japan-architecture-ar/tree/0dd851c0bcba5567e1f9c4350631a058666a8475), branche inchangée |
| feat/camera-tracking-baseline-20261029 | Historique intégré ; banc A toujours utile | [SHA a775dfd5](https://github.com/goldaj/japan-architecture-ar/tree/a775dfd5314b50e1f229c7ac032f72393ea38913) |
| feat/live-webrtc-foundation | Historique intégré ; banc B toujours utile | [SHA da20dd0d](https://github.com/goldaj/japan-architecture-ar/tree/da20dd0d61aec2962c933b0737b9fac0ca5a308a) |

Comparaison vérifiée avant reprise : develop en retard de 16 commits sur main sans commit exclusif ; branches caméra et live ancêtres de main (19 et 5 commits de retard) ; branches photo divergentes (5 et 2 commits exclusifs respectivement). Aucun merge de branches photo, aucune suppression de branche ou historique. Leur réemploi exige décision motivée. Tickets photo/Lens anciens non planifiés ; voir backlog actif.

Depuis la seconde passe du 2026-11-29, A et les deux POC photo sont conservés dans le [répertoire d'archives des expériences](../../archive/README.md). B (live/) reste la base active. Leur conservation n'est pas une validation.
