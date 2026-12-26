# Rejouer les mesures de suivi et de présentation hors ligne

Base de comparaison sur `develop` au commit `72911a6d2646eb41f3e2df930d75a27d25d3b638`. Le 26 décembre 2026, capacité `ar-local-patch-tracking`, `presentation-telemetry` vérifiée sur Agent Toolkit 0.11.1 au commit `523e0e49f1f8b31658f267d4bbf9733318e4a02c`. Contrôle local facultatif avec Git et un clone privé autorisé. Aucun accès privé requis dans la CI publique.

## Reproduire depuis la racine

```powershell
$env:AGENT_TOOLKIT_DIR = 'D:\chemin\agent-toolkit'
npm run check
npm test
npm run test:archive
npm run doctor
npm run test:browser
node --test infra/check-toolkit.mjs
```

Node 22+ et Git. Le catalogue est lu au commit fixé. Les modules sur disque doivent correspondre à cette révision, hors CRLF. Le contrôle utilise deux images numériques synthétiques en mémoire et des timestamps déterministes. Trois estimations du déplacement local, un résumé et un relevé de télémétrie concordent. Les archives restent hors du runtime. Comparaison exacte des objets, y compris les compteurs WebRTC simulés. Le code de suivi de 2026 est lu depuis l’archive uniquement pour ce test.

Windows, Node 24.22.3. Syntaxe de 17 puis 18 modules, 13 tests live, 10 de l’archive et 2 comparaisons. Diagnostic sans sonde distante. Le smoke historique sous Playwright 1.57.0 et Chromium local a testé la caméra simulée, la boucle WebRTC, la révélation, les compteurs, le repli sans Scope et l’arrêt. Aucune caméra réelle, donnée privée, exécution de modèle ou mesure de latence matérielle. Aucun franchissement des jalons de R&D. Pour revenir aux témoins, omettre la dernière commande.

## Maintenance

Le profil reste dans ce dépôt. Aucun changement de l’outil générique. Conserver les deux commandes, vérifier le catalogue, les tests et les écarts avant un changement de SHA. Aucune synchronisation automatique. La réversion de la PR retire uniquement le contrôle optionnel et sa documentation.
