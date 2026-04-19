<!-- resources/js/components/Layout/AppLayout.vue -->
<template>
    <div class="min-h-screen bg-gray-50 font-sans">
        <Navigation :current-view="currentView" @change-view="handleViewChange" />
        <main class="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-24">
            <slot></slot>
        </main>
        <ConfettiEffect />
    </div>
</template>

<script>
import Navigation from './Navigation.vue';
import ConfettiEffect from '../Common/ConfettiEffect.vue';

export default {
    name: 'AppLayout',

    components: {
        Navigation,
        ConfettiEffect
    },

    inject: ['setView', 'currentView'],

    methods: {
        handleViewChange(view) {
            this.setView(view);
        }
    }
};
</script>