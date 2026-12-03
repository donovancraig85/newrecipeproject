(function(){
  const DEFAULT_RECIPE_CATEGORY='Meat Dishes & Casseroles';
  function recipeLines(value){return String(value||'').replace(/\\r\\n|\\r|\\n/g,'\n').split(/\n+/).map(line=>line.trim()).filter(Boolean)}
  function numberedInstructions(value){return recipeLines(value).map((line,index)=>`${index+1}. ${line.replace(/^\d{1,3}[.)]\s*/,'')}`).join('\n\n')}
  function toggleOptionalRecipeSections(recipe,byId){byId=byId||((id)=>document.getElementById(id));const description=String(recipe&&recipe.description||'').trim(),notes=String(recipe&&recipe.notes||'').trim();if(byId('dDesc'))byId('dDesc').textContent=description;if(byId('dNotes'))byId('dNotes').textContent=notes;if(byId('descriptionSection'))byId('descriptionSection').classList.toggle('hidden',!description);if(byId('notesSection'))byId('notesSection').classList.toggle('hidden',!notes)}
  function initializeRecipeCategoryControls(root){root=root||document;const api=window.CookbookCategories;if(!api)throw new Error('Category library did not load.');api.populateCategorySelect(root.getElementById('rCat'),{selected:DEFAULT_RECIPE_CATEGORY});api.populateCategorySelect(root.getElementById('pCategory'));api.populateCategorySelect(root.getElementById('randomCategory'),{includeAll:true,allLabel:'Any Category'})}
  function describeSelectedPages(files){return Array.from(files||[]).map((file,index)=>`${index+1}. ${file.name}`).join('\n')}
  window.RecipeCommon={DEFAULT_RECIPE_CATEGORY,recipeLines,numberedInstructions,toggleOptionalRecipeSections,initializeRecipeCategoryControls,describeSelectedPages};
})();
