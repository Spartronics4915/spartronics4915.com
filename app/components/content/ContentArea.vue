<template>
    <div class="f gap">
        <NuxtLink :to="href" :class="{right}">
            <h1 class="f c" :style="{'background-image': 'url(' + image + ')'}">
                <div>{{ title }}</div>
            </h1>
        </NuxtLink>
        <div class="f col cx">
            <div>
                <slot/>
            </div>
        </div>
    </div>
</template>

<style scoped>
    .right {
        order: 1;
    }
    h1 {
        min-height: 10rem;
        width: 30vw;
        min-width: 10rem;
        max-width: 30rem;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        padding: 1rem;
        border-radius: 2rem 0 2rem 0;
        corner-shape: bevel;
    }
    h1 div {
        font-weight: bold;
        filter: drop-shadow(0 0 2px rgba(0,0,0,0.4));
        text-align: center;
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