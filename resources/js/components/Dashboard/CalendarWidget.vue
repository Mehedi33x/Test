<!-- resources/js/components/Dashboard/CalendarWidget.vue -->
<template>
  <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
    <div class="flex justify-between items-center mb-6">
      <h3 class="font-bold text-xl text-gray-900">Progress Calendar</h3>
      <div class="flex items-center gap-4 text-sm font-medium">
        <button @click="prevMonth" class="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition">
          <i class="fas fa-chevron-left"></i>
        </button>
        <span class="font-semibold text-gray-900">{{ currentMonthName }} {{ currentYear }}</span>
        <button @click="nextMonth" class="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition">
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>

    <div class="grid grid-cols-7 gap-1 text-center mb-2">
      <div v-for="day in ['S','M','T','W','T','F','S']" :key="day" 
           class="text-xs font-bold text-gray-400 py-2">
        {{ day }}
      </div>
    </div>

    <div class="grid grid-cols-7 gap-1">
      <div v-for="(day, index) in calendarDays" :key="index"
           @click="selectDate(day)"
           class="calendar-day h-10 flex items-center justify-center rounded-xl text-sm font-medium cursor-pointer relative"
           :class="getDayClass(day)">
        {{ day.date }}
        <div v-if="day.hasActivity" class="absolute bottom-1 w-1 h-1 bg-violet-500 rounded-full"></div>
      </div>
    </div>
    
    <div class="mt-4 flex items-center justify-between text-xs text-gray-500">
      <div class="flex items-center gap-2">
        <div class="w-3 h-3 bg-violet-600 rounded"></div>
        <span>Completed</span>
      </div>
      <div class="flex items-center gap-2">
        <div class="w-3 h-3 bg-red-100 rounded"></div>
        <span>Missed</span>
      </div>
      <div class="flex items-center gap-2">
        <div class="w-3 h-3 bg-gray-100 rounded"></div>
        <span>Future</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CalendarWidget',

  data() {
    return {
      currentMonth: new Date().getMonth(),
      currentYear: new Date().getFullYear()
    };
  },

  computed: {
    currentMonthName() {
      return new Date(this.currentYear, this.currentMonth).toLocaleString('default', { month: 'long' });
    },

    calendarDays() {
      const days = [];
      const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
      const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
      const prevMonthDays = new Date(this.currentYear, this.currentMonth, 0).getDate();
      
      // Previous month days
      for (let i = firstDay - 1; i >= 0; i--) {
        days.push({ date: prevMonthDays - i, currentMonth: false, hasActivity: false });
      }
      
      // Current month days
      const today = new Date().getDate();
      const currentM = new Date().getMonth();
      
      for (let i = 1; i <= daysInMonth; i++) {
        const isToday = i === today && this.currentMonth === currentM && this.currentYear === new Date().getFullYear();
        const hasActivity = Math.random() > 0.6;
        const isCompleted = Math.random() > 0.3;
        days.push({ 
          date: i, 
          currentMonth: true, 
          isToday, 
          hasActivity, 
          isCompleted,
          isMissed: !isCompleted && hasActivity && i < today
        });
      }
      
      // Next month days
      const remaining = 42 - days.length;
      for (let i = 1; i <= remaining; i++) {
        days.push({ date: i, currentMonth: false, hasActivity: false });
      }
      
      return days;
    }
  },

  methods: {
    prevMonth() {
      this.currentMonth--;
      if (this.currentMonth < 0) {
        this.currentMonth = 11;
        this.currentYear--;
      }
    },

    nextMonth() {
      this.currentMonth++;
      if (this.currentMonth > 11) {
        this.currentMonth = 0;
        this.currentYear++;
      }
    },

    getDayClass(day) {
      if (!day.currentMonth) return 'text-gray-300';
      if (day.isToday) return 'bg-violet-600 text-white shadow-lg shadow-violet-200';
      if (day.isCompleted) return 'bg-violet-100 text-violet-700 font-semibold';
      if (day.isMissed) return 'bg-red-100 text-red-700';
      return 'text-gray-700 hover:bg-gray-100';
    },

    selectDate(day) {
      if (day.currentMonth) {
        this.$emit('select-date', day);
      }
    }
  }
};
</script>

<style scoped>
.calendar-day {
  transition: all 0.2s ease;
}

.calendar-day:hover {
  transform: scale(1.1);
  z-index: 10;
}
</style>