# Passation active (2026-11-29)

Projet exploratoire, aucun produit livré. Commencer par README, PRODUCT, ADR-0002, ARCHITECTURE, POC_FOUNDATION, RESEARCH, ROADMAP, TASKS et EXPERIMENTS. Les anciens POC photo et le banc 2D sont dans archive/experiments/ ; ne pas les réintroduire au runtime.

## Reproduire le socle
Node 22+, depuis racine : npm run doctor, npm run check, npm test, npm start ; http://127.0.0.1:8766/. Ouvrir caméra, choisir le contrôle WebRTC local, connecter, afficher sortie, révéler brut, exporter JSON et arrêter. Aucun GPU ni API nécessaire. Voir infra/README.md pour le smoke navigateur à caméra synthétique, les ports configurables, la sécurité et le diagnostic Scope.
- Lancer E0 sur appareils physiques. La CI ne remplace pas ces tests. Le contrôle ne transforme pas le décor.
- Scope : installation et modèles séparés, vérifier licence/version/matériel, charger pipeline **V2V** dans son UI officielle et tester d'abord celle-ci ; puis connecter via sélecteur de moteur. `npm run doctor -- --probe-scope` vérifie uniquement accessibilité des endpoints. Aucun poids livré.
- Comparer SANA-Streaming selon accès et budget. E1 vrai flux et mesures, E2 revisites, E3 visio/mobile. Si E2 échoue, tester perception/mémoire (E4) avec les modules de fondation sans inventer de poses. Ne pas transformer une promesse de FPS, une frame reçue ou une CI en succès produit.
- Pas de vrai Scope, GPU, caméra physique, téléphone ou OBS testé durant ces travaux. Ne pas engager de dépenses. Enregistrer toute mesure et échec dans research/RESULTS.md.

## Collaboration
COORDINATION_CODEX.md, AGENTS.md et archives. main/develop identiques à chaque livraison tant qu'aucune prod n'existe ; ne pas fusionner anciennes branches photo. Le dépôt contient des décisions résumées, pas une transcription intégrale de ChatGPT.

## 26 décembre 2026 — maintenance des contrôles

[Reproduction hors ligne](../PROJECT_TOOLKIT.md) et [journal](CHATGPT_PROJECT_HISTORY.md). Aucun changement de live, de l’archive ou du protocole E0. La recette matérielle reste ouverte.
