<script setup lang="ts">
import { useTheme } from "vuetify";

const { $$ } = useNuxtApp();

const theme = useTheme();

const themeIsDark = computed(() => theme.global.current.value.dark);

useHead({
  htmlAttrs: {
    class: { [`${$$.config("theme.darkRootClass")}`]: themeIsDark },
  },
});

// @boot;
onNuxtReady(() => {
  $$.onDebug({ "@nuxt:ready": Date.now() });
});

// @@eos
</script>

<template>
  <slot />
</template>
