<!-- resources/js/views/JournalView.vue -->
<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-3xl font-bold text-gray-900">Journal</h2>
        <p class="text-gray-500 mt-1">Reflect on your journey and track your thoughts</p>
      </div>
      <button @click="showModal = true" class="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-2xl font-medium transition shadow-lg hover:shadow-xl">
        <i class="fas fa-pen mr-2"></i>New Entry
      </button>
    </div>

    <div class="space-y-4">
      <JournalEntry v-for="entry in entries" :key="entry.id" :entry="entry" />
    </div>

    <div v-if="entries.length === 0" class="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
      <div class="text-6xl mb-4">📖</div>
      <h3 class="text-xl font-bold text-gray-900 mb-2">No entries yet</h3>
      <p class="text-gray-500 mb-6">Start journaling to track your thoughts and reflect on your progress</p>
      <button @click="showModal = true" class="bg-violet-600 text-white px-6 py-3 rounded-2xl font-medium hover:bg-violet-700 transition">
        Write First Entry
      </button>
    </div>

    <!-- Add Entry Modal -->
    <Modal :show="showModal" @close="showModal = false">
      <h3 class="text-2xl font-bold mb-6 text-gray-900">New Journal Entry</h3>
      
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Title</label>
          <input v-model="newEntry.title" type="text" placeholder="How was your day?" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition">
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Mood</label>
          <div class="flex gap-3">
            <button v-for="mood in moods" :key="mood.emoji" @click="newEntry.mood = mood.label" 
                    class="flex-1 py-3 rounded-xl border-2 transition text-2xl"
                    :class="newEntry.mood === mood.label ? 'border-violet-500 bg-violet-50' : 'border-gray-200 hover:border-violet-300'">
              {{ mood.emoji }}
            </button>
          </div>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Entry</label>
          <textarea v-model="newEntry.content" rows="5" placeholder="Write about your day, your habits, your thoughts..." class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition resize-none"></textarea>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Tags (comma separated)</label>
          <input v-model="newEntry.tags" type="text" placeholder="gratitude, fitness, reflection" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition">
        </div>
      </div>
      
      <div class="flex gap-3 mt-8">
        <button @click="showModal = false" class="flex-1 px-6 py-3 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition">
          Cancel
        </button>
        <button @click="addEntry" class="flex-1 px-6 py-3 bg-violet-600 text-white rounded-xl font-medium hover:bg-violet-700 transition shadow-lg">
          Save Entry
        </button>
      </div>
    </Modal>
  </div>
</template>

<script>
import JournalEntry from '../components/Journal/JournalEntry.vue';
import Modal from '../components/Common/Modal.vue';

export default {
  name: 'JournalView',

  components: {
    JournalEntry,
    Modal
  },

  data() {
    return {
      showModal: false,
      newEntry: { title: '', mood: '', content: '', tags: '' },
      moods: [
        { emoji: '😄', label: 'Great' },
        { emoji: '🙂', label: 'Good' },
        { emoji: '😐', label: 'Okay' },
        { emoji: '😴', label: 'Tired' },
        { emoji: '😤', label: 'Frustrated' }
      ],
      entries: [
        {
          id: 1,
          title: 'Great start to the week',
          date: 'April 18, 2026',
          mood: 'Productive',
          content: 'Today was amazing! I managed to complete all my habits and even had extra time to read. The morning walk really helped clear my mind for the day ahead.',
          tags: ['productivity', 'reflection'],
          habits: ['Morning Water', 'Take a Short Walk', 'Read 10 Pages']
        },
        {
          id: 2,
          title: 'Struggling with meditation',
          date: 'April 17, 2026',
          mood: 'Tired',
          content: 'Couldn\'t focus during meditation today. My mind kept wandering to work tasks. Need to find a quieter spot tomorrow.',
          tags: ['mindfulness', 'struggle'],
          habits: ['Morning Water', 'Read 10 Pages']
        }
      ]
    };
  },

  methods: {
    addEntry() {
      if (!this.newEntry.title || !this.newEntry.content) return;
      
      this.entries.unshift({
        id: Date.now(),
        title: this.newEntry.title,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        mood: this.newEntry.mood || 'Okay',
        content: this.newEntry.content,
        tags: this.newEntry.tags.split(',').map(t => t.trim()).filter(t => t),
        habits: [] // Would be populated from completed habits
      });
      
      this.newEntry = { title: '', mood: '', content: '', tags: '' };
      this.showModal = false;
    }
  }
};
</script>