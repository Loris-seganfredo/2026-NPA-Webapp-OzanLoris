<script setup>
  import { computed, ref } from 'vue'
  import FiltresIngredients from '@/components/FiltresIngredients.vue'
  import ListeCatalogue from '@/components/ListeCatalogue.vue'
  import RechercheIngredient from '@/components/RechercheIngredient.vue'
  import { ingredients, recettes } from '@/data/catalogue.js'
  import { creerFiltres, filtrerIngredients } from '@/utils/filtresIngredients.js'
  import { rechercherIngredients } from '@/utils/rechercheIngredients.js'

  // La sélection reste locale à cette page et revient sur Ingrédients à son ouverture.
  const ongletActif = ref('ingredients')

  // Les critères restent sur la page même si on quitte temporairement l'onglet.
  const filtres = ref(creerFiltres())
  const recherche = ref('')

  // Filtrer les correspondances permet de réinitialiser les critères sans perdre la recherche.
  const correspondances = computed(() => rechercherIngredients(ingredients, recherche.value))
  const resultats = computed(() => filtrerIngredients(correspondances.value, filtres.value))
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
      <FiltresIngredients v-model="filtres">
        <RechercheIngredient v-model="recherche" />
      </FiltresIngredients>

      <!-- Le lecteur d'écran annonce pourquoi la liste est vide sans déplacer le focus. -->
      <div class="px-3 text-center" role="status">
        <p v-if="correspondances.length === 0" class="mt-6">
          Aucun ingrédient trouvé. Essayez un autre nom.
        </p>

        <p v-else-if="resultats.length === 0" class="mt-6">
          Aucun ingrédient trouvé. Modifiez vos filtres.
        </p>
      </div>

      <ListeCatalogue v-if="resultats.length > 0" :elements="resultats" />
    </template>

    <ListeCatalogue v-else-if="ongletActif === 'recettes'" :elements="recettes" />
  </v-container>
</template>
