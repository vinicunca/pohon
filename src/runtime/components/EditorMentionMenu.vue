<script lang="ts">
import type { AppConfig } from '@nuxt/schema';
import type { EditorMenuOptions } from '../composables/useEditorMenu';
import type { ComponentConfig } from '../types/uv';
import type { AvatarProps } from './Avatar.vue';
import type { IconProps } from './Icon.vue';
import theme from '#build/ui/editor-mention-menu';

type EditorMentionMenu = ComponentConfig<typeof theme, AppConfig, 'editorMentionMenu'>;

export interface EditorMentionMenuItem {
  label: string;
  description?: string;
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name'];
  avatar?: AvatarProps;
  disabled?: boolean;
  class?: any;
  [key: string]: any;
}

export interface EditorMentionMenuProps<T extends EditorMentionMenuItem = EditorMentionMenuItem> extends Partial<Pick<EditorMenuOptions<T>, 'editor' | 'char' | 'pluginKey' | 'filterFields' | 'limit' | 'options' | 'suggestion' | 'appendTo' | 'ignoreFilter'>> {
  /**
   * @defaultValue 'md'
   */
  size?: EditorMentionMenu['variants']['size'];
  items?: Array<T> | Array<Array<T>>;
  class?: any;
  ui?: EditorMentionMenu['slots'];
}
</script>

<script setup lang="ts" generic="T extends EditorMentionMenuItem">
import { computed, h, nextTick, onBeforeUnmount, onMounted, toRef } from 'vue';
import { useAppConfig } from '#imports';
import { useEditorMenu } from '../composables/useEditorMenu';
import { useLocale } from '../composables/useLocale';
import { uv } from '../utils/uv';
import PAvatar from './Avatar.vue';
import PIcon from './Icon.vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<EditorMentionMenuProps<T>>(),
  {
    pluginKey: 'mentionMenu',
    char: '@',
  },
);

const searchTerm = defineModel<string>('searchTerm', { default: '' });

const appConfig = useAppConfig() as EditorMentionMenu['AppConfig'];
const { t } = useLocale();

const ui = computed(() => uv({
  extend: theme,
  ...(appConfig.ui?.editorMentionMenu || {}),
})({
  size: props.size,
}));

let menu: ReturnType<typeof useEditorMenu> | null = null;

onMounted(async () => {
  await nextTick();

  if (!props.editor || props.editor.isDestroyed) {
    return;
  }

  menu = useEditorMenu({
    editor: props.editor,
    char: props.char,
    pluginKey: props.pluginKey,
    items: toRef(() => props.items),
    filterFields: props.filterFields,
    ignoreFilter: props.ignoreFilter,
    limit: props.limit,
    options: props.options,
    suggestion: props.suggestion,
    appendTo: props.appendTo,
    label: toRef(() => t('editorMentionMenu.label')),
    searchTerm,
    ui,
    onSelect: (editor, range, item) => {
      // Delete the trigger character and query text, then insert the mention
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .insertContent({
          type: 'mention',
          attrs: {
            ...item,
            mentionSuggestionChar: props.char,
          },
        })
        .run();
    },
    renderItem: (item, styles) => [
      item.avatar
        ? h(PAvatar, {
            ...item.avatar,
            size: styles.value.itemLeadingAvatarSize(),
            class: styles.value.itemLeadingAvatar(),
          })
        : item.icon
          ? h(PIcon, {
              name: item.icon,
              class: styles.value.itemLeadingIcon(),
            })
          : null,
      h('span', {
        class: styles.value.itemWrapper(),
      }, [
        h('span', {
          class: styles.value.itemLabel(),
        }, item.label),
        item.description
          ? h('span', {
              class: styles.value.itemDescription(),
            }, item.description)
          : null,
      ]),
    ],
  });

  props.editor.registerPlugin(menu.plugin);
});

onBeforeUnmount(() => {
  if (menu) {
    menu.destroy();
    menu = null;
  }

  if (props.editor && !props.editor.isDestroyed) {
    props.editor.unregisterPlugin(props.pluginKey);
  }
});
</script>

<template>
  <div />
</template>
