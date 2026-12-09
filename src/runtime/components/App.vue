<script lang="ts">
import type { ConfigProviderProps, TooltipProviderProps } from 'akar';
import type { VNode } from 'vue';
import type { Locale, Messages } from '../types/locale';
import type { ToasterProps } from './Toaster.vue';

export interface AppProps<T extends Messages = Messages> extends Omit<ConfigProviderProps, 'useId' | 'locale' | 'teleportTo' | 'translations'> {
  tooltip?: TooltipProviderProps;
  toaster?: ToasterProps | null;
  locale?: Locale<T>;
  portal?: boolean | string | HTMLElement;
}

export interface AppSlots {
  default?(props?: {}): Array<VNode>;
}

export default {
  name: 'App',
};
</script>

<script setup lang="ts" generic="T extends Messages">
import { ConfigProvider, TooltipProvider, useForwardProps } from 'akar';
import { computed, inject, provide, toRef, useId } from 'vue';
import { localeContextInjectionKey } from '../composables/useLocale';
import { portalTargetInjectionKey } from '../composables/usePortal';
import en from '../locale/en';
import { buildTranslator } from '../utils/locale';
import POverlayProvider from './OverlayProvider.vue';
import PToaster from './Toaster.vue';

const props = withDefaults(
  defineProps<AppProps<T>>(),
  {
    portal: 'body',
  },
);
defineSlots<AppSlots>();

const configProviderProps = useForwardProps(computed(() => ({ scrollBody: props.scrollBody, nonce: props.nonce })));
const tooltipProps = toRef(() => props.tooltip);
const toasterProps = toRef(() => props.toaster);

const parentLocale = inject(localeContextInjectionKey, undefined);
const locale = toRef(() => {
  const value = props.locale || parentLocale?.value;
  return props.dir
    ? {
        ...(value || en),
        dir: props.dir,
      }
    : value;
});
provide(localeContextInjectionKey, locale);

// Akar's own text that no component prop can set.
const t = buildTranslator(computed(() => locale.value || en));
const translations = computed(() => ({
  dateFieldEmpty: t('inputDate.empty'),
}));

const portal = toRef(() => props.portal);
provide(portalTargetInjectionKey, portal);
</script>

<template>
  <ConfigProvider :use-id="() => (useId() as string)" :dir="props.dir || locale?.dir" :locale="locale?.code" :translations="translations" v-bind="configProviderProps">
    <TooltipProvider v-bind="tooltipProps">
      <PToaster v-if="toaster !== null" v-bind="toasterProps">
        <slot />
      </PToaster>
      <slot v-else />

      <POverlayProvider />
    </TooltipProvider>
  </ConfigProvider>
</template>
