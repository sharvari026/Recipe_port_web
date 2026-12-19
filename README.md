# Recipe Pot

A simple, beginner-friendly recipe collection website built with **plain HTML, CSS, and JavaScript**. No frameworks, accounts, databases, or build tools are required.

## Features

- **Home page** with a welcoming intro, quick search bar, category shortcuts, and a **Featured Recipes** section.
- **Live recipe browsing** with instant search across recipe names, descriptions, ingredients, and tags.
- **Category filtering** for **Breakfast**, **Lunch**, **Dinner**, **Snacks**, and **Desserts** (with recipe counts on every button).
- **Friendly empty state** when no recipes match your search or filter, with one click to reset.
- **Detailed recipe view** showing the photo, description, prep time, cook time, servings, difficulty, interactive ingredient checklist, numbered instructions, kitchen tips, related recipes, and a print button.
- **Accessible, responsive design** that adapts smoothly to mobile, tablet, and desktop screens with readable typography, clear focus outlines, and helpful image alt text.

## Project Structure

```text
REcipe_pot_web/
├── index.html          # Main page structure (Home, Browse, and Recipe Details)
├── css/
│   └── styles.css      # Warm food-focused colors, responsive layout, and print styles
├── js/
│   ├── recipes.js      # All 10 sample recipes (kept separate from the layout)
│   └── app.js          # Search, category filters, checklists, and navigation logic
├── images/             # Food photographs for the hero banner and every recipe
└── README.md           # This setup guide
```

> **Tip:** To add or edit a recipe, you only need to update `js/recipes.js`. Everything else on the website updates automatically!

## How to Run the Website Locally

Because this website uses simple HTML, CSS, and JavaScript files, there are three easy ways to open it:

### Option 1: Double-click `index.html` (fastest)
1. Open the `REcipe_pot_web` folder on your computer.
2. Double-click **`index.html`**.
3. It will open directly in your default web browser.

### Option 2: VS Code Live Server (recommended while editing)
1. Open the `REcipe_pot_web` folder in **Visual Studio Code**.
2. Install the **Live Server** extension if you don’t already have it.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Your browser will open automatically and refresh whenever you save changes.

### Option 3: Python’s built-in local server
1. Open a terminal inside the `REcipe_pot_web` folder.
2. Run:
   ```bash
   python -m http.server 8000
   ```
3. Visit `http://localhost:8000` in your browser.
4. Press `Ctrl + C` in the terminal when you want to stop the server.

## How to Add a New Recipe

1. Save a photo inside the `images/` folder (for example, `images/banana-bread.jpg`).
2. Open `js/recipes.js`.
3. Copy one existing recipe object inside the `RECIPES` array, paste it at the bottom (remember the comma after the previous object!), and update the fields:
   - `id` (unique, lowercase with hyphens)
   - `name`, `shortDescription`, `description`
   - `category` (`"Breakfast"`, `"Lunch"`, `"Dinner"`, `"Snacks"`, or `"Desserts"`)
   - `image` and `imageAlt`
   - `prepTimeMinutes`, `cookTimeMinutes`, `servings`, `difficulty`
   - `featured` (`true` or `false`)
   - `tags`, `ingredients`, `instructions`, and optional `tip`
4. Save the file and refresh your browser.

## Helpful Technical Terms

- **HTML (`index.html`)**: The skeleton of the page—headings, sections, buttons, and links.
- **CSS (`css/styles.css`)**: The styling—colors, fonts, spacing, and mobile/desktop layouts.
- **JavaScript (`js/app.js` & `js/recipes.js`)**: The interactive behavior—live search, filters, and opening recipe details.
- **Hash routing (`#recipe/...`)**: Uses the `#` part of the web address to show a specific recipe without needing a server. Your browser’s Back and Forward buttons still work naturally!
