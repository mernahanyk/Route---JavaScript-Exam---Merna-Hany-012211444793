// =========== Loading Spinner Design ============
/*
<div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
</div>
*/

// =========== Empty State Design ============
/*
<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>
*/

const loadingOverlay = document.getElementById("app-loading-overlay");
const containerGrid = document.getElementById("categories-grid");
const recipesGrid = document.getElementById("recipes-grid");
const recipesCount = document.getElementById("recipes-count");
const searchInput = document.getElementById("search-input");
const productsSection = document.getElementById("products-section");
const productsGrid = document.getElementById("products-grid");
const productsCount = document.getElementById("products-count");
const foodlogSection = document.getElementById("foodlog-section");
const foodlogDate = document.getElementById("foodlog-date");
const foodlogTodaySection = document.getElementById("foodlog-today-section");
const loggedItemsList = document.getElementById("logged-items-list");
const weeklyChart = document.getElementById("weekly-chart");
const clearFoodlog = document.getElementById("clear-foodlog");
const quickLogBtn = document.querySelectorAll(".quick-log-btn");
const mealDetails = document.getElementById("meal-details");
const searchSection = document.getElementById('search-filters-section');
const categoriesSection = document.getElementById('meal-categories-section');
const recipesSection = document.getElementById('all-recipes-section');
const modal = document.getElementById('log-meal-modal');
const select = document.getElementById('log-meal-select');
const cancelBtn = document.getElementById('log-meal-cancel');
const form = document.getElementById('log-meal-form');
const decreaseBtn = document.getElementById('qty-decrease');
const increaseBtn = document.getElementById('qty-increase');
const qtyInput = document.getElementById('log-meal-quantity');
const mealId = modal.getAttribute('data-meal-id');
const mealName = modal.getAttribute('data-meal-name');




const categoryConfig = [
  {
    name: 'Beef',
    colorBg: 'from-red-50 to-rose-50',
    colorBorder: 'border-red-200',
    colorHover: 'hover:border-red-400',
    colorGradient: 'from-red-400 to-rose-500',
    icon: 'fa-drumstick-bite'
  },
  {
    name: 'Chicken',
    colorBg: 'from-amber-50 to-orange-50',
    colorBorder: 'border-amber-200',
    colorHover: 'hover:border-amber-400',
    colorGradient: 'from-amber-400 to-orange-500',
    icon: 'fa-drumstick-bite'
  },
  {
    name: 'Dessert',
    colorBg: 'from-pink-50 to-rose-50',
    colorBorder: 'border-pink-200',
    colorHover: 'hover:border-pink-400',
    colorGradient: 'from-pink-400 to-rose-500',
    icon: 'fa-cake-candles'
  },
  {
    name: 'Lamb',
    colorBg: 'from-orange-50 to-amber-50',
    colorBorder: 'border-orange-200',
    colorHover: 'hover:border-orange-400',
    colorGradient: 'from-orange-400 to-amber-500',
    icon: 'fa-drumstick-bite'
  },
  {
    name: 'Miscellaneous',
    colorBg: 'from-slate-50 to-gray-50',
    colorBorder: 'border-slate-200',
    colorHover: 'hover:border-slate-400',
    colorGradient: 'from-slate-400 to-gray-500',
    icon: 'fa-bowl-rice'
  },
  {
    name: 'Pasta',
    colorBg: 'from-yellow-50 to-amber-50',
    colorBorder: 'border-yellow-200',
    colorHover: 'hover:border-yellow-400',
    colorGradient: 'from-yellow-400 to-amber-500',
    icon: 'fa-bowl-food'
  },
  {
    name: 'Pork',
    colorBg: 'from-rose-50 to-red-50',
    colorBorder: 'border-rose-200',
    colorHover: 'hover:border-rose-400',
    colorGradient: 'from-rose-400 to-red-500',
    icon: 'fa-bacon'
  },
  {
    name: 'Seafood',
    colorBg: 'from-cyan-50 to-blue-50',
    colorBorder: 'border-cyan-200',
    colorHover: 'hover:border-cyan-400',
    colorGradient: 'from-cyan-400 to-blue-500',
    icon: 'fa-fish'
  },
  {
    name: 'Side',
    colorBg: 'from-green-50 to-emerald-50',
    colorBorder: 'border-green-200',
    colorHover: 'hover:border-green-400',
    colorGradient: 'from-green-400 to-emerald-500',
    icon: 'fa-plate-wheat'
  },
  {
    name: 'Starter',
    colorBg: 'from-teal-50 to-cyan-50',
    colorBorder: 'border-teal-200',
    colorHover: 'hover:border-teal-400',
    colorGradient: 'from-teal-400 to-cyan-500',
    icon: 'fa-utensils'
  },
  {
    name: 'Vegan',
    colorBg: 'from-emerald-50 to-green-50',
    colorBorder: 'border-emerald-200',
    colorHover: 'hover:border-emerald-400',
    colorGradient: 'from-emerald-400 to-green-500',
    icon: 'fa-leaf'
  },
  {
    name: 'Vegetarian',
    colorBg: 'from-lime-50 to-green-50',
    colorBorder: 'border-lime-200',
    colorHover: 'hover:border-lime-400',
    colorGradient: 'from-lime-400 to-green-500',
    icon: 'fa-seedling'
  },
  {
    name: 'Breakfast',
    colorBg: 'from-yellow-50 to-amber-50',
    colorBorder: 'border-yellow-200',
    colorHover: 'hover:border-yellow-400',
    colorGradient: 'from-yellow-400 to-amber-500',
    icon: 'fa-egg'
  },
  {
    name: 'Goat',
    colorBg: 'from-stone-50 to-slate-50',
    colorBorder: 'border-stone-200',
    colorHover: 'hover:border-stone-400',
    colorGradient: 'from-slate-400 to-gray-500',
    icon: 'fa-drumstick-bite'
  }
];



export function hideLoadingOverLay() {
  loadingOverlay.style.display = "none";
}

export function updateRecipeCount(count) {
  recipesCount.textContent = `Showing ${count} recipes`;
}

export function displayCategories(categories) {
  containerGrid.innerHTML = "";
  
    containerGrid.innerHTML = categories.map(category => {
      const config = categoryConfig.find(c => c.name === category.strCategory);
      const colors = config || categoryConfig[0];
      return `
    <div
              class="category-card bg-gradient-to-br ${colors.colorBg} rounded-xl p-3 border ${colors.colorBorder} ${colors.colorHover} hover:shadow-md cursor-pointer transition-all group"
              data-category="${category.strCategory}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br ${colors.colorGradient} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid ${colors.icon}"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${category.strCategory}</h3>
                </div>
              </div>
            </div>`
}).join("")
}

export function displayRecipes(recipes) {
  recipesGrid.innerHTML = "";
  recipesGrid.innerHTML = recipes.map(recipe => {
    return `
    <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${recipe.idMeal}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${recipe.strMealThumb}"
                  alt="${recipe.strMeal}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${recipe.strCategory}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${recipe.strArea}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${recipe.strMeal}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${String(recipe.strInstructions).slice(0, 100) + "..."}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${recipe.strCategory}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${recipe.strArea}
                  </span>
                </div>
              </div>
            </div>`
  }).join("")
}













export function showMealDetails() {
  
  if (mealDetails) mealDetails.style.display = 'block';
  if (searchSection) searchSection.style.display = 'none';
  if (categoriesSection) categoriesSection.style.display = 'none';
  if (recipesSection) recipesSection.style.display = 'none';
}

export function hideMealDetails() {

  if (mealDetails) mealDetails.style.display = 'none';
  if (searchSection) searchSection.style.display = 'block';
  if (categoriesSection) categoriesSection.style.display = 'block';
  if (recipesSection) recipesSection.style.display = 'block';
}


export function updateMealDetailsContent(meal) {
  if (!meal) return;

  const heroImage = document.querySelector('#meal-details img');
  if (heroImage) {
    heroImage.src = meal.strMealThumb;
    heroImage.alt = meal.strMeal;
  }


  const mealTitle = document.querySelector('#meal-details h1');
  if (mealTitle) {
    mealTitle.textContent = meal.strMeal;
  }


  const badges = document.querySelector('#meal-details .flex.items-center.gap-3');
  if (badges) {
    badges.innerHTML = `
      <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">
        ${meal.strCategory || 'Unknown'}
      </span>
      <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">
        ${meal.strArea || 'Unknown'}
      </span>
    `;
  }


  updateIngredientsList(meal);


  updateInstructions(meal);


  if (meal.strYoutube) {
    updateVideoSection(meal.strYoutube);
  }
}

function updateIngredientsList(meal) {
  const ingredientsContainer = document.querySelector('#meal-details .grid.grid-cols-1.md\\:grid-cols-2');
  
  if (!ingredientsContainer) return;


  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    
    if (ingredient && ingredient.trim()) {
      ingredients.push({
        measure: measure || '',
        ingredient: ingredient
      });
    }
  }


  let html = '';
  ingredients.forEach(ing => {
    html += `
      <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
        <input
          type="checkbox"
          class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
        />
        <span class="text-gray-700">
          <span class="font-medium text-gray-900">${ing.measure}</span> ${ing.ingredient}
        </span>
      </div>
    `;
  });

  ingredientsContainer.innerHTML = html;


  const ingredientCount = document.querySelector('#meal-details .text-sm.font-normal.text-gray-500.ml-auto');
  if (ingredientCount) {
    ingredientCount.textContent = `${ingredients.length} items`;
  }
}



function updateInstructions(meal) {
  const instructionsContainer = document.querySelector('#meal-details .space-y-4');
  
  if (!instructionsContainer || !meal.strInstructions) return;


  const instructions = meal.strInstructions
    .split(/(?:^|\n|\d+\.\s)/)
    .filter(step => step.trim())
    .slice(0, 8);

  let html = '';
  instructions.forEach((step, index) => {
    html += `
      <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
        <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
          ${index + 1}
        </div>
        <p class="text-gray-700 leading-relaxed pt-2">
          ${step.trim()}
        </p>
      </div>
    `;
  });

  instructionsContainer.innerHTML = html;
}



function updateVideoSection(youtubeUrl) {
  const videoFrame = document.querySelector('#meal-details iframe');
  
  if (!videoFrame || !youtubeUrl) return;

  
  let videoId = '';
  if (youtubeUrl.includes('youtube.com')) {
    const urlParams = new URL(youtubeUrl).searchParams;
    videoId = urlParams.get('v');
  } else if (youtubeUrl.includes('youtu.be')) {
    videoId = youtubeUrl.split('/').pop();
  }

  if (videoId) {
    videoFrame.src = `https://www.youtube.com/embed/${videoId}`;
  }
}



export function setupBackToMealsButton() {
  const backButton = document.getElementById('back-to-meals-btn');
  
  if (backButton) {
    backButton.addEventListener('click', () => {
      hideMealDetails();
    });
  }
}

export function showProductSection() {
  productsSection.style.display = 'block';
  recipesSection.style.display = 'none';
  mealDetails.style.display = 'none';
  foodlogSection.style.display = 'none';
  searchSection.style.display = 'none';
  categoriesSection.style.display = 'none';
}

export function hideProductSection() {
  productsSection.style.display = 'none';
}

export function showFoodlogSection() {
  foodlogSection.style.display = 'block';
  recipesSection.style.display = 'none';
  mealDetails.style.display = 'none';
  productsSection.style.display = 'none';
  searchSection.style.display = 'none';
  categoriesSection.style.display = 'none';
}

export function hideFoodlogSection() {
  foodlogSection.style.display = 'none';
}

export function showLogMealModal(meal) {
  const modal = document.getElementById('log-meal-modal');
  
  if (!modal) {
    console.warn('Log meal modal not found');
    return;
  }
  
  modal.setAttribute('data-meal-id', meal.idMeal);
  modal.setAttribute('data-meal-name', meal.strMeal);
  
  document.getElementById('modal-meal-image').src = meal.strMealThumb;
  document.getElementById('modal-meal-image').alt = meal.strMeal;
  document.getElementById('modal-meal-name').textContent = meal.strMeal;
  document.getElementById('modal-meal-category').textContent = meal.strCategory || 'Recipe';
  
  const estimatedCalories = Math.round(Math.random() * 200 + 300);
  const estimatedProtein = Math.round(Math.random() * 20 + 10);
  const estimatedCarbs = Math.round(Math.random() * 40 + 20);
  const estimatedFat = Math.round(Math.random() * 20 + 10);
  
  document.getElementById('modal-nutrition-calories').textContent = estimatedCalories;
  document.getElementById('modal-nutrition-protein').textContent = estimatedProtein + 'g';
  document.getElementById('modal-nutrition-carbs').textContent = estimatedCarbs + 'g';
  document.getElementById('modal-nutrition-fat').textContent = estimatedFat + 'g';
  
  document.getElementById('log-meal-quantity').value = 1;
  
  modal.style.display = 'flex';
}


export function hideLogMealModal() {
  document.getElementById('log-meal-modal').style.display = 'none';
}

export function setupNavigationListeners() {
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach((link, index) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      navLinks.forEach(l => {
        l.classList.remove('bg-emerald-50', 'text-emerald-700');
        l.classList.add('text-gray-600', 'hover:bg-gray-50');
      });
      
      link.classList.remove('text-gray-600', 'hover:bg-gray-50');
      link.classList.add('bg-emerald-50', 'text-emerald-700');
      
      if (index === 0) {
        recipesSection.style.display = 'block';
        categoriesSection.style.display = 'block';
        searchSection.style.display = 'block';
        productsSection.style.display = 'none';
        foodlogSection.style.display = 'none';
        mealDetails.style.display = 'none';
      } else if (index === 1) {
        showProductSection();
      } else if (index === 2) {
        showFoodlogSection();
      }
    });
  });
}

export function setupLogMealModalListeners() {
  
  cancelBtn.addEventListener('click', hideLogMealModal);
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) hideLogMealModal();
  });
  
  decreaseBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let qty = parseFloat(qtyInput.value);
    if (qty > 0.5) {
      qtyInput.value = (qty - 0.5).toFixed(1);
    }
  });
  
  increaseBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let qty = parseFloat(qtyInput.value);
    qtyInput.value = (qty + 0.5).toFixed(1);
  });
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    
    
    const logEntry = {
      id: mealId,
      name: mealName,
      
      
      timestamp: new Date().toLocaleTimeString()
    };
    
    addMealToFoodLog(logEntry);
    hideLogMealModal();
  });
}

export function addMealToFoodLog(mealEntry) {
  const loggedItemsList = document.getElementById('logged-items-list');
  
  if (!loggedItemsList) return;
  
  if (loggedItemsList.innerHTML.includes('No meals logged')) {
    loggedItemsList.innerHTML = '';
  }
  
  const mealItem = document.createElement('div');
  mealItem.className = 'flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors';
  mealItem.innerHTML = `
    <div class="flex items-center gap-4">
      <div class="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
        <i class="fa-solid fa-bowl-food text-emerald-600 text-lg"></i>
      </div>
      <div>
        <p class="font-semibold text-gray-900">${mealEntry.name}</p>
        <p class="text-xs text-gray-500">${mealEntry.timeOfDay} • ${mealEntry.quantity} servings</p>
      </div>
    </div>
    <button class="text-gray-400 hover:text-red-500 transition-colors remove-meal-btn" data-meal-id="${mealEntry.id}">
      <i class="fa-solid fa-trash text-lg"></i>
    </button>
  `;
  
  loggedItemsList.appendChild(mealItem);
  
  mealItem.querySelector('.remove-meal-btn').addEventListener('click', (e) => {
    e.target.closest('.flex').remove();
  });
}

export function setupLogMealButtonListener(meal) {
  const logBtn = document.getElementById('log-meal-btn');
  
  if (logBtn) {
    logBtn.addEventListener('click', () => {
      showLogMealModal(meal);
    });
  }
}
