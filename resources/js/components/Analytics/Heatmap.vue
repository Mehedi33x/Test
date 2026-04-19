<!-- resources/js/components/Analytics/Heatmap.vue -->
<template>
  <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
    <h3 class="font-bold text-xl mb-6 text-gray-900">Activity Heatmap</h3>
    <div class="flex flex-wrap gap-1">
      <div v-for="(day, index) in data" :key="index" 
           class="heatmap-cell w-8 h-8 rounded-lg cursor-pointer relative group"
           :class="getColor(day.count)"
           :title="day.date + ': ' + day.count + ' habits'">
        <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-50">
          {{ day.date }}: {{ day.count }} habits
        </div>
      </div>
    </div>
    <div class="flex items-center gap-4 mt-4 text-xs text-gray-500">
      <span>Less</span>
      <div class="flex gap-1">
        <div class="w-4 h-4 bg-gray-100 rounded"></div>
        <div class="w-4 h-4 bg-violet-200 rounded"></div>
        <div class="w-4 h-4 bg-violet-400 rounded"></div>
        <div class="w-4 h-4 bg-violet-600 rounded"></div>
      </div>
      <span>More</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Heatmap',

  props: {
    data: {
      type: Array,
      required: true
    }
  },

  methods: {
    getColor(count) {
      if (count === 0) return 'bg-gray-100';
      if (count === 1) return 'bg-violet-200';
      if (count === 2) return 'bg-violet-300';
      if (count === 3) return 'bg-violet-400';
      return 'bg-violet-600';
    }
  }
};
</script>

<style scoped>
.heatmap-cell {
  transition: all 0.2s ease;
}

.heatmap-cell:hover {
  transform: scale(1.2);
  border: 2px solid #7c3aed;
}
</style>