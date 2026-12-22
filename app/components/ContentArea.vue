<template>
    <div class="f gap">
        <NuxtLink :to="href" :class="{right}">
            <h1 class="f c" :style="{'background-image': 'url(' + image + ')'}">
                <div>{{ title }}</div>
            </h1>
        </NuxtLink>
        <div>
            <slot/>
        </div>
    </div>
</template>

<style scoped>
    .right {
        order: 1;
    }
    h1 {
        min-height: 10rem;
        width: 20vw;
        min-width: 10rem;
        max-width: 20rem;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        padding: 1rem;
    }
    h1 div {
        filter: drop-shadow(0 0 1px rgba(0,0,0,0.3));
    }
</style>

<script>
    export default {
        props: {
            title: String,
            image: String,
            href: {
                type: String,
                required: false
            },
            right: {
                required: false
            }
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