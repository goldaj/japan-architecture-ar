# Passation active (2026-11-29)

Projet exploratoire, aucun produit livré. Commencer par README, PRODUCT, ADR-0002, RESEARCH, ROADMAP, TASKS et EXPERIMENTS. Les anciens guides de photo et de Lens Studio sont archivés et ne commandent pas les travaux.

## Code et reproduction
- A : `python -m http.server 8000` puis http://localhost:8000/web/ ; caméra et overlay seulement. Stopper le serveur avant Scope. `node --test tests/*.test.cjs`.
- B : `npm --prefix live run check`, `npm --prefix live test`, `npm --prefix live start` (Node 22), http://127.0.0.1:8766/. Scope compatible à installer séparément, port 8000 local, pipeline **V2V** chargé. Vérifier d'abord sortie dans son UI officielle et contrat de signalisation de la version épinglée. Le client ne possède aucun modèle.
- Lancer E0, puis E1, puis E2. Comparer SANA-Streaming si accès compatible ; vérifier licences/VRAM/budget avant installation. Si E2 échoue, tester l'hypothèse de cache spatial minimal, puis comparer perception/SLAM. Ne pas confondre promesse de FPS, test mock, caméra réelle et vrai appel.
- Pas de vrai Scope, GPU, caméra, téléphone ou OBS testé durant la revue documentaire. Ne pas engager de dépenses. Enregistrer toute mesure/échec dans research/RESULTS.md.

## Collaboration
Voir COORDINATION_CODEX.md et archives. main/develop doivent rester identiques en fin de livraison tant qu'aucune prod n'existe ; ne pas fusionner les anciennes branches photo. Le dépôt contient les décisions résumées, pas une transcription intégrale de ChatGPT.
