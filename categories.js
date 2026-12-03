export const RECIPE_CATEGORIES = [
  'Appetizers','Breakfast','Breads & Muffins','Sides & Salads','Sandwiches & Wraps',
  'Meat Dishes & Casseroles','Soups & Stews','Crock-Pot Collection','Vegetarian',
  'Cookies & Bars','Cakes & Pies','Candy & No-Bake Sweets','Snacks','Healthier Choices',
  'Kid-Friendly','Sauces & Dips','Beverages'
];

export function populateCategorySelect(select, { includeAll = false, allLabel = 'All Recipes', selected = '' } = {}) {
  if (!select) return;
  select.innerHTML = '';
  if (includeAll) select.add(new Option(allLabel, 'All'));
  RECIPE_CATEGORIES.forEach(category => select.add(new Option(category, category)));
  if (selected && [...select.options].some(option => option.value === selected)) select.value = selected;
}
