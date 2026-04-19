<!-- resources/js/views/AnalyticsView.vue -->
<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-3xl font-bold text-gray-900">Analytics</h2>
        <p class="text-gray-500 mt-1">Deep insights into your habit patterns</p>
      </div>
      <div class="flex gap-2 bg-white p-1 rounded-xl border border-gray-200">
        <button v-for="range in ranges" :key="range" 
                @click="timeRange = range"
                :class="{'bg-violet-600 text-white': timeRange === range, 'text-gray-600 hover:bg-gray-50': timeRange !== range}"
                class="px-4 py-2 rounded-lg text-sm font-medium transition capitalize">
          {{ range }}
        </button>
      </div>
    </div>

    <StatOverview :stats="overviewStats" />
    <HabitPerformance :habits="habitStats" />
    <Heatmap :data="heatmapData" />
  </div>
</template>

<script>
import StatOverview from '../components/Analytics/StatOverview.vue';
import HabitPerformance from '../components/Analytics/HabitPerformance.vue';
import Heatmap from '../components/Analytics/Heatmap.vue';

export default {
  name: 'AnalyticsView',

  components: {
    StatOverview,
    HabitPerformance,
    Heatmap
  },

  data() {
    return {
      timeRange: 'month',
      ranges: ['week', 'month', 'year'],
      overviewStats: [
        { title: 'Total Completions', value: 247, change: '+12%', trend: 'up' },
        { title: 'Best Day', value: 'Tuesday', subtitle: '85% completion rate' },
        { title: 'Consistency Score', value: '8.4', change: '+0.3', trend: 'up' }
      ],
      habits: [
        { id: 1, name: 'Morning Water', icon: 'fas fa-tint', totalChecks: 45 },
        { id: 2, name: 'Take a Short Walk', icon: 'fas fa-walking', totalChecks: 28 },
        { id: 3, name: 'Read 10 Pages', icon: 'fas fa-book', totalChecks: 67 },
        { id: 4, name: 'Meditate', icon: 'fas fa-om', totalChecks: 15 }
      ]
    };
  },

  computed: {
    habitStats() {
      return this.habits.map(h => ({
        id: h.id,
        name: h.name,
        icon: h.icon,
        completed: h.totalChecks,
        total: 60,
        rate: Math.round((h.totalChecks / 60) * 100)
      }));
    },

    heatmapData() {
      const data = [];
      for (let i = 0; i < 90; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        data.unshift({
          date: d.toLocaleDateString(),
          count: Math.floor(Math.random() * 5)
        });
      }
      return data;
    }
  }
};
</script>