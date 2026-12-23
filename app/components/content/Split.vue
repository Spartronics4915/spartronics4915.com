<template>
    <div class="f gap c">
        <div class="f col c fill have-right-border"><slot name="left"></slot></div>
        <div class="f col c fill"><slot name="right"></slot></div>
    </div>
</template>

<style scoped>
    .have-right-border {
        border-right: 1px solid var(--main-font);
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