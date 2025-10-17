<template>
  <div class="flex justify-center items-center min-h-screen">
    <div class="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
      <h1 class="text-2xl font-bold text-center mb-6 text-green-600">Login</h1>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label for="email" class="block text-sm font-bold text-gray-700 mb-2">Email</label>
          <input
            id="email"
            v-model="credentials.email"
            type="email"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label for="password" class="block text-sm font-bold text-gray-700 mb-2">Password</label>
          <input
            id="password"
            v-model="credentials.password"
            type="password"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
            placeholder="••••••••"
          />
        </div>

        <div v-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {{ error }}
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
        >
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>
      </form>

      <div class="text-center mt-6">
        <p class="text-gray-600">Don't have an account?
          <router-link to="/register" class="text-green-600 font-bold hover:underline">
            Sign up
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>
<script setup>
import { useAuthStore } from '@/stores/authStore'
import {computed, ref} from "vue";
import {useRouter} from "vue-router";
const authStore = useAuthStore()
const router = useRouter()
const credentials = ref({
  email: '',
  password: ''
});
const error = ref( null);
const loading = ref(false);
const isFormValid = computed(() => {
  return credentials.value.email.trim() && credentials.value.password.trim()
})

const handleLogin = async () => {
  if (!isFormValid.value) return

  try {
    const response = await authStore.login(credentials.value);
    if(response.success === true){
      await router.push('/dashboard')
    }
  } catch (error) {
    console.error('Erreur de connexion:', error)
  }
}


</script>
