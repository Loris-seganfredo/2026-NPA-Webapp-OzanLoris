<script setup>
  import { computed, ref } from 'vue'
  import { compterFiltres, creerFiltres, MAX_CALORIES } from '@/utils/filtresIngredients.js'

  const filtres = defineModel({ type: Object, required: true })
  const ouvert = ref(false)
  const tagsOuverts = ref(false)
  const nombre = computed(() => compterFiltres(filtres.value))

  // On peut vider le champ pour saisir un nouveau nombre sans faire sauter le curseur à zéro.
  const saisie = ref(null)

  function saisirCalories (texte) {
    saisie.value = texte
    if (texte !== '') {
      const caloriesMax = Math.max(0, Math.min(MAX_CALORIES, Math.round(Number(texte))))
      filtres.value = { ...filtres.value, caloriesMax }
    }
  }

  function deplacerCurseur (caloriesMax) {
    saisie.value = null
    filtres.value = { ...filtres.value, caloriesMax }
  }
</script>

<template>
  <div class="mx-3 mx-sm-0 mt-4">
    <div class="d-flex align-center ga-2">
      <slot />

      <v-badge
        class="ms-auto"
        color="primary"
        :content="nombre"
        :model-value="nombre > 0"
        :offset-x="4"
        :offset-y="4"
      >
        <v-btn
          aria-controls="filtres-ingredients"
          :aria-expanded="ouvert"
          :aria-label="'Filtres des ingrédients (' + nombre + ')'"
          color="primary"
          :icon="!!$slots.default"
          variant="tonal"
          @click="ouvert = !ouvert"
        >
          <span v-if="!$slots.default" class="me-2">Filtres</span>

          <v-icon :icon="ouvert ? 'mdi-chevron-up' : 'mdi-chevron-down'" />
        </v-btn>
      </v-badge>
    </div>

    <v-sheet
      v-show="ouvert"
      id="filtres-ingredients"
      aria-label="Filtres des ingrédients"
      border
      class="mt-2 pa-3 pa-sm-4"
      rounded="lg"
      tag="section"
    >
      <v-row density="compact">
        <v-col cols="12" sm="6">
          <h2 class="ma-0 py-1 text-body-large font-weight-medium">Catégorie</h2>

          <div class="d-flex flex-wrap ga-3">
            <v-checkbox
              v-for="categorie in ['Fruit', 'Légume']"
              :key="categorie"
              color="primary"
              density="compact"
              hide-details
              :label="categorie"
              :model-value="filtres.categories"
              :value="categorie"
              @update:model-value="filtres = { ...filtres, categories: $event }"
            />
          </div>
        </v-col>

        <v-col cols="12" sm="6">
          <v-btn
            :append-icon="tagsOuverts ? 'mdi-chevron-up' : 'mdi-chevron-down'"
            aria-controls="tags-ingredients"
            :aria-expanded="tagsOuverts"
            color="primary"
            variant="tonal"
            @click="tagsOuverts = !tagsOuverts"
          >
            @TAG
          </v-btn>

          <div v-if="tagsOuverts" id="tags-ingredients" class="d-flex flex-wrap ga-3">
            <v-checkbox
              v-for="tag in ['Végétarien', 'Végane']"
              :key="tag"
              color="primary"
              density="compact"
              hide-details
              :label="tag"
              :model-value="filtres.tags"
              :value="tag"
              @update:model-value="filtres = { ...filtres, tags: $event }"
            />
          </div>
        </v-col>
      </v-row>

      <v-divider class="my-3" />

      <div class="d-flex align-center justify-space-between ga-2">
        <label class="font-weight-medium" for="calories-max">
          Calories maximales <span class="text-no-wrap">pour 100 g</span>
        </label>

        <v-text-field
          id="calories-max"
          class="flex-grow-0"
          density="compact"
          hide-details
          inputmode="numeric"
          :max="MAX_CALORIES"
          :min="0"
          min-width="120"
          :model-value="saisie ?? filtres.caloriesMax"
          suffix="kcal"
          type="number"
          variant="outlined"
          width="120"
          @blur="saisie = null"
          @update:model-value="saisirCalories"
        />
      </div>

      <v-slider
        color="primary"
        hide-details
        :max="MAX_CALORIES"
        :min="0"
        :model-value="filtres.caloriesMax"
        name="Calories maximales pour 100 g"
        :step="1"
        @update:model-value="deplacerCurseur"
      />

      <div class="d-flex justify-space-between text-caption">
        <span>0</span>
        <span>1 000 kcal</span>
      </div>

      <div class="d-flex justify-end mt-2">
        <v-btn
          color="primary"
          :disabled="nombre === 0"
          prepend-icon="mdi-restore"
          size="small"
          variant="text"
          @click="filtres = creerFiltres()"
        >
          Réinitialiser les filtres
        </v-btn>
      </div>
    </v-sheet>
  </div>
</template>
