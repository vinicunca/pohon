import { mountSuspended } from '@nuxt/test-utils/runtime';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { defineComponent } from 'vue';
import DashboardGroup from '../../src/runtime/components/DashboardGroup.vue';
import DashboardSidebar from '../../src/runtime/components/DashboardSidebar.vue';
import DashboardSidebarToggle from '../../src/runtime/components/DashboardSidebarToggle.vue';
import { renderEach } from '../component-render';

const DashboardWrapper = defineComponent({
  components: {
    PDashboardGroup: DashboardGroup as any,
    PDashboardSidebarToggle: DashboardSidebarToggle as any,
  },
  inheritAttrs: false,
  template: `<PDashboardGroup>
  <PDashboardSidebarToggle v-bind="$attrs" />
</PDashboardGroup>`,
});

describe('dashboardSidebarToggle', () => {
  renderEach(
    DashboardWrapper,
    [
    // Props
      [
        'with color',
        {
          props: { color: 'primary' as const },
        },
      ],
      [
        'with variant',
        {
          props: { variant: 'solid' as const },
        },
      ],
      [
        'with side',
        {
          props: { side: 'right' as const },
        },
      ],
      [
        'with class',
        {
          props: { class: 'p-3' },
        },
      ],
    ],
    async (_, options) => {
      const wrapper = await mountSuspended(DashboardWrapper, options);
      expect(wrapper.html()).toMatchSnapshot();
    },
  );

  it('sets `aria-expanded` from the sidebar state', async () => {
    const wrapper = await mountSuspended(defineComponent({
      components: {
        PDashboardGroup: DashboardGroup as any,
        PDashboardSidebar: DashboardSidebar as any,
        PDashboardSidebarToggle: DashboardSidebarToggle as any,
      },
      template: `<PDashboardGroup>
  <PDashboardSidebar collapsible :menu="{ portal: false }" />
  <PDashboardSidebarToggle data-testid="button" />
</PDashboardGroup>`,
    }));
    const button = wrapper.find('[data-testid="button"]');

    expect(button.attributes('aria-expanded')).toBe('false');

    await button.trigger('click');

    expect(button.attributes('aria-expanded')).toBe('true');
  });

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(DashboardWrapper);

    expect(await axe(wrapper.element)).toHaveNoViolations();
  });
});
