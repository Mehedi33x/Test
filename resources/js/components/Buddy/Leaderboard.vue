<!-- resources/js/components/Buddy/Leaderboard.vue -->
<template>
  <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
    <h3 class="font-bold text-xl mb-6 text-gray-900">Friend Leaderboard</h3>
    <div class="space-y-3">
      <div v-for="(friend, index) in sortedFriends" :key="friend.id" class="flex items-center gap-4 p-4 rounded-2xl transition hover:bg-gray-50" :class="{'bg-violet-50 border border-violet-100': friend.isMe}">
        <div class="w-8 text-center font-bold text-lg" :class="rankClass(index)">
          <i v-if="index < 3" class="fas fa-crown"></i>
          <span v-else>{{ index + 1 }}</span>
        </div>
        
        <div class="w-12 h-12 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white font-bold">
          {{ friend.initials }}
        </div>
        
        <div class="flex-1">
          <div class="font-bold text-gray-900">{{ friend.name }} <span v-if="friend.isMe" class="text-violet-600 text-xs ml-2">(You)</span></div>
          <div class="text-sm text-gray-500">Level {{ friend.level }}</div>
        </div>
        
        <div class="text-right">
          <div class="font-bold text-gray-900">{{ friend.points }} pts</div>
          <div class="text-xs text-gray-500">{{ friend.streak }} day streak</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Leaderboard',

  props: {
    friends: {
      type: Array,
      required: true
    }
  },

  computed: {
    sortedFriends() {
      return [...this.friends].sort((a, b) => b.points - a.points);
    }
  },

  methods: {
    rankClass(index) {
      if (index === 0) return 'text-yellow-500';
      if (index === 1) return 'text-gray-400';
      if (index === 2) return 'text-amber-600';
      return 'text-gray-400';
    }
  }
};
</script>