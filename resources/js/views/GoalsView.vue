<!-- resources/js/views/GoalsView.vue -->
<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-3xl font-bold text-gray-900">Your Goals</h2>
        <p class="text-gray-500 mt-1">Long-term objectives built from daily habits</p>
      </div>
      <button @click="showModal = true" class="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-2xl font-medium transition shadow-lg hover:shadow-xl">
        <i class="fas fa-plus mr-2"></i>New Goal
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <GoalCard v-for="goal in goals" :key="goal.id" :goal="goal" />
    </div>

    <div v-if="goals.length === 0" class="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
      <div class="text-6xl mb-4">🎯</div>
      <h3 class="text-xl font-bold text-gray-900 mb-2">No goals yet</h3>
      <p class="text-gray-500 mb-6">Set meaningful goals and link them to your daily habits</p>
      <button @click="showModal = true" class="bg-violet-600 text-white px-6 py-3 rounded-2xl font-medium hover:bg-violet-700 transition">
        Create Your First Goal
      </button>
    </div>

    <!-- Add Goal Modal -->
    <Modal :show="showModal" @close="showModal = false">
      <h3 class="text-2xl font-bold mb-6 text-gray-900">Create New Goal</h3>
      
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Goal Title</label>
          <input v-model="newGoal.title" type="text" placeholder="e.g., Run a Marathon" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition">
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea v-model="newGoal.description" rows="3" placeholder="Why is this goal important to you?" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition"></textarea>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Color Theme</label>
          <div class="flex gap-3">
            <button v-for="color in goalColors" :key="color.class" 
                    @click="newGoal.color = color.class"
                    class="w-10 h-10 rounded-full border-2 transition"
                    :class="[color.class, newGoal.color === color.class ? 'border-gray-900 scale-110' : 'border-transparent']">
            </button>
          </div>
        </div>
      </div>
      
      <div class="flex gap-3 mt-8">
        <button @click="showModal = false" class="flex-1 px-6 py-3 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition">
          Cancel
        </button>
        <button @click="addGoal" class="flex-1 px-6 py-3 bg-violet-600 text-white rounded-xl font-medium hover:bg-violet-700 transition shadow-lg">
          Create Goal
        </button>
      </div>
    </Modal>
  </div>
</template>

<script>
import GoalCard from '../components/Goals/GoalCard.vue';
import Modal from '../components/Common/Modal.vue';

export default {
  name: 'GoalsView',

  components: {
    GoalCard,
    Modal
  },

  data() {
    return {
      showModal: false,
      newGoal: { title: '', description: '', color: 'bg-violet-100 text-violet-600' },
      goalColors: [
        { class: 'bg-violet-100 text-violet-600' },
        { class: 'bg-rose-100 text-rose-600' },
        { class: 'bg-blue-100 text-blue-600' },
        { class: 'bg-emerald-100 text-emerald-600' },
        { class: 'bg-amber-100 text-amber-600' }
      ],
      goals: [
        { id: 1, title: 'Get Fit', description: 'Build a consistent exercise routine and improve cardiovascular health', status: 'Active', progress: 65, completedHabits: 2, totalHabits: 3, color: 'bg-rose-100 text-rose-600', icon: 'fas fa-heartbeat', linkedHabits: ['Walking', 'Water'] },
        { id: 2, title: 'Read 24 Books', description: 'Read at least 2 books per month this year', status: 'Active', progress: 42, completedHabits: 1, totalHabits: 1, color: 'bg-blue-100 text-blue-600', icon: 'fas fa-book-reader', linkedHabits: ['Reading'] },
        { id: 3, title: 'Mindfulness Master', description: 'Establish a daily meditation practice', status: 'Active', progress: 25, completedHabits: 1, totalHabits: 2, color: 'bg-purple-100 text-purple-600', icon: 'fas fa-spa', linkedHabits: ['Meditate'] }
      ]
    };
  },

  methods: {
    addGoal() {
      if (!this.newGoal.title) return;
      
      this.goals.push({
        id: Date.now(),
        title: this.newGoal.title,
        description: this.newGoal.description,
        status: 'Active',
        progress: 0,
        completedHabits: 0,
        totalHabits: 1,
        color: this.newGoal.color,
        icon: 'fas fa-bullseye',
        linkedHabits: []
      });
      
      this.newGoal = { title: '', description: '', color: 'bg-violet-100 text-violet-600' };
      this.showModal = false;
    }
  }
};
</script>