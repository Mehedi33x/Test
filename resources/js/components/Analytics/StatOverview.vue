<!-- resources/js/components/Analytics/StatOverview.vue -->
<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div v-for="stat in stats" :key="stat.title" class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <div class="text-sm text-gray-500 mb-1">{{ stat.title }}</div>
      <div class="text-4xl font-bold text-gray-900">{{ stat.value }}</div>
      <div v-if="stat.change" class="text-sm mt-2 flex items-center gap-1" :class="stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'">
        <i :class="stat.trend === 'up' ? 'fas fa-arrow-up' : 'fas fa-arrow-down'"></i>
        {{ stat.change }} from last month
      </div>
      <div v-if="stat.subtitle" class="text-sm text-gray-500 mt-2">{{ stat.subtitle }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StatOverview',

  props: {
    stats: {
      type: Array,
      required: true
    }
  }
};
</script>