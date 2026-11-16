import type { FormInputEvents } from '../../src/module';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { flushPromises } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import Toggle from '../../src/runtime/components/Toggle.vue';
import { renderEach } from '../component-render';
import { renderForm } from '../utils/form';

describe('toggle', () => {
  const props = { 'icon': 'i-lucide-bold', 'aria-label': 'Bold' };

  renderEach(Toggle, [
    // Props
    [
      'with label',
      {
        props: { label: 'Bold' },
      },
    ],
    [
      'with icon',
      { props },
    ],
    [
      'with defaultValue',
      {
        props: { ...props, defaultValue: true },
      },
    ],
    [
      'with modelValue',
      {
        props: { ...props, modelValue: true },
      },
    ],
    [
      'with disabled',
      {
        props: { ...props, disabled: true },
      },
    ],
    [
      'with color',
      {
        props: { ...props, color: 'primary' },
      },
    ],
    [
      'with variant',
      {
        props: { ...props, variant: 'outline' },
      },
    ],
    [
      'with activeColor',
      {
        props: { ...props, modelValue: true, activeColor: 'neutral' },
      },
    ],
    [
      'with activeVariant',
      {
        props: { ...props, modelValue: true, activeVariant: 'solid' },
      },
    ],
    [
      'with size',
      {
        props: { ...props, size: 'xl' },
      },
    ],
    [
      'with class',
      {
        props: { ...props, class: 'rounded-full' },
      },
    ],
    [
      'with ui',
      {
        props: {
          ...props,
          ui: { leadingIcon: 'size-6' },
        },
      },
    ],
    // Slots
    [
      'with default slot',
      {
        slots: {
          default: () => 'Default slot',
        },
      },
    ],
    [
      'with leading slot',
      {
        props,
        slots: {
          leading: () => 'Leading slot',
        },
      },
    ],
    [
      'with trailing slot',
      {
        props,
        slots: {
          trailing: () => 'Trailing slot',
        },
      },
    ],
  ]);

  it('toggles the pressed state on click', async () => {
    const wrapper = await mountSuspended(Toggle, { props });
    const button = wrapper.find('button');

    expect(button.attributes('aria-pressed')).toBe('false');
    await button.trigger('click');
    expect(button.attributes('aria-pressed')).toBe('true');
    expect(button.attributes('data-state')).toBe('on');
    expect(wrapper.emitted('update:modelValue')).toEqual([
      [true],
    ]);
  });

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Toggle, { props });

    expect(await axe(wrapper.element)).toHaveNoViolations();
  });

  describe('form integration', async () => {
    async function createForm(validateOn?: Array<FormInputEvents>) {
      const wrapper = await renderForm({
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (!state.value) {
              return [
                { name: 'value', message: 'Error message' },
              ];
            }
            return [];
          },
        },
        slotTemplate: `
        <PFormField name="value" label="Bold">
          <PToggle v-model="state.value" icon="i-lucide-bold" />
        </PFormField>
        `,
      });
      return {
        wrapper,
        button: wrapper.find('button'),
      };
    }

    it('validate on change works', async () => {
      const { wrapper, button } = await createForm(['change']);

      await button.trigger('click');
      await button.trigger('click');
      await flushPromises();
      expect(wrapper.text()).toContain('Error message');
      expect(button.attributes('aria-invalid')).toBe('true');

      await button.trigger('click');
      await flushPromises();
      expect(wrapper.text()).not.toContain('Error message');
    });

    it('binds the FormField label to the button', async () => {
      const { wrapper, button } = await createForm();

      expect(wrapper.find('label').attributes('for')).toBe(button.attributes('id'));
    });
  });
});
