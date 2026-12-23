<template>
    <template v-for="sponsor in sponsors">
        <template v-if="sponsor.size === LogoSize.Large">
            <a :href="sponsor.url" rel="noopener noreferrer" target="_blank">
                <img class="sponsor-large" :src="sponsor.logo" :alt="sponsor.name" :href="sponsor.url" :title="sponsor.name">
            </a>
        </template>
        <template v-else-if="sponsor.size === LogoSize.Medium">
            <a :href="sponsor.url" rel="noopener noreferrer" target="_blank">
                <img class="sponsor-medium" :src="sponsor.logo" :alt="sponsor.name" :href="sponsor.url" :title="sponsor.name">
            </a>
        </template>
        <template v-else-if="sponsor.size === LogoSize.Small">
            <a :href="sponsor.url" rel="noopener noreferrer" target="_blank">
                <img class="sponsor-small" :src="sponsor.logo" :alt="sponsor.name" :title="sponsor.name">
            </a>
        </template>
        <template v-else-if="sponsor.size === LogoSize.Text">
            <h2>
                <!--This class name was originally "sponsor-text" but it was getting automatically removed by my ad blocker so I changed it to this much less concise name-->
                <a class="text-for-our-sponsors" :href="sponsor.url" :title="sponsor.name" rel="noopener noreferrer" target="_blank">
                {{ sponsor["name"] }}
                </a>
            </h2>
        </template>
    </template>
</template>

<style scoped>
    img {
        width: 100vw;
        height: 100vh;
        object-fit: scale-down;
    }
    .sponsor-large {
        max-width: min(35vw, 35rem);
        max-height: min(15vh, 15rem);
    }
    .sponsor-medium {
        max-width: min(25vw, 25rem);
        max-height: min(10vh, 10rem);
    }
    .sponsor-small {
        max-width: min(15vw, 15rem);
        max-height: min(8vh, 8rem);
    }
    .text-for-our-sponsors {
        width: 10rem;
        height: 4rem;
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