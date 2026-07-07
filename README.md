# GUARDIA — Fleet Risk Management Platform

Plateforme web de gestion des sinistres et des risques pour flottes automobiles.

---

## Description

GUARDIA est un projet personnel qui permet aux entreprises de gérer leur flotte de véhicules. Elle centralise la déclaration des sinistres, le suivi des chauffeurs, la visualisation géographique des incidents et l'analyse des risques par intelligence artificielle dans une seule interface moderne.

---

## Problèmes résolus

- Les sinistres étaient gérés manuellement sur papier ou sur Excel, sans centralisation. GUARDIA regroupe tous les dossiers en un seul endroit avec filtres et recherche.
- Il n'existait aucun moyen de savoir quels chauffeurs représentent le plus grand risque. GUARDIA calcule automatiquement un score de risque pour chaque chauffeur basé sur son historique d'incidents.
- Aucune visibilité géographique sur les zones dangereuses. GUARDIA affiche tous les sinistres sur une carte interactive de la Tunisie avec des marqueurs colorés selon la gravité de chaque incident.
- Impossible d'anticiper les accidents avant qu'ils se produisent. GUARDIA prédit le nombre de sinistres du mois suivant et détecte les comportements à risque en avance.
- Les rapports prenaient du temps à préparer manuellement. GUARDIA les génère en un clic au format PDF ou Excel.

---

## Utilisateurs et rôles

### Administrateur
Gère la plateforme dans son ensemble. Il crée et gère les comptes des gestionnaires et des chauffeurs, configure les paramètres du système et consulte les logs d'activité. C'est le seul rôle qui a accès à la page d'administration.

### Gestionnaire
Responsable opérationnel de la flotte au quotidien. Il traite les dossiers de sinistres, change leurs statuts, suit les chauffeurs et leurs scores de risque, visualise les incidents sur la carte et génère des rapports pour son équipe.

### Chauffeur
Utilisateur terrain. Il déclare ses sinistres via un formulaire en 3 étapes avec upload de documents. Il consulte uniquement son propre profil et son historique. Il n'a pas accès aux données des autres chauffeurs.

---

## Intelligence Artificielle

Le module IA calcule un score de risque entre 0 et 100 pour chaque chauffeur. Ce score est mis à jour automatiquement à chaque nouveau sinistre déclaré. Il prend en compte le nombre d'incidents sur les 12 derniers mois, la fréquence des sinistres récents, la gravité de chaque incident et la zone géographique concernée.

Un score en dessous de 40 indique un profil sans danger particulier. Entre 40 et 70 le chauffeur nécessite une surveillance. Au-dessus de 70 une intervention est recommandée : formation, contrôle technique ou changement d'itinéraire.

Le module détecte également les sinistres suspects qui pourraient indiquer une tentative de fraude, et prédit le nombre de sinistres attendus pour le mois suivant afin d'anticiper les risques avant qu'ils surviennent.

---

## Cartographie

La carte est centrée sur la Tunisie et affiche tous les sinistres enregistrés sous forme de marqueurs colorés. La couleur de chaque marqueur correspond à la gravité de l'incident : rouge pour critique, orange pour grave, bleu pour modéré et vert pour faible.

En cliquant sur un marqueur, une fenêtre affiche les informations du sinistre avec un lien direct vers le dossier complet. Des filtres permettent de réduire l'affichage par type d'incident, par période ou par niveau de gravité. Un panneau latéral liste automatiquement les zones géographiques avec la plus forte densité d'incidents.

---

## Technologies

| Côté | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS, React Router, Recharts, Leaflet |
| Backend | Java, Spring Boot, Spring Security, JWT, Spring Data JPA |
| Base de données | H2 |

---

Projet personnel — 2026
