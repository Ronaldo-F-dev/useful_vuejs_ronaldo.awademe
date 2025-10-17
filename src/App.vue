<template>
  <div id="app" class="min-h-screen bg-gradient-to-br from-blue-50 to-green-100">
    <nav class="bg-white shadow-lg">
      <div class="container mx-auto px-6 py-4">
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-4">
            <h1 class="text-2xl font-bold text-green-600">Useful API</h1>
            <span class="text-sm text-gray-500" v-if="currentUser">
              Welcome, {{ currentUser.name }}
            </span>
          </div>
          <div class="flex gap-4">
            <router-link to="/" class="text-gray-700 hover:text-green-600">
              Home
            </router-link>
            <button
                v-if="isAuthenticated"
                @click="logout"
                class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
    <div class="container mx-auto px-6 py-8">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      currentUser: null,
      isAuthenticated: false
    }
  },
  methods: {
    logout() {
      localStorage.removeItem('token')
      this.isAuthenticated = false
      this.currentUser = null
      this.$router.push('/login')
    }
  },
  mounted() {
    const token = localStorage.getItem('token')
    if (token) {
      this.isAuthenticated = true
      const user = localStorage.getItem('user')
      if (user) {
        this.currentUser = JSON.parse(user)
      }
    }
  }
}
</script>

<style scoped>
</style>