# Japan Architecture AR — laboratoire R&D

**Statut : recherche exploratoire / POC précoce. Aucun produit en production.**
Objectif à long terme : transformer en direct un environnement filmé en paysage urbain japonais crédible, conserver le monde généré lors des déplacements et des retours de caméra, puis révéler instantanément la réalité dans le même appel vidéo. La cohérence spatiale prime sur la fidélité exacte du bâti. La technologie finale n'est pas choisie.

## État réel
| Expérience | Code | Validation |
|---|---|---|
| A — caméra et calque 2D (`web/`) | Capture, surcouche écran, corrélation locale, export de métriques | Tests synthétiques du tracker ; pas de benchmark appareil ni de suivi 3D |
| B — client vidéo WebRTC (`live/`) | Capture, adaptateur à Scope externe, sélection Japon/brut et fallback | Tests Node simulés ; aucun essai moteur GPU, caméra virtuelle, appel ou téléphone attesté |
| Transformation IA du décor, mémoire spatiale, reconstruction | Non implémentées dans ce dépôt | Non démontrées |
| Produit final mobile en visio | Non livré | Non démontré |

Les essais A/B ne sont pas des versions commerciales, ni des MVP achevés. Scope est une dépendance candidate, pas une architecture imposée, et aucun poids de modèle n'est livré.

## Essayer le code disponible
- A : depuis la racine, `python -m http.server 8000`, ouvrir http://localhost:8000/web/ ; autoriser la caméra. Arrêter ce serveur avant de lancer Scope sur le même port. [Limites et protocole](docs/CAMERA_BASELINE.md).
- B : Node 22+, `npm --prefix live start`, ouvrir http://127.0.0.1:8766/. Le flux IA exige un Scope compatible, déjà démarré sur 127.0.0.1:8000 avec un modèle V2V chargé. Ne pas confondre réception WebRTC, génération IA et cohérence. Voir [passation](docs/HANDOFF.md).
- Tests locaux : `node --test tests/*.test.cjs`, `npm --prefix live run check`, `npm --prefix live test`. Ils n'activent ni caméra, ni GPU, ni API payante.

## Documentation active
- [Vision et critères produit](docs/PRODUCT.md) · [décision LIVE-ONLY](docs/ADR_0002_LIVE_ONLY.md) · [architecture actuelle et hypothèses](docs/ARCHITECTURE.md).
- [Recherche et méthode](docs/RESEARCH.md) · [moteurs vidéo](docs/RESEARCH_LIVE.md) · [mémoire spatiale et perception](docs/research/SPATIAL_MEMORY.md) · [registre des candidats](docs/research/TECHNOLOGY_REGISTER.md).
- [Protocoles reproductibles](docs/EXPERIMENTS.md) · [journal des résultats](docs/research/RESULTS.md) · [roadmap](docs/ROADMAP.md) · [backlog](docs/TASKS.md).
- [Consignes agents](AGENTS.md) · [coordination Git](docs/COORDINATION_CODEX.md) · [historique partiel](docs/CHATGPT_PROJECT_HISTORY.md) · [archives](docs/archive/README.md).

Pas d'enregistrement de vidéo par notre code ; l'expérience B transmet le flux à Scope après action explicite. Pour toute expérience avec un tiers, vérifier consentement, confidentialité et licences. Ne jamais présenter le flux transformé comme preuve authentique d'un lieu.
