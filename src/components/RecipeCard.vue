<script setup>
  defineProps({
    recipe: {
      type: Object,
      required: true,
    },
    imageHeight: {
      type: String,
      default: 'clamp(84px, 18svh, 200px)',
    },
  })
</script>

<template>
  <v-card
    border
    class="mx-auto h-100"
    flat
    max-width="300"
    rounded="lg"
  >
    <v-responsive class="position-relative" :height="imageHeight">
      <v-img
        v-if="recipe.photo"
        :alt="recipe.nom"
        cover
        height="100%"
        :src="recipe.photo"
      />

      <v-sheet
        v-else
        class="d-flex flex-column align-center justify-center fill-height"
        color="surface-variant"
      >
        <v-icon icon="mdi-image-outline" size="40" />
        <span class="text-body-medium mt-1">Photo #{{ recipe.id }}</span>
      </v-sheet>

      <v-chip
        class="position-absolute bottom-0 right-0 ma-2"
        color="surface"
        density="compact"
        prepend-icon="mdi-clock-outline"
        size="small"
        variant="flat"
      >
        {{ recipe.duree }}
      </v-chip>
    </v-responsive>

    <v-divider />

    <v-card-text class="pa-2 pa-sm-3">
      <div class="text-title-small text-sm-title-medium text-wrap">
        {{ recipe.nom }}
      </div>
    </v-card-text>
  </v-card>
</template>
