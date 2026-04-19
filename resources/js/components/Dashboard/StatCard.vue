<!-- resources/js/components/Dashboard/StatCard.vue -->
<template>
  <div class="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
    <div class="text-sm text-gray-500 font-medium mb-2">{{ title }}</div>
    <div class="text-4xl sm:text-5xl font-bold text-gray-900" :class="{'flex items-center gap-2': icon === 'fire'}">
      {{ value }}
      <span v-if="icon === 'fire'" class="text-3xl streak-flame">🔥</span>
    </div>
    <div class="mt-4 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" :class="iconBgClass">
      <i :class="iconClass"></i>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StatCard',

  props: {
    title: String,
    value: [String, Number],
    icon: {
      type: String,
      default: 'calendar'
    }
  },

  computed: {
    iconClass() {
      const map = {
        'calendar': 'fas fa-calendar-check text-emerald-600',
        'fire': 'fas fa-fire text-orange-600',
        'trophy': 'fas fa-trophy text-purple-600',
        'chart': 'fas fa-chart-line text-blue-600'
      };
      return map[this.icon] || map['calendar'];
    },
    
    iconBgClass() {
      const map = {
        'calendar': 'bg-emerald-100',
        'fire': 'bg-orange-100',
        'trophy': 'bg-purple-100',
        'chart': 'bg-blue-100'
      };
      return map[this.icon] || map['calendar'];
    }
  }
};
</script>

<style scoped>
.streak-flame {
  animation: flicker 2s infinite;
}

@keyframes flicker {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
}
</style>