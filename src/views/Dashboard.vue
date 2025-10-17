<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">Dashboard</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <router-link
        to="/modules"
        class="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer"
      >
        <div class="text-4xl mb-4">⚙️</div>
        <h2 class="text-xl font-bold mb-2">Module Management</h2>
        <p class="text-gray-600 text-sm">Activate or deactivate modules</p>
      </router-link>
      <router-link
        to="/url-shortener"
        class="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer"
      >
        <div class="text-4xl mb-4">🔗</div>
        <h2 class="text-xl font-bold mb-2">URL Shortener</h2>
        <p class="text-gray-600 text-sm">Create and manage short links</p>
      </router-link>

      <router-link
        to="/wallet"
        class="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer"
      >
        <div class="text-4xl mb-4">💰</div>
        <h2 class="text-xl font-bold mb-2">Wallet</h2>
        <p class="text-gray-600 text-sm">Manage your funds</p>
      </router-link>




    </div>
  </div>
</template>

<script>
export default {
  name: 'Dashboard'
}
</script>
