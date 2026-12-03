<script setup lang="ts">
import type { IEventApp } from "~/types";
import { TOKEN_appEmitter$ } from "~/keys";

const { events: e } = useAppConfig();
const { locale } = useI18n();
const preferredDark = usePreferredDark();

const emitter$ = inject(TOKEN_appEmitter$);

watchEffect(() => {
  emitter$?.next(<IEventApp<string>>{
    type: e.EVENT_LOCALE_CHANGE,
    payload: locale.value,
  });
});

watchEffect(() => {
  emitter$?.next(<IEventApp<boolean>>{
    type: e.EVENT_PREFERRED_DARK,
    payload: preferredDark.value,
  });
});

// @@eos
</script>

<template>
  <slot />
</template>
