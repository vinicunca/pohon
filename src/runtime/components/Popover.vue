<script lang="ts">
import type { AppConfig } from '@nuxt/schema';
import type { HoverCardRootProps, HoverCardTriggerProps, PopoverArrowProps, PopoverContentEmits, PopoverContentProps, PopoverRootEmits, PopoverRootProps } from 'akar';
import type { VNode } from 'vue';
import type { EmitsToProps } from '../types/utils';
import type { ComponentConfig } from '../types/uv';
import theme from '#build/ui/popover';

type Popover = ComponentConfig<typeof theme, AppConfig, 'popover'>;
type PopoverMode = 'click' | 'hover';

export interface PopoverProps<M extends PopoverMode = PopoverMode> extends PopoverRootProps, Pick<HoverCardRootProps, 'openDelay' | 'closeDelay' | 'enableTouch'> {
  /**
   * The display mode of the popover.
   * @defaultValue 'click'
   */
  mode?: M;
  /**
   * The content of the popover.
   * @defaultValue { side: 'bottom', sideOffset: 8, collisionPadding: 8 }
   */
  content?: Omit<PopoverContentProps, 'as' | 'asChild' | 'forceMount'> & Partial<EmitsToProps<PopoverContentEmits>>;
  /**
   * Display an arrow alongside the popover.
   * `{ rounded: true }`{lang="ts-type"}
   * @defaultValue false
   */
  arrow?: boolean | Omit<PopoverArrowProps, 'as' | 'asChild'>;
  /**
   * Render the popover in a portal.
   * @defaultValue true
   */
  portal?: boolean | string | HTMLElement;
  /**
   * The reference (or anchor) element that is being referred to for positioning.
   *
   * Accepts an element or a virtual element (anything with `getBoundingClientRect`),
   * and can be changed reactively to re-anchor the popover (e.g. for a guided tour).
   * If not provided will use the current component as anchor.
   */
  reference?: HoverCardTriggerProps['reference'];
  /**
   * When `false`, the popover will not close when clicking outside or pressing escape.
   * @defaultValue true
   */
  dismissible?: boolean;
  class?: any;
  ui?: Popover['slots'];
}

export interface PopoverEmits extends PopoverRootEmits {
  'close:prevent': [];
}

type SlotProps<M extends PopoverMode = PopoverMode> = [M] extends ['hover'] ? { close: undefined } : { close: () => void };

export interface PopoverSlots<M extends PopoverMode = PopoverMode> {
  default?(props: { open: boolean }): Array<VNode>;
  content?(props: SlotProps<M>): Array<VNode>;
  anchor?(props: SlotProps<M>): Array<VNode>;
}
</script>

<script setup lang="ts" generic="M extends PopoverMode">
import { HoverCardArrow, HoverCardContent, HoverCardPortal, HoverCardRoot, HoverCardTrigger, PopoverAnchor, PopoverArrow, PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from 'akar';
import { defu } from 'defu';
import { computed, toRef } from 'vue';
import { useAppConfig } from '#imports';
import { useComponentProps } from '../composables/useComponentProps';
import { FieldGroupReset } from '../composables/useFieldGroup';
import { useForwardProps } from '../composables/useForwardProps';
import { usePortal } from '../composables/usePortal';
import { pointerDownOutside } from '../utils/overlay';
import { uv } from '../utils/uv';

const _props = withDefaults(
  defineProps<PopoverProps<M>>(),
  {
    portal: true,
    mode: 'click' as never,
    openDelay: 0,
    closeDelay: 0,
    dismissible: true,
    unmountOnHide: true,
  },
);
const emits = defineEmits<PopoverEmits>();
const slots = defineSlots<PopoverSlots<M>>();
const AkarPopover = {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Portal: PopoverPortal,
  Content: PopoverContent,
  Arrow: PopoverArrow,
  Anchor: PopoverAnchor,
};
const HoverCard = {
  Root: HoverCardRoot,
  Trigger: HoverCardTrigger,
  Portal: HoverCardPortal,
  Content: HoverCardContent,
  Arrow: HoverCardArrow,
};

const props = useComponentProps<PopoverProps<M>>('popover', _props);

const appConfig = useAppConfig() as Popover['AppConfig'];

const rootProps = useForwardProps(props, props.mode === 'hover'
  ? [
      'defaultOpen',
      'open',
      'openDelay',
      'closeDelay',
      'enableTouch',
    ]
  : [
      'defaultOpen',
      'open',
      'modal',
      'unmountOnHide',
    ], emits);
const portalProps = usePortal(toRef(() => props.portal));
const contentProps = toRef(() => defu(props.content, { side: 'bottom', sideOffset: 8, collisionPadding: 8 }) as PopoverContentProps);
const contentEvents = computed(() => {
  if (!props.dismissible) {
    const events = ['interactOutside', 'escapeKeyDown'];

    return events.reduce((acc, curr) => {
      acc[curr] = (e: Event) => {
        e.preventDefault();
        emits('close:prevent');
      };
      return acc;
    }, {} as Record<typeof events[number], (e: Event) => void>);
  }

  return {
    pointerDownOutside,
  };
});
const arrowProps = toRef(() => defu(props.arrow, { rounded: true }) as PopoverArrowProps);

const ui = computed(() => uv({
  extend: theme,
  ...(appConfig.ui?.popover || {}),
})({
  side: contentProps.value.side,
}));

const Component = computed(() => props.mode === 'hover'
  ? HoverCard
  : AkarPopover);
</script>

<template>
  <Component.Root v-slot="{ open, close }: { open: boolean, close?: () => void }" v-bind="rootProps">
    <Component.Trigger v-if="!!slots.default" as-child :class="props.class">
      <slot :open="open" />
    </Component.Trigger>

    <Component.Anchor v-if="'Anchor' in Component && !!slots.anchor" as-child>
      <slot name="anchor" v-bind="((close ? { close } : {}) as SlotProps<M>)" />
    </Component.Anchor>

    <Component.Portal v-bind="portalProps">
      <FieldGroupReset>
        <Component.Content v-bind="contentProps" :reference="props.reference ?? props.content?.reference" data-slot="content" :class="ui.content({ class: [!slots.default && props.class, props.ui?.content] })" v-on="contentEvents">
          <slot name="content" v-bind="((close ? { close } : {}) as SlotProps<M>)" />

          <Component.Arrow v-if="!!props.arrow" v-bind="arrowProps" data-slot="arrow" :class="ui.arrow({ class: props.ui?.arrow })" />
        </Component.Content>
      </FieldGroupReset>
    </Component.Portal>
  </Component.Root>
</template>
