<script setup lang="ts">
const props = defineProps<{
  propsPrepend?: any;
  propsAppend?: any;
  propsContent?: any;
}>();

// @@eos
</script>

<template>
  <AppBoxBase class="component--AppBoxItem grid grid-cols-[auto_1fr_auto]">
    <AppBoxBase v-bind="props.propsPrepend">
      <slot name="prepend" />
    </AppBoxBase>
    <AppBoxBase v-bind="props.propsContent">
      <slot />
    </AppBoxBase>
    <AppBoxBase v-bind="props.propsAppend">
      <slot name="append" />
    </AppBoxBase>
  </AppBoxBase>
</template>
