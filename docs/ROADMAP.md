# Roadmap R&D à portes de validation

Aucun jalon commercial. Les phases peuvent être parallélisées si cela réduit l'incertitude, mais elles ne sont pas validées sans preuve. Autorité produit : ADR-0002.

| Phase | Sortie vérifiable | État au 2026-11-29 |
|---|---|---|
| R0 / P0 | Cadrage cohérent, revue de candidats, registre, protocoles, archives | Cette passe documentaire |
| R1 / P0 | E0 contrôles locaux + validation compatibilité API / licences / matériel / budget | Code A/B présent, réel à faire |
| R2 / P0 | E1 véritable V2V caméra et mesures ; comparer V1/V4 selon ressources | Bloqué par absence de moteur et de mesures attestés |
| R3 / P0 | E2 persistance 360° et revisites multiples, comparateur | Non démarré |
| R4 / P1 | E4 guides et mémoire spatiale si R3 échoue ; ablations | Conditionnel |
| R5 / P1 | E3 OBS/visio réelle avec reveal, puis caméra mobile | Non démarré |
| R6 / P1 | E5 endurance, robustesse et coût ; choisir architecture si preuves suffisantes | Non démarré |
| R7 / P2 | Qualité/style, industrialisation et distribution après faisabilité | Non démarré |

Ne pas entraîner un modèle ou coder SLAM dense en aveugle. Une carte légère, des assets persistants ou une technologie de world model restent en concurrence, pas des promesses. Si les GPU accessibles n'atteignent pas la réactivité nécessaire, documenter la limite, conserver la recherche et réévaluer lorsque matériel/modèles changent.
