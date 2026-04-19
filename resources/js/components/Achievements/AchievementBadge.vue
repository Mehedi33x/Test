<!-- resources/js/components/Achievements/AchievementBadge.vue -->
<template>
  <div class="achievement-badge bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center"
       :class="{ 'unlocked': achievement.unlocked, 'opacity-50': !achievement.unlocked }">
    
    <div class="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center text-4xl transition-all duration-300"
         :class="achievement.unlocked ? achievement.color : 'bg-gray-100 text-gray-400'">
      <i :class="achievement.icon"></i>
    </div>
    
    <h3 class="font-bold text-lg mb-2" :class="achievement.unlocked ? 'text-gray-900' : 'text-gray-400'">
      {{ achievement.name }}
    </h3>
    <p class="text-sm text-gray-500 mb-4">{{ achievement.description }}</p>
    
    <div v-if="achievement.unlocked" class="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">
      <i class="fas fa-check"></i> Unlocked {{ achievement.date }}
    </div>
    <div v-else class="text-xs text-gray-400">
      <div class="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
        <div class="h-full bg-gray-300 rounded-full" :style="{ width: (achievement.progress/achievement.target*100) + '%' }"></div>
      </div>
      {{ achievement.progress }}/{{ achievement.target }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'AchievementBadge',

  props: {
    achievement: {
      type: Object,
      required: true
    }
  }
};
</script>

<style scoped>
.achievement-badge {
  transition: all 0.3s ease;
  filter: grayscale(100%);
  opacity: 0.6;
}

.achievement-badge.unlocked {
  filter: grayscale(0%);
  opacity: 1;
  animation: badgeUnlock 0.6s ease;
}

@keyframes badgeUnlock {
  0% { transform: scale(0) rotate(-180deg); }
  50% { transform: scale(1.2) rotate(0deg); }
  100% { transform: scale(1) rotate(0deg); }
}
</style>