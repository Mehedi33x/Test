<!-- resources/js/components/Buddy/ActivityFeed.vue -->
<template>
  <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
    <h3 class="font-bold text-xl mb-6 text-gray-900">{{ title }}</h3>
    <div class="space-y-4">
      <div v-for="activity in activities" :key="activity.id" class="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
        <div class="w-12 h-12 rounded-xl flex items-center justify-center text-xl" :class="activity.completed ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-200 text-gray-400'">
          <i :class="activity.completed ? 'fas fa-check' : 'fas fa-hourglass'"></i>
        </div>
        <div class="flex-1">
          <div class="font-semibold text-gray-900">{{ activity.habit }}</div>
          <div class="text-sm text-gray-500">{{ activity.time }}</div>
        </div>
        <div v-if="activity.completed" class="text-emerald-600 text-sm font-medium">
          <i class="fas fa-thumbs-up mr-1"></i>Done!
        </div>
        <div v-else class="text-gray-400 text-sm">
          Pending
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ActivityFeed',

  props: {
    activities: {
      type: Array,
      required: true
    },
    title: {
      type: String,
      default: "Sarah's Today"
    }
  }
};
</script>