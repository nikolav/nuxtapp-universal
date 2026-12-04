<template>
  <AppBoxFlex class="component--AppNavLine ps-1 pe-4 items-center">
    <IconX icon="local:logo-nikolav" size=".66rem" />
    <VSpacer />
    <AppBoxFlex class="items-center gap-4">
      <NuxtLinkLocale :to="{ name: 'index' }">home</NuxtLinkLocale>
      <NuxtLinkLocale :to="{ name: 'about' }">about</NuxtLinkLocale>
      <NuxtLinkLocale :to="{ name: 'demo' }">demo</NuxtLinkLocale>
    </AppBoxFlex>
  </AppBoxFlex>
</template>
