<!-- resources/js/components/Layout/Navigation.vue -->
<template>
  <nav class="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50 glass-effect">
    <div class="max-w-7xl mx-auto flex items-center justify-between">
      <div class="flex items-center gap-8">
        <!-- Logo -->
        <div class="flex items-center gap-2 cursor-pointer" @click="changeView('home')">
          <div class="w-10 h-10 bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-violet-200">
            <i class="fas fa-check"></i>
          </div>
          <span class="text-2xl font-bold bg-gradient-to-r from-violet-700 to-purple-600 bg-clip-text text-transparent">Betterly</span>
        </div>

        <!-- Menu -->
        <div class="hidden md:flex items-center gap-1 text-sm font-medium">
          <button 
            v-for="item in menuItems" 
            :key="item.view"
            @click="changeView(item.view)"
            :class="{'bg-violet-50 text-violet-700': currentView === item.view, 'text-gray-600 hover:text-gray-900 hover:bg-gray-50': currentView !== item.view}"
            class="px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-200"
          >
            <i :class="item.icon" v-if="item.icon"></i>
            {{ item.label }}
          </button>
        </div>
      </div>

      <div class="flex items-center gap-4">
        <div class="hidden md:flex items-center gap-2 bg-violet-100 px-4 py-1.5 rounded-full">
          <i class="fas fa-crown text-violet-600 text-xs"></i>
          <span class="text-violet-700 text-xs font-bold tracking-wider">PRO</span>
        </div>
        
        <div class="flex items-center gap-3">
          <span class="text-sm font-semibold text-gray-700 hidden sm:block">Hi, Baken</span>
          
          <button class="relative w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition">
            <i class="fas fa-bell text-lg"></i>
            <span v-if="notifications.length > 0" class="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
              {{ notifications.length }}
            </span>
          </button>
          
          <button class="w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition">
            <i class="fas fa-globe text-lg"></i>
          </button>
          
          <div class="w-10 h-10 bg-gradient-to-br from-violet-400 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-lg cursor-pointer hover:shadow-xl transition">
            B
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navigation',

  props: {
    currentView: {
      type: String,
      default: 'home'
    }
  },

  data() {
    return {
      notifications: [{ id: 1, text: 'Sarah completed her morning yoga!' }],
      menuItems: [
        { view: 'home', label: 'Home', icon: 'fas fa-home' },
        { view: 'goals', label: 'Goals' },
        { view: 'buddy', label: 'Habit Buddy', icon: 'fas fa-user-friends' },
        { view: 'analytics', label: 'Analytics' },
        { view: 'journal', label: 'Journal' },
        { view: 'achievements', label: 'Achievements' }
      ]
    };
  },

  methods: {
    changeView(view) {
      this.$emit('change-view', view);
    }
  }
};
</script>

<style scoped>
.glass-effect {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
</style>