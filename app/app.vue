<template>
  <NuxtRouteAnnouncer/>
  <NavigationBar/>
  <NuxtPage/>
  <Footer/>
</template>

<script>
  export default {
    mounted() {
      console.log(useWindowSize().width.value)
      useHead({
        bodyAttrs: {
          class: computed(()=>useWindowSize().width.value < 1000 ? "mobile" : "")
        }
      })
    },
  }

</script>
