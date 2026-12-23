<script setup>
  import { useDisplay } from 'vuetify'

  const { mdAndUp } = useDisplay()

  const items = [
    { title: 'Accueil', icon: 'mdi-home', to: '/' },
    { title: 'Ingrédients et recettes', icon: 'mdi-fridge', to: '/ingredients' },
    { title: 'Favoris', icon: 'mdi-heart', to: '/favoris' },
    { title: 'Compte', icon: 'mdi-account', to: '/compte' },
  ]
</script>

<template>
  <v-app-bar color="transparent" flat tag="nav">
    <v-spacer />

    <v-sheet border class="d-flex me-3" rounded>
      <template v-if="mdAndUp">
        <v-btn
          v-for="item in items"
          :key="item.to"
          :exact="item.to === '/'"
          :prepend-icon="item.icon"
          :to="item.to"
          variant="text"
        >
          {{ item.title }}
        </v-btn>
      </template>

      <template v-else>
        <v-btn
          v-for="item in items"
          :key="item.to"
          :aria-label="item.title"
          :exact="item.to === '/'"
          :icon="item.icon"
          :to="item.to"
          variant="text"
        />
      </template>
    </v-sheet>
  </v-app-bar>
</template>
