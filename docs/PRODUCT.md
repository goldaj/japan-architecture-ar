# Vision produit et contrat de réussite

**Phase : R&D exploratoire**, pas de MVP fonctionnel ni de technologie cible sélectionnée. Autorité : [ADR-0002](ADR_0002_LIVE_ONLY.md), [intention d'origine](PROJECT_INTENT_FROM_INCUBATOR.md).

## Usage
Pendant un appel vidéo consenti, transformer le décor filmé (bâtiments, chaussée, végétation, ciel, lumière) en environnement japonais crédible, en préservant les personnes et le mouvement caméra. Marcher, effectuer des rotations et revenir sur les mêmes éléments : leurs identités et relations spatiales demeurent cohérentes. Révéler puis réactiver l'effet dans le même appel, sans reconnexion ni gel volontaire.

Le monde fictif peut différer du réel, jusque dans la forme des bâtiments. Il ne doit pas dériver arbitrairement à chaque frame ni changer le mouvement réel. Il faut distinguer cohérence entre images adjacentes, persistance après occultation et retour au même lieu.

## Priorités
1. Persistance du décor et de ses objets au fil des mouvements et revisites.
2. Fluidité et latence compatibles avec une conversation et des mouvements naturels.
3. Bascule brute locale immédiate, sans dépendance au modèle ; comportement sûr si le flux tombe.
4. Qualité visuelle photoréaliste, diversité architecturale japonaise documentée (par ex. résidentiel contemporain, machiya), sans stéréotypes.
5. Exactitude de la géométrie d'origine si utile, pas un impératif.

Cibles de recherche initiales héritées de l'ADR : >=15 images générées/s, p95 caméra→sortie locale <300 ms, p95 révélation locale <100 ms. Ce sont des objectifs à tester, pas des résultats ni une promesse. Les coûts, la résolution cible, le moteur, le matériel et le logiciel de visio restent ouverts.

## Périmètre
Une expérience PC peut constituer le premier jalon live ; le cas mobile en déplacement reste indispensable. Aucun produit photo standalone, Lens Snapchat imposée, vidéo pré-générée ou décor 2D ne remplace la visio. Des clips et géométries simples peuvent servir de contrôles reproductibles. Ne pas ajouter de géolocalisation obligatoire, persistance multi-utilisateur ou réseau social.
