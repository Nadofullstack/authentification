<template>
  <header class="bg-white border-b shadow-sm p-4 flex justify-between items-center">
    <h1 class="text-lg font-semibold text-gray-700">Tableau de bord</h1>
    <div v-if="user" class="flex items-center gap-4">
      <span class="text-gray-500 text-sm">{{ user.email }}</span>
      <button @click="handleLogout" class="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700">
        Déconnexion
      </button>
    </div>
  </header>
</template>

<script setup>
import { useAuth } from '@/composables/auth'

const { user, logout } = useAuth()

const handleLogout = () => {
  logout()
}
</script>