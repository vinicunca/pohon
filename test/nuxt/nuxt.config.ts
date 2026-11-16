export default defineNuxtConfig({
  modules: ['../../src/module'],
  ui: {
    content: true,
  },
  unocss: {
    autoImport: false, // skips `import 'uno.css'`, whose `/__uno.css` id breaks Vitest on Windows
  },
});
