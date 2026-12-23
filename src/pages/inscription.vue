<script setup>
  import { watchEffect } from 'vue'
  import { useRouter } from 'vue-router'
  import { useAuthStore } from '@/stores/auth'

  const authStore = useAuthStore()
  const router = useRouter()

  watchEffect(() => {
    if (authStore.isAuthenticated) {
      router.replace('/compte')
    }
  })
</script>

<template>
  <v-container class="py-8">
    <v-row justify="center">
      <v-col cols="12" md="6" sm="8">
        <v-card border flat rounded="lg">
          <v-card-title class="text-headline-small pt-6 px-6">
            Créer un compte
          </v-card-title>

          <v-card-subtitle class="px-6 pb-4 text-wrap">
            Créez votre compte pour ajouter vos recettes et gérer vos favoris.
          </v-card-subtitle>

          <v-divider />

          <v-card-text class="pa-6">
            <v-alert
              density="compact"
              type="info"
              variant="tonal"
            >
              Les champs du formulaire d’inscription seront ajoutés dans l’étape suivante.
            </v-alert>
          </v-card-text>

          <v-card-actions class="px-6 pb-6">
            <v-btn
              prepend-icon="mdi-arrow-left"
              to="/compte"
              variant="text"
            >
              Retour
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
