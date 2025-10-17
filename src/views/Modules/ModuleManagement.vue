<template>
  <div>
    <div class="mb-8">
      <h1 class="text-3xl font-bold mb-2">Module Management</h1>
      <p class="text-gray-600">Activate or deactivate modules to access features</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="module in modules"
        :key="module.id"
        class="bg-white rounded-lg shadow-lg p-6"
      >
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="text-lg font-bold">{{ module.name }}</h3>
            <p class="text-sm text-gray-600 mt-1">{{ module.description }}</p>
          </div>
          <span
            :class="[
              'px-3 py-1 rounded text-sm font-bold',
              module.active 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-700'
            ]"
          >
            {{ module.active ? 'Active' : 'Inactive' }}
          </span>
        </div>

        <button
          v-if="module.active"
          @click="deactivateModule(module.id)"
          class="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition"
        >
          Deactivate
        </button>
        <button
          v-else
          @click="activateModule(module.id)"
          class="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition"
        >
          Activate
        </button>
      </div>
    </div>

    <div v-if="message" class="mt-6 p-4 bg-blue-100 border border-blue-400 text-blue-700 rounded">
      {{ message }}
    </div>
  </div>
</template>

<script setup>
import {useModulesStore} from '@/stores/modulesStore'
import {onMounted, ref} from "vue";
const modulesStore = useModulesStore();
const modules = ref({});
const message = ref("");
onMounted(() => {
  allModules();
})
const allModules = async () => {
  modules.value = await modulesStore.getModules();
}

const moduleStatus = async(id) => {

}

const activateModule = async (id) => {
  try {
    const rep = await modulesStore.activate(id);
    const module = modules.value.find(m => m.id === id)
    console.log(module)
    module.active = true;
    message.value = `Module "${module.name}" activated successfully`
    setTimeout(() => message.value = '', 3000)
  } catch (err) {

    message.value = 'Error activating module'
  }

}

const deactivateModule = async (id) => {
  try {
    const rep = await modulesStore.deactivate(id);
    const module = modules.value.find(m => m.id === id)
    console.log(module)
    module.active = false;
    message.value = `Module "${module.name}" deactivated successfully`
    setTimeout(() => message.value = '', 3000)
  } catch (err) {

    message.value = 'Error deactivating module'
  }
}
</script>
