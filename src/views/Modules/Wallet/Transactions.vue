<template>
  <div>
    <div class="mb-8">
      <router-link to="/wallet" class="text-indigo-600 hover:text-indigo-700 mb-4 inline-block">
        ← Back to Wallet
      </router-link>
      <h1 class="text-3xl font-bold">Transaction History</h1>
    </div>

    <div class="bg-white rounded-lg shadow-lg p-6">
      <div v-if="transactions.length === 0" class="text-center text-gray-500 py-12">
        <p class="text-lg">No transactions yet</p>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-4 px-4 font-bold">Type</th>
              <th class="text-left py-4 px-4 font-bold">Sender</th>
              <th class="text-left py-4 px-4 font-bold">Receiver</th>
              <th class="text-left py-4 px-4 font-bold">Amount</th>
              <th class="text-left py-4 px-4 font-bold">Status</th>
              <th class="text-left py-4 px-4 font-bold">Date</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="transaction in transactions" :key="transaction.id" class="border-b border-gray-100 hover:bg-gray-50">
              <td class="py-4 px-4">
                <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm font-bold">
                  {{ transaction.type === 'transfer' ? 'Transfer' : 'Top Up' }}
                </span>
              </td>
              <td class="py-4 px-4 text-sm">
                {{ transaction.sender_id || 'System' }}
              </td>
              <td class="py-4 px-4 text-sm">
                {{ transaction.receiver_id || 'You' }}
              </td>
              <td class="py-4 px-4 font-bold text-lg">
                <span :class="transaction.amount > 0 ? 'text-green-600' : 'text-red-600'">
                  {{ transaction.amount > 0 ? '+' : '-' }}{{ Math.abs(transaction.amount) }} FCFA
                </span>
              </td>
              <td class="py-4 px-4">
                <span :class="[
                  'px-3 py-1 rounded text-sm font-bold',
                  transaction.status === 'success'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                ]">
                  {{ transaction.status }}
                </span>
              </td>
              <td class="py-4 px-4 text-sm text-gray-600">
                {{ new Date(transaction.created_at).toLocaleDateString() }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WalletTransactions',
  data() {
    return {
      transactions: [
        {
          id: 1,
          sender_id: 1,
          receiver_id: 2,
          amount: -50.00,
          type: 'transfer',
          status: 'success',
          created_at: '2025-10-09T12:00:00Z'
        },
        {
          id: 2,
          sender_id: null,
          receiver_id: 1,
          amount: 500.00,
          type: 'topup',
          status: 'success',
          created_at: '2025-10-09T11:00:00Z'
        },
        {
          id: 3,
          sender_id: 1,
          receiver_id: 3,
          amount: -100.00,
          type: 'transfer',
          status: 'success',
          created_at: '2025-10-09T10:00:00Z'
        },
        {
          id: 4,
          sender_id: null,
          receiver_id: 1,
          amount: 250.00,
          type: 'topup',
          status: 'success',
          created_at: '2025-10-08T15:30:00Z'
        }
      ]
    }
  },
  mounted() {
    // TODO: Appel API GET /wallet/transactions
  }
}
</script>
