<!-- resources/js/views/BuddyView.vue -->
<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-3xl font-bold text-gray-900">Habit Buddy</h2>
        <p class="text-gray-500 mt-1">Stay accountable with friends and family</p>
      </div>
      <button class="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-2xl font-medium transition shadow-lg hover:shadow-xl">
        <i class="fas fa-user-plus mr-2"></i>Invite Buddy
      </button>
    </div>

    <BuddyProfile :buddy="buddy" :stats="buddyStats" />
    
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ActivityFeed :activities="buddyActivities" />
      <ChallengeCard :challenge="activeChallenge" />
    </div>

    <Leaderboard :friends="friends" />
  </div>
</template>

<script>
import BuddyProfile from '../components/Buddy/BuddyProfile.vue';
import ActivityFeed from '../components/Buddy/ActivityFeed.vue';
import ChallengeCard from '../components/Buddy/ChallengeCard.vue';
import Leaderboard from '../components/Buddy/Leaderboard.vue';

export default {
  name: 'BuddyView',

  components: {
    BuddyProfile,
    ActivityFeed,
    ChallengeCard,
    Leaderboard
  },

  data() {
    return {
      buddy: {
        name: 'Sarah Chen',
        initials: 'S',
        avatar: 'gradient-from-pink-400-to-rose-500',
        since: 'March 2026'
      },
      buddyStats: {
        sharedStreak: 12,
        completion: 85,
        challengesWon: 5
      },
      buddyActivities: [
        { id: 1, habit: 'Morning Yoga', time: '7:00 AM', completed: true },
        { id: 2, habit: 'Healthy Breakfast', time: '8:00 AM', completed: true },
        { id: 3, habit: 'Read 20 Pages', time: '9:00 PM', completed: false }
      ],
      activeChallenge: {
        title: 'Morning Exercise',
        description: '7 days challenge',
        icon: 'fas fa-running',
        yourProgress: 5,
        buddyProgress: 2,
        total: 7,
        yourScore: 5,
        buddyScore: 2
      },
      friends: [
        { id: 1, name: 'Alex Rivera', initials: 'AR', level: 8, points: 2450, streak: 15, isMe: false },
        { id: 2, name: 'Baken', initials: 'B', level: 5, points: 1890, streak: 5, isMe: true },
        { id: 3, name: 'Sarah Chen', initials: 'SC', level: 6, points: 1650, streak: 12, isMe: false },
        { id: 4, name: 'Mike Johnson', initials: 'MJ', level: 4, points: 1200, streak: 3, isMe: false },
        { id: 5, name: 'Emma Wilson', initials: 'EW', level: 7, points: 2100, streak: 8, isMe: false }
      ]
    };
  }
};
</script>