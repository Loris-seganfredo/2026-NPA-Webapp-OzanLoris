<script setup>
  import { computed, onMounted } from 'vue'
  import { useDisplay } from 'vuetify'
  import RecipeCard from '@/components/RecipeCard.vue'
  import { useRecipesStore } from '@/stores/recipes'

  const recipesStore = useRecipesStore()
  const { width, height } = useDisplay()

  const sloganWords = ['Mangez', 'Vos', 'Restes']

  const isCompactLandscape = computed(() => height.value < 500 && width.value > height.value)

  onMounted(() => {
    recipesStore.fetchFeaturedRecipes()
  })
</script>

<template>
  <v-container class="fill-height py-2">
    <v-sheet
      class="d-flex flex-column justify-space-evenly w-100 fill-height ga-2"
      color="transparent"
    >
      <h1 class="d-sr-only">Mangez vos restes</h1>

      <v-alert
        v-if="recipesStore.error"
        density="compact"
        type="error"
        variant="tonal"
      >
        {{ recipesStore.error }}
      </v-alert>

      <template v-if="isCompactLandscape">
        <p class="text-title-large font-weight-medium text-center my-0">
          {{ sloganWords.join(' ') }}
        </p>

        <v-row align="stretch" class="flex-grow-0" dense justify="center">
          <v-col
            v-for="(word, index) in sloganWords"
            :key="word"
            cols="4"
          >
            <v-skeleton-loader
              v-if="recipesStore.loading"
              border
              class="mx-auto"
              max-width="300"
              rounded="lg"
              type="image, list-item"
            />

            <RecipeCard
              v-else-if="recipesStore.featuredRecipes[index]"
              image-height="clamp(72px, 30svh, 130px)"
              :recipe="recipesStore.featuredRecipes[index]"
            />
          </v-col>
        </v-row>
      </template>

      <template v-else>
        <v-row
          v-for="(word, index) in sloganWords"
          :key="word"
          align="center"
          class="flex-grow-0"
          justify="space-around"
          no-gutters
        >
          <v-col
            cols="7"
            md="5"
            :order="index % 2 === 0 ? 1 : 2"
            sm="6"
          >
            <v-skeleton-loader
              v-if="recipesStore.loading"
              border
              class="mx-auto"
              max-width="300"
              rounded="lg"
              type="image, list-item"
            />

            <RecipeCard
              v-else-if="recipesStore.featuredRecipes[index]"
              :recipe="recipesStore.featuredRecipes[index]"
            />
          </v-col>

          <v-col
            class="d-flex justify-center px-2"
            cols="5"
            md="5"
            :order="index % 2 === 0 ? 2 : 1"
            sm="6"
          >
            <p class="text-headline-small text-sm-display-medium text-md-display-large font-weight-medium text-center my-0">
              {{ word }}
            </p>
          </v-col>
        </v-row>
      </template>
    </v-sheet>
  </v-container>
</template>
