<!-- resources/js/components/Buddy/BuddyProfile.vue -->
<template>
  <div class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
    <div class="flex flex-col md:flex-row items-center gap-8">
      <div class="relative">
        <div class="w-24 h-24 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
          {{ buddy.initials }}
        </div>
        <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-4 border-white flex items-center justify-center">
          <i class="fas fa-check text-white text-xs"></i>
        </div>
      </div>
      
      <div class="flex-1 text-center md:text-left">
        <h3 class="text-2xl font-bold text-gray-900">{{ buddy.name }}</h3>
        <p class="text-gray-500">Your accountability partner since {{ buddy.since }}</p>
        
        <div class="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
          <div class="bg-gray-50 px-4 py-2 rounded-xl">
            <div class="text-2xl font-bold text-gray-900">{{ stats.sharedStreak }}</div>
            <div class="text-xs text-gray-500">Shared Streak</div>
          </div>
          <div class="bg-gray-50 px-4 py-2 rounded-xl">
            <div class="text-2xl font-bold text-gray-900">{{ stats.completion }}%</div>
            <div class="text-xs text-gray-500">Buddy Completion</div>
          </div>
          <div class="bg-gray-50 px-4 py-2 rounded-xl">
            <div class="text-2xl font-bold text-gray-900">{{ stats.challengesWon }}</div>
            <div class="text-xs text-gray-500">Challenges Won</div>
          </div>
        </div>
      </div>
      
      <div class="flex gap-3">
        <button class="px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-2xl font-medium text-gray-700 transition">
          <i class="fas fa-comment mr-2"></i>Message
        </button>
        <button class="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-2xl font-medium transition shadow-lg">
          <i class="fas fa-trophy mr-2"></i>Challenge
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BuddyProfile',

  props: {
    buddy: {
      type: Object,
      required: true
    },
    stats: {
      type: Object,
      required: true
    }
  }
};
</script>