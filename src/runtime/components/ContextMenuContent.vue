<script lang="ts">
import type { AppConfig } from '@nuxt/schema';
import type { ContextMenuContentEmits as AkarContextMenuContentEmits, ContextMenuContentProps as AkarContextMenuContentProps } from 'akar';
import type theme from '#build/ui/context-menu';
import type { ArrayOrNested, GetItemKeys } from '../types/utils';
import type { ComponentConfig } from '../types/uv';
import type { AvatarProps } from './Avatar.vue';
import type { ContextMenuItem, ContextMenuSlots } from './ContextMenu.vue';
import type { IconProps } from './Icon.vue';
import type { KbdProps } from './Kbd.vue';

type ContextMenu = ComponentConfig<typeof theme, AppConfig, 'contextMenu'>;

interface ContextMenuContentProps<T extends ArrayOrNested<ContextMenuItem>> extends Omit<AkarContextMenuContentProps, 'as' | 'asChild' | 'forceMount'> {
  items?: T;
  portal?: boolean | string | HTMLElement;
  sub?: boolean;
  labelKey: GetItemKeys<T>;
  descriptionKey: GetItemKeys<T>;
  /**
   * @IconifyIcon
   */
  checkedIcon?: IconProps['name'];
  /**
   * @IconifyIcon
   */
  loadingIcon?: IconProps['name'];
  /**
   * @IconifyIcon
   */
  externalIcon?: boolean | IconProps['name'];
  class?: any;
  ui: ContextMenu['ui'];
  uiOverride?: ContextMenu['slots'];
}

interface ContextMenuContentEmits extends AkarContextMenuContentEmits {}
</script>

<script setup lang="ts" generic="T extends ArrayOrNested<ContextMenuItem>">
import { createReusableTemplate, reactiveOmit } from '@vueuse/core';
import { ContextMenuItem as AkarContextMenuItem, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItemIndicator, ContextMenuLabel, ContextMenuPortal, ContextMenuSeparator, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, useForwardPropsEmits } from 'akar';
import { computed, toRef } from 'vue';
import { useAppConfig } from '#imports';
import { FieldGroupReset } from '../composables/useFieldGroup';
import { useLocale } from '../composables/useLocale';
import { usePortal } from '../composables/usePortal';
import { get, isArrayOfArray, omit } from '../utils';
import { pickLinkProps } from '../utils/link';
import PAvatar from './Avatar.vue';
import PContextMenuContent from './ContextMenuContent.vue';
import PIcon from './Icon.vue';
import PKbd from './Kbd.vue';
import PLink from './Link.vue';
import PLinkBase from './LinkBase.vue';

const props = defineProps<ContextMenuContentProps<T>>();

const emits = defineEmits<ContextMenuContentEmits>();

const slots = defineSlots<ContextMenuSlots<T>>();

const AkarContextMenu = {
  Portal: ContextMenuPortal,
  Content: ContextMenuContent,
  Item: AkarContextMenuItem,
  Group: ContextMenuGroup,
  Separator: ContextMenuSeparator,
  CheckboxItem: ContextMenuCheckboxItem,
  ItemIndicator: ContextMenuItemIndicator,
  Label: ContextMenuLabel,
  Sub: ContextMenuSub,
  SubContent: ContextMenuSubContent,
  SubTrigger: ContextMenuSubTrigger,
};

const { dir } = useLocale();
const appConfig = useAppConfig();

const portalProps = usePortal(toRef(() => props.portal));
const contentProps = useForwardPropsEmits(reactiveOmit(props, 'sub', 'items', 'portal', 'labelKey', 'descriptionKey', 'checkedIcon', 'loadingIcon', 'externalIcon', 'class', 'ui', 'uiOverride'), emits);
const getProxySlots = () => omit(slots, ['default']);

const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: ContextMenuItem; active?: boolean; index: number }>();

const childrenIcon = computed(() => dir.value === 'rtl'
  ? appConfig.ui.icons.chevronLeft
  : appConfig.ui.icons.chevronRight);
const groups = computed<Array<Array<ContextMenuItem>>>(() =>
  props.items?.length
    ? isArrayOfArray(props.items)
      ? props.items
      : [props.items]
    : [],
);
</script>

<template>
  <DefineItemTemplate v-slot="{ item, active = false, index }">
    <slot :name="((item.slot || 'item') as keyof ContextMenuSlots<T>)" :item="item" :active="active" :index="index" :ui="ui">
      <slot :name="((item.slot ? `${item.slot}-leading` : 'item-leading') as keyof ContextMenuSlots<T>)" :item="item" :active="active" :index="index" :ui="ui">
        <PIcon v-if="item.loading" :name="loadingIcon || appConfig.ui.icons.loading" data-slot="itemLeadingIcon" :class="ui.itemLeadingIcon({ class: [uiOverride?.itemLeadingIcon, item.ui?.itemLeadingIcon], color: item?.color, loading: true })" />
        <PIcon v-else-if="item.icon" :name="item.icon" data-slot="itemLeadingIcon" :class="ui.itemLeadingIcon({ class: [uiOverride?.itemLeadingIcon, item.ui?.itemLeadingIcon], color: item?.color, active })" />
        <PAvatar v-else-if="item.avatar" :size="((item.ui?.itemLeadingAvatarSize || uiOverride?.itemLeadingAvatarSize || ui.itemLeadingAvatarSize()) as AvatarProps['size'])" v-bind="item.avatar" data-slot="itemLeadingAvatar" :class="ui.itemLeadingAvatar({ class: [uiOverride?.itemLeadingAvatar, item.ui?.itemLeadingAvatar], active })" />
      </slot>

      <span v-if="(get(item, props.labelKey as string) || !!slots[(item.slot ? `${item.slot}-label` : 'item-label') as keyof ContextMenuSlots<T>]) || (get(item, props.descriptionKey as string) || !!slots[(item.slot ? `${item.slot}-description` : 'item-description') as keyof ContextMenuSlots<T>])" data-slot="itemWrapper" :class="ui.itemWrapper({ class: [uiOverride?.itemWrapper, item.ui?.itemWrapper] })">
        <span data-slot="itemLabel" :class="ui.itemLabel({ class: [uiOverride?.itemLabel, item.ui?.itemLabel], active })">
          <slot :name="((item.slot ? `${item.slot}-label` : 'item-label') as keyof ContextMenuSlots<T>)" :item="item" :active="active" :index="index">
            {{ get(item, props.labelKey as string) }}
          </slot>

          <PIcon v-if="item.target === '_blank' && externalIcon !== false" :name="typeof externalIcon === 'string' ? externalIcon : appConfig.ui.icons.external" data-slot="itemLabelExternalIcon" :class="ui.itemLabelExternalIcon({ class: [uiOverride?.itemLabelExternalIcon, item.ui?.itemLabelExternalIcon], color: item?.color, active })" />
        </span>

        <span v-if="get(item, props.descriptionKey as string) || !!slots[(item.slot ? `${item.slot}-description` : 'item-description') as keyof ContextMenuSlots<T>]" data-slot="itemDescription" :class="ui.itemDescription({ class: [uiOverride?.itemDescription, item.ui?.itemDescription] })">
          <slot :name="((item.slot ? `${item.slot}-description` : 'item-description') as keyof ContextMenuSlots<T>)" :item="item" :active="active" :index="index">
            {{ get(item, props.descriptionKey as string) }}
          </slot>
        </span>
      </span>

      <span data-slot="itemTrailing" :class="ui.itemTrailing({ class: [uiOverride?.itemTrailing, item.ui?.itemTrailing] })">
        <slot :name="((item.slot ? `${item.slot}-trailing` : 'item-trailing') as keyof ContextMenuSlots<T>)" :item="item" :active="active" :index="index" :ui="ui">
          <PIcon v-if="item.children?.length" :name="childrenIcon" data-slot="itemTrailingIcon" :class="ui.itemTrailingIcon({ class: [uiOverride?.itemTrailingIcon, item.ui?.itemTrailingIcon], color: item?.color, active })" />
          <span v-else-if="item.kbds?.length" data-slot="itemTrailingKbds" :class="ui.itemTrailingKbds({ class: [uiOverride?.itemTrailingKbds, item.ui?.itemTrailingKbds] })">
            <PKbd v-for="(kbd, kbdIndex) in item.kbds" :key="kbdIndex" :size="((item.ui?.itemTrailingKbdsSize || uiOverride?.itemTrailingKbdsSize || ui.itemTrailingKbdsSize()) as KbdProps['size'])" v-bind="typeof kbd === 'string' ? { value: kbd } : kbd" />
          </span>
        </slot>

        <AkarContextMenu.ItemIndicator as-child>
          <PIcon :name="checkedIcon || appConfig.ui.icons.check" data-slot="itemTrailingIcon" :class="ui.itemTrailingIcon({ class: [uiOverride?.itemTrailingIcon, item.ui?.itemTrailingIcon], color: item?.color })" />
        </AkarContextMenu.ItemIndicator>
      </span>
    </slot>
  </DefineItemTemplate>

  <AkarContextMenu.Portal v-bind="portalProps">
    <FieldGroupReset>
      <component :is="sub ? AkarContextMenu.SubContent : AkarContextMenu.Content" data-slot="content" :class="ui.content({ class: [uiOverride?.content, props.class] })" v-bind="contentProps">
        <slot name="content-top" :sub="sub ?? false" />

        <div role="presentation" data-slot="viewport" :class="ui.viewport({ class: uiOverride?.viewport })">
          <AkarContextMenu.Group v-for="(group, groupIndex) in groups" :key="`group-${groupIndex}`" data-slot="group" :class="ui.group({ class: uiOverride?.group })">
            <template v-for="(item, index) in group" :key="`group-${groupIndex}-${index}`">
              <AkarContextMenu.Label v-if="item.type === 'label'" data-slot="label" :class="ui.label({ class: [uiOverride?.label, item.ui?.label, item.class] })">
                <ReuseItemTemplate :item="item" :index="index" />
              </AkarContextMenu.Label>
              <AkarContextMenu.Separator v-else-if="item.type === 'separator'" data-slot="separator" :class="ui.separator({ class: [uiOverride?.separator, item.ui?.separator, item.class] })" />
              <AkarContextMenu.Sub v-else-if="item?.children?.length" :open="item.open" :default-open="item.defaultOpen">
                <AkarContextMenu.SubTrigger
                  as="button"
                  type="button"
                  :disabled="item.disabled"
                  :text-value="get(item, props.labelKey as string)"
                  data-slot="item"
                  :class="ui.item({ class: [uiOverride?.item, item.ui?.item, item.class], color: item?.color })"
                >
                  <ReuseItemTemplate :item="item" :index="index" />
                </AkarContextMenu.SubTrigger>

                <PContextMenuContent
                  sub
                  :class="item.ui?.content"
                  :ui="ui"
                  :ui-override="uiOverride"
                  :portal="portal"
                  :items="(item.children as T)"
                  :align-offset="-4"
                  :label-key="labelKey"
                  :description-key="descriptionKey"
                  :checked-icon="checkedIcon"
                  :loading-icon="loadingIcon"
                  :external-icon="externalIcon"
                  v-bind="item.content"
                >
                  <template v-for="(_, name) in getProxySlots()" #[name]="slotData">
                    <slot :name="(name as keyof ContextMenuSlots<T>)" v-bind="slotData" />
                  </template>
                </PContextMenuContent>
              </AkarContextMenu.Sub>
              <AkarContextMenu.CheckboxItem
                v-else-if="item.type === 'checkbox'"
                :model-value="item.checked"
                :disabled="item.disabled"
                :text-value="get(item, props.labelKey as string)"
                data-slot="item"
                :class="ui.item({ class: [uiOverride?.item, item.ui?.item, item.class], color: item?.color })"
                @update:model-value="item.onUpdateChecked"
                @select="item.onSelect"
              >
                <ReuseItemTemplate :item="item" :index="index" />
              </AkarContextMenu.CheckboxItem>
              <PLink v-else v-slot="{ active, ...slotProps }" v-bind="pickLinkProps(item as Omit<ContextMenuItem, 'type'>)" custom>
                <AkarContextMenu.Item
                  as-child
                  :disabled="item.disabled"
                  :text-value="get(item, props.labelKey as string)"
                  @select="item.onSelect"
                >
                  <PLinkBase v-bind="slotProps" data-slot="item" :class="ui.item({ class: [uiOverride?.item, item.ui?.item, item.class], active, color: item?.color })">
                    <ReuseItemTemplate :item="item" :active="active" :index="index" />
                  </PLinkBase>
                </AkarContextMenu.Item>
              </PLink>
            </template>
          </AkarContextMenu.Group>
        </div>

        <slot />

        <slot name="content-bottom" :sub="sub ?? false" />
      </component>
    </FieldGroupReset>
  </AkarContextMenu.Portal>
</template>
