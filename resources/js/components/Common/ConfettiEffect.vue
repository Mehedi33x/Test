<!-- resources/js/components/Common/ConfettiEffect.vue -->
<template>
  <div id="confetti-container" class="fixed inset-0 pointer-events-none z-50 overflow-hidden"></div>
</template>

<script>
export default {
  name: 'ConfettiEffect',

  methods: {
    createConfetti() {
      const container = document.getElementById('confetti-container');
      const colors = ['#7c3aed', '#a78bfa', '#10b981', '#f59e0b', '#ef4444'];
      
      for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.animation = 'confetti-fall 3s ease-out forwards';
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
      }
    }
  },

  mounted() {
    this.$root.$on('confetti', this.createConfetti);
  },

  beforeUnmount() {
    this.$root.$off('confetti', this.createConfetti);
  }
};
</script>

<style>
@keyframes confetti-fall {
  0% { transform: translateY(-100px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(300px) rotate(720deg); opacity: 0; }
}
</style>