<template>
  <div>
    <div class="mb-8">
      <router-link to="/url-shortener" class="text-green-600 hover:text-green-700 mb-4 inline-block">
        ← Back to URL Shortener
      </router-link>
      <h1 class="text-3xl font-bold">All Your Links</h1>
    </div>

    <div class="bg-white rounded-lg shadow-lg p-6">
      <div v-if="links.length === 0" class="text-center text-gray-500 py-12">
        <p class="text-lg">No links created yet</p>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-4 px-4 font-bold">Original URL</th>
              <th class="text-left py-4 px-4 font-bold">Short Code</th>
              <th class="text-left py-4 px-4 font-bold">Clicks</th>
              <th class="text-left py-4 px-4 font-bold">Created</th>
              <th class="text-right py-4 px-4 font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="link in links" :key="link.id" class="border-b border-gray-100 hover:bg-gray-50">
              <td class="py-4 px-4 text-sm">
                <a :href="link.original_url" target="_blank" class="text-green-600 hover:underline truncate">
                  {{ link.original_url }}
                </a>
              </td>
              <td class="py-4 px-4 font-mono bg-gray-50 rounded">
                <div class="flex items-center justify-between">
                  <span>{{ link.code }}</span>
                  <button @click="copyToClipboard(link.code)" class="ml-2 text-gray-500 hover:text-green-600">
                    📋
                  </button>
                </div>
              </td>
              <td class="py-4 px-4">
                <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm font-bold">
                  {{ link.clicks }}
                </span>
              </td>
              <td class="py-4 px-4 text-sm text-gray-600">
                {{ new Date(link.created_at).toLocaleDateString() }}
              </td>
              <td class="py-4 px-4 text-right">
                <button
                  @click="deleteLink(link.id)"
                  class="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded text-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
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