<!-- resources/js/components/Goals/GoalCard.vue -->
<template>
  <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition group">
    <div class="flex items-start justify-between mb-4">
      <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl" :class="goal.color">
        <i :class="goal.icon"></i>
      </div>
      <div class="flex gap-2">
        <span class="px-3 py-1 rounded-full text-xs font-bold" :class="goal.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'">
          {{ goal.status }}
        </span>
      </div>
    </div>
    
    <h3 class="font-bold text-xl mb-2 text-gray-900">{{ goal.title }}</h3>
    <p class="text-gray-500 text-sm mb-4 line-clamp-2">{{ goal.description }}</p>
    
    <div class="space-y-2">
      <div class="flex justify-between text-sm">
        <span class="text-gray-500">Progress</span>
        <span class="font-bold text-gray-900">{{ goal.progress }}%</span>
      </div>
      <div class="h-3 bg-gray-100 rounded-full overflow-hidden">
        <div class="h-full rounded-full transition-all duration-500" :class="progressColorClass" :style="{ width: goal.progress + '%' }"></div>
      </div>
      <p class="text-xs text-gray-400 mt-2">{{ goal.completedHabits }}/{{ goal.totalHabits }} habits contributing</p>
    </div>
    
    <div class="mt-4 pt-4 border-t border-gray-100 flex gap-2 flex-wrap">
      <span v-for="habit in goal.linkedHabits" :key="habit" class="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg">
        {{ habit }}
      </span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GoalCard',

  props: {
    goal: {
      type: Object,
      required: true
    }
  },

  computed: {
    progressColorClass() {
      // Extract color from goal.color (e.g., "bg-rose-100 text-rose-600" -> "bg-rose-500")
      const colorMatch = this.goal.color.match(/bg-(\w+)-100/);
      if (colorMatch) {
        return `bg-${colorMatch[1]}-500`;
      }
      return 'bg-violet-500';
    }
  }
};
</script>