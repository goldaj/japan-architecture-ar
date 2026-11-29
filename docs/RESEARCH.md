# Programme de recherche — 2026-11-29

## Question scientifique
Peut-on éditer une rue filmée en direct de façon crédible, tout en conservant un monde japonais reconnaissable après mouvement, occultation et revisite, dans un budget de latence de visio ? L'IA n'est pas un but en soi ; le résultat et sa persistance priment. Le socle actif est un harnais vidéo modulaire et un adaptateur Scope non validé. Les trois POC écartés sont archivés. Le contrôle WebRTC sans IA fournit une référence de transport, pas une preuve de faisabilité.

## Étude documentaire réalisée
Revue ciblée de publications 2021–2026 (ICLR, CVPR, ICML, prépublications arXiv) et de documentation primaire des projets/SDK. Dernière recherche : 2026-11-29. Aucune installation, inférence, location GPU ou mesure réelle n'a été effectuée pendant cette passe. Les chiffres ci-dessous et dans les fiches sont ceux rapportés par leurs auteurs, pas des benchmarks comparables ou locaux. Les licences et versions mouvantes doivent être épinglées avant exécution.

- [Moteurs vidéo et transport](RESEARCH_LIVE.md) : voies directement V2V, contrôle structural, pièges de débit et latence.
- [Perception, pose et mémoire spatiale](research/SPATIAL_MEMORY.md) : segmentation, profondeur, SLAM, mémoire adressable, représentation persistante et cas de revisite.
- [Registre comparatif](research/TECHNOLOGY_REGISTER.md) : candidats, maturité des preuves, priorités et contraintes.
- [Protocoles](EXPERIMENTS.md) et [journal des résultats](research/RESULTS.md).

## Hypothèses concurrentes
A0 : overlay fixe / corrélation locale, ancien contrôle faible archivé ; ne peut résoudre le produit. B0 : contrôle WebRTC local actif, sans transformation, pour isoler coût et fonctionnement du transport.
A1 : V2V causal sans carte explicite ; étudier si la mémoire temporelle du moteur suffit.
A2 : V2V causal + guides profondeur/masks/flow + références ; comparer sur même scène et même moteur.
A3 : V2V + mémoire explicite de scène indexée par pose et relocalisation ; nécessaire seulement si elle apporte un bénéfice démontré au retour.
A4 : géométrie/AR avec actifs 3D persistants et rendu déterministe ; peut être un contrôle spatial et protéger les régions, mais couverture et réalisme sont ouverts.
A5 : monde génératif 3D/4D ou world model à mémoire intrinsèque ; voie de recherche à part, pas automatiquement conditionnée par un flux réel.

On ne déduit pas la 3D du seul besoin de persistance. Une mémoire de références liée à des poses pourrait suffire ; une reconstruction dense peut être trop coûteuse ou inutile. Inversement, un générateur très fluide peut être spatialement incohérent.

## Règles de comparaison
Comparer au moins deux modèles/pipelines V2V accessibles, mêmes sources, prompts, dimensions, matériel et cadence ; répéter avec seeds documentées. Ne sélectionner qu'après E1 et E2. Mesurer séparément la conservation de personnes, la stabilité visuelle et spatiale, la latence bout en bout, le coût et la complexité. Un candidat incompatible avec source caméra causale, trop coûteux, non licenciable ou impossible à reproduire est marqué bloqué/écarté avec raison, non supprimé du registre. Les cibles sont révisables sur données, jamais pour maquiller un échec.

## Politique de veille
A chaque reprise de recherche : dater la recherche, vérifier releases/poids/licences, noter les nouveaux candidats dans le registre sans effacer les anciens résultats. Ne pas confondre repo public avec modèle exploitable. Les annonces promettant du code futur restent en veille. Refaire la comparaison si un progrès modifie les hypothèses ; pas d'automatisation planifiée créée ici.
