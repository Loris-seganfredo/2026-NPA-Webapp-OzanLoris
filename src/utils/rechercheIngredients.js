function normaliser (texte) {
  // Séparer les accents des lettres permet de retrouver « Maïs » en tapant « mais ».
  return texte.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
}

export function rechercherIngredients (ingredients, recherche) {
  const terme = normaliser(recherche)
  if (!terme) {
    return ingredients
  }

  return ingredients.filter(ingredient => normaliser(ingredient.nom).includes(terme))
}
