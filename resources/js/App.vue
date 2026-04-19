<!-- resources/js/App.vue -->
<template>
  <AppLayout>
    <component :is="currentViewComponent" />
  </AppLayout>
</template>

<script>
import AppLayout from './components/Layout/AppLayout.vue';
import HomeView from './views/HomeView.vue';
import GoalsView from './views/GoalsView.vue';
import BuddyView from './views/BuddyView.vue';
import AnalyticsView from './views/AnalyticsView.vue';
import JournalView from './views/JournalView.vue';
import AchievementsView from './views/AchievementsView.vue';

export default {
  name: 'App',
  
  components: {
    AppLayout,
    HomeView,
    GoalsView,
    BuddyView,
    AnalyticsView,
    JournalView,
    AchievementsView
  },

  data() {
    return {
      currentView: 'home'
    };
  },

  computed: {
    currentViewComponent() {
      const map = {
        'home': 'HomeView',
        'goals': 'GoalsView',
        'buddy': 'BuddyView',
        'analytics': 'AnalyticsView',
        'journal': 'JournalView',
        'achievements': 'AchievementsView'
      };
      return map[this.currentView] || 'HomeView';
    }
  },

  provide() {
    return {
      currentView: this.currentView,
      setView: this.setView
    };
  },

  methods: {
    setView(view) {
      this.currentView = view;
    }
  },

  mounted() {
    // Listen for navigation events from child components
    this.$root.$on('navigate', this.setView);
  },

  beforeUnmount() {
    this.$root.$off('navigate', this.setView);
  }
};
</script>