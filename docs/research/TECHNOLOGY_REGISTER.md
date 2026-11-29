# Registre des technologies candidates (revue du 2026-11-29)

Priorité de **recherche** (P0 immédiat, P1 conditionnel, P2 veille). Maturité des preuves : D = documentation/article externe consulté, C = code public indiqué/consulté, L = code local inspecté, M = tests mock/synthétiques présents, R = essai local réel attesté. Aucun candidat IA n'a R dans ce dépôt. C ne signifie pas installation ni exécution. Sources, détails et limites dans [vidéo](../RESEARCH_LIVE.md) et [spatial](SPATIAL_MEMORY.md).

| ID | Candidat | Rôle | Preuve | Priorité | Risque / porte |
|---|---|---|---|---|---|
| A0 | archive/experiments/tracking-2d | Ancien contrôle calque/suivi | L/M | Archivé | Pas géométrie ni IA ; hors runtime |
| B0 | live/ local-control et Scope | Harnais de transport modulaire | L/M | P0 | Contrôle local sans IA ; Scope version API et vrai V2V à valider |
| V1 | Scope + StreamDiffusionV2 1.3B | V2V direct | D/C | P0 | >=24 Go annoncés Scope, licence, E1 |
| V2 | StreamV2V | Comparateur mémoire temporelle | D/C | P1 | 20 FPS A100 papier, boucle inconnue |
| V3 | VACE causal | Guides structure/référence | D/C | P1 | Surcoût latence, ablation E2/E4 |
| V4 | SANA-Streaming causal | Alternative V2V | D/C | P0 | Script BF16 vs optimisé, source live non prouvée |
| V5 | LiveEdit | Edition masquée/persistance | D/C | P1 | Débit publié 12,66 FPS ; adaptation webcam |
| V6 | JoyAI-Video-Edit | Référence haut de gamme | D/code annoncé | P2 | 16B, B200, coût/poids/licence |
| V7 | LiveVAE | Encodeur/décodeur | D | P2 | Publication très récente, code annoncé |
| V8 | Scope LongLive/MemFlow/RewardForcing/Krea | Comparateurs | D/C | P1 | Vérifier V2V, backend, poids/VRAM |
| S1a | ORB-SLAM3 | Pose/relocalisation | D/C | P1 | GPLv3, rotation/dérive, intégration |
| S1b | MASt3R-SLAM | Pose + carte dense | D/C | P1 | GPU partagé et licence des poids |
| S1c | ARCore Depth/pose | Perception mobile | D | P1 | Support appareil, profondeur extérieure |
| S2a | SAM 2 | Masques vidéo | D/C | P1 | Prompt/détection séparée, occlusions |
| S2b | Video Depth Anything | Profondeur temporelle | D/C | P1 | Streaming expérimental |
| S2c | Flot/homographie/segmentation sémantique | Contrôles légers à sélectionner | Hypothèse | P1 | Parallaxe, classes urbaines |
| S3 | Cache keyframes/poses/objets | Mémoire explicite | Hypothèse | P1 | Uniquement après mesure E2 |
| S4 | 3DGS / maillages / actifs procéduraux | Rendu persistant / guide | D/hypothèse | P2 | Acquisition, coût, qualité |
| S5a | WorldPlay | Mémoire intrinsèque | D | P2 | Entrée action, pas V2V démontré |
| S5b | WorldCrafter / LOCI | Mémoire par pose/cache | D | P2 | Prépublications, accès et adaptation |
| S5c | World-T3 / WorldTrace | Rappel persistant | D | P2 | Matériel / adaptation aux V2V |
| S5d | WorldMemBench / LoopBench | Métriques revisite | D | P1 | Adapter au réel et au décor généré |
| T1 | OBS Virtual Camera | Diffusion PC | D | P0 | Vérifier vrai appel et capture canvas |
| T2 | WebRTC mobile / source personnalisée | Diffusion smartphone | D/hypothèse | P1 | Pas d'injection tierce garantie |

## Matrice de décision qualitative (hypothèses, pas notes de performance)
| Voie | Compatibilité caméra | Persistance spatiale attendue | Coût/complexité | Décision |
|---|---|---|---|---|
| A0 calque 2D | Ancien banc | Très faible | Faible | Archivé, jamais produit |
| A1 V2V direct | Démontrée par tiers pour certains moteurs | Inconnue aux revisites | GPU, intégration | Tester d'abord V1/V4 |
| A2 V2V + guides | Candidat, API à vérifier | Potentiel supérieur, non démontré | GPU et perception | Tester après E1/E2 |
| A3 V2V + mémoire spatiale | À concevoir | Cible forte, à falsifier | Élevée | Conditionnel à échec E2 |
| A4 monde 3D/actifs | Caméra/pose nécessaires | Potentiellement déterministe | Assets et reconstruction | Contrôle si nécessaire |
| A5 world model intrinsèque | Souvent pose/texte, pas caméra | Prometteuse dans papiers | Très élevée | Veille ciblée |

Aucune note sur 10 inventée : les choix seront basés sur E0–E5. Avant tout téléchargement, enregistrer URL, commit/tag, fichier de licence code + poids + données, taille, GPU/VRAM/OS, coût et restrictions. Licence du repo local MIT distincte. Date de consultation et état de disponibilité à actualiser. Aucun paiement/achat autorisé par ce registre.
