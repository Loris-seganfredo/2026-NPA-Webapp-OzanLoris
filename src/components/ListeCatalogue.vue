<script setup>
  // Les deux catalogues partagent la même présentation, quelle que soit la source des données.
  defineProps({
    elements: {
      type: Array,
      required: true,
    },
  })
</script>

<template>
  <v-row class="px-3 px-sm-0 mt-4" density="comfortable" tag="ul">
    <!-- Sur les 12 colonnes de Vuetify, chaque carte en occupe 6, 4 ou 3 selon la largeur. -->
    <v-col
      v-for="element in elements"
      :key="element.id"
      class="d-flex"
      cols="6"
      md="3"
      sm="4"
      tag="li"
    >
      <v-card border class="w-100" flat rounded="lg">
        <v-img
          alt=""
          :aspect-ratio="3 / 2"
          cover
          :src="element.image"
        />

        <p class="ma-0 pa-3 font-weight-medium">{{ element.nom }}</p>
      </v-card>
    </v-col>
  </v-row>
</template>
