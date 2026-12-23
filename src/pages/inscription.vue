<script setup>
  import { ref, watchEffect } from 'vue'
  import { useRouter } from 'vue-router'
  import { useAuthStore } from '@/stores/auth'

  const authStore = useAuthStore()
  const router = useRouter()

  const email = ref('')
  const password = ref('')
  const passwordConfirmation = ref('')
  const showPassword = ref(false)
  const showPasswordConfirmation = ref(false)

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
          <v-card-title class="text-headline-small pt-5 pt-sm-6 px-4 px-sm-6 text-wrap" tag="h1">
            Créer un compte
          </v-card-title>

          <v-card-subtitle class="px-4 px-sm-6 pb-4 text-wrap">
            Créez votre compte pour ajouter vos recettes et gérer vos favoris.
          </v-card-subtitle>

          <v-divider />

          <v-card-text class="pa-4 pa-sm-6">
            <v-form @submit.prevent>
              <v-text-field
                v-model="email"
                autocomplete="email"
                class="mb-3"
                label="Adresse e-mail"
                prepend-inner-icon="mdi-email-outline"
                type="email"
                variant="outlined"
              />

              <v-text-field
                v-model="password"
                :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                autocomplete="new-password"
                class="mb-3"
                label="Mot de passe"
                prepend-inner-icon="mdi-lock-outline"
                :type="showPassword ? 'text' : 'password'"
                variant="outlined"
                @click:append-inner="showPassword = !showPassword"
              />

              <v-text-field
                v-model="passwordConfirmation"
                :append-inner-icon="showPasswordConfirmation ? 'mdi-eye-off' : 'mdi-eye'"
                autocomplete="new-password"
                label="Confirmer le mot de passe"
                prepend-inner-icon="mdi-lock-check-outline"
                :type="showPasswordConfirmation ? 'text' : 'password'"
                variant="outlined"
                @click:append-inner="showPasswordConfirmation = !showPasswordConfirmation"
              />
            </v-form>
          </v-card-text>

          <v-card-actions class="px-4 px-sm-6 pb-5 pb-sm-6">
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
