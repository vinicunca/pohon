import type { UnpluginOptions } from 'unplugin';
import type { PohonUiOptions } from '../unplugin';
import { genObjectFromRaw } from 'knitwork';

// Parses the source without running it
function isExpression(source: string) {
  try {
    // eslint-disable-next-line no-new-func
    return !!new Function(`return (${source})`);
  } catch {
    return false;
  }
}

// Function slot values replace the default classes, so they have to survive the serialization.
// A shorthand method like `label() {}` is not an expression, so it is read back from an object literal.
function serialize(value: any, path: Array<string> = []): any {
  if (typeof value === 'function') {
    const source = value.toString();
    if (isExpression(source)) {
      return source;
    }
    const method = `({ ${source} })[${JSON.stringify(value.name)}]`;
    if (isExpression(method)) {
      return method;
    }
    throw new Error(`[Pohon UI] \`${path.join('.')}\` can't be serialized, write the function in your config instead of passing a built-in or bound one.`);
  }
  if (Array.isArray(value)) {
    return value.map((item, index) => serialize(item, [
      ...path,
      String(index),
    ]));
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [
      key,
      serialize(item, [...path, key]),
    ]));
  }
  return value === undefined
    ? value
    : JSON.stringify(value);
}

/**
 * This plugin injects Pohon UI configuration into the runtime build so Pohon UI components can
 * access it.
 */
export default function AppConfigPlugin(_options: PohonUiOptions & { theme: NonNullable<PohonUiOptions['theme']> }, appConfig: Record<string, any>) {
  return {
    name: 'pohon:ui:app-config',
    enforce: 'pre',
    resolveId(id) {
      if (id === '#build/app.config') {
        return 'virtual:pohon-ui-app-config';
      }
    },
    loadInclude: (id) => id === 'virtual:pohon-ui-app-config',
    load() {
      return `export default ${genObjectFromRaw(serialize(appConfig))}`;
    },
    vite: {
      config() {
        return {
          test: {
            server: {
              deps: {
                inline: ['pohon-ui'],
              },
            },
          },
        };
      },
    },
  } satisfies UnpluginOptions;
}
