<script setup>
  import { computed, ref } from 'vue'
  import ListeCatalogue from '@/components/ListeCatalogue.vue'
  import RechercheIngredient from '@/components/RechercheIngredient.vue'
  import { ingredients, recettes } from '@/data/catalogue.js'
  import { rechercherIngredients } from '@/utils/rechercheIngredients.js'

  // La sélection reste locale à cette page et revient sur Ingrédients à son ouverture.
  const ongletActif = ref('ingredients')

  // La recherche reste en mémoire entre les onglets et concerne uniquement les ingrédients.
  const recherche = ref('')
  const resultats = computed(() => rechercherIngredients(ingredients, recherche.value))
</script>

<template>
  <v-container class="px-0 px-sm-4">
    <h1 id="titre-catalogue" class="d-sr-only">Ingrédients et recettes</h1>

    <!-- Les visiteurs voient aussi l'onglet Mes recettes. Seul son contenu sera privé. -->
    <v-tabs
      v-model="ongletActif"
      aria-labelledby="titre-catalogue"
      class="border-b"
      color="primary"
      grow
    >
      <v-tab value="ingredients">Ingrédients</v-tab>
      <v-tab value="mes-recettes">Mes recettes</v-tab>
      <v-tab value="recettes">Recettes</v-tab>
    </v-tabs>

    <template v-if="ongletActif === 'ingredients'">
      <RechercheIngredient v-model="recherche" :aucun-resultat="resultats.length === 0" />
      <ListeCatalogue v-if="resultats.length > 0" :elements="resultats" />
    </template>

    <ListeCatalogue v-else-if="ongletActif === 'recettes'" :elements="recettes" />
  </v-container>
</template>
