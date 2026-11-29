# Infrastructure de développement locale

Pré-requis : Node.js >=22, navigateur récent (Chrome/Edge recommandé pour caméra/WebRTC). Aucun package npm, compte externe, poids de modèle ou GPU n'est nécessaire pour le contrôle local.
Depuis la racine :
```sh
npm run doctor
npm run check
npm test
npm start
```
Ouvrir http://127.0.0.1:8766/. Node démarre exclusivement sur 127.0.0.1. Le contrôle local crée deux pairs WebRTC sans STUN/TURN. La caméra est demandée seulement au clic. Le mode Scope est une dépendance séparée à activer explicitement.

## Configuration
| Variable d'environnement | Défaut | Usage |
|---|---:|---|
| JAPAN_AR_PORT | 8766 | Port de l'application locale |
| JAPAN_AR_SCOPE_PORT | 8000 | Port du Scope local |
Les ports doivent être distincts. Aucune option d'exposition publique/URL distante ; un déploiement mobile ou cloud exigera un ADR sécurité, HTTPS, authentification, autorisation réseau, isolation et politique des médias. Pas de Docker/Kubernetes ni de base externe à ce stade : ils ajouteraient des services non requis et compliqueraient l'accès caméra/GPU.

Sur Windows PowerShell, exemple : `$env:JAPAN_AR_PORT="8877"; npm start`. Sur Linux/macOS : `JAPAN_AR_PORT=8877 npm start`.
`GET /healthz` indique la disponibilité du serveur **local**, jamais celle d'un modèle. `npm run doctor -- --probe-scope` sonde les routes de santé et statut documentées de Scope sans chargement ni inférence ; un HTTP 200 ne valide pas un pipeline V2V. Le diagnostic Nvidia est optionnel, sans téléchargement. Pas de secret dans Git.

## Tests navigateur
```sh
python -m pip install -r infra/requirements-browser.txt
python -m playwright install chromium
npm run test:browser
```
Le smoke test démarre un serveur sur un port local libre, utilise Chromium avec une caméra synthétique, teste le vrai transport WebRTC local, le retour brut, l'export et l'arrêt. Il ne valide ni matériel réel, ni Scope, ni IA. Linux CI : runner Ubuntu 24.04 épinglé pour compatibilité Playwright, Chromium installé dans un job dédié. Si Chromium système déjà installé, définir PLAYWRIGHT_CHROMIUM_EXECUTABLE au chemin de l'exécutable pour éviter un téléchargement local.

## Intégration future
Adaptateur moteur via live/core/engines.mjs ; contrat et points d'extension dans docs/ARCHITECTURE.md et docs/POC_FOUNDATION.md. Avant tout GPU externe : épingler versions et licences, confirmer budget, droits et traitement des médias. Les scripts ne téléchargent pas de modèle, n'envoient pas de flux spontanément et ne lancent pas de service distant.
