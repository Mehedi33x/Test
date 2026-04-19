<!-- resources/js/components/Buddy/ChallengeCard.vue -->
<template>
  <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
    <h3 class="font-bold text-xl mb-6 text-gray-900">Weekly Challenge</h3>
    <div class="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-6 border border-violet-100">
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 bg-violet-600 rounded-xl flex items-center justify-center text-white text-xl">
            <i :class="challenge.icon"></i>
          </div>
          <div>
            <div class="font-bold text-gray-900">{{ challenge.title }}</div>
            <div class="text-sm text-gray-500">{{ challenge.description }}</div>
          </div>
        </div>
        <div class="text-right">
          <div class="text-2xl font-bold text-violet-600">{{ challenge.yourScore }}:{{ challenge.buddyScore }}</div>
          <div class="text-xs text-gray-500">You : Sarah</div>
        </div>
      </div>
      
      <div class="space-y-3">
        <div class="flex justify-between text-sm">
          <span class="text-gray-600">Your Progress</span>
          <span class="font-bold text-gray-900">{{ challenge.yourProgress }}/{{ challenge.total }} days</span>
        </div>
        <div class="h-3 bg-white rounded-full overflow-hidden border border-gray-200">
          <div class="h-full bg-violet-500 rounded-full" :style="{ width: (challenge.yourProgress/challenge.total*100) + '%' }"></div>
        </div>
        
        <div class="flex justify-between text-sm">
          <span class="text-gray-600">Sarah's Progress</span>
          <span class="font-bold text-gray-900">{{ challenge.buddyProgress }}/{{ challenge.total }} days</span>
        </div>
        <div class="h-3 bg-white rounded-full overflow-hidden border border-gray-200">
          <div class="h-full bg-rose-400 rounded-full" :style="{ width: (challenge.buddyProgress/challenge.total*100) + '%' }"></div>
        </div>
      </div>
      
      <div class="mt-4 p-3 bg-white/50 rounded-xl text-center text-sm text-gray-600">
        🎉 You're leading! Keep it up to win the challenge badge.
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ChallengeCard',

  props: {
    challenge: {
      type: Object,
      required: true
    }
  }
};
</script>