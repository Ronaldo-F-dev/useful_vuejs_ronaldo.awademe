<template>
  <div class="flex justify-center items-center min-h-screen">
    <div class="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
      <h1 class="text-2xl font-bold text-center mb-6 text-green-600">Create Account</h1>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <label for="name" class="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
          <input
            id="name"
            v-model="credentials.name"
            type="text"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
            placeholder="John Doe"
          />
        </div>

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
          <p class="text-xs text-gray-500 mt-1">Minimum 8 characters</p>
        </div>

        <div>
          <label for="password_confirm" class="block text-sm font-bold text-gray-700 mb-2">Confirm Password</label>
          <input
            id="password_confirm"
            v-model="credentials.password_confirm"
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
          {{ loading ? 'Creating account...' : 'Sign Up' }}
        </button>
      </form>

      <div class="text-center mt-6">
        <p class="text-gray-600">Already have an account?
          <router-link to="/login" class="text-green-600 font-bold hover:underline">
            Login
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
  name: "",
  email: '',
  password: '',
  password_confirm: '',
});
const error = ref( null);
const loading = ref(false);
const isFormValid = computed(() => {
  return credentials.value.name.trim() && credentials.value.email.trim() && credentials.value.password.trim() && credentials.value.password_confirm
})

const handleRegister = async () => {
  if (!isFormValid.value) return

  try {
    const response = await authStore.register(credentials.value);
    if(response.success === true){
      await router.push('/login')
    }
  } catch (error) {
    console.error('Erreur de connexion:', error)
  }
}
</script>
