<!-- resources/js/components/Dashboard/HabitCard.vue -->
<template>
  <div class="habit-card bg-white rounded-3xl p-5 sm:p-6 border border-gray-100 relative overflow-hidden"
       :class="{'border-violet-200 bg-violet-50/30': habit.completed}">
    
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <button 
          @click="toggle"
          class="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 border-2"
          :class="habit.completed ? 
            'bg-violet-600 border-violet-600 text-white check-animation' : 
            'bg-gray-50 border-gray-200 text-gray-300 hover:border-violet-400 hover:text-violet-400'">
          <i class="fas fa-check" v-if="habit.completed"></i>
          <i class="fas fa-circle text-xs" v-else></i>
        </button>
        
        <div>
          <div class="font-bold text-lg text-gray-900" :class="{'line-through text-gray-400': habit.completed}">
            {{ habit.name }}
          </div>
          <div class="text-gray-500 text-sm mt-0.5 flex items-center gap-2">
            <i class="fas fa-clock text-xs"></i> {{ habit.time }}
            <span class="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span :class="habit.streak > 0 ? 'text-orange-500 font-medium' : 'text-gray-400'">
              <i class="fas fa-fire text-xs"></i> {{ habit.streak }} day streak
            </span>
          </div>
        </div>
      </div>
      
      <div class="flex items-center gap-3">
        <span 
          class="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider"
          :class="habit.completed ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'">
          {{ habit.completed ? 'Completed' : 'Scheduled' }}
        </span>
        <button @click="$emit('delete', habit.id)" class="text-gray-400 hover:text-red-500 transition p-2">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>
    </div>
    
    <!-- Progress Bar -->
    <div class="mt-4 flex items-center gap-3">
      <div class="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div class="h-full bg-violet-500 rounded-full transition-all duration-500" :style="{ width: (habit.totalChecks/30*100) + '%' }"></div>
      </div>
      <span class="text-xs text-gray-500 font-medium">{{ habit.totalChecks }}/30 days</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HabitCard',

  props: {
    habit: {
      type: Object,
      required: true
    }
  },

  methods: {
    toggle() {
      this.$emit('toggle', this.habit);
    }
  }
};
</script>

<style scoped>
.habit-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.habit-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 40px -10px rgba(0, 0, 0, 0.1);
}

.check-animation {
  animation: checkPop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes checkPop {
  0% { transform: scale(0) rotate(-45deg); }
  50% { transform: scale(1.2) rotate(0deg); }
  100% { transform: scale(1) rotate(0deg); }
}
</style>