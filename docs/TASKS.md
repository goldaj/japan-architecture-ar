# Backlog R&D (actif) — 2026-11-29

Priorités P0 : blocage scientifique immédiat ; P1 : conditionnel/prochaine démonstration ; P2 : veille/optimisation. Un ticket « documenté » n'est pas un résultat réel.

| ID | Prio | Travail et critères d'acceptation | État/dépendance |
|---|---|---|---|
| RD-001 | P0 | Cadrage, statut du socle actif, archives et registre ; retirer contradiction photo/Lens | Documenté |
| RD-002 | P0 | E0 : tests Node + essai navigateur sur PC et téléphone, mesure réelle, arrêt caméra | Socle actif ; essai appareil à faire ([#13](https://github.com/goldaj/japan-architecture-ar/issues/13)) |
| RD-003 | P0 | Vérifier matériel disponible, licence code/poids, version Scope et API ; devis avant coût | À faire, aucun achat ([#13](https://github.com/goldaj/japan-architecture-ar/issues/13)) |
| RD-004 | P0 | E1 UI officielle Scope V2V, puis client B ; vrai flux transformé et rapport chiffré | [#9](https://github.com/goldaj/japan-architecture-ar/issues/9) |
| RD-005 | P0 | Reproduire SANA-Streaming V2V causal ; vérifier BF16 vs quantification, webcam, délai chunk/VRAM | À faire selon accès GPU ([#14](https://github.com/goldaj/japan-architecture-ar/issues/14)) |
| RD-006 | P0 | E2 sur V1/V4 disponibles : 360°, revisites multiples, objets, flicker, personnes | [#10](https://github.com/goldaj/japan-architecture-ar/issues/10) ; après flux réel |
| RD-007 | P1 | Comparer StreamV2V, VACE/LiveEdit et backends Scope pertinents ; une ablation à la fois | Après RD-004/006 |
| RD-008 | P1 | Si mémoire temporelle insuffisante : cache keyframes borné + relocalisation, mesure E4 | Conditionnel |
| RD-009 | P1 | Perception : contrôles pose/profondeur/masques vs guide absent ; licence et gain réel | Conditionnel, fusion logique de #4 |
| RD-010 | P1 | E3 : OBS PC + vrai appel, 20 reveals et délai distant | [#11](https://github.com/goldaj/japan-architecture-ar/issues/11) |
| RD-011 | P1 | Source téléphone en mouvement + transport ; vérifier application de visio cible | #11, après RD-010 |
| RD-012 | P1 | E5 : 5/15 min, mémoire bornée, pannes, coût, confidentialité ; décision stop/go | Après E1 |
| RD-013 | P2 | Veille WorldPlay/World-T3/WorldTrace/LOCI, world models, LiveVAE, JoyAI ; réévaluation sourcée | Documentaire, pas code prématuré |
| RD-014 | P2 | Contrôle rendu 3D/actifs et styles architecturaux documentés, si besoin démontré | Conditionnel |
| RD-015 | P2 | Choisir architecture et distribution uniquement après preuves | Non démarré |
| RD-016 | P0 | Socle F0 : capture, moteur modulaire, contrôle local, reveal, métriques, infra et tests | Implémenté ; [F0 CI verte](https://github.com/goldaj/japan-architecture-ar/actions/runs/46291071682), E0 physique à faire |
| RD-017 | P1 | Préparer adaptateur réel V2V alternatif après RD-005, avec contrat d'entrée/sortie et latence | Conditionnel |
| RD-018 | P1 | Brancher mailbox et mémoire de pose seulement après preuve de besoin, mesurer E4 | Modules isolés implémentés ; intégration non démarrée |

Tickets historiques #2, #3, #6, #7 : ancien photo/Lens/offline en tant que livrables, archivés (fermés non planifiés). Un clip reproductible reste autorisé par E0–E4. Aucun ticket photo ancien à fusionner pour compléter un jalon. Les tickets #9–11 restent ouverts jusqu'à preuve.
