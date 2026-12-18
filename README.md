# Plateforme Timetable

**Démarche adoptée**
Les éléments à unifier sont les composants dont le scss se trouve dans main.scss. Je me base sur les classes composants de ce fichier pour voir comment centraliser les composants

1 - Initialisation du projet et du storybook </br>
2 - Instauré les design tokens et supprimer le css mort du main.scss </br>
3 - Création des composants de base et suppression dans le scss. </br>
4 - Création des composants pour remplacer les tableaux, cartes, jauge de progrès pour les cours etc... </br>
5 - Création des composants layout pour l'authentification, de l'application en général, header etc... </br>
6 - Création des derniers composants emploi du temps et fixs de layout pour qu'il n'y ai plus aucun label "classname" dans les fichiers. Tous les éléments du main.scss sont traités </br>
7 - Brancher les appels back au front </br>
8 - Test playwright e2e </br>

Le refresh token et le CRUD utilisateur ne sont pas présents.