<script lang="ts">
import type { AppConfig } from '@nuxt/schema';
import type { ToggleProps as AToggleProps } from 'akar';
import type { ComponentConfig } from '../types/uv';
import type { ButtonProps, ButtonSlots } from './Button.vue';
import type { LinkPropsKeys } from './Link.vue';
import theme from '#build/ui/toggle';

type Toggle = ComponentConfig<typeof theme, AppConfig, 'toggle'>;

export interface ToggleProps extends Omit<ButtonProps, Exclude<LinkPropsKeys, 'activeClass' | 'inactiveClass'> | 'type' | 'loadingAuto' | 'color' | 'variant' | 'activeColor' | 'activeVariant'>, Pick<AToggleProps, 'defaultValue' | 'modelValue' | 'name' | 'required'> {
  id?: string;
  /**
   * @defaultValue 'neutral'
   */
  color?: ButtonProps['color'];
  /**
   * @defaultValue 'ghost'
   */
  variant?: ButtonProps['variant'];
  /**
   * The color of the toggle when pressed.
   * @defaultValue 'primary'
   */
  activeColor?: ButtonProps['color'];
  /**
   * The variant of the toggle when pressed.
   * @defaultValue 'soft'
   */
  activeVariant?: ButtonProps['variant'];
}

export interface ToggleEmits {
  'update:modelValue': [value: boolean];
  'change': [event: Event];
}

export interface ToggleSlots extends ButtonSlots {}
</script>

<script setup lang="ts">
import { reactiveOmit } from '@vueuse/core';
import { Toggle as AToggle } from 'akar';
import { computed } from 'vue';
import { useAppConfig } from '#imports';
import { useComponentProps } from '../composables/useComponentProps';
import { useFieldGroup } from '../composables/useFieldGroup';
import { useFormField } from '../composables/useFormField';
import { useForwardProps } from '../composables/useForwardProps';
import { uv } from '../utils/uv';
import PButton from './Button.vue';

defineOptions({ inheritAttrs: false });

const _props = withDefaults(
  defineProps<ToggleProps>(),
  {
    variant: 'ghost',
    activeColor: 'primary',
    activeVariant: 'soft',
    modelValue: undefined,
  },
);
const emits = defineEmits<ToggleEmits>();
const slots = defineSlots<ToggleSlots>();

const props = useComponentProps('toggle', _props);

const appConfig = useAppConfig() as Toggle['AppConfig'];

const rootProps = useForwardProps(props, ['modelValue', 'defaultValue', 'required'], emits);
const buttonProps = useForwardProps(reactiveOmit(props, 'id', 'modelValue', 'defaultValue', 'disabled', 'name', 'required', 'color', 'size', 'class'));

const {
  id,
  name,
  size: formFieldSize,
  color: formFieldColor,
  disabled: formFieldDisabled,
  ariaAttrs,
  emitFormChange,
  emitFormInput,
} = useFormField<ToggleProps>(_props);

// The `neutral` default lives here rather than in `withDefaults`, so `useFormField` doesn't return it over `<PTheme :props>`
const color = computed(() => formFieldColor.value ?? props.color ?? 'neutral');

const { size: fieldGroupSize } = useFieldGroup<ToggleProps>(_props);

const size = computed(() => fieldGroupSize.value ?? formFieldSize.value ?? props.size);

const disabled = computed(() => formFieldDisabled.value ?? props.disabled);

const ui = computed(() => uv({
  extend: theme,
  ...(appConfig.ui?.toggle || {}),
}));

function onUpdate(value: boolean) {
  const event = new Event('change', {
    // @ts-expect-error - 'target' does not exist in type 'EventInit'
    target: { value },
  });
  emits('change', event);
  emitFormChange();
  emitFormInput();
}
</script>

<template>
  <AToggle
    v-slot="{ pressed }"
    v-bind="rootProps"
    :name="disabled ? undefined : name"
    :disabled="disabled"
    as-child
    @update:model-value="onUpdate"
  >
    <PButton
      :id="id"
      v-bind="{ ...buttonProps, ...ariaAttrs, ...$attrs }"
      :color="color"
      :size="size"
      :active="pressed"
      :class="ui({ class: props.class })"
    >
      <template v-for="(_, slotName) in slots" #[slotName]="slotData">
        <slot :name="slotName" v-bind="slotData" />
      </template>
    </PButton>
  </AToggle>
</template>
