<!-- resources/js/components/Common/Modal.vue -->
<template>
  <div v-if="show" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" @click.self="close">
    <div class="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl transform transition-all max-h-[90vh] overflow-y-auto">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Modal',
  
  props: {
    show: {
      type: Boolean,
      default: false
    }
  },

  methods: {
    close() {
      this.$emit('close');
    }
  }
};
</script>