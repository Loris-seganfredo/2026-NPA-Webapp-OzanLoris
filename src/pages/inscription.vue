<script setup>
  import { ref, watchEffect } from 'vue'
  import { useRouter } from 'vue-router'
  import { useDisplay } from 'vuetify'
  import { useAuthStore } from '@/stores/auth'

  const authStore = useAuthStore()
  const router = useRouter()
  const { xs } = useDisplay()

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
    <v-card
      border
      class="mx-auto"
      flat
      max-width="520"
      rounded="lg"
    >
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
            autocomplete="new-password"
            class="mb-3"
            label="Mot de passe"
            prepend-inner-icon="mdi-lock-outline"
            :type="showPassword ? 'text' : 'password'"
            variant="outlined"
          >
            <template #append-inner>
              <v-btn
                :aria-label="showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'"
                density="compact"
                :icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                size="small"
                variant="text"
                @click.stop="showPassword = !showPassword"
                @mousedown.stop.prevent
              />
            </template>
          </v-text-field>

          <v-text-field
            v-model="passwordConfirmation"
            autocomplete="new-password"
            :label="xs ? 'Confirmation' : 'Confirmer le mot de passe'"
            prepend-inner-icon="mdi-lock-check-outline"
            :type="showPasswordConfirmation ? 'text' : 'password'"
            variant="outlined"
          >
            <template #append-inner>
              <v-btn
                :aria-label="showPasswordConfirmation ? 'Masquer la confirmation du mot de passe' : 'Afficher la confirmation du mot de passe'"
                density="compact"
                :icon="showPasswordConfirmation ? 'mdi-eye-off' : 'mdi-eye'"
                size="small"
                variant="text"
                @click.stop="showPasswordConfirmation = !showPasswordConfirmation"
                @mousedown.stop.prevent
              />
            </template>
          </v-text-field>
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
  </v-container>
</template>
