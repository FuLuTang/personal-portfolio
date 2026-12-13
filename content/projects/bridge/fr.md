---
title: Assistant d'Enchères au Bridge
kind: Scolaire · Équipe de 9
tags: Agents LLM, Orchestration multi-agent, Évaluation, Vue 3
facts:
  Catégorie: Scolaire (équipe de 9, Scrum)
  Rôle: Responsable des agents IA d'enchères · principal développeur front-end
  Technologies: Python, FastAPI, Vue 3, Vite, SSE
  Code source: Hébergé sur le GitLab de l'université (non public)
plate: Captures non publiées
summary: J'ai transformé les enchères IA en système multi-agent (4 agents, un par joueur, et un orchestrateur), avec un protocole d'évaluation reproductible pour mesurer et optimiser. Je suis aussi le principal développeur du front-end.
points:
  - 4 agents (un par joueur) et un orchestrateur, isolation de l'information testée
  - Évaluation reproductible : donnes tirées avec une graine fixe, comparées au résultat optimal
  - Première optimisation : étapes du modèle par enchère 2,05 → 1,13, tokens en entrée −55 %
---

Projet de SAÉ en équipe de 9 étudiants, en sprints Scrum. L'application aide les joueurs de bridge à saisir une donne et à analyser les enchères.

## Agents IA d'enchères (ma partie)

- **Architecture** : ma propre boucle d'agent et mon registre d'outils, compatibles avec les API OpenAI et Anthropic. Les 4 agents, un par joueur, sont pilotés par un orchestrateur.
- **Isolation de l'information** : seul l'orchestrateur voit les quatre mains. Chaque agent reçoit uniquement sa main, les enchères publiques et la situation. Un test le vérifie : si on change les mains des trois autres joueurs, la requête envoyée au modèle doit rester identique à l'octet près.
- **Solution de secours** : une enchère illégale est renvoyée au modèle avec la raison, 2 fois au maximum ; sinon, le moteur de règles joue ce tour.
- **Front-end** : affichage en direct (SSE) du raisonnement et des appels d'outils de chaque agent.
- La même base d'agent sert aussi à l'assistant de discussion et à l'import d'une donne depuis une photo.

## Mesure et optimisation

- **Script d'évaluation** : donnes tirées avec une graine fixe, calcul local du résultat optimal à cartes ouvertes (analyse double mort), et qualité des enchères mesurée par l'écart en IMP avec ce résultat. Il enregistre aussi les étapes du modèle, les tokens, le cache, les appels d'outils et le temps. Les résultats peuvent être recalculés sans rappeler le modèle.
- **Chaque optimisation est comparée avant/après sur les mêmes donnes et documentée**, y compris les essais sans effet que j'ai annulés.
- **Optimisation 1** : mettre une analyse déjà calculée dans le prompt. Sur les mêmes 5 donnes, étapes du modèle par enchère 2,05 → 1,13, tokens en entrée 14 902 → 6 715 (−55 %). En contrepartie, le taux de cache a baissé : les tokens hors cache ont augmenté d'environ 10 %.
- **Optimisation 2** : un outil pour « tester une enchère » a rendu le tout plus lent (59 % du temps) ; je l'ai retiré à l'optimisation 3.
- **Comparaison finale** (15 donnes jouées deux fois) : écart moyen au résultat optimal égal au moteur de règles (5,53 contre 5,47 IMP), mais moins de grosses erreurs (10 IMP ou plus) : 7 sur 30, contre 10 pour le moteur de règles.

## Front-end

- Base front-end créée de zéro en Vue 3 + Vite ; je suis le principal développeur du front-end.
- Saisie carte par carte, la dernière main se complète seule ; format JSON des donnes défini avec le backend, intégration front/back.
