import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getFeaturedRecipes } from '@/services/recipesService'

export const useRecipesStore = defineStore('recipes', () => {
  const featuredRecipes = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchFeaturedRecipes () {
    loading.value = true
    error.value = null

    try {
      featuredRecipes.value = await getFeaturedRecipes()
    } catch {
      error.value = 'Impossible de charger les recettes.'
    } finally {
      loading.value = false
    }
  }

  return {
    featuredRecipes,
    loading,
    error,
    fetchFeaturedRecipes,
  }
})
