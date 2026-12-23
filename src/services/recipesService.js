const MOCK_FEATURED_RECIPES = [
  {
    id: 1,
    nom: 'Salade fraîcheur avocat',
    duree: '10 min',
    photo: null,
  },
  {
    id: 2,
    nom: 'Gaspacho andalou',
    duree: '15 min',
    photo: null,
  },
  {
    id: 3,
    nom: 'Wrap froid au houmous',
    duree: '10 min',
    photo: null,
  },
]

// TODO: Remplacer par un appel fetch vers l'API (ex: import.meta.env.VITE_API_URL)
export async function getFeaturedRecipes () {
  return MOCK_FEATURED_RECIPES.map(recipe => ({ ...recipe }))
}
