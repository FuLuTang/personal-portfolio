---
title: Outil de traitement de sous-titres
kind: Projet perso · 2025
tags: Python, Tkinter, ttkbootstrap
facts:
  Catégorie: Personnel
  Technologies: Python, Tkinter (ttkbootstrap)
gallery:
  - ![Fenêtre principale de l'outil](SubtitleTool_p1.jpg)
  - ![Outils de conversion par lots](SubtitleTool_p2.jpg)
card_title: Outil de sous-titres
summary: Transforme les transcriptions Whisper en sous-titres LRC/SRT propres et convertit entre les deux formats.
---

Un outil de bureau écrit en Python 3.7+ avec une interface Tkinter (ttkbootstrap) ; il marche sur macOS, Linux et Windows. Il transforme une transcription Whisper (JSON) ou un texte brut en sous-titres LRC/SRT, étape par étape : conversion vers un format intermédiaire, suppression des lignes répétées, décalage du minutage, puis export. Chaque étape est un script à part qui tourne dans un thread en arrière-plan, donc la fenêtre ne se bloque pas. L'interface existe en anglais, en chinois et en français.

![Fenêtre principale de l'outil](SubtitleTool_p1.jpg "Fenêtre principale : trois zones (prétraitement, contenu, sortie), chaque étape a son bouton Run et son état")

## Fonctionnalités

- Entrée : JSON (sortie de Whisper) et TXT. Sortie : LRC et SRT ; on peut aussi convertir des fichiers LRC en SRT.
- Supprime les lignes de sous-titres répétées et décale le minutage de quelques millisecondes, y compris après la première heure.
- « midform », un format intermédiaire compact pensé pour la traduction : on le colle dans un LLM avec le fichier de prompt du dépôt, et le minutage revient intact. La traduction directement dans l'application est encore prévue (la carte B1 sur la capture).

![Outils de conversion par lots](SubtitleTool_p2.jpg "Fenêtre de conversion par lots : on ajoute des fichiers SRT ou LRC à une file, puis on les convertit d'un coup en l'autre format")
