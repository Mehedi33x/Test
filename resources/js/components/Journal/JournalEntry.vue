<!-- resources/js/components/Journal/JournalEntry.vue -->
<template>
  <div class="journal-entry bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition">
    <div class="flex items-start justify-between mb-4">
      <div class="flex items-center gap-4">
        <div class="w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center text-violet-600 text-xl">
          <i class="fas fa-book-open"></i>
        </div>
        <div>
          <h3 class="font-bold text-xl text-gray-900">{{ entry.title }}</h3>
          <div class="text-sm text-gray-500 flex items-center gap-2 mt-1">
            <i class="far fa-calendar"></i> {{ entry.date }}
            <span class="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span class="text-violet-600 font-medium">{{ entry.mood }}</span>
          </div>
        </div>
      </div>
      <div class="flex gap-2">
        <button class="text-gray-400 hover:text-violet-600 transition p-2">
          <i class="fas fa-edit"></i>
        </button>
        <button class="text-gray-400 hover:text-red-500 transition p-2">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
    
    <p class="text-gray-700 leading-relaxed mb-4">{{ entry.content }}</p>
    
    <div class="flex flex-wrap gap-2">
      <span v-for="tag in entry.tags" :key="tag" class="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
        #{{ tag }}
      </span>
    </div>
    
    <div v-if="entry.habits.length > 0" class="mt-4 pt-4 border-t border-gray-100">
      <div class="text-xs text-gray-500 mb-2">Habits completed today:</div>
      <div class="flex flex-wrap gap-2">
        <span v-for="habit in entry.habits" :key="habit" class="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-lg font-medium flex items-center gap-1">
          <i class="fas fa-check text-xs"></i> {{ habit }}
        </span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'JournalEntry',

  props: {
    entry: {
      type: Object,
      required: true
    }
  }
};
</script>

<style scoped>
.journal-entry {
  background: linear-gradient(135deg, #fff 0%, #fafafa 100%);
  border-left: 4px solid #7c3aed;
}
</style>