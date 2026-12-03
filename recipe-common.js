import { RECIPE_CATEGORIES, populateCategorySelect } from './categories.js';

export { RECIPE_CATEGORIES, populateCategorySelect };
export const DEFAULT_RECIPE_CATEGORY = 'Meat Dishes & Casseroles';

export function recipeLines(value) {
  return String(value || '').replace(/\\r\\n|\\r|\\n/g, '\n').split(/\n+/).map(line => line.trim()).filter(Boolean);
}

export function numberedInstructions(value) {
  return recipeLines(value).map((line, index) => `${index + 1}. ${line.replace(/^\d{1,3}[.)]\s*/, '')}`).join('\n\n');
}

export function toggleOptionalRecipeSections(recipe, byId = id => document.getElementById(id)) {
  const description = String(recipe?.description || '').trim();
  const notes = String(recipe?.notes || '').trim();
  if (byId('dDesc')) byId('dDesc').textContent = description;
  if (byId('dNotes')) byId('dNotes').textContent = notes;
  if (byId('descriptionSection')) byId('descriptionSection').classList.toggle('hidden', !description);
  if (byId('notesSection')) byId('notesSection').classList.toggle('hidden', !notes);
}

export function initializeRecipeCategoryControls(root = document) {
  populateCategorySelect(root.getElementById('rCat'), { selected: DEFAULT_RECIPE_CATEGORY });
  populateCategorySelect(root.getElementById('pCategory'));
  populateCategorySelect(root.getElementById('randomCategory'), { includeAll: true, allLabel: 'Any Category' });
}

export function describeSelectedPages(files) {
  return [...files].map((file, index) => `${index + 1}. ${file.name}`).join('\n');
}
