# Expérience A0 archivée — suivi local et calque écran

Ce code n'est pas le premier POC produit. Il n'effectue ni génération IA, ni segmentation architecturale, ni localisation 3D. Le patch de l'image ne constitue pas un ancrage spatial.

Pour reproduction historique seulement, depuis ce répertoire :
```sh
node --test tests/*.test.cjs
python -m http.server 8000
```
Ouvrir http://localhost:8000/web/ et autoriser la caméra. Arrêter le serveur avant d'utiliser Scope sur le même port. Les tests sont synthétiques/simulés ; les appareils n'ont pas été validés. [Ancien protocole](CAMERA_BASELINE.original.md). Les mesures par callbacks vidéo corrigées avant archivage ne démontrent ni FPS capteur, ni latence de bout en bout.
