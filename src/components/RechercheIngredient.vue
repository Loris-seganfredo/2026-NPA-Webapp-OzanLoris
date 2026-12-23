<script setup>
  import { useTemplateRef } from 'vue'
  import { useDisplay } from 'vuetify'

  defineProps({
    aucunResultat: Boolean,
  })

  // La page garde la saisie quand on passe d'un onglet à l'autre.
  const recherche = defineModel({ type: String, required: true })
  const champ = useTemplateRef('champ')
  const { xs } = useDisplay()

  function effacer () {
    recherche.value = ''
    champ.value.focus()
  }
</script>

<template>
  <v-text-field
    ref="champ"
    v-model="recherche"
    aria-label="Rechercher un ingrédient"
    autocomplete="off"
    class="mx-3 mx-sm-0 mt-4"
    color="primary"
    hide-details
    inputmode="search"
    :placeholder="xs ? 'Rechercher…' : 'Rechercher un ingrédient'"
    variant="outlined"
    @keydown.esc="effacer"
  >
    <!-- L'étiquette reste visible sans faire partie du texte recherché. -->
    <template #prepend-inner>
      <v-icon icon="mdi-magnify" />
      <v-chip class="mx-2" color="primary" size="small">@Ingrédient</v-chip>
    </template>

    <template #append-inner>
      <v-btn
        v-if="recherche"
        aria-label="Effacer la recherche"
        icon="mdi-close"
        size="small"
        variant="text"
        @click="effacer"
      />
    </template>
  </v-text-field>

  <!-- Le lecteur d'écran annonce le message sans interrompre la saisie. -->
  <div role="status">
    <p v-if="aucunResultat" class="mt-6 px-3 text-center">
      Aucun ingrédient trouvé. Essayez un autre nom.
    </p>
  </div>
</template>
