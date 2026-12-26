# Protocoles expérimentaux communs

Version 2026-11-29. Aucun benchmark réel exécuté ici. Résultats à déposer dans [journal](research/RESULTS.md), y compris échecs et conditions. Tous les seuils sont des cibles de recherche, pas des résultats. Privilégier des scènes autorisées, anonymisées et conservées localement.

## Jeu d'essai et méthode
Construire six séquences de 15–60 s : fixe ; panoramique 90/180/360° ; marche avec translation et retour ; occultation temporaire/personne ; façade répétitive et changement lumière ; détour et revisites multiples. Marquer 3–5 éléments générés reconnaissables dès le premier passage. Fixer résolution, cadence source, prompt japonais constant, condition de conservation personnes, seeds (>=3 si support), appareil, OS, commit, version modèle/poids, réseau et licences. Réutiliser les mêmes vidéos pour l'ablation ; rejouer en temps réel sans accès au futur. Les vidéos de fichier ne valident pas la webcam. Tester ensuite live physique. Pas de photos/visages/lieux privés dans Git.

## E0 — Harnais, contrôle sans IA
Socle actif : caméra locale, orientation/résolution demandées, permissions, stop, rotation ; distinguer fréquence de dessin canvas et nouvelles frames. Tester moteur local-control (deux pairs WebRTC, sortie non transformée), puis signalisation Scope mock, panne et reconnexion. Exporter callbacks source/sortie, statistiques RTP, délai demande→dessin brut et fallbacks ; mesurer capteur→sortie avec signal externe si possible. L'ancien calque/suivi 2D est archivé et n'est plus un jalon actif. Vérifier qu'un flux brut ou réencodé n'est jamais une preuve d'IA. Confirmer absence de capture après stop, port local et consentement. Sortie : fiche appareils + tests ; ne pas déclarer la visio validée.

## E1 — V2V en direct (porte prioritaire)
Installer un moteur compatible après accord matériel/coût/licence. D'abord UI officielle puis notre adaptateur. Vérifier par comparaison simultanée que la sortie dépend du mouvement réel et du prompt (changer temporairement un style), diffère effectivement du passthrough, et n'est pas une vidéo figée. Mesurer :
- FPS de nouvelles frames IA (timestamps/rVFC/getStats ; contrôler images répétées), débit entrée, dropped frames, p95 intervalles, durée gels, âge dernière image, latence de démarrage et temps de chauffe.
- Latence caméra→sortie locale via signal visible/LED ou compteur horodaté filmé avec les deux sorties ; synchroniser horloges ou mesurer sur une même acquisition. Rapport séparé p50/p95/p99 et réseau jusqu'au correspondant. Ne jamais convertir FPS en délai.
- GPU/VRAM de pointe, RAM, charge CPU, consommation/temps, résolution native et encodage ; coût par minute (devis ou réel explicitement).
- Essai de panne modèle/réseau, retour brut, session libérée. Mesurer 20 reveals à chaud, p95 local <100 ms cible ; aucune renégociation. La génération peut continuer tant qu'on ne coupe pas le moteur.
Go initial si vrai V2V continu, puis viser >=15 images/s et p95 <300 ms caméra→sortie locale. Si échec, profiler par étape (capture, réseau, encodage/VAE, chunks, inference, décodage, compositing), réduire résolution/modèle ou comparer V4 ; documenter sans masquer l'échec.

## E2 — Cohérence et revisites
Comparer A1 à A2 et, si échec, A3. Rotations à 90/180/360°, marche, retour après 5/15/30 s hors champ, trois revisites et occultations. À la réapparition : même identité (couleur, forme, toit, enseigne) et position plausible, pas simplement même style. Deux annotateurs si possible, score identité N/N et accord ; évaluer à poses comparables, pas pixel à pixel lors d'un mouvement. Consigner faux rappels, dérive, changements de géométrie. Flicker : erreur après compensation par flow sur régions visibles non occultées ; LPIPS/DINOv2 sur crops alignés comme métriques auxiliaires (pas substituts au jugement). Contrôler identité/personnes, cohérence routes/arbres et artefacts.
Proposition de seuil initial à discuter : >=80 % d'objets reconnaissables à chaque retour, aucune rupture majeure de géométrie sur 3 revisites ; non mesuré, révisable avant évaluation. Ne pas privilégier la qualité d'un screenshot.

## E3 — Visio / mobile
OBS Virtual Camera, appel réel avec participant consentant, flux continu et audio de l'appel indépendant. 20 reveals dans le même appel. Mesurer délai distant en plus du local, marche et rotation d'au moins 15 s, gels, reconnexions et qualité. Puis caméra smartphone→GPU→visio, avec LAN et réseau dégradé (jitter, coupure, perte) ; une caméra PC ne valide pas le mobile. Ne promettre aucune injection dans app tierce avant test de compatibilité. Vérifier avertissement/consentement, arrêt caméra et données non conservées.

## E4 — Ablation perception et mémoire (seulement après échec E2)
Même modèle et même source : sans guide ; depth/mask/flow un à un ; référence seule ; combinaison ; mémoire keyframes avec/sans pose ; éventuellement carte dense. Mesurer gain en revisite et conservation des personnes, taux fausses relocalisations, overhead p95/VRAM, croissance mémoire, stabilité longue. Stop si pas de gain reproductible ou si réactivité inutilisable. Comparer à A4 géométrie déterministe si utile. Un modèle mémoire world-only doit passer un contrôle de conditionnement caméra avant intégration.

## E5 — Durée et robustesse
Session 5 min puis 15 min à coût autorisé, cadence soutenue, dérive, fuite mémoire/VRAM, file d'attente et retours répétés. Réinitialiser la mémoire entre sessions. Tester modèle indisponible, permission refusée, page cachée, réseau lent, téléphone en veille, arrêt utilisateur, reprise, confidentialité et coût. Aucun stockage de média sans consentement explicite. Révélation brute indépendante du modèle.

## Fiche de résultat
```text
ID / date / commit / scénario / statut (non exécuté, mock, réel, bloqué)
source / modèle + commit + poids + licence / appareil GPU VRAM OS / resolution / seeds / réseau
durée / FPS entrée / FPS générées / p95 intervalle / frames répétées / gels / drops
p50 p95 p99 caméra→sortie / reveal N=20 p95 local et délai distant / début flux
revisites 5/15/30s N/N + 3 boucles / stabilité spatiale / flicker / personnes préservées
VRAM pic / RAM / coût/min / température / croissance mémoire
sortie réelle ou passthrough / observations / preuve autorisée (locale ou anonymisée)
verdict stop/go/bloqué / défauts / prochaine action
```

## Vérification technique du 26 décembre 2026

[Parité sur entrées synthétiques](../PROJECT_TOOLKIT.md). Ce test de maintenance ne constitue pas un essai E0–E4.
