# Fondation du premier POC réel — 2026-11-29

## But et périmètre
Conserver les composants qui seront nécessaires quelle que soit la solution générative : capture vidéo, flux brut indépendant, choix d'un moteur, transport, affichage, arrêt, mesures, validation et infrastructure locale. Retirer les anciens essais qui ne peuvent pas devenir le produit. Pas de générateur simulé présenté comme IA.

### Carte des responsabilités
| Bloc | Fichier / interface | État |
|---|---|---|
| UI et acquisition | live/app.mjs | utilisable après permission caméra |
| Runtime local | live/server.mjs, live/config.mjs | HTTP loopback, ports configurables, healthz |
| Registre | live/core/engines.mjs | local-control et scope |
| Contrôle média | live/core/loopback-engine.mjs | deux pairs natifs, pas IA |
| Candidat V2V | live/scope-bridge.mjs | dépendance à un Scope chargé ; contrat non validé matériel |
| Sélection et fallback | live/stage-state.mjs | logic tests ; la fraîcheur callback n'est pas la fraîcheur de scène |
| Observabilité | live/core/telemetry.mjs | export JSON, statistiques RTP, fenêtres bornées |
| Mailbox | live/core/frame-mailbox.mjs | module générique testé ; intégration worker à faire |
| Mémoire spatiale | live/core/scene-memory.mjs | index metadata testé ; pas SLAM ni mémoire de pixels |
| Distribution | canvas plein écran | OBS et visio réelles non testés |
| Infra | infra/README.md, scripts npm, CI | sans GPU/API pour contrôle, browser smoke synthétique |

## Ajouter un vrai moteur
1. Épingler version du code et poids, vérifier licence code/modèle/données, GPU/VRAM, système, coût et politique vidéo. Tester d'abord l'inférence officielle autorisée.
2. Ajouter un adaptateur au registre avec ID stable, label, kind (control ou external-candidate), requiresExternalEngine. Interface actuelle : `start(stream, prompt): Promise<void>`, `stop(): void` idempotent, `getStats(): Promise<RTCStatsReport|null>` ; constructeur reçoit `onTrack(MediaStream)`, `onStatus(message)`, `onStopped(reason)`. Le stream de caméra appartient au client, jamais au moteur. L'adaptateur doit fermer ses ressources, annuler les requêtes et invalider les anciens callbacks ; ne pas arrêter les pistes caméra d'origine. Ne transmettre qu'après action utilisateur.
3. Pour un moteur Python/GPU local qui n'expose pas WebRTC, concevoir un worker sidecar et un adaptateur (WebRTC ou IPC borné, selon mesures). Ne pas forcer le modèle à vivre dans Node. Pour Scope, conserver le chemin WebRTC, charger dans son UI puis connecter. SANA-Streaming nécessite preuve d'entrée/sortie causales en continu et profilage du délai par chunk avant de créer son adaptateur. Ne pas exposer un moteur factice sous son nom.
4. Retourner des frames vidéo à l'UI. Si l'API permet timestamps/IDs source, instrumenter l'association ; sinon mesurer la latence externe par signal synchronisé (E1). Une frame moteur peut être du passthrough. Ne pas prendre réception de frames pour preuve de génération.
5. Tests : erreurs, arrêt/reconnexion, sortie figée, mémoire, confidentialité, cohérence E2 et mesure de GPU réelle. Le contrôle reste un comparateur sans IA, pas un fallback qui imite le Japon.

## Contrats de traitement à conserver
- Frame metadata : `{sessionId, frameId, capturedAtMs, width, height, payload}`. capturedAtMs monotone dans un même domaine d'horloge ; ID strictement croissant ; le payload reste opaque (par ex. VideoFrame). LatestFrameMailbox accepte la propriété du payload si offer retourne true, libère le frame précédemment en attente et au reset ; offer false ou exception = appelant conserve propriété. take transfère la propriété au consommateur qui doit libérer le frame. Les frames d'une autre session sont refusées. Ce composant n'impose pas de queue à un serveur externe.
- Perception future : produire un résultat associé à frameId et sessionId, pose ou null, confiance, intrinsics et éventuels masques/profondeur avec version. Ne jamais inventer la pose ; refuser coordinate frames incompatibles et signaler perte de tracking. Ne pas convertir arbitrairement une pose monoculaire en mètres. Contrat à affiner au spike réel.
- Pose mémoire : `{position:[x,y,z], orientation:[qx,qy,qz,qw], coordinateFrame, units:"m", confidence}`, coordonnées métriques cohérentes. SceneMemory.put stocke seulement `id, referenceId, pose` et borne le nombre d'entrées ; query filtre confiance, repère, distance et rotation (quaternion), reset oublie la session. Pas de stockage d'image par ce module. Le futur moteur doit maintenir références stylisées, lier à des poses fiables, valider rappel, gérer occlusions et eviction de média dans son propre budget. Développer une telle intégration seulement si E2/E4 justifie la mémoire.
- Output future : frameId source ou null si non exposé, timestamp de sortie dans domaine connu, état (validité de transport ≠ validité visuelle), métriques de pipeline et erreur. Pas d'alignement par timestamps de deux horloges non synchronisées.

## Infrastructure et sécurité
Runtime local natif Node, pas de dépendance npm ; aucune DB requise, état de session en mémoire. Le script doctor détecte Node/NVIDIA (optionnel), les ports et, sur demande, les statuts Scope ; il ne charge rien. Secrets et médias restent hors Git. Le serveur ne publie ni archives, ni code serveur, ni téléchargement de modèles. Si un déploiement mobile/distant devient utile, prévoir endpoint HTTPS authentifié, signalisation et TURN maîtrisés, autorisation/capacité GPU, isolation de session, timeout et arrêt moteur, budgets VRAM/queue, logs sans médias, rétention et coût. Ce sont des conditions de conception, pas une infra cloud déployée.

## Portes de livraison
F0 : syntaxe, tests Node et navigateur fake caméra ; contrôle WebRTC, reveal, export, arrêt et moteur absent. F1 : vrai PC/téléphone et observation OBS en local. F2 : vrai moteur V2V, E1 métriques matérielles. F3 : E2 persistance. F4 : E3 vraie visio puis mobile. F5 : E4/E5 ablation et endurance si besoin. Aucun F2–F5 n'est déclaré validé par F0.
