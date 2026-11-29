# AGENTS.md — laboratoire Japan Architecture AR

## Autorité et intention
Lire dans cet ordre : README, docs/PRODUCT.md, docs/ADR_0002_LIVE_ONLY.md, docs/RESEARCH.md, docs/ROADMAP.md, docs/TASKS.md, docs/HANDOFF.md, docs/EXPERIMENTS.md. Le cadrage d'origine et les archives servent à l'historique, pas à réactiver des décisions remplacées. Projet autonome : ne pas recréer une fiche active dans projects-incubator.

Le livrable cible est une vraie visio avec caméra en mouvement, environnement japonais persistant et reveal brut immédiat. Prioriser la cohérence du monde, puis la réactivité et la révélation, puis la qualité. Aucun choix obligatoire de plateforme, modèle, API, 2D/3D ou GPU. Un essai photo ou clip enregistré peut isoler une hypothèse mais ne valide pas le produit.

## Méthode de R&D
- Séparer hypothèse, source publique, code inspecté, test simulé, essai matériel reproductible et validation produit. Ne jamais déduire une validation matérielle d'une CI verte, ni une vitesse sur notre GPU à partir d'une publication.
- Avant un gros développement, identifier le problème, les alternatives (inclure un contrôle), le protocole, les critères stop/go, la licence et le budget. Documenter les sources datées et versions, puis les résultats positifs ET négatifs dans docs/research/RESULTS.md.
- Ne pas entraîner de gros modèle, engager de frais, acheter du matériel ou installer un moteur distant sans accord. Pas de choix définitif avant comparaison. Ne pas confondre mémoire temporelle et mémoire spatiale au retour 360°.
- Conserver A (web/ et tests/) et B (live/) séparément. Tout nouveau spike doit avoir un objectif mesurable, une exécution reproductible, tests adaptés et limitations. La CI valide la logique, jamais l'illusion visuelle.
- Ne pas transmettre de médias privés sans consentement, ne pas committer photos, tokens, poids non redistribuables ou journaux sensibles. Le serveur Scope peut traiter la vidéo reçue ; le transport réseau et la conservation par ce moteur doivent être vérifiés. Garder la licence du projet distincte des licences de code, poids et données tiers.

## Git et continuité
main = develop aux points de livraison de la R&D tant qu'aucune production distincte n'existe. Travail sur develop ou branche temporaire issue de sa tête synchronisée ; intégrer après revue et tests, puis avancer main sans force. Vérifier l'égalité des SHA à la fin, sans écraser un changement concurrent. Ne jamais fusionner automatiquement les POC photo archivés. Ne pas supprimer leurs branches ou l'historique.
Suivre docs/COORDINATION_CODEX.md et journaliser changements, décisions, commandes et blocages. Ne pas inventer de transcription de conversations passées.
