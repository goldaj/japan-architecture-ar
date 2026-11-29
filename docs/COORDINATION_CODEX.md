# Coordination des agents — version active 2026-11-29

- Le dépôt autonome est un laboratoire R&D. Les sources d'autorité sont AGENTS.md, PRODUCT.md et ADR-0002, puis le backlog et les protocoles. Les anciennes consignes de Lens Studio/photo dans [archive](archive/README.md) sont historiques.
- main et develop doivent pointer au même SHA après chaque livraison de recherche, car il n'y a pas de production séparée. Créer une branche temporaire si expérimentation disruptive ; revue, tests, intégration normale et synchronisation sans force. Ne pas écraser le travail concurrent. Comparer les refs avant action.
- Décrire chaque modification, hypothèse, limite, preuve et prochaine étape dans docs/research/RESULTS.md ou le journal de contexte selon sa nature. Rédiger des ADR avant tout changement stratégique.
- Le runtime actif est live/ ; les POC photo et suivi 2D sont archivés dans archive/experiments/. Les branches historiques restent inchangées sans merge ; ne pas réactiver les anciennes dépendances, ni committer de données privées ou de poids.
- Les documents de passation datés sont des instantanés ; vérifier les commits actuels, versions des moteurs, issues et résultats CI.
