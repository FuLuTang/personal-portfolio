---
title: Assistant d'enchères au bridge
kind: Projet scolaire · 9 personnes · 2026
tags: Agents LLM, Orchestration multi-agent, Évaluation, Vue 3
facts:
  Catégorie: Scolaire (équipe de 9, Scrum)
  Rôle: Responsable des agents IA d'enchères · principal développeur front-end
  Technologies: Python, FastAPI, Vue 3, Vite, SSE
  Code source: Hébergé sur le GitLab de l'université (non public)
gallery:
  - ![Les quatre mains sur la table](bridge_hands.webp)
  - ![Revoir le déroulé : les quatre agents enchérissent](bridge_replay.gif)
  - ![Échelle de score : résultat de l'IA face au meilleur résultat](bridge_echelle.webp)
  - ![Survol d'une enchère : le raisonnement de l'agent](bridge_reasoning.webp)
  - ![L'assistant répond avec des cartes](bridge_chat.webp)
summary: J'ai transformé les enchères IA en système multi-agent (4 agents, un par joueur, et un orchestrateur), avec un protocole d'évaluation reproductible pour mesurer et optimiser. Je suis aussi le principal développeur du front-end.
points:
  - 4 agents (un par joueur) et un orchestrateur, isolation de l'information testée
  - Évaluation reproductible : donnes tirées avec une graine fixe, comparées au résultat optimal
  - Première optimisation : étapes du modèle par enchère 2,05 → 1,13, tokens en entrée −55 %
---

Projet de SAÉ en équipe de 9 étudiants, en sprints Scrum. L'application aide les joueurs de bridge à saisir une donne et à analyser les enchères.

![Les quatre mains sur la table](bridge_hands.webp "La table : les quatre mains avec leurs points et leur forme. Chaque analyse part d'ici.")

## Agents IA d'enchères (ma partie)

- **Architecture** : ma propre boucle d'agent et mon registre d'outils, compatibles avec les API OpenAI et Anthropic. Les 4 agents, un par joueur, sont pilotés par un orchestrateur.
- **Isolation de l'information** : seul l'orchestrateur voit les quatre mains. Chaque agent reçoit uniquement sa main, les enchères publiques et la situation. Un test le vérifie : si on change les mains des trois autres joueurs, la requête envoyée au modèle doit rester identique à l'octet près.
- **Solution de secours** : une enchère illégale est renvoyée au modèle avec la raison, 2 fois au maximum ; sinon, le moteur de règles joue ce tour.

![Revoir le déroulé : les quatre agents enchérissent](bridge_replay.gif "Revoir le déroulé : les quatre agents (des personnages-cartes) enchérissent à tour de rôle ; la bulle montre le raisonnement du modèle pendant qu'il réfléchit.")

## Mesure et optimisation

- **Script d'évaluation** : donnes tirées avec une graine fixe, calcul local du résultat optimal à cartes ouvertes (analyse double mort), et qualité des enchères mesurée par l'écart en IMP avec ce résultat. Il enregistre aussi les étapes du modèle, les tokens, le cache, les appels d'outils et le temps. Les résultats peuvent être recalculés sans rappeler le modèle.
- **Chaque optimisation est comparée avant/après sur les mêmes donnes et documentée**, y compris les essais sans effet que j'ai annulés.
- **Optimisation 1** : mettre une analyse déjà calculée dans le prompt. Sur les mêmes 5 donnes, étapes du modèle par enchère 2,05 → 1,13, tokens en entrée 14 902 → 6 715 (−55 %). En contrepartie, le taux de cache a baissé : les tokens hors cache ont augmenté d'environ 10 %.
- **Optimisation 2** : un outil pour « tester une enchère » a rendu le tout plus lent (59 % du temps) ; je l'ai retiré à l'optimisation 3.
- **Comparaison finale** (15 donnes jouées deux fois) : écart moyen au résultat optimal égal au moteur de règles (5,53 contre 5,47 IMP), mais moins de grosses erreurs (10 IMP ou plus) : 7 sur 30, contre 10 pour le moteur de règles.

![Échelle de score : résultat de l'IA face au meilleur résultat](bridge_echelle.webp "Chaque donne est comparée au meilleur résultat possible (analyse double mort). Ici l'IA s'arrête à 6♣ alors que 7SA était possible : 830 points, environ 13 IMP, perdus.")

## Rendre visible la réflexion de l'IA

- La fenêtre d'analyse montre les enchères de l'IA dans une grille, comme la maquette du product owner ; en survolant une enchère, on voit son raisonnement.

![Survol d'une enchère : le raisonnement de l'agent](bridge_reasoning.webp "En survolant une enchère, on voit pourquoi l'agent l'a choisie, selon le SEF 2024, avec la main qu'il avait.")

- Le déroulé rejoue les enchères avec quatre personnages-cartes et leurs bulles de pensée : on voit chaque agent réfléchir à son tour.
- Un assistant de dialogue, construit sur la même base d'agent, répond aux questions sur la donne avec des cartes plutôt qu'un long texte.

![L'assistant répond avec des cartes](bridge_chat.webp "L'assistant lit la donne et le tableau double mort avec des outils, et répond avec des cartes : les quatre mains et le tableau DDA.")
