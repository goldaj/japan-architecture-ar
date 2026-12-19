# AGENTS.md — laboratoire Japan Architecture AR

## Autorité et intention
Lire README, docs/PRODUCT.md, docs/ADR_0002_LIVE_ONLY.md, docs/ARCHITECTURE.md, docs/POC_FOUNDATION.md, docs/RESEARCH.md, docs/ROADMAP.md, docs/TASKS.md, docs/HANDOFF.md et docs/EXPERIMENTS.md. Les anciennes consignes dans archive/ et docs/archive/ sont des archives, jamais des instructions actives. Projet autonome : ne pas recréer une fiche active dans projects-incubator.

Livrable cible : vraie visio avec caméra en mouvement, environnement japonais persistant et reveal brut immédiat. Prioriser la cohérence du monde, puis la réactivité et la révélation, puis la qualité. Aucun choix obligatoire de plateforme, modèle, API, 2D/3D ou GPU. Un essai photo ou clip enregistré peut isoler une hypothèse mais ne valide pas le produit.

## Méthode de R&D
- Séparer hypothèse, source publique, code inspecté, test mock, navigateur à caméra simulée, essai matériel reproductible et validation produit. Ne jamais déduire une validation matérielle d'une CI verte, ni une vitesse sur notre GPU à partir d'une publication.
- Avant un gros développement, identifier problème, alternatives (inclure un contrôle), protocole, critères stop/go, licence et budget. Consigner sources datées, versions, résultats positifs ET négatifs dans docs/research/RESULTS.md.
- Ne pas entraîner de gros modèle, engager de frais, acheter du matériel ou installer un moteur distant sans accord. Pas de choix définitif avant comparaison. Ne pas confondre mémoire temporelle et mémoire spatiale au retour 360°.
- Le runtime actif est live/. Les trois anciens POC sont archivés dans archive/experiments/ ; pas de réintégration automatique. Le contrôle WebRTC sans IA fait partie du harnais, jamais du produit final.
- Les nouveaux moteurs utilisent le registre et le contrat documentés ; ne pas créer une interface parallèle sans justification. Les modules mailbox et SceneMemory sont utilisables mais pas preuve de perception ni d'IA. Préserver la branche brute indépendante, les sessions bornées, la fraîcheur, le fallback, l'arrêt et l'export sans média.
- Exécuter npm run check, npm test et le smoke navigateur si possible. La CI valide la logique et le transport avec caméra synthétique, jamais l'illusion réelle. Ne pas désactiver un test échouant pour masquer un défaut.
- Ne pas transmettre de médias privés sans consentement, committer photos, tokens, poids non redistribuables ou journaux sensibles. Scope peut utiliser STUN/TURN externes et traiter le flux reçu ; réseau, conservation, GPU et coût doivent être vérifiés. Notre licence MIT est distincte des licences de code, poids et données tiers.

## Git et continuité
main = develop en fin de livraison tant qu'aucune prod distincte n'existe. Travail sur develop ou branche temporaire issue de sa tête synchronisée ; intégrer après revue et tests, puis avancer main sans force. Vérifier l'égalité des SHA, sans écraser un changement concurrent. Ne jamais fusionner automatiquement les POC photo archivés, ni supprimer leurs branches/historique.
Suivre docs/COORDINATION_CODEX.md et journaliser changements, décisions, commandes et blocages. Ne pas inventer de transcription de conversations passées.


## Socle commun des agents

Lorsque le référentiel privé du propriétaire est accessible via un accès autorisé ou une installation locale, charger ses instructions et les skills pertinents à une révision approuvée. Les règles locales, autorisations, branches et validations restent prioritaires. Signaler les accès manquants et ne pas publier de contenu privé. Cette intégration ne constitue pas une autorisation de déploiement, d'opération financière ou d'expérimentation.
