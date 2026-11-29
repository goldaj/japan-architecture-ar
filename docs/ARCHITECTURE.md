# Architecture du premier POC : socle actif et extensions

## Runtime implémenté

```text
Capture navigateur (MediaStream ; choix caméra/résolution/cadence)
    ├── Vidéo originale indépendante ───────────────────┐
    └── Registre moteurs → adaptateur choisi → vidéo out ┤
          ├── Contrôle WebRTC local, sans IA              │
          └── Scope V2V externe (candidat)                │
                                                         ▼
    StageState (fraîcheur, reveal, fallback) → Canvas sans étirement
                                                         │
                                               OBS → visio [à tester]
    Telemetry ← callbacks raw/out, dessins, getStats, reveal local
                    → export JSON sans média
```

- **Serveur** : live/server.mjs, Node loopback, liste statique explicite, contrôle Host/Origin, routes proxy Scope de signalisation/lecture statut seulement ; aucun endpoint de chargement modèle ou de téléchargement, aucun enregistrement des frames. La vidéo circule par WebRTC, pas via proxy HTTP. Configuration ports validée dans live/config.mjs.
- **Capture et sélection** : live/app.mjs ; permission au clic, options caméra, annulation des demandes tardives, pistes stoppées et événements anciens ignorés. Canvas préserve ratio. live/stage-state.mjs conserve l'original disponible indépendamment du moteur, et refuse la sortie si dernière frame trop ancienne (1 500 ms par défaut). Ce seuil n'est pas un SLA.
- **Moteurs** : live/core/engines.mjs, contrôle de transport local par deux RTCPeerConnection sans STUN/TURN configuré ; ScopeBridge isolé. Le premier ne modifie aucun décor. Le second suit le contrat [Scope WebRTC](https://github.com/daydreamlive/scope/blob/main/docs/api/sendreceive.md) vérifié documentairement, sans preuve de compatibilité réelle. Scope peut fournir ses propres ICE (STUN/TURN) ; boucle locale HTTP ≠ garantie du trajet média. Le stop ferme le client, pas garantie de fin de calcul d'un service externe.
- **Télémétrie** : live/core/telemetry.mjs ; fenêtres de 1 800 intervalles, p50/p95/p99, compteurs de callbacks de présentation et RTC inbound vidéo filtrés ; temps demande→dessin brut uniquement si sortie visible. Un callback n'atteste pas l'image unique générée ni la latence capteur ; pas de mesure photon→photon. Pas de prompt, IP, deviceId ou image dans l'export.
- **Infrastructure** : scripts npm racine, doctor matériel, healthz liveness, CI Node + test Chromium à caméra synthétique. Le vrai moteur, les poids, OBS, téléphone et appel restent externes.
- Ancien A0 2D et photo déplacés dans archive/ ; aucun import runtime.

## Modules de fondation réutilisables, non branchés à une vraie IA
- live/core/frame-mailbox.mjs : contrat de frames horodatées et identifiées par session, buffer dernier frame utile, rejet hors ordre, libération de payload remplacé/reset. Conçu pour un futur worker V2V/perception local ; ne pas prétendre contrôler les queues internes de Scope.
- live/core/scene-memory.mjs : index borné de références opaques, poses métriques validées (position + quaternion + repère + confiance), recherche de vues proches et reset. Ne calcule aucune pose, n'extrait aucun descripteur visuel, n'associe pas d'objets et ne stocke aucune image. Utiliser uniquement avec perception attestée ; pas de pose inventée.
- live/core/geometry.mjs : rectangle de composition respectant le rapport d'aspect.

## Extension cible hypothétique (non implémentée)
```text
camera + temps monotone / intrinsics / IMU facultatifs
  ├─ branche brute (toujours disponible)
  └─ [mailbox] → [perception: pose, profondeur, masques, confiance]
                    → moteur V2V causal → sortie + id/timestamp source
                         ↕ [mémoire: références générées liées aux poses]
            → sélecteur / rendu → transport de visio
```

L'architecture ne présuppose ni une reconstruction dense ni une mémoire 3D. Comparer A1–A5 ; associer observation réelle (pose, géométrie) et identité du monde généré, reprojeter seulement si visibilité et confiance suffisantes. Éviter la contamination de carte par des hallucinations. Préserver les personnes et traiter dynamiques/occlusions. La mémoire n'est activée qu'après problème E2 démontré et ablation E4. Voir docs/POC_FOUNDATION.md pour le contrat de branchement.

## Inconnues et limites
Pas de choix final de moteur. HTTP loopback uniquement ; ne pas ouvrir sur Internet. Budget, droits des modèles, GPU, TLS/auth/TURN et politique médias à vérifier avant cloud ou mobile réseau. Caméra virtuelle OBS desktop n'est pas une caméra virtuelle générique Android/iOS. D'abord PC, puis source téléphone vers PC, puis appel mobile réel si possible. Aucun OS/fournisseur promis.
