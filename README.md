# Japan Architecture AR — laboratoire R&D

**Statut : socle d'un POC vidéo expérimental ; aucun produit en production ni transformation IA démontrée.**

Vision : transformer en direct un environnement filmé en paysage urbain japonais crédible, conserver le monde généré lors des déplacements et des retours de caméra, puis révéler instantanément la réalité dans le même appel vidéo. La cohérence spatiale prime sur la fidélité exacte du bâti. La technologie finale n'est pas choisie.

## Lancer le socle actif
Node.js >=22 et navigateur récent ; aucun package npm, GPU ou compte externe pour le contrôle local.
```sh
npm run doctor
npm run check
npm test
npm start
```
Ouvrir http://127.0.0.1:8766/. Ouvrir la caméra ; sélectionner le contrôle WebRTC local (sans IA) ; connecter le moteur ; afficher sa sortie puis révéler le brut. Exporter les métriques JSON. Le contrôle utilise deux pairs WebRTC dans le navigateur, sans STUN/TURN configuré. Il valide des composants vidéo, pas l'illusion japonaise.

Pour tester le candidat Scope, l'installer et charger un pipeline vidéo-to-vidéo séparément, sur le port local 8000 par défaut, puis sélectionner Scope et connecter explicitement le flux. Aucune installation ni génération automatique par notre code. Voir [infrastructure](infra/README.md), [passation](docs/HANDOFF.md) et [protocole](docs/EXPERIMENTS.md).

## Ce qui existe
| Composant | État |
|---|---|
| Capture, caméra avant/arrière si disponible, résolution/cadence demandées, affichage sans étirement | Implémenté |
| Transport de contrôle WebRTC local, sélecteur de moteur, retour brut, fallback et arrêt | Implémenté, tests automatisés ; appareils physiques à valider |
| Télémétrie de callbacks, RTP, délai local demande→dessin brut et export JSON | Implémentée ; pas mesure capteur→écran |
| Adaptateur Scope WebRTC V2V | Implémenté selon contrat documentaire ; moteur/poids/GPU non validés |
| File dernier frame et index de références par pose | Modules réutilisables testés isolément, pas intégrés à une vraie perception/mémoire générative |
| Segmentation, estimation de pose/3D, transformation générative et persistance du monde | À démontrer |
| Visio OBS et utilisation mobile en déplacement | À valider en vrai appel |

## Organisation
```text
live/       socle exécutable, serveur, client, moteurs, core et tests
infra/      lancement, diagnostic, smoke test navigateur et configuration
docs/       vision, architecture, backlog et recherche sourcée
archive/    trois expériences écartées, code et tests historiques
.github/    CI du socle actif
```
Les [archives](archive/README.md) ne font pas partie du runtime ni des dépendances actives : ancien calque/suivi 2D, éditeur photo procédural/Lens, édition IA photo.

## Documentation active
- [Vision](docs/PRODUCT.md) · [contrat live-only](docs/ADR_0002_LIVE_ONLY.md) · [architecture](docs/ARCHITECTURE.md) · [fondation et intégration future](docs/POC_FOUNDATION.md).
- [Recherche](docs/RESEARCH.md) · [moteurs vidéo](docs/RESEARCH_LIVE.md) · [mémoire spatiale](docs/research/SPATIAL_MEMORY.md) · [registre](docs/research/TECHNOLOGY_REGISTER.md).
- [Expériences](docs/EXPERIMENTS.md) · [résultats](docs/research/RESULTS.md) · [roadmap](docs/ROADMAP.md) · [backlog](docs/TASKS.md).
- [Consignes agents](AGENTS.md) · [coordination Git](docs/COORDINATION_CODEX.md) · [historique partiel](docs/CHATGPT_PROJECT_HISTORY.md).

L'application ne sauvegarde pas les images. Scope reçoit la vidéo uniquement après connexion explicite ; ses règles de rétention, sa configuration ICE et les droits des modèles doivent être vérifiés. Ne jamais présenter le flux transformé comme preuve authentique d'un lieu.
