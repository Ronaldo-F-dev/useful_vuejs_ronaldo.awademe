<template>
  <div>
    <div class="mb-8">
      <h1 class="text-3xl font-bold mb-2">💰 Wallet</h1>
      <p class="text-gray-600">Manage your funds and transfers</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Balance Card -->
      <div class="lg:col-span-1 bg-gradient-to-br from-indigo-600 to-blue-600 text-white rounded-lg shadow-lg p-8">
        <p class="text-sm opacity-90 mb-2">Current Balance</p>
        <h2 class="text-4xl font-bold mb-6">{{ balance }} FCFA</h2>
        <div class="space-y-2 text-sm">
          <p>💳 Card on file: **** **** **** 4242</p>
          <p>📅 Last update: {{ new Date().toLocaleDateString() }}</p>
        </div>
      </div>

      <!-- Actions -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Transfer -->
        <div class="bg-white rounded-lg shadow-lg p-6">
          <h3 class="text-xl font-bold mb-4">Transfer Funds</h3>
          <form @submit.prevent="handleTransfer" class="space-y-4">
            <div>
              <label for="receiver" class="block text-sm font-bold text-gray-700 mb-2">Receiver Email</label>
              <input
                id="receiver"
                v-model="transferForm.receiver_id"
                type="email"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-indigo-600"
                placeholder="recipient@example.com"
              />
            </div>
            <div>
              <label for="amount" class="block text-sm font-bold text-gray-700 mb-2">Amount (FCFA)</label>
              <input
                id="amount"
                v-model.number="transferForm.amount"
                type="number"
                step="0.01"
                min="0"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-indigo-600"
                placeholder="100.00"
              />
            </div>
            <div v-if="transferError" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm">
              {{ transferError }}
            </div>
            <button
              type="submit"
              :disabled="transferLoading"
              class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
            >
              {{ transferLoading ? 'Processing...' : 'Send Transfer' }}
            </button>
          </form>
        </div>

        <!-- Top Up -->
        <div class="bg-white rounded-lg shadow-lg p-6">
          <h3 class="text-xl font-bold mb-4">Add Funds</h3>
          <form @submit.prevent="handleTopup" class="space-y-4">
            <div>
              <label for="topup_amount" class="block text-sm font-bold text-gray-700 mb-2">Amount (Max 10,000 FCFA)</label>
              <input
                id="topup_amount"
                v-model.number="topupForm.amount"
                type="number"
                step="0.01"
                min="0"
                max="10000"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-indigo-600"
                placeholder="500.00"
              />
            </div>
            <div v-if="topupError" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm">
              {{ topupError }}
            </div>
            <button
              type="submit"
              :disabled="topupLoading"
              class="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
            >
              {{ topupLoading ? 'Processing...' : 'Add Funds' }}
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- Recent Transactions -->
    <div class="mt-8 bg-white rounded-lg shadow-lg p-6">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-xl font-bold">Recent Transactions</h3>
        <router-link 
          to="/wallet/transactions"
          class="text-indigo-600 hover:text-indigo-700 font-bold text-sm"
        >
          View All →
        </router-link>
      </div>

      <div v-if="recentTransactions.length === 0" class="text-center text-gray-500 py-8">
        <p>No transactions yet</p>
      </div>

      <div v-else class="space-y-3">
        <div
          v-for="transaction in recentTransactions.slice(0, 5)"
          :key="transaction.id"
          class="flex justify-between items-center border-b border-gray-100 pb-3 last:border-b-0"
        >
          <div>
            <p class="font-bold">{{ transaction.type === 'transfer' ? 'Transfer to ' + transaction.receiver_id : 'Top Up' }}</p>
            <p class="text-sm text-gray-600">{{ new Date(transaction.created_at).toLocaleDateString() }}</p>
          </div>
          <span :class="[
            'font-bold',
            transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
          ]">
            {{ transaction.amount > 0 ? '+' : '-' }}{{ Math.abs(transaction.amount) }} FCFA
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Wallet',
  data() {
    return {
      balance: 1250.50,
      transferForm: {
        receiver_id: '',
        amount: null
      },
      topupForm: {
        amount: null
      },
      transferLoading: false,
      topupLoading: false,
      transferError: null,
      topupError: null,
      recentTransactions: [
        { id: 1, type: 'transfer', receiver_id: 'john@example.com', amount: -50.00, created_at: '2025-10-09T12:00:00Z' },
        { id: 2, type: 'topup', amount: 500.00, created_at: '2025-10-09T11:00:00Z' },
        { id: 3, type: 'transfer', receiver_id: 'jane@example.com', amount: -100.00, created_at: '2025-10-09T10:00:00Z' }
      ]
    }
  },
  methods: {
    async handleTransfer() {
      this.transferError = null

      if (this.transferForm.amount <= 0) {
        this.transferError = 'Amount must be greater than 0'
        return
      }

      if (this.transferForm.amount > this.balance) {
        this.transferError = 'Insufficient balance'
        return
      }

      this.transferLoading = true

      try {
        // TODO: Appel API POST /wallet/transfer
        this.balance -= this.transferForm.amount
        this.recentTransactions.unshift({
          id: this.recentTransactions.length + 1,
          type: 'transfer',
          receiver_id: this.transferForm.receiver_id,
          amount: -this.transferForm.amount,
          created_at: new Date().toISOString()
        })
        this.transferForm.receiver_id = ''
        this.transferForm.amount = null
      } catch (err) {
        this.transferError = err.message || 'Transfer failed'
      } finally {
        this.transferLoading = false
      }
    },
    async handleTopup() {
      this.topupError = null

      if (this.topupForm.amount <= 0) {
        this.topupError = 'Amount must be greater than 0'
        return
      }

      if (this.topupForm.amount > 10000) {
        this.topupError = 'Maximum top-up amount is 10,000 FCFA'
        return
      }

      this.topupLoading = true

      try {
        // TODO: Appel API POST /wallet/topup
        this.balance += this.topupForm.amount
        this.recentTransactions.unshift({
          id: this.recentTransactions.length + 1,
          type: 'topup',
          amount: this.topupForm.amount,
          created_at: new Date().toISOString()
        })
        this.topupForm.amount = null
      } catch (err) {
        this.topupError = err.message || 'Top-up failed'
      } finally {
        this.topupLoading = false
      }
    }
  }
}
</script>
