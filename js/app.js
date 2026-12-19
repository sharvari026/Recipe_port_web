/**
 * Recipe Pot — Interactive Application Logic
 * ---------------------------------------------------------------------------
 * Handles:
 * 1. Rendering category shortcut cards, filter pills, featured recipes, and full grid
 * 2. Live search across recipe names, descriptions, categories, ingredients, and tags
 * 3. Category filtering with accessible active states and dynamic result counts
 * 4. Hash-based routing (#recipe/<id>) so recipe details, Back/Forward buttons,
 *    and direct links work seamlessly even when opened straight from disk (file://)
 * 5. Accessible mobile menu toggle and keyboard focus management
 */

(function () {
  "use strict";

  // Application state
  const state = {
    selectedCategory: "All",
    searchQuery: "",
    lastListScrollY: 0,
    lastFocusedRecipeId: null
  };

  // Safe inline SVG icons (keeps the site fast and dependency-free)
  const ICONS = {
    clock:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    Breakfast:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h14v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-5Z"/><path d="M17 11h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M7 4v3M11 4v3"/></svg>',
    Lunch:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M9 11a3 3 0 0 1 6 0"/><path d="M6 19h12"/></svg>',
    Dinner:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-4Z"/><path d="M2 12h20"/><path d="M10 8V5m4 3V5"/></svg>',
    Snacks:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5Z"/><circle cx="9.5" cy="12" r="1" fill="currentColor"/><circle cx="13.5" cy="15.5" r="1" fill="currentColor"/></svg>',
    Desserts:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l8-8 8 8v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6Z"/><path d="M4 15h16"/><circle cx="12" cy="5" r="1.5"/></svg>'
  };

  // DOM references
  const dom = {
    homeView: document.getElementById("home-view"),
    detailView: document.getElementById("detail-view"),
    navToggle: document.getElementById("nav-toggle"),
    primaryNav: document.getElementById("primary-nav"),
    heroSearchForm: document.getElementById("hero-search-form"),
    heroSearchInput: document.getElementById("hero-search-input"),
    heroRecipeCount: document.getElementById("hero-recipe-count"),
    categoryShortcutGrid: document.getElementById("category-shortcut-grid"),
    featuredGrid: document.getElementById("featured-grid"),
    categoryFilters: document.getElementById("category-filters"),
    searchInput: document.getElementById("recipe-search"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    recipeGrid: document.getElementById("recipe-grid"),
    resultsCount: document.getElementById("results-count"),
    emptyState: document.getElementById("empty-state"),
    emptyMessage: document.getElementById("empty-message"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    detailContent: document.getElementById("recipe-detail-content"),
    relatedGrid: document.getElementById("related-grid"),
    relatedSection: document.getElementById("related-section"),
    backToListBtn: document.getElementById("back-to-list-btn"),
    backToListBottomBtn: document.getElementById("back-to-list-bottom-btn"),
    printRecipeBtn: document.getElementById("print-recipe-btn"),
    footerCategoryLinks: document.getElementById("footer-category-links"),
    currentYear: document.getElementById("current-year")
  };

  // Helper: safely escape HTML when building markup strings
  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  // Helper: format minutes into friendly text (e.g., "0 min (No-bake)", "25 min", "1 hr 15 min")
  function formatMinutes(minutes, isCookTime) {
    if (isCookTime && minutes === 0) {
      return "No-bake";
    }
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hrs = Math.floor(minutes / 60);
    const rem = minutes % 60;
    return rem === 0 ? `${hrs} hr` : `${hrs} hr ${rem} min`;
  }

  // Helper: total time displayed on recipe cards
  function getTotalTimeLabel(recipe) {
    const total = recipe.prepTimeMinutes + recipe.cookTimeMinutes;
    return `${total} min total`;
  }

  // Helper: count recipes per category
  function getCategoryCount(category) {
    if (category === "All") {
      return RECIPES.length;
    }
    return RECIPES.filter((r) => r.category === category).length;
  }

  // Helper: create a single recipe card HTML string
  function createRecipeCardHtml(recipe, options) {
    const showFeaturedBadge = options && options.showFeaturedBadge && recipe.featured;
    const cookLabel =
      recipe.cookTimeMinutes === 0
        ? "No-bake"
        : `${recipe.cookTimeMinutes} min cook`;

    return `
      <article class="recipe-card">
        <a
          href="#recipe/${encodeURIComponent(recipe.id)}"
          class="recipe-card-link"
          data-recipe-id="${escapeHtml(recipe.id)}"
          aria-label="View recipe: ${escapeHtml(recipe.name)}"
        >
          <div class="recipe-card-media">
            <img
              src="${escapeHtml(recipe.image)}"
              alt="${escapeHtml(recipe.imageAlt)}"
              class="recipe-card-image"
              loading="lazy"
              width="640"
              height="480"
            />
            <div class="card-badges">
              <span class="badge badge-category">${escapeHtml(recipe.category)}</span>
              ${
                showFeaturedBadge
                  ? '<span class="badge badge-featured">Featured</span>'
                  : ""
              }
            </div>
          </div>
          <div class="recipe-card-body">
            <h3 class="recipe-card-title">${escapeHtml(recipe.name)}</h3>
            <p class="recipe-card-desc">${escapeHtml(recipe.shortDescription)}</p>
            <div class="recipe-card-footer">
              <span class="meta-inline">
                ${ICONS.clock}
                <span>${escapeHtml(cookLabel)}</span>
              </span>
              <span class="card-cta" aria-hidden="true">View recipe &rarr;</span>
            </div>
          </div>
        </a>
      </article>
    `;
  }

  // Filter recipes by selected category and live search text
  function getFilteredRecipes() {
    const query = state.searchQuery.trim().toLowerCase();

    return RECIPES.filter((recipe) => {
      const matchesCategory =
        state.selectedCategory === "All" ||
        recipe.category === state.selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = [
        recipe.name,
        recipe.shortDescription,
        recipe.description,
        recipe.category,
        recipe.difficulty,
        ...recipe.tags,
        ...recipe.ingredients
      ]
        .join(" ")
        .toLowerCase();

      // Support multi-word searches like "garlic pasta"
      const terms = query.split(/\s+/).filter(Boolean);
      return terms.every((term) => haystack.includes(term));
    });
  }

  // Render the quick category shortcut cards near the top
  function renderCategoryShortcuts() {
    const mealCategories = RECIPE_CATEGORIES.filter((cat) => cat !== "All");

    dom.categoryShortcutGrid.innerHTML = mealCategories
      .map((category) => {
        const count = getCategoryCount(category);
        const isActive = state.selectedCategory === category;
        return `
          <button
            type="button"
            class="category-card ${isActive ? "is-active" : ""}"
            data-shortcut-category="${escapeHtml(category)}"
            aria-pressed="${isActive ? "true" : "false"}"
          >
            <span class="category-card-icon">${ICONS[category] || ""}</span>
            <span class="category-card-title">${escapeHtml(category)}</span>
            <span class="category-card-count">${count} ${count === 1 ? "recipe" : "recipes"}</span>
          </button>
        `;
      })
      .join("");
  }

  // Render the Featured Recipes section
  function renderFeaturedRecipes() {
    const featured = RECIPES.filter((recipe) => recipe.featured);
    dom.featuredGrid.innerHTML = featured
      .map((recipe) => createRecipeCardHtml(recipe, { showFeaturedBadge: true }))
      .join("");
  }

  // Render category filter pills inside the Explore section
  function renderCategoryFilterPills() {
    dom.categoryFilters.innerHTML = RECIPE_CATEGORIES.map((category) => {
      const count = getCategoryCount(category);
      const isActive = state.selectedCategory === category;
      return `
        <button
          type="button"
          class="filter-pill ${isActive ? "is-active" : ""}"
          data-category="${escapeHtml(category)}"
          aria-pressed="${isActive ? "true" : "false"}"
        >
          <span>${escapeHtml(category)}</span>
          <span class="pill-count">${count}</span>
        </button>
      `;
    }).join("");
  }

  // Render footer category links
  function renderFooterCategories() {
    const mealCategories = RECIPE_CATEGORIES.filter((cat) => cat !== "All");
    dom.footerCategoryLinks.innerHTML = mealCategories
      .map(
        (category) =>
          `<li><a href="#recipes" data-footer-category="${escapeHtml(category)}">${escapeHtml(category)}</a></li>`
      )
      .join("");
  }

  // Render filtered recipes and update live result summary + empty state
  function renderRecipeGrid() {
    const filtered = getFilteredRecipes();
    const hasQuery = state.searchQuery.trim().length > 0;
    const isFiltered = state.selectedCategory !== "All" || hasQuery;

    dom.clearSearchBtn.hidden = !hasQuery;

    // Update accessible summary text
    if (!isFiltered) {
      dom.resultsCount.textContent = `Showing all ${filtered.length} recipes`;
    } else if (filtered.length === 0) {
      dom.resultsCount.textContent = "0 recipes found";
    } else {
      const noun = filtered.length === 1 ? "recipe" : "recipes";
      const inCategory =
        state.selectedCategory === "All"
          ? ""
          : ` in ${state.selectedCategory}`;
      dom.resultsCount.textContent = `Showing ${filtered.length} ${noun}${inCategory}`;
    }

    if (filtered.length === 0) {
      dom.recipeGrid.innerHTML = "";
      dom.recipeGrid.hidden = true;
      dom.emptyState.hidden = false;

      if (hasQuery && state.selectedCategory !== "All") {
        dom.emptyMessage.textContent = `We couldn't find any ${state.selectedCategory.toLowerCase()} recipes matching "${state.searchQuery.trim()}". Try clearing the search or checking all categories.`;
      } else if (hasQuery) {
        dom.emptyMessage.textContent = `We couldn't find any recipes matching "${state.searchQuery.trim()}". Try searching for an everyday ingredient like "garlic", "tomato", "oats", or "lemon".`;
      } else {
        dom.emptyMessage.textContent = `There are no recipes in ${state.selectedCategory} yet. Check back soon or explore another category.`;
      }
      return;
    }

    dom.emptyState.hidden = true;
    dom.recipeGrid.hidden = false;
    dom.recipeGrid.innerHTML = filtered
      .map((recipe) => createRecipeCardHtml(recipe, { showFeaturedBadge: true }))
      .join("");
  }

  // Sync active filter state across all controls
  function setCategory(category, shouldScroll) {
    state.selectedCategory = category;
    renderCategoryFilterPills();
    renderCategoryShortcuts();
    renderRecipeGrid();

    if (shouldScroll) {
      scrollToSection("recipes");
    }
  }

  // Sync search input values (hero search and browse search stay in step)
  function setSearchQuery(query) {
    state.searchQuery = query;
    if (dom.searchInput.value !== query) {
      dom.searchInput.value = query;
    }
    if (dom.heroSearchInput.value !== query) {
      dom.heroSearchInput.value = query;
    }
    renderRecipeGrid();
  }

  function resetAllFilters() {
    state.selectedCategory = "All";
    setSearchQuery("");
    renderCategoryFilterPills();
    renderCategoryShortcuts();
    renderRecipeGrid();
    dom.searchInput.focus();
  }

  // Build and show the Recipe Detail view
  function showRecipeDetail(recipeId) {
    const recipe = RECIPES.find((item) => item.id === recipeId);

    if (!recipe) {
      // Invalid or missing recipe id -> gracefully return home
      window.location.hash = "#recipes";
      return;
    }

    state.lastFocusedRecipeId = recipe.id;

    const difficultyClass = `difficulty-${recipe.difficulty.toLowerCase()}`;

    const ingredientsHtml = recipe.ingredients
      .map((ingredient, index) => {
        const inputId = `ing-${recipe.id}-${index}`;
        return `
          <li class="ingredient-item">
            <label for="${escapeHtml(inputId)}">
              <input type="checkbox" class="ingredient-checkbox" id="${escapeHtml(inputId)}" />
              <span class="ingredient-text">${escapeHtml(ingredient)}</span>
            </label>
          </li>
        `;
      })
      .join("");

    const instructionsHtml = recipe.instructions
      .map(
        (step) => `
          <li class="instruction-step">
            <p class="instruction-text">${escapeHtml(step)}</p>
          </li>
        `
      )
      .join("");

    const tipHtml = recipe.tip
      ? `
        <aside class="kitchen-tip" aria-label="Kitchen tip">
          <span class="kitchen-tip-label">Helpful kitchen tip</span>
          <p>${escapeHtml(recipe.tip)}</p>
        </aside>
      `
      : "";

    dom.detailContent.innerHTML = `
      <header class="detail-hero">
        <div class="detail-image-wrap">
          <img
            src="${escapeHtml(recipe.image)}"
            alt="${escapeHtml(recipe.imageAlt)}"
            class="detail-image"
            width="800"
            height="600"
          />
        </div>
        <div class="detail-header-info">
          <div class="detail-badges">
            <span class="detail-category-pill">${escapeHtml(recipe.category)}</span>
            ${
              recipe.featured
                ? '<span class="detail-featured-pill">Featured favorite</span>'
                : ""
            }
          </div>
          <h1 class="detail-title" id="detail-heading" tabindex="-1">${escapeHtml(recipe.name)}</h1>
          <p class="detail-description">${escapeHtml(recipe.description)}</p>

          <dl class="detail-meta-grid">
            <div class="meta-tile">
              <dt class="meta-tile-label">Prep time</dt>
              <dd class="meta-tile-value">${escapeHtml(formatMinutes(recipe.prepTimeMinutes, false))}</dd>
            </div>
            <div class="meta-tile">
              <dt class="meta-tile-label">Cook time</dt>
              <dd class="meta-tile-value">${escapeHtml(formatMinutes(recipe.cookTimeMinutes, true))}</dd>
            </div>
            <div class="meta-tile">
              <dt class="meta-tile-label">Servings</dt>
              <dd class="meta-tile-value">${escapeHtml(recipe.servings)} ${recipe.servings === 1 ? "serving" : "servings"}</dd>
            </div>
            <div class="meta-tile">
              <dt class="meta-tile-label">Difficulty</dt>
              <dd class="meta-tile-value ${escapeHtml(difficultyClass)}">${escapeHtml(recipe.difficulty)}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div class="detail-body-grid">
        <section class="detail-panel" aria-labelledby="ingredients-heading">
          <h2 id="ingredients-heading" class="panel-heading">Ingredients</h2>
          <p class="panel-hint">Tap an item to check it off as you prep.</p>
          <ul class="ingredient-list">
            ${ingredientsHtml}
          </ul>
        </section>

        <section class="detail-panel" aria-labelledby="instructions-heading">
          <h2 id="instructions-heading" class="panel-heading">Cooking instructions</h2>
          <ol class="instruction-list">
            ${instructionsHtml}
          </ol>
          ${tipHtml}
        </section>
      </div>
    `;

    // Render up to 3 related recipes (same category first, then others)
    const sameCategory = RECIPES.filter(
      (r) => r.id !== recipe.id && r.category === recipe.category
    );
    const otherRecipes = RECIPES.filter(
      (r) => r.id !== recipe.id && r.category !== recipe.category
    );
    const related = [...sameCategory, ...otherRecipes].slice(0, 3);

    if (related.length > 0) {
      dom.relatedSection.hidden = false;
      dom.relatedGrid.innerHTML = related
        .map((item) => createRecipeCardHtml(item, { showFeaturedBadge: false }))
        .join("");
    } else {
      dom.relatedSection.hidden = true;
    }

    // Switch visible views
    dom.homeView.hidden = true;
    dom.detailView.hidden = false;
    closeMobileNav();
    updateActiveNavLink("");
    document.title = `${recipe.name} — Recipe Pot`;

    window.scrollTo({ top: 0, behavior: "auto" });

    // Move keyboard focus to the recipe title for screen-reader users
    const heading = document.getElementById("detail-heading");
    if (heading) {
      heading.focus({ preventScroll: true });
    }
  }

  // Show the main Home / Browse view
  function showHomeView(sectionId) {
    const wasViewingDetail = !dom.detailView.hidden;

    dom.detailView.hidden = true;
    dom.homeView.hidden = false;
    document.title = "Recipe Pot — Easy Homemade Recipes & Clear Instructions";

    if (sectionId) {
      updateActiveNavLink(sectionId);
      requestAnimationFrame(() => scrollToSection(sectionId));
    } else if (wasViewingDetail) {
      // Restore scroll position when coming back from a recipe
      requestAnimationFrame(() => {
        window.scrollTo({ top: state.lastListScrollY, behavior: "auto" });
      });
      updateActiveNavLink("recipes");
    } else {
      updateActiveNavLink("home");
    }
  }

  function scrollToSection(sectionId) {
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      const headerOffset = 84;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }

  function updateActiveNavLink(activeKey) {
    document.querySelectorAll(".nav-link").forEach((link) => {
      const isMatch = link.dataset.nav === activeKey;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function closeMobileNav() {
    dom.navToggle.setAttribute("aria-expanded", "false");
    dom.primaryNav.classList.remove("is-open");
  }

  // Parse URL hash to decide which view to display
  function handleRouteChange() {
    const hash = window.location.hash || "#home";

    if (hash.startsWith("#recipe/")) {
      const recipeId = decodeURIComponent(hash.slice("#recipe/".length));
      if (!dom.homeView.hidden) {
        state.lastListScrollY = window.scrollY;
      }
      showRecipeDetail(recipeId);
      return;
    }

    const section = hash.replace("#", "") || "home";
    const validSections = ["home", "featured", "recipes", "categories", "about"];
    showHomeView(validSections.includes(section) ? section : "home");
  }

  // Return button handler from Recipe Detail view
  function returnToRecipeList() {
    window.location.hash = "#recipes";
  }

  // Attach all event listeners
  function bindEvents() {
    // Mobile nav toggle
    dom.navToggle.addEventListener("click", () => {
      const expanded = dom.navToggle.getAttribute("aria-expanded") === "true";
      dom.navToggle.setAttribute("aria-expanded", String(!expanded));
      dom.primaryNav.classList.toggle("is-open", !expanded);
    });

    // Close mobile menu when pressing Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMobileNav();
      }
    });

    // Top navigation and brand links
    document.addEventListener("click", (event) => {
      const navLink = event.target.closest("[data-nav]");
      if (navLink) {
        event.preventDefault();
        const section = navLink.dataset.nav;
        closeMobileNav();
        const targetHash = `#${section}`;
        if (window.location.hash === targetHash) {
          showHomeView(section);
        } else {
          window.location.hash = targetHash;
        }
        return;
      }

      // Category shortcut cards
      const shortcutBtn = event.target.closest("[data-shortcut-category]");
      if (shortcutBtn) {
        setCategory(shortcutBtn.dataset.shortcutCategory, true);
        return;
      }

      // Category filter pills
      const pillBtn = event.target.closest("[data-category]");
      if (pillBtn) {
        setCategory(pillBtn.dataset.category, false);
        return;
      }

      // Footer category links
      const footerCat = event.target.closest("[data-footer-category]");
      if (footerCat) {
        event.preventDefault();
        const category = footerCat.dataset.footerCategory;
        setCategory(category, false);
        if (window.location.hash !== "#recipes") {
          window.location.hash = "#recipes";
        } else {
          showHomeView("recipes");
        }
        return;
      }

      // Save scroll position before navigating to a recipe detail card
      const recipeLink = event.target.closest("[data-recipe-id]");
      if (recipeLink && !dom.homeView.hidden) {
        state.lastListScrollY = window.scrollY;
      }
    });

    // Live search in the Explore Recipes section
    dom.searchInput.addEventListener("input", (event) => {
      setSearchQuery(event.target.value);
    });

    // Clear search button
    dom.clearSearchBtn.addEventListener("click", () => {
      setSearchQuery("");
      dom.searchInput.focus();
    });

    // Hero search form syncs with live browse search and scrolls down
    dom.heroSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      state.selectedCategory = "All";
      setSearchQuery(dom.heroSearchInput.value);
      renderCategoryFilterPills();
      renderCategoryShortcuts();
      scrollToSection("recipes");
      dom.searchInput.focus({ preventScroll: true });
    });

    dom.heroSearchInput.addEventListener("input", (event) => {
      setSearchQuery(event.target.value);
    });

    // Empty state reset button
    dom.resetFiltersBtn.addEventListener("click", resetAllFilters);

    // Recipe Detail back buttons and print button
    dom.backToListBtn.addEventListener("click", returnToRecipeList);
    dom.backToListBottomBtn.addEventListener("click", returnToRecipeList);
    dom.printRecipeBtn.addEventListener("click", () => {
      window.print();
    });

    // Hash routing for Back/Forward browser buttons
    window.addEventListener("hashchange", handleRouteChange);
  }

  // Initialize the site
  function init() {
    if (dom.currentYear) {
      dom.currentYear.textContent = String(new Date().getFullYear());
    }
    if (dom.heroRecipeCount) {
      dom.heroRecipeCount.textContent = `${RECIPES.length} tested recipes`;
    }

    renderCategoryShortcuts();
    renderFeaturedRecipes();
    renderCategoryFilterPills();
    renderFooterCategories();
    renderRecipeGrid();
    bindEvents();
    handleRouteChange();
  }

  init();
})();
