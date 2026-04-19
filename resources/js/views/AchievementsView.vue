<!-- resources/js/views/AchievementsView.vue -->
<template>
    <div class="space-y-6">
        <div class="text-center mb-8">
            <h2 class="text-3xl font-bold text-gray-900">Achievements</h2>
            <p class="text-gray-500 mt-2">Unlock badges by building consistent habits</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <AchievementBadge v-for="achievement in achievements" :key="achievement.id" :achievement="achievement" />
        </div>

        <!-- Stats Summary -->
        <div class="bg-gradient-to-r from-violet-600 to-purple-700 rounded-3xl p-8 text-white mt-8">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                    <div class="text-4xl font-bold mb-1">{{ unlockedCount }}</div>
                    <div class="text-violet-200 text-sm">Unlocked</div>
                </div>
                <div>
                    <div class="text-4xl font-bold mb-1">{{ achievements.length }}</div>
                    <div class="text-violet-200 text-sm">Total Badges</div>
                </div>
                <div>
                    <div class="text-4xl font-bold mb-1">{{ completionPercentage }}%</div>
                    <div class="text-violet-200 text-sm">Completion</div>
                </div>
                <div>
                    <div class="text-4xl font-bold mb-1">Next</div>
                    <div class="text-violet-200 text-sm">Early Bird</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import AchievementBadge from '../components/Achievements/AchievementBadge.vue';

export default {
    name: 'AchievementsView',

    components: {
        AchievementBadge
    },

    data() {
        return {
            achievements: [
                { id: 1, name: 'First Steps', description: 'Complete your first habit', icon: 'fas fa-shoe-prints', color: 'bg-emerald-100 text-emerald-600', unlocked: true, date: 'Apr 1', progress: 1, target: 1 },
                { id: 2, name: 'Week Warrior', description: '7 day streak', icon: 'fas fa-fire', color: 'bg-orange-100 text-orange-600', unlocked: true, date: 'Apr 8', progress: 7, target: 7 },
                { id: 3, name: 'Hydration Hero', description: 'Drink water 30 days', icon: 'fas fa-tint', color: 'bg-blue-100 text-blue-600', unlocked: true, date: 'Apr 15', progress: 30, target: 30 },
                { id: 4, name: 'Bookworm', description: 'Read 50 pages total', icon: 'fas fa-book', color: 'bg-violet-100 text-violet-600', unlocked: false, progress: 45, target: 50 },
                { id: 5, name: 'Early Bird', description: 'Complete morning habits 20 times', icon: 'fas fa-sun', color: 'bg-amber-100 text-amber-600', unlocked: false, progress: 18, target: 20 },
                { id: 6, name: 'Perfect Week', description: '7 perfect days', icon: 'fas fa-calendar-check', color: 'bg-purple-100 text-purple-600', unlocked: false, progress: 5, target: 7 },
                { id: 7, name: 'Master', description: 'Reach level 10', icon: 'fas fa-crown', color: 'bg-yellow-100 text-yellow-600', unlocked: false, progress: 5, target: 10 },
                { id: 8, name: 'Social Butterfly', description: 'Add a habit buddy', icon: 'fas fa-user-friends', color: 'bg-pink-100 text-pink-600', unlocked: true, date: 'Apr 10', progress: 1, target: 1 }
            ]
        };
    },

    computed: {
        unlockedCount() {
            return this.achievements.filter(a => a.unlocked).length;
        },

        completionPercentage() {
            return Math.round(this.unlockedCount / this.achievements.length * 100);
        }
    }
};
</script>