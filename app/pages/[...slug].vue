<template>
  <ContentRenderer v-if="page" :value="page"/>
</template>

<script setup lang="ts">
  const route = useRoute()

  const { data: page } = await useAsyncData('page-' + route.path, () => {
    return queryCollection('content').path(route.path).first()
  })

  console.log(route.path)
  useSeoMeta({
    title: page.value?.title
  })

  if (!page.value) {
    throw createError({ statusCode: 404, statusMessage: 'Page not found' + route.path, fatal: true })
  }
</script>
