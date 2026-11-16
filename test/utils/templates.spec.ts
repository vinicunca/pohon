import type { Nuxt, NuxtTemplate } from '@nuxt/schema';
import { nuxtCtx, runWithNuxtContext } from '@nuxt/kit';
import { createHooks } from 'hookable';
import { describe, expect, it } from 'vitest';
import { addTemplates, getTemplates } from '../../src/templates';
import { defaultOptions, getDefaultConfig, resolveColors } from '../../src/utils/defaults';

function moduleOptions(overrides: Record<string, any>) {
  return {
    ...defaultOptions,
    ...overrides,
    theme: {
      ...defaultOptions.theme,
      colors: resolveColors(undefined),
    },
  } as any;
}

describe('theme templates', () => {
  it('skips prose themes with `prose: false`', () => {
    const hasProse = (overrides: Record<string, any>) => {
      const options = moduleOptions(overrides);
      return getTemplates(options, getDefaultConfig(options.theme)).some((template) => template.filename === 'ui/prose/index.ts');
    };

    expect(hasProse({ content: true })).toBe(true);
    expect(hasProse({ content: true, prose: false })).toBe(false);
  });
});

function createNuxt(): Nuxt {
  const hooks = createHooks();
  return {
    hooks,
    hook: hooks.hook,
    callHook: hooks.callHook,
    options: {
      dev: true,
      rootDir: '/app',
      srcDir: '/app/app',
      buildDir: '/app/.nuxt',
      alias: {},
      appConfig: {},
      app: {},
      modules: [],
      _installedModules: [],
      _layers: [
        {
          cwd: '/app',
          config: { rootDir: '/app', srcDir: '/app/app' },
        },
      ],
      build: { templates: [] },
      vite: {},
    },
  } as unknown as Nuxt;
}

// The templates Nuxt recompiles when an existing file is saved, following the `dependsOn`
// contract: a template that declares nothing is always recompiled.
function recompiledOn(templates: Array<NuxtTemplate>, nuxt: Nuxt, path: string) {
  return templates.filter(({ dependsOn, options }) => {
    if (typeof dependsOn === 'function') {
      return dependsOn({ event: 'change', path }, { nuxt, app: {} as any, options: options ?? {} });
    }
    return !dependsOn || dependsOn.length > 0;
  }).map((template) => template.filename);
}

describe('regeneration on file changes', () => {
  it('recompiles no template when a file changes', () => {
    const nuxt = createNuxt();
    const templates = runWithNuxtContext(nuxt, () => getTemplates(moduleOptions({}), {}, nuxt));

    expect(recompiledOn(templates, nuxt, '/app/app/pages/index.vue')).toEqual([]);
    expect(recompiledOn(templates, nuxt, '/app/app/composables/useThing.ts')).toEqual([]);
  });

  it('recompiles no template with prose and content themes', () => {
    const nuxt = createNuxt();
    const templates = runWithNuxtContext(nuxt, () => getTemplates(moduleOptions({ content: true }), {}, nuxt));

    expect(templates.some((template) => template.filename === 'ui/prose/index.ts')).toBe(true);
    expect(recompiledOn(templates, nuxt, '/app/app/pages/index.vue')).toEqual([]);
  });

  it('leaves regeneration to Nuxt when a file changes', async () => {
    const nuxt = createNuxt();
    const requests: Array<unknown> = [];
    nuxt.hook('builder:generateApp', (options) => void requests.push(options));
    nuxtCtx.set(nuxt);
    try {
      addTemplates(moduleOptions({}), nuxt, (path) => path);
      await nuxt.callHook('builder:watch', 'change', 'pages/index.vue');
    } finally {
      nuxtCtx.unset();
    }

    expect(requests).toEqual([]);
  });
});
