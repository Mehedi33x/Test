<!-- resources/js/components/Analytics/HabitPerformance.vue -->
<template>
  <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
    <h3 class="font-bold text-xl mb-6 text-gray-900">Habit Performance</h3>
    <div class="space-y-6">
      <div v-for="habit in habits" :key="habit.id">
        <div class="flex justify-between items-center mb-2">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center text-violet-600">
              <i :class="habit.icon"></i>
            </div>
            <div>
              <div class="font-semibold text-gray-900">{{ habit.name }}</div>
              <div class="text-xs text-gray-500">{{ habit.completed }}/{{ habit.total }} days</div>
            </div>
          </div>
          <div class="text-right">
            <div class="font-bold text-gray-900">{{ habit.rate }}%</div>
            <div class="text-xs text-gray-500">completion rate</div>
          </div>
        </div>
        <div class="h-4 bg-gray-100 rounded-full overflow-hidden">
          <div class="h-full bg-violet-500 rounded-full relative transition-all duration-500" :style="{ width: habit.rate + '%' }">
            <div class="absolute inset-0 bg-white opacity-20" style="background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.3) 10px, rgba(255,255,255,0.3) 20px);"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HabitPerformance',

  props: {
    habits: {
      type: Array,
      required: true
    }
  }
};
</script>