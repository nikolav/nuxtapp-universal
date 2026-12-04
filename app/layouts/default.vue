<template>
  <VMain class="layout--default">
    <AppNavLine />
    <hr />
    <slot />
  </VMain>
  <VFooter app elevation="1" color="primary-darken-1">
    <span class="font-app-mono opacity-[.5]"
      ><small>{{ new Date().toLocaleDateString() }}</small></span
    >
  </VFooter>
</template>
