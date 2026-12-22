<template>
    <div class="bar f cy">
        <NuxtLink class="sf_trans" to="/">Spartronics 4915</NuxtLink>
        <div class="flex-grow"/>
        <NuxtLink to="/our-history">Our History</NuxtLink>
        <NuxtLink to="/calendar">Calendar</NuxtLink>
        <NuxtLink to="/sponsors">Sponsors</NuxtLink>
        <NuxtLink to="/support-us">Donate</NuxtLink>
        <NuxtLink to="/join-us">Join Us</NuxtLink>
    </div>
</template>

<style scoped>
    .bar {
        background-color: var(--secondary-bg);
        color: var(--secondary-font);
        height: 4rem;
        padding: 1rem;
        font-size: 1.5rem;
        gap: 1.5rem;
    }

    .sf_trans {
        font-size: 2.5rem;
    }

    a {
        text-decoration: none;
        white-space: nowrap;
        cursor: pointer;
    }
    a:hover {
        text-shadow: 0.5px 0 0 var(--secondary-font), -0.5px 0 0 var(--secondary-font);
    }

    .mobile .bar {
        padding: 0.5rem;
        gap: 1rem;
        font-size: 1.25rem;
    }
    .mobile .sf_trans {
        font-size: 2rem;
    }
</style>

<script>
    export default {
        props: {
            
        },
        data() {
            return {
                
            }
        },
        mounted() {
            
        },
        unmounted() {
            
        },
        methods: {
            
        },
    }
</script>