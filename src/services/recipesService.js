import { recettes } from '@/data/catalogue.js'

const FEATURED_RECIPE_DURATIONS = {
  1: '10 min',
  2: '15 min',
  3: '10 min',
}

const FEATURED_RECIPE_IDS = [1, 2, 3]

// TODO: Remplacer par un appel fetch vers l'API (ex: import.meta.env.VITE_API_URL)
export async function getFeaturedRecipes () {
  return FEATURED_RECIPE_IDS
    .map(id => recettes.find(recette => recette.id === id))
    .filter(Boolean)
    .map(recette => ({
      id: recette.id,
      nom: recette.nom,
      duree: FEATURED_RECIPE_DURATIONS[recette.id],
      photo: recette.image,
    }))
}
