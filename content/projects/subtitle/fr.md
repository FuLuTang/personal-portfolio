---
title: Outil de Traitement de Sous-titres
kind: Projet perso · 2025
tags: Python, Tkinter, AI API
facts:
  Catégorie: Personnel
  Technologies: Python, Tkinter, AI API
gallery:
  - ![Subtitle Tool Screenshot 1](SubtitleTool_p1.jpg)
  - ![Subtitle Tool Screenshot 2](SubtitleTool_p2.jpg)
card_title: Outil de Sous-titres
summary: Conversion et traduction de sous-titres LRC/SRT.
---

J'ai construit une application multiplateforme en Python 3.7+ avec une GUI Tkinter. L'outil dispose d'une architecture modulaire et du multithreading. Il gère divers formats de sous-titres (JSON, SRT, LRC) et intègre des API IA pour le traitement texte/audio.

![Fenêtre principale de l'outil](SubtitleTool_p1.jpg "Fenêtre principale : trois zones (prétraitement, contenu, sortie), chaque étape a son bouton Run et son état")

## Fonctionnalités

- Multithreading pour une interface fluide.
- Support des formats JSON, SRT, LRC.
- Intégration IA (Texte/Audio).

![Outils de conversion par lots](SubtitleTool_p2.jpg "Fenêtre de conversion par lots : on ajoute des fichiers SRT ou LRC à une file, puis on les convertit d'un coup en l'autre format")
