# Architecture : code présent et architectures candidates

## Existant (aucune validation de bout en bout)
A : caméra navigateur → canvas 2D → corrélation de bloc local → calque écran ; capture brute sélectionnable. Aucun IA/SLAM/détection sémantique. Voir CAMERA_BASELINE.md.

B : caméra navigateur → WebRTC → Scope installé séparément, pipeline V2V à charger → flux reçu → sélection Japon/réalité → canvas → OBS Virtual Camera (à vérifier) → visio PC (à vérifier).
- live/server.mjs : serveur local Node et proxy de signalisation vers 127.0.0.1:8000. La vidéo circule par WebRTC, pas par ce proxy ; pas d'enregistrement de frames par notre serveur.
- live/scope-bridge.mjs : construction offre/ICE, prompt et réception de MediaStream. Contrat API non validé contre un vrai serveur épinglé.
- live/stage-state.mjs : choix du brut, activation de l'effet, détection de dernière frame reçue périmée (1 500 ms par défaut ; pas mesure de latence).
- live/app.mjs : capture, arrêt explicite caméra/moteur, rendu canvas et commandes, reconnexion après arrêt distant. Les callbacks vidéo attestent la présentation d'images, pas leur caractère généré ni leur fraîcheur par rapport à la source. Une vidéo passthrough/figée réencodée peut tromper un compteur : benchmark E1 indispensable.
- tests : logique et serveur simulé ; pas de GPU/caméra/OBS. Le moteur, ses poids et licences sont externes.

## Architecture de recherche, PAS implémentée ni retenue
Comparer les hypothèses A0-A5 du registre. Frontière commune envisagée : 
```text
caméra horodatée / éventuellement IMU + intrinsics
  ├─ branche brute (toujours disponible pour reveal)
  └─ [perception/pose/depth/masks facultatives] → moteur V2V
       ↕ [mémoire du monde facultative : repères, keyframes, objets]
       → sortie horodatée et statut de validité
sélecteur indépendant du moteur → transport/caméra virtuelle → visio
```
Proposition : séparer observation réelle (pose, géométrie) et identité du monde généré, associer références stylisées à des points de vue vérifiés ; reprojeter seulement si visibilité/confiance suffisantes. Éviter de contaminer la carte avec des hallucinations. Gestion d'occlusions et objets mobiles indépendante. Abandonner si le coût d'inférence ou la dérive dépasse le gain mesuré.

Contrats candidats (à stabiliser lors des spikes) : frame source avec timestamp monotone et id ; résultat avec id source associé, latence, dimensions, état ; pose SE(3), intrinsics, confiance, référentiel ; mémoire de scène bornée avec id/session, clé spatiale, références et expiration. Queue limitée (dernier frame utile), pas de rattrapage infini. Réinitialisation explicite si relocalisation fausse ; aucune persistance après fin de session sans décision.

## Limites / décisions ouvertes
Pas de choix final de moteur. Le proxy est local et non prévu pour une exposition Internet. Le budget, les droits des modèles, l'accès GPU et les règles de transport sont à valider avant essai distant. Une webcam virtuelle desktop ne fournit pas une caméra virtuelle générique Android/iOS. Piste mobile : capture smartphone→PC via WebRTC sécurisé→OBS→appel PC, puis appel natif/web dédié si nécessaire. Pour une intégration dans une app tierce, vérifier ses propres interfaces. Aucun OS, fournisseur ou pipeline n'est promis.
