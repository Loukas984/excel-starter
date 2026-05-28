# Tableo — PRD

## Original problem statement (résumé)
Application desktop d'apprentissage d'Excel, sans pression. Promesse : "En quelques minutes par session, l'utilisateur apprend à reconnaître, comprendre et utiliser Excel sans pression." Méthode : Observation → compréhension → démonstration → reproduction.

## User choices
- Type: Application web statique (pas de comptes, progression en localStorage)
- Contenu: pré-rédigé en dur (FR + EN)
- Simulation Excel: vraie librairie tableur (Handsontable)
- Style visuel: au choix du design agent (Organic & Earthy, Light theme, Moss Green/Warm Sand)
- Langue: bilingue FR / EN

## User persona
Adulte débutant ou faux débutant qui souhaite apprivoiser Excel à son rythme, sans pression scolaire, par observation et reproduction visuelles.

## Architecture
- Frontend uniquement (React 19 + react-router 7 + Tailwind + framer-motion + lucide-react + Handsontable)
- État global : `AppContext` (lang, completed lessons, tourSeen) persisté en `localStorage`
- Contenu statique dans `src/data/content.js` (lessons + tour steps + glossary)
- i18n simple dans `src/i18n.js`

## Pages
- `/` Welcome (3 CTAs : tour / lessons / skip)
- `/tour` Visite guidée interactive avec beacons sur un mock Excel
- `/lessons` Carte de progression (4 niveaux)
- `/lesson/:id` Leçon split-screen 35/65 avec 6 étapes : intro / demo / explain / observe / practice / summary
- `/glossary` Glossaire Excel avec recherche

## Implemented (2026-02)
- Welcome screen avec aperçu Excel mock
- Visite guidée interactive (8 étapes, beacons cliquables, panneau latéral)
- Carte de progression par niveau (4 niveaux, **14 leçons**)
- Page leçon avec Handsontable + composant BeforeAfter + step indicator
- **5 types de pratique** : edit / format (gras) / reproduce / **sort** / **filter**
- **AnimatedDemo** component : animation de transformation (tri, filtre, ajout de colonne) avec layout animations framer-motion
- **SortFilterTable** : tri ascendant/descendant par colonne + chips de filtre par valeur
- Glossaire bilingue avec recherche en temps réel
- Sélecteur de langue FR/EN persistant
- Reset progression
- **Niveau 3 enrichi** : construction, planning, tri, filtre, ajout de colonne
- **Niveau 4 enrichi** : liste clients, planning hebdomadaire, suivi de stock

## Backlog
- P1: Tableaux croisés dynamiques (pivot)
- P1: Mini-quiz fin de niveau + badges partageables (LinkedIn)
- P2: Export progression en JSON
- P2: Thème sombre
- P2: Raccourcis clavier dans la sim Excel (Ctrl+B…)
- P2: Refactorer Lesson.jsx (extraire le practice-pane dans un sous-composant)

## Test credentials
Aucun (app statique sans auth).
