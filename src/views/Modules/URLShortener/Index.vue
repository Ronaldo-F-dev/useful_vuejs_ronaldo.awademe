<template>
  <div>
    <div class="mb-8">
      <h1 class="text-3xl font-bold mb-2">🔗 URL Shortener</h1>
      <p class="text-gray-600">Create and manage your short links</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-1">
        <div class="bg-white rounded-lg shadow-lg p-6">
          <h2 class="text-xl font-bold mb-4">Create New Link</h2>

          <form @submit.prevent="createLink" class="space-y-4">
            <div>
              <label for="url" class="block text-sm font-bold text-gray-700 mb-2">Original URL</label>
              <input
                id="url"
                v-model="form.original_url"
                type="url"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
                placeholder="https://example.com"
              />
            </div>

            <div>
              <label for="code" class="block text-sm font-bold text-gray-700 mb-2">Custom Code (Optional)</label>
              <input
                id="code"
                v-model="form.custom_code"
                type="text"
                maxlength="10"
                class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-600"
                placeholder="abc123"
              />
              <p class="text-xs text-gray-500 mt-1">Max 10 characters (letters, numbers, _, -)</p>
            </div>

            <div v-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm">
              {{ error }}
            </div>

            <button
              type="submit"
              :disabled="loading"
              class="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
            >
              {{ loading ? 'Creating...' : 'Create Link' }}
            </button>
          </form>
        </div>
      </div>
      <div class="lg:col-span-2">
        <div class="bg-white rounded-lg shadow-lg p-6">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-bold">Your Links</h2>
            <router-link 
              to="/url-shortener/links"
              class="text-green-600 hover:text-green-700 font-bold text-sm"
            >
              View All →
            </router-link>
          </div>

          <div v-if="links.length === 0" class="text-center text-gray-500 py-8">
            <p>No links created yet</p>
          </div>

          <div v-else class="space-y-4">
            <div
              v-for="link in links.slice(0, 5)"
              :key="link.id"
              class="border border-gray-200 rounded p-4 hover:bg-gray-50"
            >
              <div class="flex justify-between items-start mb-2">
                <div class="flex-1">
                  <p class="text-sm text-gray-600">{{ link.original_url }}</p>
                  <p class="font-bold text-green-600 mt-1">
                    yoursite.com/s/{{ link.code }}
                  </p>
                </div>
                <button
                  @click="copyToClipboard('yoursite.com/s/' + link.code)"
                  class="ml-4 text-gray-500 hover:text-green-600"
                  title="Copy link"
                >
                  📋
                </button>
              </div>
              <div class="flex justify-between items-center text-sm text-gray-500">
                <span>{{ link.clicks }} clicks</span>
                <button
                  @click="deleteLink(link.id)"
                  class="text-red-500 hover:text-red-700 font-bold"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {useLinksStore} from '@/stores/urlShortenerStore'
import {onMounted, ref} from "vue";

onMounted(() => {
  allLinks();
})
const linksStore = useLinksStore();
const form = ref({
  original_url: '',
  custom_code: '',
});
const links = ref([]);
const loading = ref(false);
const error = ref(false);

const allLinks = async () => {
  links.value = await linksStore.fetchLinks();
}
const createLink = async () => {
  loading.value = true
  error.value = null;
  try {
    const rep = await linksStore.addLink({
      original_url: form.value.original_url,
      custom_code: form.value.custom_code || 'auto' + Date.now().toString().slice(-6),
    });

    const lien = {
      original_url: rep.original_url,
      user_id: rep.user_id,
      code: rep.code,
      clicks: rep.clicks,
      id: rep.id,
      created_at: rep.created_at,
    }
    loading.value = false;
    links.value.unshift(lien)
    form.value.original_url = ''
    form.value.custom_code = ''
  } catch (err) {
    form.value.error = err.message || 'Failed to create link'
  } finally {
    form.loading = false
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Link copied to clipboard!')
    })
  }
}
</script>
