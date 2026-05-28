// All lesson content, glossary entries, and tour steps.
// Bilingual: fr / en.

// Helper to build a lesson id
export const LID = (level, idx) => `${level}-${idx}`;

// ---------- TOUR STEPS (Interface discovery) ----------
// Each step points to a part of the simulated Excel UI.
export const tourSteps = [
  {
    id: "ribbon",
    target: "ribbon",
    title: { fr: "Le ruban", en: "The ribbon" },
    body: {
      fr: "Le ruban regroupe toutes les actions d’Excel, classées par onglets (Accueil, Insertion, Mise en page…). C’est votre boîte à outils principale.",
      en: "The ribbon groups all of Excel's actions, sorted by tabs (Home, Insert, Page layout…). It’s your main toolbox.",
    },
  },
  {
    id: "tabs",
    target: "tabs",
    title: { fr: "Les onglets", en: "Tabs" },
    body: {
      fr: "Chaque onglet ouvre un ensemble d’outils différents. Pour l’instant, restez sur Accueil — c’est l’essentiel.",
      en: "Each tab opens a different set of tools. For now, stay on Home — it has the essentials.",
    },
  },
  {
    id: "namebox",
    target: "namebox",
    title: { fr: "La zone de nom", en: "The name box" },
    body: {
      fr: "Elle indique la cellule actuellement sélectionnée, par exemple A1, B3…",
      en: "It shows the currently selected cell, for example A1, B3…",
    },
  },
  {
    id: "formulabar",
    target: "formulabar",
    title: { fr: "La barre de formule", en: "The formula bar" },
    body: {
      fr: "Elle affiche et permet d’éditer le contenu réel d’une cellule. C’est ici qu’apparaissent les formules.",
      en: "It shows and lets you edit a cell's real content. Formulas appear here.",
    },
  },
  {
    id: "headers",
    target: "headers",
    title: { fr: "Lignes et colonnes", en: "Rows and columns" },
    body: {
      fr: "Les colonnes sont nommées par des lettres (A, B, C…) et les lignes par des numéros (1, 2, 3…). Une cellule porte le nom de sa colonne + sa ligne.",
      en: "Columns are named with letters (A, B, C…) and rows with numbers (1, 2, 3…). A cell takes its column + row name.",
    },
  },
  {
    id: "cells",
    target: "cells",
    title: { fr: "Les cellules", en: "Cells" },
    body: {
      fr: "Chaque cellule peut contenir du texte, un nombre, une date ou une formule. C’est l’unité de base d’Excel.",
      en: "Each cell can hold text, a number, a date or a formula. It is Excel's basic unit.",
    },
  },
  {
    id: "sheets",
    target: "sheets",
    title: { fr: "Les feuilles", en: "Sheets" },
    body: {
      fr: "Un classeur Excel peut contenir plusieurs feuilles, accessibles en bas. Pratique pour séparer des sujets.",
      en: "An Excel workbook can hold many sheets, available at the bottom. Handy to split topics.",
    },
  },
  {
    id: "statusbar",
    target: "statusbar",
    title: { fr: "La barre d’état", en: "Status bar" },
    body: {
      fr: "En bas de l’écran, elle affiche des infos rapides : somme, moyenne, mode… lorsque vous sélectionnez des cellules.",
      en: "At the bottom, it shows quick info: sum, average, mode… when you select cells.",
    },
  },
];

// ---------- GLOSSARY ----------
export const glossary = [
  {
    term: { fr: "Cellule", en: "Cell" },
    def: {
      fr: "Une case d’Excel. Elle a un nom (ex. B3) et peut contenir un texte, un nombre ou une formule.",
      en: "A box in Excel. It has a name (e.g. B3) and can hold text, a number or a formula.",
    },
  },
  {
    term: { fr: "Plage", en: "Range" },
    def: {
      fr: "Un ensemble de cellules sélectionnées, écrit comme A1:B5.",
      en: "A set of selected cells, written like A1:B5.",
    },
  },
  {
    term: { fr: "Ruban", en: "Ribbon" },
    def: {
      fr: "La barre d’outils du haut. Elle contient tous les boutons, classés par onglets.",
      en: "The top toolbar. It holds all the buttons, organized by tabs.",
    },
  },
  {
    term: { fr: "Onglet", en: "Tab" },
    def: {
      fr: "Une catégorie d’outils dans le ruban (Accueil, Insertion…).",
      en: "A category of tools in the ribbon (Home, Insert…).",
    },
  },
  {
    term: { fr: "Barre de formule", en: "Formula bar" },
    def: {
      fr: "La zone qui montre et permet d’éditer le contenu de la cellule active.",
      en: "The area that shows and lets you edit the content of the active cell.",
    },
  },
  {
    term: { fr: "Feuille", en: "Sheet" },
    def: {
      fr: "Une page de tableau dans un classeur. Un classeur peut en contenir plusieurs.",
      en: "A spreadsheet page inside a workbook. A workbook can hold several.",
    },
  },
  {
    term: { fr: "Classeur", en: "Workbook" },
    def: {
      fr: "Un fichier Excel complet, qui contient une ou plusieurs feuilles.",
      en: "A full Excel file, containing one or more sheets.",
    },
  },
  {
    term: { fr: "Mise en forme", en: "Formatting" },
    def: {
      fr: "Tout ce qui change l’apparence d’une cellule : police, couleur, bord, alignement.",
      en: "Anything that changes a cell's appearance: font, color, border, alignment.",
    },
  },
  {
    term: { fr: "Tri", en: "Sort" },
    def: {
      fr: "Réorganiser les lignes d’un tableau selon une colonne (A→Z, du plus petit au plus grand…).",
      en: "Reorder a table's rows by a column (A→Z, smallest to largest…).",
    },
  },
  {
    term: { fr: "Filtre", en: "Filter" },
    def: {
      fr: "Cacher temporairement certaines lignes pour ne voir que celles qui vous intéressent.",
      en: "Temporarily hide some rows to see only the ones you care about.",
    },
  },
];

// ---------- LESSONS ----------
// Each lesson follows the structure:
// intro, demo, explain, observe, practice, summary
// Practice: { type: "edit"|"format"|"reproduce", initialData, target?, instructions }
export const lessons = [
  // ---------- LEVEL 1 ----------
  {
    id: LID(1, 1),
    level: 1,
    title: { fr: "Se repérer dans Excel", en: "Find your way in Excel" },
    duration: 4,
    intro: {
      fr: "Une visite rapide des zones clés. Pas de pression : on observe simplement.",
      en: "A quick tour of the key zones. No pressure: we just observe.",
    },
    demo: {
      type: "tour-mini",
      fr: "Survolez les zones surlignées pour comprendre leur rôle.",
      en: "Hover over the highlighted zones to see their role.",
    },
    explain: {
      fr: "Excel = un grand quadrillage de cellules, organisé par lignes et colonnes, et contrôlé par un ruban d’outils en haut.",
      en: "Excel = a large grid of cells, organized by rows and columns, controlled by a ribbon at the top.",
    },
    observe: {
      fr: "Cliquez sur quelques cellules. Voyez comment leur nom apparaît dans la zone de nom.",
      en: "Click on a few cells. See how their name appears in the name box.",
    },
    practice: {
      type: "edit",
      instructions: {
        fr: "Cliquez sur la cellule B2 et tapez votre prénom. Validez avec Entrée.",
        en: "Click cell B2 and type your first name. Press Enter to confirm.",
      },
      initialData: [
        ["", "", "", ""],
        ["", "", "", ""],
        ["", "", "", ""],
        ["", "", "", ""],
      ],
      validate: (data) => data[1] && String(data[1][1] || "").trim().length > 0,
      target: { row: 1, col: 1 },
    },
    summary: {
      fr: ["Une cellule a un nom (B2).", "Le ruban tient tous les outils.", "Le contenu réel apparaît dans la barre de formule."],
      en: ["A cell has a name (B2).", "The ribbon holds all the tools.", "Actual content shows in the formula bar."],
    },
  },
  {
    id: LID(1, 2),
    level: 1,
    title: { fr: "Cellules, lignes, colonnes", en: "Cells, rows, columns" },
    duration: 3,
    intro: { fr: "Comprendre le nommage des cellules.", en: "Understand cell naming." },
    demo: { type: "annotated", fr: "Chaque colonne porte une lettre, chaque ligne un numéro.", en: "Each column gets a letter, each row a number." },
    explain: {
      fr: "Le nom d’une cellule est sa colonne + sa ligne. Par exemple, C4 = colonne C, ligne 4.",
      en: "A cell's name is column + row. For example, C4 = column C, row 4.",
    },
    observe: {
      fr: "Cliquez sur C4 et regardez la zone de nom en haut à gauche.",
      en: "Click on C4 and look at the name box at the top left.",
    },
    practice: {
      type: "edit",
      instructions: {
        fr: "Écrivez « Total » dans la cellule D1.",
        en: "Write “Total” in cell D1.",
      },
      initialData: [
        ["Produit", "Prix", "Qté", ""],
        ["Pomme", 1.2, 3, ""],
        ["Poire", 1.5, 2, ""],
      ],
      validate: (data) => String((data[0] || [])[3] || "").toLowerCase().startsWith("total"),
      target: { row: 0, col: 3 },
    },
    summary: {
      fr: ["Colonnes = lettres.", "Lignes = numéros.", "Le nom d’une cellule combine les deux."],
      en: ["Columns = letters.", "Rows = numbers.", "A cell name combines both."],
    },
  },
  {
    id: LID(1, 3),
    level: 1,
    title: { fr: "Le ruban et les onglets", en: "Ribbon and tabs" },
    duration: 3,
    intro: { fr: "Repérer où trouver les outils.", en: "Spot where to find tools." },
    demo: { type: "annotated", fr: "Chaque onglet ouvre un groupe d’outils.", en: "Each tab opens a group of tools." },
    explain: {
      fr: "Pour l’instant, l’essentiel se trouve dans l’onglet « Accueil » : police, alignement, format.",
      en: "For now, the essentials are in the “Home” tab: font, alignment, format.",
    },
    observe: {
      fr: "Survolez les onglets simulés pour voir leur intitulé.",
      en: "Hover over the simulated tabs to see their name.",
    },
    practice: {
      type: "format",
      instructions: {
        fr: "Mettez l’en-tête de la première ligne en gras (sélectionnez A1:C1 puis cliquez sur G).",
        en: "Make the first row header bold (select A1:C1, then click B).",
      },
      initialData: [
        ["Produit", "Prix", "Qté"],
        ["Pomme", 1.2, 3],
        ["Poire", 1.5, 2],
      ],
      formatTarget: "row0-bold",
    },
    summary: {
      fr: ["Le ruban est en haut.", "L’onglet Accueil suffit pour démarrer.", "Les outils sont groupés par usage."],
      en: ["The ribbon sits on top.", "The Home tab is enough to start.", "Tools are grouped by usage."],
    },
  },

  // ---------- LEVEL 2 ----------
  {
    id: LID(2, 1),
    level: 2,
    title: { fr: "Sélectionner et modifier", en: "Select and modify" },
    duration: 4,
    intro: {
      fr: "Apprenez l’action la plus fondamentale : sélectionner, puis modifier.",
      en: "Learn the most fundamental action: select, then modify.",
    },
    demo: { type: "annotated", fr: "Une cellule active est entourée de vert.", en: "An active cell is outlined in green." },
    explain: {
      fr: "Cliquez sur une cellule pour la sélectionner. Tapez pour remplacer son contenu. Double-cliquez pour l’éditer.",
      en: "Click a cell to select it. Type to replace. Double-click to edit.",
    },
    observe: {
      fr: "Remarquez comment le contenu apparaît à la fois dans la cellule et dans la barre de formule.",
      en: "Notice how the content appears both in the cell and in the formula bar.",
    },
    practice: {
      type: "edit",
      instructions: {
        fr: "Changez la valeur de B2 (« 1.2 ») en « 2 ».",
        en: "Change B2 (“1.2”) to “2”.",
      },
      initialData: [
        ["Produit", "Prix"],
        ["Pomme", 1.2],
        ["Poire", 1.5],
      ],
      validate: (data) => Number(data[1][1]) === 2,
      target: { row: 1, col: 1 },
    },
    summary: {
      fr: ["Cliquer = sélectionner.", "Taper = remplacer.", "Double-clic = éditer."],
      en: ["Click = select.", "Type = replace.", "Double-click = edit."],
    },
  },
  {
    id: LID(2, 2),
    level: 2,
    title: { fr: "Copier, coller, déplacer", en: "Copy, paste, move" },
    duration: 4,
    intro: { fr: "Trois gestes très utilisés.", en: "Three very common gestures." },
    demo: {
      type: "annotated",
      fr: "Sélectionnez une cellule, Ctrl+C, déplacez-vous, Ctrl+V.",
      en: "Select a cell, Ctrl+C, move, Ctrl+V.",
    },
    explain: {
      fr: "Copier duplique. Couper déplace. Coller insère à l’endroit sélectionné.",
      en: "Copy duplicates. Cut moves. Paste inserts at the selected place.",
    },
    observe: {
      fr: "Observez le contour pointillé autour de la cellule copiée.",
      en: "Notice the dashed outline around the copied cell.",
    },
    practice: {
      type: "edit",
      instructions: {
        fr: "Copiez la valeur de A1 (« Mois ») dans la cellule B1.",
        en: "Copy A1 (“Month”) into B1.",
      },
      initialData: [
        ["Mois", "", ""],
        ["Janv.", 100, ""],
        ["Févr.", 150, ""],
      ],
      validate: (data) => String(data[0][1] || "").toLowerCase().startsWith("mois") || String(data[0][1] || "").toLowerCase().startsWith("month"),
      target: { row: 0, col: 1 },
    },
    summary: {
      fr: ["Ctrl+C = copier.", "Ctrl+X = couper.", "Ctrl+V = coller."],
      en: ["Ctrl+C = copy.", "Ctrl+X = cut.", "Ctrl+V = paste."],
    },
  },
  {
    id: LID(2, 3),
    level: 2,
    title: { fr: "Mise en forme", en: "Formatting" },
    duration: 4,
    intro: { fr: "Rendre un tableau lisible.", en: "Make a table readable." },
    demo: {
      type: "before-after",
      before: [
        ["Produit", "Prix", "Qté"],
        ["Pomme", 1.2, 3],
        ["Poire", 1.5, 2],
        ["Banane", 0.9, 5],
      ],
      after: [
        ["Produit", "Prix", "Qté"],
        ["Pomme", 1.2, 3],
        ["Poire", 1.5, 2],
        ["Banane", 0.9, 5],
      ],
      fr: "Avant : tout est gris. Après : en-tête en gras, fond clair, bordures.",
      en: "Before: all grey. After: bold header, light fill, borders.",
    },
    explain: {
      fr: "La mise en forme ne change pas les valeurs, seulement leur apparence.",
      en: "Formatting doesn't change values, only how they look.",
    },
    observe: {
      fr: "Glissez le curseur pour comparer les deux versions.",
      en: "Drag the slider to compare both versions.",
    },
    practice: {
      type: "format",
      instructions: {
        fr: "Sélectionnez la première ligne (A1:C1) et mettez-la en gras.",
        en: "Select the first row (A1:C1) and make it bold.",
      },
      initialData: [
        ["Produit", "Prix", "Qté"],
        ["Pomme", 1.2, 3],
        ["Poire", 1.5, 2],
        ["Banane", 0.9, 5],
      ],
      formatTarget: "row0-bold",
    },
    summary: {
      fr: ["La mise en forme aide à la lecture.", "Elle ne change jamais les valeurs.", "L’en-tête en gras est un grand classique."],
      en: ["Formatting helps reading.", "It never changes values.", "Bold header is a classic."],
    },
  },

  // ---------- LEVEL 3 ----------
  {
    id: LID(3, 1),
    level: 3,
    title: { fr: "Construire un tableau de dépenses", en: "Build an expense table" },
    duration: 5,
    intro: { fr: "Notre premier tableau utile.", en: "Our first useful table." },
    demo: {
      type: "before-after",
      before: [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
      ],
      after: [
        ["Date", "Catégorie", "Montant"],
        ["02/02", "Courses", 24.5],
        ["03/02", "Transport", 4.2],
        ["04/02", "Café", 3.1],
      ],
      fr: "On ajoute trois en-têtes puis quelques lignes.",
      en: "Add three headers, then a few rows.",
    },
    explain: {
      fr: "Un tableau commence toujours par des en-têtes clairs, puis une ligne par enregistrement.",
      en: "A table always starts with clear headers, then one row per entry.",
    },
    observe: {
      fr: "Remarquez la structure : 1 colonne = 1 type d’information.",
      en: "Notice the structure: 1 column = 1 type of info.",
    },
    practice: {
      type: "reproduce",
      instructions: {
        fr: "Reproduisez les en-têtes : Date, Catégorie, Montant en A1:C1.",
        en: "Reproduce the headers: Date, Category, Amount in A1:C1.",
      },
      initialData: [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
      ],
      validate: (data) => {
        const a = String((data[0] || [])[0] || "").toLowerCase();
        const b = String((data[0] || [])[1] || "").toLowerCase();
        const c = String((data[0] || [])[2] || "").toLowerCase();
        return a.startsWith("date") &&
          (b.startsWith("cat") || b.startsWith("category")) &&
          (c.startsWith("mont") || c.startsWith("amount"));
      },
    },
    summary: {
      fr: ["1 ligne = 1 enregistrement.", "Les en-têtes nomment chaque colonne.", "La structure prime sur le style."],
      en: ["1 row = 1 entry.", "Headers name each column.", "Structure beats style."],
    },
  },
  {
    id: LID(3, 2),
    level: 3,
    title: { fr: "Un planning hebdomadaire", en: "A weekly planner" },
    duration: 5,
    intro: { fr: "Un classique : 7 jours, plusieurs créneaux.", en: "A classic: 7 days, several slots." },
    demo: {
      type: "before-after",
      before: [
        ["", "Lun", "Mar", "Mer", "Jeu", "Ven"],
        ["09:00", "", "", "", "", ""],
        ["11:00", "", "", "", "", ""],
        ["14:00", "", "", "", "", ""],
      ],
      after: [
        ["", "Lun", "Mar", "Mer", "Jeu", "Ven"],
        ["09:00", "Réunion", "", "Sport", "", "Atelier"],
        ["11:00", "", "Appel", "", "Pause", ""],
        ["14:00", "Focus", "Focus", "", "Focus", "Bilan"],
      ],
      fr: "Avant : trame vide. Après : créneaux remplis.",
      en: "Before: empty grid. After: slots filled.",
    },
    explain: {
      fr: "Lignes = créneaux horaires, colonnes = jours. Croisement = activité.",
      en: "Rows = time slots, columns = days. Crossing = activity.",
    },
    observe: {
      fr: "Voyez comme le tableau croisé rend l’information lisible d’un coup d’œil.",
      en: "Notice how a cross table makes info readable at a glance.",
    },
    practice: {
      type: "edit",
      instructions: {
        fr: "Ajoutez « Focus » dans B4 (lundi 14:00).",
        en: "Add “Focus” in B4 (Monday 14:00).",
      },
      initialData: [
        ["", "Lun", "Mar", "Mer", "Jeu", "Ven"],
        ["09:00", "", "", "", "", ""],
        ["11:00", "", "", "", "", ""],
        ["14:00", "", "", "", "", ""],
      ],
      validate: (data) => String((data[3] || [])[1] || "").toLowerCase().includes("focus"),
      target: { row: 3, col: 1 },
    },
    summary: {
      fr: ["Tableau croisé = lignes × colonnes.", "Lecture rapide.", "Idéal pour les plannings."],
      en: ["Cross table = rows × columns.", "Fast reading.", "Great for planners."],
    },
  },

  {
    id: LID(3, 3),
    level: 3,
    title: { fr: "Trier un tableau", en: "Sort a table" },
    duration: 4,
    intro: {
      fr: "Réorganiser les lignes selon une colonne, sans rien casser.",
      en: "Reorder rows by a column, without breaking anything.",
    },
    demo: {
      type: "animated",
      mode: "sort",
      sortCol: 2,
      sortDir: "asc",
      headers: ["Produit", "Prix", "Qté"],
      before: [
        ["Pomme", 1.2, 3],
        ["Poire", 1.5, 2],
        ["Banane", 0.9, 5],
        ["Mangue", 2.4, 1],
      ],
      fr: "Tri croissant par « Qté ».",
      en: "Ascending sort by “Qty”.",
    },
    explain: {
      fr: "Le tri ne change pas les valeurs : il déplace simplement les lignes entières dans un ordre choisi.",
      en: "Sorting doesn't change values: it simply moves whole rows in a chosen order.",
    },
    observe: {
      fr: "Repérez comment la ligne entière suit la valeur : Pomme reste avec son prix et sa quantité.",
      en: "Notice how the whole row follows the value: Apple stays with its price and quantity.",
    },
    practice: {
      type: "sort",
      sortCol: 2,
      sortDir: "asc",
      instructions: {
        fr: "Triez le tableau par « Montant » dans l’ordre croissant (A→Z).",
        en: "Sort the table by “Amount” in ascending order (A→Z).",
      },
      headers: ["Date", "Catégorie", "Montant"],
      initialData: [
        ["02/02", "Courses", 24.5],
        ["03/02", "Transport", 4.2],
        ["04/02", "Café", 3.1],
        ["05/02", "Loisirs", 18.0],
      ],
    },
    summary: {
      fr: ["Le tri déplace des lignes entières.", "Choisissez la colonne et le sens.", "Aucune valeur n’est altérée."],
      en: ["Sorting moves whole rows.", "Pick column and direction.", "No value is altered."],
    },
  },
  {
    id: LID(3, 4),
    level: 3,
    title: { fr: "Filtrer un tableau", en: "Filter a table" },
    duration: 4,
    intro: {
      fr: "Afficher uniquement les lignes qui vous intéressent.",
      en: "Show only the rows you care about.",
    },
    demo: {
      type: "animated",
      mode: "filter",
      filterCol: 1,
      keepValue: "Courses",
      headers: ["Date", "Catégorie", "Montant"],
      before: [
        ["02/02", "Courses", 24.5],
        ["03/02", "Transport", 4.2],
        ["04/02", "Café", 3.1],
        ["05/02", "Courses", 18.0],
        ["06/02", "Loisirs", 12.0],
      ],
      fr: "Filtre sur « Catégorie = Courses ».",
      en: "Filter on “Category = Groceries”.",
    },
    explain: {
      fr: "Le filtre cache temporairement les lignes qui ne correspondent pas. Vos données restent intactes.",
      en: "Filtering temporarily hides non-matching rows. Your data stays intact.",
    },
    observe: {
      fr: "Cliquez sur les catégories pour les afficher ou les masquer.",
      en: "Click on categories to show or hide them.",
    },
    practice: {
      type: "filter",
      filterCol: 1,
      target: ["Courses"],
      instructions: {
        fr: "Affichez uniquement les lignes de catégorie « Courses ».",
        en: "Show only rows in the “Courses” category.",
      },
      headers: ["Date", "Catégorie", "Montant"],
      initialData: [
        ["02/02", "Courses", 24.5],
        ["03/02", "Transport", 4.2],
        ["04/02", "Café", 3.1],
        ["05/02", "Courses", 18.0],
        ["06/02", "Loisirs", 12.0],
      ],
    },
    summary: {
      fr: ["Le filtre masque des lignes.", "Les données ne sont pas supprimées.", "Idéal pour analyser une catégorie."],
      en: ["Filtering hides rows.", "Data is not deleted.", "Great to analyze one category."],
    },
  },
  {
    id: LID(3, 5),
    level: 3,
    title: { fr: "Ajouter une colonne", en: "Add a column" },
    duration: 4,
    intro: {
      fr: "Étendre votre tableau avec une nouvelle information.",
      en: "Extend your table with new information.",
    },
    demo: {
      type: "animated",
      mode: "addcol",
      headers: ["Produit", "Prix", "Qté"],
      addHeader: "Total",
      before: [
        ["Pomme", 1.2, 3],
        ["Poire", 1.5, 2],
        ["Banane", 0.9, 5],
      ],
      after: [
        ["Pomme", 1.2, 3, 3.6],
        ["Poire", 1.5, 2, 3.0],
        ["Banane", 0.9, 5, 4.5],
      ],
      fr: "On ajoute la colonne « Total » à droite.",
      en: "We add a “Total” column on the right.",
    },
    explain: {
      fr: "Cliquez sur la cellule de la nouvelle colonne, écrivez l’en-tête puis les valeurs.",
      en: "Click on the new column's cell, write the header, then the values.",
    },
    observe: {
      fr: "Notez que les autres colonnes restent en place : on étend, on n’écrase pas.",
      en: "Notice that other columns stay put: we extend, we don't overwrite.",
    },
    practice: {
      type: "edit",
      instructions: {
        fr: "Ajoutez « Total » en D1 et la valeur 11.10 en D5.",
        en: "Add “Total” in D1 and the value 11.10 in D5.",
      },
      initialData: [
        ["Produit", "Prix", "Qté", ""],
        ["Pomme", 1.2, 3, ""],
        ["Poire", 1.5, 2, ""],
        ["Banane", 0.9, 5, ""],
        ["", "", "", ""],
      ],
      validate: (data) => {
        const h = String((data[0] || [])[3] || "").toLowerCase();
        const t = Number((data[4] || [])[3]);
        return (h.startsWith("tot")) && Math.abs(t - 11.1) < 0.05;
      },
      target: { row: 0, col: 3 },
    },
    summary: {
      fr: ["Une nouvelle colonne = nouvel en-tête + valeurs.", "Rien d’autre ne change.", "Pensez d’abord à l’en-tête."],
      en: ["A new column = new header + values.", "Nothing else changes.", "Think of the header first."],
    },
  },

  // ---------- LEVEL 4 ----------
  {
    id: LID(4, 1),
    level: 4,
    title: { fr: "Reproduire une liste clients", en: "Reproduce a customer list" },
    duration: 6,
    intro: { fr: "Voici le résultat. À vous de jouer.", en: "Here's the target. Your turn." },
    demo: {
      type: "target",
      fr: "Voici le tableau à reproduire à l’identique.",
      en: "Here is the table to reproduce.",
    },
    explain: {
      fr: "Reproduisez les en-têtes et les 3 premières lignes exactement.",
      en: "Reproduce the headers and the first 3 rows exactly.",
    },
    observe: {
      fr: "Repérez d’abord la structure avant d’écrire.",
      en: "Spot the structure before typing.",
    },
    practice: {
      type: "reproduce",
      instructions: {
        fr: "Reproduisez le tableau cible (en-têtes + 3 lignes).",
        en: "Reproduce the target table (headers + 3 rows).",
      },
      initialData: [
        ["", "", "", ""],
        ["", "", "", ""],
        ["", "", "", ""],
        ["", "", "", ""],
      ],
      target_table: [
        ["Nom", "Ville", "Email", "Statut"],
        ["Alice", "Lyon", "alice@ex.fr", "Actif"],
        ["Bruno", "Lille", "bruno@ex.fr", "Actif"],
        ["Chloé", "Paris", "chloe@ex.fr", "Inactif"],
      ],
      validate: (data) => {
        const target = [
          ["nom", "ville", "email", "statut"],
          ["alice", "lyon", "alice@ex.fr", "actif"],
          ["bruno", "lille", "bruno@ex.fr", "actif"],
          ["chloé", "paris", "chloe@ex.fr", "inactif"],
        ];
        for (let r = 0; r < target.length; r++) {
          for (let c = 0; c < target[r].length; c++) {
            const cell = String((data[r] || [])[c] || "").toLowerCase().trim();
            if (!cell.startsWith(target[r][c].slice(0, 3))) return false;
          }
        }
        return true;
      },
    },
    summary: {
      fr: ["Observer avant de taper.", "Respecter la structure.", "La précision compte."],
      en: ["Observe before typing.", "Respect the structure.", "Precision matters."],
    },
  },
  {
    id: LID(4, 2),
    level: 4,
    title: { fr: "Reproduire un planning", en: "Reproduce a planner" },
    duration: 6,
    intro: { fr: "Un planning hebdomadaire complet.", en: "A complete weekly planner." },
    demo: {
      type: "target",
      fr: "Voici le planning à reproduire.",
      en: "Here is the planner to reproduce.",
    },
    explain: {
      fr: "Heures en colonne A, jours en ligne 1. Remplissez les croisements.",
      en: "Hours in column A, days in row 1. Fill the crossings.",
    },
    observe: {
      fr: "Repérez les cellules vides : elles font partie du résultat aussi.",
      en: "Spot the empty cells: they are part of the result too.",
    },
    practice: {
      type: "reproduce",
      instructions: {
        fr: "Reproduisez le planning cible exactement.",
        en: "Reproduce the target planner exactly.",
      },
      initialData: [
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
      ],
      target_table: [
        ["Heure", "Lun", "Mar", "Mer", "Jeu"],
        ["09:00", "Réunion", "Focus", "Sport", "Atelier"],
        ["11:00", "Appel", "Focus", "", "Pause"],
        ["14:00", "Focus", "Bilan", "Focus", "Focus"],
      ],
      validate: (data) => {
        const target = [
          ["heure", "lun", "mar", "mer", "jeu"],
          ["09:00", "réunion", "focus", "sport", "atelier"],
          ["11:00", "appel", "focus", "", "pause"],
          ["14:00", "focus", "bilan", "focus", "focus"],
        ];
        for (let r = 0; r < target.length; r++) {
          for (let c = 0; c < target[r].length; c++) {
            const cell = String((data[r] || [])[c] || "").toLowerCase().trim();
            const want = target[r][c];
            if (want === "") {
              if (cell !== "") return false;
            } else if (!cell.startsWith(want.slice(0, 3))) return false;
          }
        }
        return true;
      },
    },
    summary: {
      fr: ["Le tableau croisé reste roi.", "Les vides sont aussi des informations.", "Précision = sérénité."],
      en: ["Cross tables still win.", "Blanks carry meaning too.", "Precision = calm."],
    },
  },
  {
    id: LID(4, 3),
    level: 4,
    title: { fr: "Reproduire un suivi de stock", en: "Reproduce a stock tracker" },
    duration: 7,
    intro: { fr: "Un tableau plus dense, avec une colonne calculée.", en: "A denser table, with a computed column." },
    demo: {
      type: "target",
      fr: "Reproduisez le tableau, y compris la colonne Total.",
      en: "Reproduce the table, including the Total column.",
    },
    explain: {
      fr: "Total = Prix × Stock. Vous pouvez recopier les valeurs directement.",
      en: "Total = Price × Stock. You can copy the values directly.",
    },
    observe: {
      fr: "Une colonne « calculée » est juste une colonne dont la valeur dépend des autres.",
      en: "A “computed” column is just a column whose value depends on others.",
    },
    practice: {
      type: "reproduce",
      instructions: {
        fr: "Reproduisez le suivi de stock cible (en-têtes + 4 lignes).",
        en: "Reproduce the target stock tracker (headers + 4 rows).",
      },
      initialData: [
        ["", "", "", ""],
        ["", "", "", ""],
        ["", "", "", ""],
        ["", "", "", ""],
        ["", "", "", ""],
      ],
      target_table: [
        ["Article", "Prix", "Stock", "Total"],
        ["Cahier", 2.5, 12, 30],
        ["Stylo", 1.2, 30, 36],
        ["Gomme", 0.5, 25, 12.5],
        ["Règle", 1.8, 10, 18],
      ],
      validate: (data) => {
        const target = [
          ["article", "prix", "stock", "total"],
          ["cahier", "2.5", "12", "30"],
          ["stylo", "1.2", "30", "36"],
          ["gomme", "0.5", "25", "12.5"],
          ["règle", "1.8", "10", "18"],
        ];
        for (let r = 0; r < target.length; r++) {
          for (let c = 0; c < target[r].length; c++) {
            const cell = String((data[r] || [])[c] || "").toLowerCase().trim();
            const want = target[r][c];
            if (!cell.startsWith(want.slice(0, 3))) return false;
          }
        }
        return true;
      },
    },
    summary: {
      fr: ["Un tableau plus riche reste lisible.", "Total = Prix × Stock.", "Reproduire affine l’œil."],
      en: ["A richer table can stay readable.", "Total = Price × Stock.", "Reproducing sharpens the eye."],
    },
  },
];

export function getLessonsByLevel(level) {
  return lessons.filter((l) => l.level === level);
}

export function getLessonById(id) {
  return lessons.find((l) => l.id === id);
}

export function nextLessonAfter(id) {
  const i = lessons.findIndex((l) => l.id === id);
  if (i === -1 || i === lessons.length - 1) return null;
  return lessons[i + 1];
}
