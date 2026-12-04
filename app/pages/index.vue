<script setup lang="ts">
definePageMeta({
  layout: "default",
  i18n: {
    paths: {
      sr: "/dobrodosli",
      "sr-cyrl": "/dobrodosli",
      en: "/welcome",
    },
  },
  context: {
    title: "pages.index.title",
    description: "pages.index.description",
  },
});

// @@eos
</script>

<template>
  <AppBoxPageWrap class="page--index">
    <h2 class="sr-only">page:home</h2>
    <AppBoxFlex class="h-[122px] items-center justify-center text-h5">
      <pre>🚧</pre>
    </AppBoxFlex>
  </AppBoxPageWrap>
</template>
