---
title: AI Chatting Mail Summarizer
kind: Projet perso · Sur le store Thunderbird · 2025
tags: Thunderbird, JavaScript, Intégration IA, Agent IA
facts:
  Catégorie: Personnel
  Technologies: JavaScript, API WebExtension de Thunderbird, API compatible OpenAI
  Statut: Publié sur Thunderbird Add-ons sous le nom « AI Chatting Mail Summarizer »
links:
  - [GitHub](https://github.com/FuLuTang/tb-ai-summary)
  - [Modules Thunderbird](https://addons.thunderbird.net/thunderbird/addon/ai-chatting-mail-summarizer/)
gallery:
  - ![Panneau du module dans Thunderbird](tb-ai-summary_main.png)
  - ![Page du briefing](tb-ai-summary_briefing.png)
  - ![Page des réglages](tb-ai-summary_setting.png)
summary: Module IA de résumé d'e-mails publié sur le store officiel de Thunderbird : résumé, score d'urgence, traitement en lot et briefing. La version de développement ajoute un assistant ReAct que j'ai écrit.
points:
  - Version publiée : résumés, urgence de 1 à 10, traitement en lot limité en débit, briefing
  - Version de dev : assistant ReAct maison, 3 niveaux de modèles
---

Module IA pour le client mail Thunderbird. Il lit les e-mails avec l'API WebExtension de Thunderbird ; un script en arrière-plan appelle une API de chat compatible OpenAI pour faire les résumés, qui sont gardés en cache en local. L'adresse de l'API et le modèle sont configurables.

![Panneau du module dans Thunderbird](tb-ai-summary_main.png "Dans Thunderbird : le panneau affiche le résumé, les mots-clés, le score d'urgence et les actions à faire pour l'e-mail ouvert")

Développement commencé début décembre 2025, envoyé sur le store environ une semaine plus tard. J'ai beaucoup utilisé des assistants de code IA, avec une documentation pour l'IA tenue à jour dans le dépôt.

## Fonctions de la version publiée

- Résumé, mots-clés et score d'urgence de 1 à 10 (avec la raison) pour chaque e-mail.
- Traitement en lot des e-mails récents, avec limite de débit et pool de requêtes.
- Briefing généré à partir des résumés les plus urgents.
- Interface en chinois, anglais, français et japonais.

![Page du briefing](tb-ai-summary_briefing.png "Page du briefing : les résumés les plus urgents réunis en un seul texte, avec la liste des e-mails sources") ![Page des réglages](tb-ai-summary_setting.png "Page des réglages : adresse de l'API, modèle, limites de débit, taille du cache et seuil d'urgence du briefing")

## Version de développement : assistant ReAct

- Ma propre boucle ReAct, sans framework existant : le modèle « haut » planifie et fait un bilan toutes les 3 étapes, le modèle « moyen » raisonne et répond, le modèle « bas » prépare les paramètres des outils.
- Outils : recherche d'e-mails, étiquettes, fils de discussion. Cette partie est sur la branche principale GitHub, pas encore dans la version du store.
