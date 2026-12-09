<script lang="ts">
import type { AppConfig } from '@nuxt/schema';
import type { PaginationRootEmits, PaginationRootProps } from 'akar';
import type { VNode } from 'vue';
import type { ComponentConfig } from '../types/uv';
import type { ButtonProps } from './Button.vue';
import type { IconProps } from './Icon.vue';
import theme from '#build/ui/pagination';

type Pagination = ComponentConfig<typeof theme, AppConfig, 'pagination'>;

export interface PaginationProps extends Partial<Pick<PaginationRootProps, 'defaultPage' | 'disabled' | 'itemsPerPage' | 'page' | 'showEdges' | 'siblingCount' | 'total'>> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any;
  /**
   * The icon to use for the first page control.
   * @defaultValue appConfig.ui.icons.chevronDoubleLeft
   * @IconifyIcon
   */
  firstIcon?: IconProps['name'];
  /**
   * The icon to use for the previous page control.
   * @defaultValue appConfig.ui.icons.chevronLeft
   * @IconifyIcon
   */
  prevIcon?: IconProps['name'];
  /**
   * The icon to use for the next page control.
   * @defaultValue appConfig.ui.icons.chevronRight
   * @IconifyIcon
   */
  nextIcon?: IconProps['name'];
  /**
   * The icon to use for the last page control.
   * @defaultValue appConfig.ui.icons.chevronDoubleRight
   * @IconifyIcon
   */
  lastIcon?: IconProps['name'];
  /**
   * The icon to use for the ellipsis control.
   * @defaultValue appConfig.ui.icons.ellipsis
   * @IconifyIcon
   */
  ellipsisIcon?: IconProps['name'];
  /**
   * The color of the pagination controls.
   * @defaultValue 'neutral'
   */
  color?: ButtonProps['color'];
  /**
   * The variant of the pagination controls.
   * @defaultValue 'outline'
   */
  variant?: ButtonProps['variant'];
  /**
   * The color of the active pagination control.
   * @defaultValue 'primary'
   */
  activeColor?: ButtonProps['color'];
  /**
   * The variant of the active pagination control.
   * @defaultValue 'solid'
   */
  activeVariant?: ButtonProps['variant'];
  /**
   * Whether to show the first, previous, next, and last controls.
   * @defaultValue true
   */
  showControls?: boolean;
  size?: ButtonProps['size'];
  /**
   * A function to render page controls as links.
   * @param page The page number to navigate to.
   */
  to?: (page: number) => ButtonProps['to'];
  class?: any;
  ui?: Pagination['slots'];
}

export interface PaginationEmits extends PaginationRootEmits {}

export interface PaginationSlots {
  first?(props?: {}): Array<VNode>;
  prev?(props?: {}): Array<VNode>;
  next?(props?: {}): Array<VNode>;
  last?(props?: {}): Array<VNode>;
  ellipsis?(props: { ui: Pagination['ui'] }): Array<VNode>;
  item?(props: {
    page: number;
    pageCount: number;
    item: {
      type: 'ellipsis';
    } | {
      type: 'page';
      value: number;
    };
    index: number;
  }): Array<VNode>;
}
</script>

<script setup lang="ts">
import { PaginationEllipsis, PaginationFirst, PaginationLast, PaginationList, PaginationListItem, PaginationNext, PaginationPrev, PaginationRoot } from 'akar';
import { computed } from 'vue';
import { useAppConfig } from '#imports';
import { useComponentProps } from '../composables/useComponentProps';
import { useForwardProps } from '../composables/useForwardProps';
import { useLocale } from '../composables/useLocale';
import { uv } from '../utils/uv';
import PButton from './Button.vue';

const _props = withDefaults(
  defineProps<PaginationProps>(),
  {
    color: 'neutral',
    variant: 'outline',
    activeColor: 'primary',
    activeVariant: 'solid',
    showControls: true,
    showEdges: false,
    itemsPerPage: 10,
    siblingCount: 2,
    total: 0,
  },
);
const emits = defineEmits<PaginationEmits>();
const slots = defineSlots<PaginationSlots>();

const props = useComponentProps('pagination', _props);

const { dir, t } = useLocale();
const appConfig = useAppConfig() as Pagination['AppConfig'];

const rootProps = useForwardProps(props, [
  'as',
  'defaultPage',
  'disabled',
  'itemsPerPage',
  'page',
  'showEdges',
  'siblingCount',
  'total',
], emits);

const firstIcon = computed(() => props.firstIcon || (dir.value === 'rtl'
  ? appConfig.ui.icons.chevronDoubleRight
  : appConfig.ui.icons.chevronDoubleLeft));

const prevIcon = computed(() => props.prevIcon || (dir.value === 'rtl'
  ? appConfig.ui.icons.chevronRight
  : appConfig.ui.icons.chevronLeft));

const nextIcon = computed(() => props.nextIcon || (dir.value === 'rtl'
  ? appConfig.ui.icons.chevronLeft
  : appConfig.ui.icons.chevronRight));

const lastIcon = computed(() => props.lastIcon || (dir.value === 'rtl'
  ? appConfig.ui.icons.chevronDoubleLeft
  : appConfig.ui.icons.chevronDoubleRight));

const ui = computed(() => uv({
  extend: theme,
  ...(appConfig.ui?.pagination || {}),
})());
</script>

<template>
  <PaginationRoot v-slot="{ page, pageCount }" v-bind="(rootProps as any)" :aria-label="(props.as ?? 'nav') === 'nav' && !$attrs['aria-labelledby'] ? t('pagination.label') : undefined" data-slot="root" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <PaginationList v-slot="{ items }" data-slot="list" :class="ui.list({ class: props.ui?.list })">
      <PaginationFirst v-if="props.showControls || !!slots.first" as-child :aria-label="t('pagination.first')" data-slot="first" :class="ui.first({ class: props.ui?.first })">
        <slot name="first">
          <PButton :color="props.color" :variant="props.variant" :size="props.size" :icon="firstIcon" :to="props.to?.(1)" />
        </slot>
      </PaginationFirst>
      <PaginationPrev v-if="props.showControls || !!slots.prev" as-child :aria-label="t('pagination.prev')" data-slot="prev" :class="ui.prev({ class: props.ui?.prev })">
        <slot name="prev">
          <PButton :color="props.color" :variant="props.variant" :size="props.size" :icon="prevIcon" :to="page > 1 ? props.to?.(page - 1) : undefined" />
        </slot>
      </PaginationPrev>

      <template v-for="(item, index) in items" :key="index">
        <PaginationListItem
          v-if="item.type === 'page'"
          as-child
          :value="item.value"
          :aria-label="t('pagination.page', { page: item.value })"
          data-slot="item"
          :class="ui.item({ class: props.ui?.item })"
        >
          <slot name="item" v-bind="{ item, index, page, pageCount }">
            <PButton
              :color="page === item.value ? props.activeColor : props.color"
              :variant="page === item.value ? props.activeVariant : props.variant"
              :size="props.size"
              :label="String(item.value)"
              :ui="{ label: ui.label() }"
              :to="props.to?.(item.value)"
              square
            />
          </slot>
        </PaginationListItem>

        <PaginationEllipsis v-else as-child data-slot="ellipsis" :class="ui.ellipsis({ class: props.ui?.ellipsis })">
          <slot name="ellipsis" :ui="ui">
            <PButton as="div" :color="props.color" :variant="props.variant" :size="props.size" :icon="props.ellipsisIcon || appConfig.ui.icons.ellipsis" />
          </slot>
        </PaginationEllipsis>
      </template>

      <PaginationNext v-if="props.showControls || !!slots.next" as-child :aria-label="t('pagination.next')" data-slot="next" :class="ui.next({ class: props.ui?.next })">
        <slot name="next">
          <PButton :color="props.color" :variant="props.variant" :size="props.size" :icon="nextIcon" :to="page < pageCount ? props.to?.(page + 1) : undefined" />
        </slot>
      </PaginationNext>
      <PaginationLast v-if="props.showControls || !!slots.last" as-child :aria-label="t('pagination.last')" data-slot="last" :class="ui.last({ class: props.ui?.last })">
        <slot name="last">
          <PButton :color="props.color" :variant="props.variant" :size="props.size" :icon="lastIcon" :to="props.to?.(pageCount)" />
        </slot>
      </PaginationLast>
    </PaginationList>
  </PaginationRoot>
</template>
