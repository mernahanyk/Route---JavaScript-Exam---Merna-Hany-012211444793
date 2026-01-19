/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

import { 
  getCategories, 
  getMealsByCategory, 
  getMealById, 
  searchMeals, 
  getMealByCusine 
} from "./api/mealdb.js";

import { 
  hideLoadingOverLay,
  displayCategories,
  displayRecipes,
  showFoodlogSection,
  hideFoodlogSection,
  showProductSection,
  hideProductSection,
  hideMealDetails,
  showMealDetails,
  updateMealDetailsContent,
  setupBackToMealsButton,
  updateRecipeCount,
  setupNavigationListeners,
  setupLogMealModalListeners,
  setupLogMealButtonListener
} from "./ui/components.js";

import { appState } from "./state/appState.js";

document.addEventListener("DOMContentLoaded", async () => {
  console.log("🥗 NutriPlan App Initializing...");

  const categories = await getCategories();
  const recipes = await getMealsByCategory("chicken");

  hideFoodlogSection();
  hideProductSection();
  hideMealDetails();

  displayCategories(categories);
  displayRecipes(recipes);
  updateRecipeCount(recipes.length);

  setupSearchListener();
  setupBackToMealsButton();
  setupAreaFilterListeners();
  setupMealDetailListeners();
  setupCategoryDisplay();
  setupNavigationListeners();
  setupLogMealModalListeners();

  setTimeout(hideLoadingOverLay, 1000);
  console.log("✅ App Ready!");
});

function setupCategoryDisplay() {
  const categoriesGrid = document.getElementById('categories-grid');
  
  if (categoriesGrid) {
    categoriesGrid.addEventListener('click', async (e) => {
      const categoryCard = e.target.closest('.category-card');
      
      if (categoryCard) {
        const category = categoryCard.dataset.category;
        const recipes = await getMealsByCategory(category);
        displayRecipes(recipes);
        updateRecipeCount(recipes.length);
      }
    });
  }
}

function setupSearchListener() {
  const searchInput = document.getElementById('search-input');
  
  if (searchInput) {
    let timeout;
    
    searchInput.addEventListener('input', (e) => {
      clearTimeout(timeout);
      
      const query = e.target.value.trim();
      
      timeout = setTimeout(async () => {
        if (query.length > 0) {
          const results = await searchMeals(query);
          displayRecipes(results);
          updateRecipeCount(results?.length || 0);
        }
      }, 500);
    });
  }
}

function setupMealDetailListeners() {
  const recipesGrid = document.getElementById('recipes-grid');
  
  if (recipesGrid) {
    recipesGrid.addEventListener('click', async (e) => {
      const mealCard = e.target.closest('.recipe-card');
      
      if (mealCard) {
        const mealId = mealCard.dataset.mealId;
        const meal = await getMealById(mealId);
        
        if (meal) {
          updateMealDetailsContent(meal);
          showMealDetails();
          setupLogMealButtonListener(meal);
          setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
        }
      }
    });
  }
}

function setupAreaFilterListeners() {
  document.querySelectorAll('.area-filter-btn')?.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const area = e.target.dataset.area;
      const recipes = await getMealByCusine(area);
      displayRecipes(recipes);
      updateRecipeCount(recipes?.length || 0);
    });
  });
}