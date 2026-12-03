(function(){
  const RECIPE_CATEGORIES = [
    'Appetizers','Breakfast','Breads & Muffins','Sides & Salads','Sandwiches & Wraps',
    'Meat Dishes & Casseroles','Soups & Stews','Crock-Pot Collection','Vegetarian',
    'Cookies & Bars','Cakes & Pies','Candy & No-Bake Sweets','Snacks','Healthier Choices',
    'Kid-Friendly','Sauces & Dips','Beverages'
  ];
  function populateCategorySelect(select, options){
    options=options||{};
    if(!select)return;
    select.innerHTML='';
    if(options.includeAll)select.add(new Option(options.allLabel||'All Recipes','All'));
    RECIPE_CATEGORIES.forEach(category=>select.add(new Option(category,category)));
    if(options.selected&&Array.from(select.options).some(option=>option.value===options.selected))select.value=options.selected;
  }
  window.CookbookCategories={RECIPE_CATEGORIES,populateCategorySelect};
})();
