<template>
  <div>
    <h1 class="text-2xl font-semibold text-gray-800">Bienvenue, <span class="text-orange-700"> {{ user?.name }}</span></h1>
    <p class="text-gray-600">Ceci est votre tableau de bord.</p>
  </div>
</template>

<script setup>
import { useAuth } from '@/composables/auth'

const { user } = useAuth()
</script>