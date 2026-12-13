---
title: Task Discovery (plugin DeepSeek Harness)
card_title: Task Discovery
kind: Personnel · Open source (MIT)
tags: Agents LLM, Node.js, React, Plugin
facts:
  Catégorie: Personnel, open source (MIT)
  Technologies: Node.js, React, JavaScript
  Tests: 476 tests automatisés
  Statut: Je l'utilise tous les jours
links:
  - [GitHub](https://github.com/FuLuTang/dsh-task-discovery)
gallery:
  - ![Nouvelles suggestions au-dessus de la zone de saisie](suggestions-new-fr.gif)
  - ![Suggestions dans une conversation existante](suggestions-row-fr.gif)
  - ![État calme quand il n'y a rien à faire](suggestions-quiet-fr.gif)
  - ![Panneau des canaux](channels-fr.png)
summary: Un plugin pour une application d'agents : il surveille mes mails, Moodle, GitHub et d'autres canaux, et propose les 3 tâches les plus utiles au-dessus de la zone de saisie.
points:
  - Des scripts sans modèle vérifient chaque canal ; un agent n'est réveillé qu'en cas de changement
  - Sandbox, liste blanche de commandes, budget d'appels par jour ; 476 tests
---

*Save Your Attention.*

Un plugin pour DeepSeek Harness, une application d'agents que j'utilise tous les jours.

## Un plugin proactif

Inspiré d'un avantage de ChatGPT Plus/Pro : les **suggestions personnalisées sur la page d'accueil**.

Le plugin repère tous les canaux de DSH et de ma machine dont il peut tirer des informations, les lit (en lecture seule) et reste à l'affût, pour trouver le travail que je n'ai pas encore remarqué.

## À quoi ça ressemble

![Suggestions au-dessus de la zone de saisie](suggestions-new-fr.gif "Sur la page d'accueil : les 3 choses les plus importantes pour l'espace de travail en cours. Quand il en compte peu, les éléments globaux complètent la liste.")

![Suggestions dans une conversation existante](suggestions-row-fr.gif "Dans une conversation existante, les suggestions se trouvent juste au-dessus de la zone de saisie.")

![Les suggestions se replient quand on écrit](suggestions-quiet-fr.gif "Dès que vous passez au travail, elles s'effacent.")

## N'importe quel canal

Un canal peut être n'importe quel moyen d'obtenir des informations sur la machine : un plugin de messagerie, un agenda, un stockage en ligne, GitHub CLI, Moodle, WhatsApp, un autre serveur MCP… Au démarrage, l'agent essaie de trouver les canaux tout seul.

![Le panneau des canaux](channels-fr.png "Le panneau des canaux sur la page du plugin : une carte par canal, avec le résultat de sa dernière vérification. On peut l'activer, le modifier ou lui demander de vérifier tout de suite.")

## Comment ça marche

```mermaid
flowchart BT
  M--> |déduit| U["💡<br>Suggestions<br>au-dessus de la zone de saisie"]
  CH <--> M(("Conversation principale"))
  subgraph CH["-- Canaux --<br>connecteurs et outils dans DSH et sur la machine"]
    direction TB
    A["📧 Messagerie"]
    B["📅 Agenda"]
    C["☁️ Stockage en ligne"]
    D["🐙 GitHub CLI"]
    G["🔌 Autres serveurs MCP"]
    F["…et plus"]
  end
```

Un **canal** est un endroit que le plugin surveille. Chaque canal a un script de contrôle qui tourne selon un planning, sans modèle ; seulement quand il repère un changement, il réveille l'agent du canal (modèle peu cher) pour le lire et signaler ce qui compte.

La **conversation principale** relie les canaux. Elle suit les projets, les plans et les échéances, et affiche les quelques choses les plus utiles à faire, en privilégiant celles où plusieurs sources concordent, où il manque quelque chose ou où une échéance approche. Elle trouve aussi de nouveaux canaux : elle écrit leurs scripts, les teste et les active.

## Sécurité et coût

- Les scripts tournent dans une sandbox, et une commande ne s'exécute que si elle est dans la liste blanche.
- Les appels au modèle sont limités par jour (300 par défaut) ; une vérification qui ne trouve rien ne coûte rien.
- Clics, fermetures et 👎 sont renvoyés pour améliorer les suggestions suivantes.
- Stockage en JSON écrit de façon atomique ; un fichier abîmé passe en lecture seule au lieu de perdre des données.

## Chiffres

- Environ 35 000 lignes écrites à la main (hôte, client, tests), 476 tests automatisés qui passent.
- Interface en 8 langues.
