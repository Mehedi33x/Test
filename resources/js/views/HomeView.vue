<!-- resources/js/views/HomeView.vue -->
<template>
  <div class="space-y-8">
    <!-- Welcome Section -->
    <div class="bg-gradient-to-r from-violet-600 to-purple-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
      <div class="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      <div class="absolute bottom-0 left-0 w-48 h-48 bg-purple-400 opacity-20 rounded-full -ml-10 -mb-10 blur-2xl"></div>
      
      <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 class="text-3xl font-bold mb-2">Good morning, Baken! ☀️</h1>
          <p class="text-violet-100">You're on a <span class="font-bold text-white">{{ currentStreak }}</span> day streak. Keep it up!</p>
        </div>
        
        <div class="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
          <div class="text-center">
            <div class="text-2xl font-bold">Level {{ level }}</div>
            <div class="text-xs text-violet-200">{{ xp }}/{{ xpToNext }} XP</div>
          </div>
          <div class="w-32 h-3 bg-white/20 rounded-full overflow-hidden">
            <div class="h-full bg-white rounded-full transition-all duration-500" :style="{ width: (xp/xpToNext*100) + '%' }"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
      <StatCard title="Today's Habits" :value="`${completedToday}/${habits.length}`" icon="calendar" />
      <StatCard title="Current Streak" :value="currentStreak" icon="fire" />
      <StatCard title="Perfect Days" :value="perfectDays" icon="trophy" />
      <StatCard title="Completion Rate" :value="`${completionRate}%`" icon="chart" />
    </div>

    <div class="flex flex-col lg:flex-row gap-8">
      <!-- Habits Section -->
      <div class="flex-1">
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 bg-violet-100 rounded-2xl flex items-center justify-center text-violet-600 text-xl">
              <i class="fas fa-sun"></i>
            </div>
            <div>
              <div class="text-xl font-bold text-gray-900">{{ formattedDate }}</div>
              <div class="text-gray-500 text-sm">Planned habits for today</div>
            </div>
          </div>
          
          <button 
            @click="showAddModal = true"
            class="bg-gray-900 hover:bg-gray-800 text-white px-5 py-3 rounded-2xl flex items-center gap-2 font-medium transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            <i class="fas fa-plus"></i> 
            <span class="hidden sm:inline">Add New Habit</span>
          </button>
        </div>

        <!-- Habit Cards -->
        <div class="space-y-4">
          <HabitCard 
            v-for="habit in habits" 
            :key="habit.id" 
            :habit="habit"
            @toggle="toggleHabit"
            @delete="deleteHabit"
          />
          
          <div v-if="habits.length === 0" class="text-center py-12 bg-white rounded-3xl border border-dashed border-gray-300">
            <div class="text-6xl mb-4">🌱</div>
            <p class="text-gray-500 mb-4">No habits yet. Start your journey today!</p>
            <button @click="showAddModal = true" class="text-violet-600 font-medium hover:underline">Create your first habit</button>
          </div>
        </div>

        <div class="text-center text-gray-400 mt-6 text-sm font-medium">
          {{ habits.length }} habits planned • {{ completedToday }} completed
        </div>
      </div>

      <!-- Sidebar -->
      <div class="w-full lg:w-96 space-y-6">
        <CalendarWidget />
        
        <!-- Daily Quote -->
        <div class="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-6 border border-amber-100">
          <div class="flex items-start gap-3">
            <div class="text-3xl text-amber-400">💡</div>
            <div>
              <p class="text-gray-700 font-medium italic mb-2">"We are what we repeatedly do. Excellence, then, is not an act, but a habit."</p>
              <p class="text-xs text-gray-500 font-medium">— Aristotle</p>
            </div>
          </div>
        </div>

        <WeeklyChart :total-habits="habits.length" />
      </div>
    </div>

    <!-- Add Habit Modal -->
    <Modal :show="showAddModal" @close="showAddModal = false">
      <h3 class="text-2xl font-bold mb-6 text-gray-900">Add New Habit</h3>
      
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Habit Name</label>
          <input 
            v-model="newHabit.name" 
            type="text" 
            placeholder="e.g., Read 10 pages"
            class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition"
            @keyup.enter="addHabit">
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <input 
            v-model="newHabit.description" 
            type="text" 
            placeholder="Brief description..."
            class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition">
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Time of Day</label>
          <select v-model="newHabit.time" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition">
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
            <option>Anytime</option>
          </select>
        </div>
      </div>
      
      <div class="flex gap-3 mt-8">
        <button @click="showAddModal = false" class="flex-1 px-6 py-3 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition">
          Cancel
        </button>
        <button @click="addHabit" class="flex-1 px-6 py-3 bg-violet-600 text-white rounded-xl font-medium hover:bg-violet-700 transition shadow-lg">
          Create Habit
        </button>
      </div>
    </Modal>
  </div>
</template>

<script>
import StatCard from '../components/Dashboard/StatCard.vue';
import HabitCard from '../components/Dashboard/HabitCard.vue';
import CalendarWidget from '../components/Dashboard/CalendarWidget.vue';
import WeeklyChart from '../components/Dashboard/WeeklyChart.vue';
import Modal from '../components/Common/Modal.vue';

export default {
  name: 'HomeView',

  components: {
    StatCard,
    HabitCard,
    CalendarWidget,
    WeeklyChart,
    Modal
  },

  data() {
    return {
      level: 5,
      xp: 450,
      xpToNext: 1000,
      currentStreak: 5,
      perfectDays: 12,
      showAddModal: false,
      newHabit: { name: '', description: '', time: 'Morning' },
      habits: [
        { id: 1, name: 'Morning Water', description: 'Drink a glass of water first thing in the morning', time: 'Morning', completed: false, streak: 5, totalChecks: 45, icon: 'fas fa-tint' },
        { id: 2, name: 'Take a Short Walk', description: 'Go for a 10-15 minute walk outside', time: 'Afternoon', completed: false, streak: 3, totalChecks: 28, icon: 'fas fa-walking' },
        { id: 3, name: 'Read 10 Pages', description: 'Read at least 10 pages of a book', time: 'Evening', completed: true, streak: 12, totalChecks: 67, icon: 'fas fa-book' },
        { id: 4, name: 'Meditate', description: '10 minutes of mindfulness meditation', time: 'Morning', completed: false, streak: 0, totalChecks: 15, icon: 'fas fa-om' }
      ]
    };
  },

  computed: {
    formattedDate() {
      return new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    },
    
    completedToday() {
      return this.habits.filter(h => h.completed).length;
    },
    
    completionRate() {
      return Math.round((this.completedToday / this.habits.length) * 100) || 0;
    }
  },

  methods: {
    toggleHabit(habit) {
      habit.completed = !habit.completed;
      if (habit.completed) {
        habit.streak++;
        habit.totalChecks += 1;
        this.xp += 50;
        this.$root.$emit('confetti');
        
        if (this.xp >= this.xpToNext) {
          this.level++;
          this.xp = this.xp - this.xpToNext;
          this.xpToNext = Math.floor(this.xpToNext * 1.2);
        }
      } else {
        habit.streak = Math.max(0, habit.streak - 1);
        this.xp = Math.max(0, this.xp - 25);
      }
    },

    deleteHabit(id) {
      if (confirm('Delete this habit?')) {
        this.habits = this.habits.filter(h => h.id !== id);
      }
    },

    addHabit() {
      if (!this.newHabit.name) return;
      
      this.habits.push({
        id: Date.now(),
        name: this.newHabit.name,
        description: this.newHabit.description,
        time: this.newHabit.time,
        completed: false,
        streak: 0,
        totalChecks: 0,
        icon: 'fas fa-star'
      });
      
      this.newHabit = { name: '', description: '', time: 'Morning' };
      this.showAddModal = false;
    }
  }
};
</script>