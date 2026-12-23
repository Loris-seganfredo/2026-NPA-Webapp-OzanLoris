<script setup>
  import { useDisplay } from 'vuetify'

  // La page garde la saisie quand on passe d'un onglet à l'autre.
  const recherche = defineModel({ type: String, required: true })
  const { xs } = useDisplay()
</script>

<template>
  <v-text-field
    v-model="recherche"
    aria-label="Rechercher un ingrédient"
    autocomplete="off"
    class="mx-3 mx-sm-0 mt-4"
    color="primary"
    hide-details
    inputmode="search"
    :placeholder="xs ? 'Rechercher…' : 'Rechercher un ingrédient'"
    variant="outlined"
  >
    <!-- L'étiquette reste visible sans faire partie du texte recherché. -->
    <template #prepend-inner>
      <v-icon icon="mdi-magnify" />
      <v-chip class="mx-2" color="primary" size="small">@Ingrédient</v-chip>
    </template>
  </v-text-field>
</template>
