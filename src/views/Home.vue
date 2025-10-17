<template>
  <div class="space-y-12">
    <!-- Hero Section -->
    <div class="bg-gradient-to-r from-green-600 to-green-600 text-white rounded-lg p-12 text-center">
      <h1 class="text-4xl font-bold mb-4">Welcome to Useful API</h1>
      <p class="text-xl mb-8">A complete modular application for URL shortening, wallet management, marketplace, time tracking, and investment portfolio</p>
      <div class="flex gap-4 justify-center">
        <router-link 
          to="/login" 
          class="bg-white text-green-600 px-6 py-3 rounded font-bold hover:bg-gray-100"
        >
          Login
        </router-link>
        <router-link 
          to="/register" 
          class="border-2 border-white text-white px-6 py-3 rounded font-bold hover:bg-white hover:text-green-600"
        >
          Sign Up
        </router-link>
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      <div class="bg-white rounded-lg shadow-lg p-6">
        <div class="text-3xl mb-4">🔗</div>
        <h3 class="font-bold text-lg mb-2">URL Shortener</h3>
        <p class="text-gray-600 text-sm">Create short, trackable links with custom codes</p>
      </div>

      <div class="bg-white rounded-lg shadow-lg p-6">
        <div class="text-3xl mb-4">💰</div>
        <h3 class="font-bold text-lg mb-2">Wallet</h3>
        <p class="text-gray-600 text-sm">Manage balance, transfer funds, and track transactions</p>
      </div>

      <div class="bg-white rounded-lg shadow-lg p-6">
        <div class="text-3xl mb-4">🛒</div>
        <h3 class="font-bold text-lg mb-2">Marketplace</h3>
        <p class="text-gray-600 text-sm">Sell products, manage stock, and process orders</p>
      </div>

      <div class="bg-white rounded-lg shadow-lg p-6">
        <div class="text-3xl mb-4">⏱️</div>
        <h3 class="font-bold text-lg mb-2">Time Tracker</h3>
        <p class="text-gray-600 text-sm">Track work sessions and analyze productivity</p>
      </div>

      <div class="bg-white rounded-lg shadow-lg p-6">
        <div class="text-3xl mb-4">📈</div>
        <h3 class="font-bold text-lg mb-2">Investment</h3>
        <p class="text-gray-600 text-sm">Manage portfolio and track investment gains</p>
      </div>
    </div>

    <div class="bg-white rounded-lg shadow-lg p-8">
      <h2 class="text-2xl font-bold mb-6">How It Works</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div class="text-4xl font-bold text-green-600 mb-4">1</div>
          <h3 class="font-bold mb-2">Create Account</h3>
          <p class="text-gray-600">Sign up with your email and secure password</p>
        </div>
        <div>
          <div class="text-4xl font-bold text-green-600 mb-4">2</div>
          <h3 class="font-bold mb-2">Activate Modules</h3>
          <p class="text-gray-600">Choose the features you want to use</p>
        </div>
        <div>
          <div class="text-4xl font-bold text-green-600 mb-4">3</div>
          <h3 class="font-bold mb-2">Start Using</h3>
          <p class="text-gray-600">Access all active modules from your dashboard</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>
