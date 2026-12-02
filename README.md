# Sweetoria — site vitrine

Site statique HTML/CSS/JavaScript sans dépendance d’exécution. Ouvrir `index.html` ou servir avec `python3 -m http.server 8000`. Les photos et le catalogue optimisé sont inclus dans `assets/`.

## Vérification
`node --check app.js` puis `python test_site.py` (Playwright Python et Chromium installés). Le test utilise un chargement en mémoire, car l'environnement de vérification interdit les navigations HTTP. Il adapte uniquement la résolution des URL d'images, et vérifie aussi la présence des fichiers. Les tests de production HTTP, Lighthouse, Firefox et WebKit restent à faire après déploiement.

## Contenu
Les références, formats et arguments viennent du catalogue et des visuels remis par Sweetoria. Passion et Vanille Bourbon : disponibilité et formats à confirmer. Les références sans packshot indépendant utilisent un extrait identifié du visuel de gamme. Les tarifs sont communiqués sur demande. Aucun paiement, formulaire ou mini-jeu.
