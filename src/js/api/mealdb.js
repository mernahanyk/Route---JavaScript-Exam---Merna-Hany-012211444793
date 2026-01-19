const BASE_URL = "https://www.themealdb.com/api/json/v1/1/";

export async function getCategories() {
  const response = await fetch(`${BASE_URL}/categories.php`);

  const data = await response.json();

  return data.categories;
}

// getCategories().then((categories) => {
//   console.log(categories);
// })

export async function getMealsByCategory(category) {
  const response = await fetch(`${BASE_URL}/search.php?s=${category}`);

  const data = await response.json();

  return data.meals
}

// getMealsByCategory("chicken").then((categories) => {
//   console.log(categories);
// })

export async function getMealById(id) {
  const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);

  const data = await response.json();

  return data.meals[0]
}

export async function searchMeals(query) {
  const response = await fetch(`${BASE_URL}/search.php?s=${query}`);

  const data = await response.json();

  return data.meals
}

export async function getMealByCusine(cusine) {
  const response = await fetch(`${BASE_URL}/filter.php?a=${cusine}`);
  const data = await response.json();
  return data.meals;
}