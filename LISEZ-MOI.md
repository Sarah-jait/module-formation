# Plateforme de formation Pando2 - Pack crèches & petites écoles

## Contenu du dossier
- index.html : page d'aperçu (ouvrir dans un navigateur pour tester)
- p2f.css : styles (tous isolés sous #p2f, aucun impact sur le reste du site)
- p2f.js : contenu (modules, étapes, FAQ) + fonctionnement
- images/ et videos/ : visuels et 11 vidéos MP4 de l application (organisme Démo Pando2), avec zooms, clics, légendes et floutage des utilisateurs

## Intégration Webflow
1. Héberger p2f.css, p2f.js, images/ et videos/ sur un hébergement de fichiers
   (ex. dépôt GitHub + jsDelivr, ou tout CDN). Les Assets Webflow sont prévus pour les images et documents :
   ils ne servent pas à héberger un fichier .js ni des vidéos MP4 classiques.
2. Page Webflow > Page settings > Custom code
   - Inside <head> :  <link rel="stylesheet" href="https://VOTRE-CDN/p2f.css">
   - Before </body> : <script>window.P2F_BASE="https://VOTRE-CDN/";</script>
                      <script src="https://VOTRE-CDN/p2f.js"></script>
3. Sur la page, ajouter un élément "Code Embed" contenant uniquement :  <div id="p2f"></div>
   Le placer dans une section pleine largeur, sans marge.
4. Publier, puis tester les deux packs et la navigation.

Pourquoi des fichiers externes : Webflow limite la taille du code collé dans un Embed ou dans les réglages de page.
Avec cette méthode, la page Webflow ne contient que quelques lignes, quelle que soit la taille du contenu.

## Modifier le contenu
Tout le texte est dans p2f.js (objets MODULES, CHECK et FAQ).
Une étape avec pack:'A' ne s'affiche que pour le capteur volant, pack:'B' que pour un capteur par salle.

## Progression
Le pack choisi, les étapes terminées, les notes et la checklist sont enregistrés dans le navigateur
de l'utilisateur (localStorage). Aucun compte, aucune donnée envoyée.
