# Archives expérimentales — hors produit actif

Ces expériences ne vont pas dans le sens du livrable unique (transformation architecturale de toute la scène, cohérente en mouvement, en vraie visio). Elles sont conservées pour éviter de perdre les apprentissages, **pas** intégrées au runtime, aux dépendances ou à la CI active. Les instructions et README internes sont des instantanés historiques et ne remplacent jamais AGENTS.md à la racine.

| Expérience | Contenu / raison | Origine |
|---|---|---|
| [tracking-2d](experiments/tracking-2d/) | Calque écran et corrélation locale, ne comprend pas le décor ni la pose 3D | [Dernière version avant archivage](https://github.com/goldaj/japan-architecture-ar/tree/9441046ef9a9a98b6f62ea009cc05550ec552f76) |
| [photo-procedural](experiments/photo-procedural/) | Éditeur de façades photo, Lens Studio ancien ; aucun flux live | [PR #1](https://github.com/goldaj/japan-architecture-ar/pull/1), [SHA](https://github.com/goldaj/japan-architecture-ar/tree/a1cef27023c07bda1593631e1e02f5dc6a23f28d) |
| [photo-ai](experiments/photo-ai/) | Édition IA de photo ; dépendance API payante et non causale | [PR #5](https://github.com/goldaj/japan-architecture-ar/pull/5), [SHA](https://github.com/goldaj/japan-architecture-ar/tree/0dd851c0bcba5567e1f9c4350631a058666a8475) |

Les deux instantanés photo conservent leurs arbres de sources/textes originaux à l'identique, y compris les anciens tests. Le suivi 2D est déplacé avec son code et ses tests. Les workflows imbriqués ne sont pas actifs. Aucun poids, clé ou média privé ajouté. Ne pas exécuter les anciens appels d'API sans autorisation explicite. Les branches historiques restent disponibles sans fusion ni réécriture.

Documentation historique : [docs/archive](../docs/archive/README.md). Socle actif : [live](../live/), [recherche](../docs/RESEARCH.md).
