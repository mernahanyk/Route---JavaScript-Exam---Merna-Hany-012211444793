const appState = {
  categories: [],
  meals: [],
  selectedCategory: "",
  searchQuery: "",
  setCategories(categories) {
    this.categories = categories;
  },
  setMeals(meals) {
    this.meals = meals;
  },
  setSelectedCategory(category) {
    this.selectedCategory = category;
  },
  setSearchQuery(query) {
    this.searchQuery = query;
  },
}

export { appState };