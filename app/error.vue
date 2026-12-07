<script setup lang = 'ts'>
    import type { NuxtError } from "#app"
    const props = defineProps<{ error: NuxtError}> ()
</script>
<template>
    <NavigationBar/>
    <h1> Looks like we're encountering error {{error.status}}</h1>
    <h2> Let's go back 
        <NuxtLink to = "/">home</NuxtLink> 
    </h2>
    <h2>
      <img src="/frc.gif" alt="Goodbye" style="width:200px" >
    </h2>
</template>
