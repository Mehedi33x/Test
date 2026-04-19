<!-- resources/js/components/Dashboard/WeeklyChart.vue -->
<template>
  <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
    <h3 class="font-bold text-lg mb-4 text-gray-900">Weekly Overview</h3>
    <div class="space-y-3">
      <div v-for="(day, idx) in last7Days" :key="idx" class="flex items-center gap-3">
        <div class="w-12 text-sm font-medium text-gray-600">{{ day.name }}</div>
        <div class="flex-1 h-8 bg-gray-100 rounded-lg overflow-hidden relative">
          <div class="h-full bg-violet-500 rounded-lg transition-all duration-500" :style="{ width: day.percentage + '%' }"></div>
          <span class="absolute inset-0 flex items-center justify-center text-xs font-bold" :class="day.percentage > 50 ? 'text-white' : 'text-gray-600'">
            {{ day.count }}/{{ totalHabits }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WeeklyChart',

  props: {
    totalHabits: {
      type: Number,
      default: 4
    }
  },

  computed: {
    last7Days() {
      const days = [];
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        days.push({
          name: dayNames[d.getDay()],
          count: Math.floor(Math.random() * this.totalHabits),
          percentage: Math.floor(Math.random() * 100)
        });
      }
      return days;
    }
  }
};
</script>