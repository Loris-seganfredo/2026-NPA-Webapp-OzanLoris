export const MAX_CALORIES = 1000

// Une nouvelle sélection indépendante à chaque ouverture de page ou réinitialisation.
export function creerFiltres () {
  return { categories: [], tags: [], caloriesMax: MAX_CALORIES }
}

export function compterFiltres ({ categories, tags, caloriesMax }) {
  return categories.length + tags.length + (caloriesMax < MAX_CALORIES ? 1 : 0)
}

export function filtrerIngredients (ingredients, { categories, tags, caloriesMax }) {
  return ingredients.filter(ingredient => {
    // Une des catégories suffit, mais tous les tags cochés doivent correspondre.
    const bonneCategorie = categories.length === 0 || categories.includes(ingredient.categorie)
    const bonsTags = tags.every(tag => ingredient.tags.includes(tag))

    return bonneCategorie && bonsTags && ingredient.kcalPour100g <= caloriesMax
  })
}
