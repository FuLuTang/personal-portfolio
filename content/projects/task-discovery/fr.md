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
  - ![Nouvelles suggestions au-dessus de la zone de saisie](suggestions-new.gif)
  - ![État calme quand il n'y a rien à faire](suggestions-quiet.gif)
  - ![Panneau des canaux](channels.png)
summary: Un plugin pour une application d'agents : il surveille mes mails, Moodle, GitHub et d'autres canaux, et propose les 3 tâches les plus utiles au-dessus de la zone de saisie.
points:
  - Des scripts sans modèle vérifient chaque canal ; un agent n'est réveillé qu'en cas de changement
  - Sandbox, liste blanche de commandes, budget d'appels par jour ; 476 tests
---

Un plugin pour DeepSeek Harness, une application d'agents que j'utilise tous les jours. L'idée vient des « suggestions personnalisées » de ChatGPT : sans attendre que je demande, il regarde mes canaux et propose jusqu'à 3 tâches au-dessus de la zone de saisie.

## Fonctionnement

- **Canaux** : mails, Moodle, GitHub, Bilibili, WhatsApp, Google Drive, notes… Chaque canal a un petit script de vérification qui n'appelle aucun modèle.
- **Réveil seulement en cas de changement** : quand un script voit du nouveau, il réveille un agent de canal (modèle peu cher) ; un agent principal classe ensuite les résultats.
- **Sécurité et coût** : les scripts tournent dans une sandbox avec une liste blanche de commandes, et le nombre d'appels au modèle est limité par jour (300 par défaut).
- **Retour utilisateur** : clics, fermetures et 👎 sont renvoyés pour améliorer les suggestions suivantes.
- **Stockage** : fichiers JSON écrits de façon atomique (fichier temporaire, fsync, rename) ; un fichier abîmé passe en lecture seule au lieu de perdre des données.

## Chiffres

- Environ 35 000 lignes écrites à la main (hôte, client, tests), 476 tests automatisés qui passent.
- Interface en 8 langues.
