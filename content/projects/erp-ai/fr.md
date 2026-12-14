---
title: ERP IA · Analyse et assistance métier
kind: Stage en entreprise · 2026
tags: Python, FastAPI, Agent IA, ERP, Linux
facts:
  Période: 6 mai – 25 juillet 2026
  Rôle: Stagiaire en développement full-stack IA
  Contexte: ERP de pharmacie et de commerce · Fuzhou, Chine
  Backend et données: Python · FastAPI · Uvicorn · Pandas · DuckDB
  IA: OpenAI SDK · AgentLoop
  Frontend: Vue (HTML/CSS/JavaScript pendant le stage, puis refait en Vue)
  Déploiement: Linux · systemd · Nginx
  Statut: Modules déployés pendant le stage ; tarification au stade de prototype
links:
  - [Code public sur GitHub](https://github.com/FuLuTang/AI-Store-Analysis-System)
card_title: Stage ERP IA
summary: Fuzhou Shangbo Software (Chine), mai–juil. 2026. Plugin IA pour un ERP pharmacie/retail en production.
points:
  - Framework d'agent écrit de zéro, sans bibliothèque
  - Itérations sur permissions, sandbox et traçabilité
  - Déploiement Linux avec Nginx + systemd
gallery:
  - ![Interface de recommandation de prix](price-estimation.jpg)
  - ![Diagnostic de magasin : import des données](diagnosis-import.jpg)
  - ![Résultat du calcul de prix et graphique](price-result.jpg)
  - ![Gestion de l'historique](history.jpg)
---

Pendant mon stage de développement full-stack IA chez Fuzhou Shangbo Software Co., Ltd., j’ai développé des fonctionnalités IA pour un ERP existant destiné aux pharmacies et aux commerces. En lien direct avec le dirigeant, j’ai traduit les besoins métier en trois modules : diagnostic de magasin, recommandation de prix et agent IA de support client.

## Trois modules métier

- Diagnostic de magasin — Importer des exports ERP, y compris des archives, ou récupérer des données par API. Explorer les fichiers hétérogènes, structurer les tables et calculer les indicateurs. Produire un rapport Markdown et des cartes JSON associant constats, preuves et pistes d’action.
- Recommandation de prix — Vérifier les fichiers, rapprocher les données produit et ventes, puis préparer les observations prix-volume. Python calcule le chiffre d’affaires et, si le coût d’achat est connu, le profit ; l’interface affiche graphiques et recommandations structurées. L’implémentation publique actuelle classe les candidats à partir des observations normalisées, sans établir un prix universellement optimal.
- Agent IA de support — Combiner historique de conversation, fichiers utilisateur et accès contrôlé à la documentation de service. Utiliser des outils et les API ERP pour accompagner des tâches comme la préparation d’imports depuis un ancien ERP. Les espaces de fichiers par compte et les autorisations de service limitées encadrent les accès et les actions.

```mermaid
---
title: Workflow du diagnostic
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · L'utilisateur dépose une archive ou des fichiers ERP"] --> s2["2 · L'API vérifie les fichiers et crée un run isolé"] --> s3["3 · L'agent explore les structures et prépare les tables"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · DuckDB et Python calculent les indicateurs utiles"] --> s5["5 · L'agent produit un rapport complet et une vue simplifiée"] --> s6["6 · Le résultat est affiché, gardé dans l'historique et peut être envoyé vers l'ERP"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

![Diagnostic de magasin : import des données](diagnosis-import.jpg "Page de diagnostic : le panneau d'import avec trois fichiers prêts, et les boutons pour lancer le diagnostic IA ou l'arrêter")

```mermaid
---
title: Workflow du prix optimal
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · L'utilisateur fournit ventes, prix, promotions, stock et coût d'achat"] --> s2["2 · Précheck : le système vérifie si les données semblent exploitables"] --> s3["3 · L'agent nettoie les fichiers et aligne les lignes sur le produit ciblé"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · Les observations deviennent des points prix-volume normalisés"] --> s5["5 · Python calcule chiffre d'affaires, profit et recommandation"] --> s6["6 · Le front-end présente les courbes et les prix conseillés"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

![Interface de recommandation de prix](price-estimation.jpg "Page de recommandation de prix : import des données et nombre de candidats à gauche, progression et résultats à droite")

![Résultat du calcul de prix et graphique](price-result.jpg "Résultat : les deux prix candidats au profit le plus élevé, et les courbes de ventes, chiffre d'affaires et profit selon le prix ; en survolant la courbe, on voit les chiffres d'un prix")

```mermaid
---
title: Workflow du support client IA
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · L'utilisateur pose une question ou ajoute des fichiers"] --> s2["2 · Le chatbot garde le contexte de la conversation"] --> s3["3 · L'agent lit chatbot/ et service_docs/ selon les droits"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · Il peut demander une autorisation avant une action sensible"] --> s5["5 · Si besoin, il lance un diagnostic ou une recommandation de prix"] --> s6["6 · La réponse cite les documents ou prépare une action ERP"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

## Architecture du système

- Interface web et API — Le navigateur transmet les fichiers, lance les tâches et récupère les résultats via FastAPI. Les traitements longs exposent un état et des logs de progression SSE, avec historique et arrêt possible.
- Orchestration de l’agent — Une boucle AgentLoop spécifique utilise le SDK OpenAI et des points d’accès compatibles configurables. Elle coordonne appels d’outils et plan de travail dans un workspace par exécution, séparant entrées, fichiers intermédiaires et sorties.
- Données et livraison — Python, Pandas et DuckDB servent au traitement des fichiers et à l’analyse. Des sorties JSON relient backend et interface ; Linux, Uvicorn, systemd et Nginx assurent le déploiement. Une mise à jour automatisée depuis GitHub complète l’exploitation.

![Gestion de l'historique](history.jpg "Gestion de l'historique : heure, scénario, fichiers de données et statut de chaque exécution, avec des boutons pour ouvrir, partager, télécharger ou supprimer")

```mermaid
flowchart TB
    web["Application web"] <--> core["Cœur de l'agent + gestion des comptes"]
    core <--> erp[("Système ERP existant")]
```

```mermaid
---
title: Composants internes de l'agent
config:
  flowchart:
    rankSpacing: 28
    nodeSpacing: 30
---
flowchart TB
  subgraph IN["Entrée"]
    direction LR
    U["Utilisateur<br>fichiers / question"] -- "upload / API" --> API["FastAPI<br>run + auth + logs"]
  end
  subgraph ORC["Orchestration"]
    direction LR
    PLAN["Plan de travail<br>plan.json"] ---|"étapes"| LOOP["AgentLoop<br>messages +<br>appels d'outils"] ---|"contrôle"| GUARD["Garde-fous<br>validation + arrêt"]
  end
  subgraph TOOLS["Outils contrôlés"]
    direction LR
    FR["explore<br>Lecture de fichiers<br>structure / recherche"] ~~~ PY["traite<br>Sandbox Python<br>nettoyage / scripts"] ~~~ DB["calcule<br>DuckDB<br>requêtes analytiques"] ~~~ SYS["déclenche<br>Fonctions système<br>diagnostic / prix / chatbot"]
  end
  subgraph OUT["Données et sorties"]
    direction LR
    WS["Workspace isolé<br>input / tables / output"] ---|"artefacts"| RES["Résultats<br>Markdown + JSON"] ---|"affichage"| WEB["Interface web<br>cartes + historique"]
  end
  IN -- "crée un run" --> ORC
  ORC --> TOOLS
  TOOLS --> OUT
```

```mermaid
---
title: L'agent IA et les API internes de l'ERP
---
flowchart LR
  U["Utilisateur"] -- "message + identifiants" --> C["Chatbot IA"]
  C -- "demande les identifiants" --> U
  C -- "① Documentation API ERP" --> S[("Skills<br>documentation métier")]
  C <-- "② Requête API" --> E["Serveur ERP<br>API internes"]
```

## Ma contribution

- Besoins et conception — Échanges avec le dirigeant sur les résultats attendus, découpage en étapes d’import, traitement, restitution, interface et déploiement, puis itérations à partir des démonstrations et retours.
- Développement full-stack — Travail en autonomie sur les API backend, les outils et workflows de l’agent, la préparation des données et les interfaces web des trois modules. Ajout de l’historique, des logs de progression et des vues de résultats structurées.
- Intégration et exploitation — Connexion aux API ERP, séparation des fichiers et autorisations par compte, déploiement sur le serveur Linux de l’entreprise et travail sur l’installation et les mises à jour automatisées.

```mermaid
---
title: Espaces utilisateurs séparés et contrôle d'accès aux documents
---
flowchart LR
  A["Utilisateur A<br>service développement"] --> C["Chatbot IA"]
  B["Utilisateur B<br>responsable financier"] --> C
  C --> ST[("Un espace de stockage<br>pour chaque utilisateur")]
  C --> R
  subgraph G["Contrôle des droits par IA"]
    R{"Cache des droits<br>(expressions régulières)"} -- "non trouvé" --> L["LLM de contrôle<br>analyse l'identité<br>et le chemin demandé"]
  end
  R -- trouvé --> DOC[("Base documentaire<br>chemins de fichiers")]
  L <--> DOC
```

```mermaid
---
title: Déploiement et mise à jour
---
flowchart TB
  subgraph r1[" "]
    direction LR
    s1["1 · Développement en local, puis push sur GitHub"] --> s2["2 · La branche release sert de version de production"] --> s3["3 · Un webhook GitHub vérifie la signature et lance update_app.sh"]
  end
  subgraph r2[" "]
    direction LR
    s4["4 · Le serveur Linux récupère le code et installe les dépendances"] --> s5["5 · Le service systemd principal redémarre"] --> s6["6 · L'application web et l'API sont disponibles pour l'entreprise"]
  end
  r1 --> r2
  style r1 fill:none,stroke:none
  style r2 fill:none,stroke:none
```

## Périmètre technique et évolution

Le rapport de stage décrit des interfaces HTML/CSS/JavaScript et un backend Python/FastAPI. Le dépôt public comprend aujourd’hui un frontend Vue. Cette page distingue les responsabilités du stage de l’évolution ultérieure du dépôt : le code lié reste un projet vivant, et non un instantané figé du stage.

## Enseignements et limites

J’ai appris à confier les calculs numériques et les contrôles d’accès au programme, en utilisant le modèle pour interpréter les fichiers et expliquer les résultats. Les exports hétérogènes nécessitent une exploration préalable et des contrats de sortie explicites. La recommandation de prix reste un prototype d’aide à la décision : peu d’observations, les promotions et la qualité des données limitent sa fiabilité. Pendant le stage, on n'a pas encore mesuré l'effet sur les indicateurs métier en production.

## Présentation publique

Cette présentation expose le travail technique général et renvoie au code public. Elle exclut documents d’entreprise, données clients, identifiants, détails d’API internes et accès de production. Les captures et le contenu des schémas de cette page sont tirés de mon rapport de stage.
