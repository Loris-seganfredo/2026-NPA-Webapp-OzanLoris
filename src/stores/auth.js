import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  // null = visiteur ; sera alimenté par l'API / BDD ({ id, email, role })
  const user = ref(null)

  const isAuthenticated = computed(() => user.value !== null)
  const role = computed(() => user.value?.role ?? 'visiteur')
  const isAdmin = computed(() => role.value === 'admin')

  return {
    user,
    isAuthenticated,
    role,
    isAdmin,
  }
})
