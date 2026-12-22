<template>
    <!--TODO: Add "poster" image which is default image while video is still loading-->
    <div class="video-holder f c">
        <video src="/homepage-video.mp4" autoplay controlslist="disablepictureinpicture nodownload nofullscreen noremoteplayback" loop muted playsinline poster="" ref="video"/>
        <h1>WE ARE SPARTRONICS</h1>
        <h2>FRC TEAM 4915</h2>
    </div>
</template>

<style scoped>
    .video-holder {
        max-width: 100vw;
        max-height: 80vh;
        padding: 0;
        margin: 0;
        overflow: none;
    }
    .video-holder h1 {
        font-size: 8vw;
        color: var(--accent-bg);
        position: absolute;
        margin-top: -6vw;
        filter: drop-shadow(4px 4px 0 black)
    }
    .video-holder h2 {
        font-size: 6vw;
        color: var(--secondary-bg);
        position: absolute;
        margin-top: 6vw;
        filter: drop-shadow(4px 4px 0 black)
    }
    video {
        width: 100vw;
        max-height: 80vh;
        filter: brightness(80%);
        object-fit: cover;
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