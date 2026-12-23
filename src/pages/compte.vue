<script setup>
  import { useAuthStore } from '@/stores/auth'

  const authStore = useAuthStore()
</script>

<template>
  <v-container class="py-8">
    <h1 class="text-headline-small mb-6">Compte</h1>

    <v-card
      v-if="!authStore.isAuthenticated"
      border
      flat
      max-width="480"
      rounded="lg"
    >
      <v-card-title class="text-title-large pt-5 px-6">
        Bienvenue
      </v-card-title>

      <v-card-text class="px-6 text-body-medium">
        Vous n’êtes pas encore connecté. Créez un compte pour enregistrer vos recettes et vos favoris.
      </v-card-text>

      <v-card-actions class="px-6 pb-5">
        <v-btn
          color="primary"
          prepend-icon="mdi-account-plus-outline"
          to="/inscription"
          variant="flat"
        >
          Créer un compte
        </v-btn>
      </v-card-actions>
    </v-card>

    <v-alert
      v-else
      max-width="480"
      type="info"
      variant="tonal"
    >
      Vous êtes connecté. Les paramètres du compte seront ajoutés dans les prochaines tâches.
    </v-alert>
  </v-container>
</template>
