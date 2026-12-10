# Changelog

## [2.9.0](https://github.com/vinicunca/pohon/compare/v2.8.1...v2.9.0) (2026-12-10)

### Bug Fixes

* add domain for playground ([ff31e35](https://github.com/vinicunca/pohon/commit/ff31e3532d31913987b5b3a2522fcbb56c528712))
* cross env ([aef756d](https://github.com/vinicunca/pohon/commit/aef756d2b4fee009bd7347f695e3452b8781b342))
* input menu type ([817411a](https://github.com/vinicunca/pohon/commit/817411afc5545ef4b7030f6601a3732784e50884))
* **vue:** use server head during SSR ([db473a5](https://github.com/vinicunca/pohon/commit/db473a568cbde831e6e01b8f9005fd7e214c12de))

## [2.8.1](https://github.com/vinicunca/pohon/compare/v2.8.0...v2.8.1) (2026-11-16)

### Bug Fixes

* disable auto import for testing ([a2942e3](https://github.com/vinicunca/pohon/commit/a2942e3ccbf454dcf4a68e320789e9a48bc708f8))
* snapshot switch ([518320f](https://github.com/vinicunca/pohon/commit/518320faccbf9297cf03bb0bdaf7eebdd1530a31))

## [2.8.0](https://github.com/vinicunca/pohon/compare/v2.7.1...v2.8.0) (2026-11-16)

### Features

* **Toggle/ToggleGroup:** new components ([3da7621](https://github.com/vinicunca/pohon/commit/3da7621b081426c985b9c1289529d733bc77df48))

### Bug Fixes

* **Checkbox/Switch:** open overlays on label hover ([6ce22e6](https://github.com/vinicunca/pohon/commit/6ce22e65c5eb469fc3e85975cdecee23b68c8027))
* **ContentSearch:** stop escaping result text twice ([0ac0a68](https://github.com/vinicunca/pohon/commit/0ac0a68fd1727c21856f9ba328ff1b656a0f228f))
* **ContextMenu/DropdownMenu:** pass active to the menu item slot ([26f582f](https://github.com/vinicunca/pohon/commit/26f582faf197d1ca5c1d9f45ce8be9111c82646f))
* **InputMenu:** keep the selected label out of the search term ([9e9bf20](https://github.com/vinicunca/pohon/commit/9e9bf2027f1e5b45e4e59a471605adeacaf1ce78))
* **module:** lazy load @nuxtjs/i18n locales ([c7a048d](https://github.com/vinicunca/pohon/commit/c7a048df56ddba7c2e41691686c0ce7216cccad6))
* **ProseCallout:** keep icon inline with first paragraph ([4abe938](https://github.com/vinicunca/pohon/commit/4abe938858815a29bb07ab3b181c9b59e6934bf7))
* **ProseTh:** add scope="col" to header cells ([72a4d16](https://github.com/vinicunca/pohon/commit/72a4d1632e1591f123a9b8528b6c0f9eca4e9631))
* **SelectMenu:** reset the search term when selecting the current item ([e486c7c](https://github.com/vinicunca/pohon/commit/e486c7c34fcb2e2ed9d5e182f35e585aca450d3f))
* **Table:** add scope to footer header cells ([0d5a510](https://github.com/vinicunca/pohon/commit/0d5a510087bab974c6b133e1451ef145ff29d398))

### Performance Improvements

* **components:** forward picked props without reactivePick ([a59f022](https://github.com/vinicunca/pohon/commit/a59f02202c59545e82cf69e5955c4d1dae02d54a))
* **components:** share tv invocation results across equal variant props ([6600943](https://github.com/vinicunca/pohon/commit/6600943f94045d1c68b7bf1feeb2bfca14b6a3c8))
* **PageCard:** only track the mouse with spotlight, once idle ([8fb981b](https://github.com/vinicunca/pohon/commit/8fb981bafdc3dbdaeb7d0b85217949bb4f715a52))

## [2.7.1](https://github.com/vinicunca/pohon/compare/v2.7.0...v2.7.1) (2026-11-02)

## [2.7.0](https://github.com/vinicunca/pohon/compare/v2.6.0...v2.7.0) (2026-11-02)

## [2.6.0](https://github.com/vinicunca/pohon/compare/v2.5.1...v2.6.0) (2026-10-28)

### Features

* **ChatAttachment:** new component ([a7f6b0e](https://github.com/vinicunca/pohon/commit/a7f6b0e1f3dd917b16c6c8cd845575df88e63a46))
* **ChatMessage:** add `part` slot ([0128a0b](https://github.com/vinicunca/pohon/commit/0128a0b2d9689a8bb77e6f1104613fe8251918a9))
* **ChatMessages:** add `footer` slot ([cb4501c](https://github.com/vinicunca/pohon/commit/cb4501c5ca788fbd134f9663561c7b748996c4ee))
* **ChatMessages:** expose scroll methods and mark the list as a live region ([5400700](https://github.com/vinicunca/pohon/commit/540070098b27128c30221b999c1fa8a3cb552893))
* **ChatPrompt:** add `v-model:queue` ([26166da](https://github.com/vinicunca/pohon/commit/26166da8d463f6a5f5f43f6e8fec3e303dd199d7))
* **ChatTool:** add `error` prop ([6ce3f3a](https://github.com/vinicunca/pohon/commit/6ce3f3a6a28b8b16f2aab8e616f498bf8c42f4ca))

### Bug Fixes

* **ChatTool:** pick up a default slot added after mount ([b3b3a1f](https://github.com/vinicunca/pohon/commit/b3b3a1f3bc76ba4a75faab7bd82d4151b470d8bc))
* **module:** skip prose components when `prose` is `false` ([c8bf5e1](https://github.com/vinicunca/pohon/commit/c8bf5e1f76838a95b1b28a728df68e3ea10e9bc4))
* **ProseImg/ColorModeImage:** avoid applying `app.baseURL` twice with `@nuxt/image` ([8d0f638](https://github.com/vinicunca/pohon/commit/8d0f638d9b65766f1dbbde908b33eb03face31ae))
* **prose:** size inline code in headings without anchor links ([93e17fe](https://github.com/vinicunca/pohon/commit/93e17febe8a6eda3e2aa47928e7228cf8599ff58))
* **Table:** merge grouped headers across rows ([1cc6fb7](https://github.com/vinicunca/pohon/commit/1cc6fb720ee8ae48ef6c2ffae6cf4f2450ed78d7))
* **Toaster:** expand stacked toasts on keyboard focus ([ff09544](https://github.com/vinicunca/pohon/commit/ff09544878bd8c0fb5426d2a2c774b61be977cc2))

### Performance Improvements

* **components:** memoize uv components per theme and config ([2103f87](https://github.com/vinicunca/pohon/commit/2103f8777221b2566e66f2953ca2b57202122e22))
* **useComponentProps:** cache prop name case conversions ([ffb6206](https://github.com/vinicunca/pohon/commit/ffb6206280dd679329cc07e6f247231e355bd7af))

## [2.5.1](https://github.com/vinicunca/pohon/compare/v2.5.0...v2.5.1) (2026-10-26)

## [2.5.0](https://github.com/vinicunca/pohon/compare/v2.4.1...v2.5.0) (2026-10-26)

### Features

* use uno clasess ([22a16b2](https://github.com/vinicunca/pohon/commit/22a16b23012d1e79140d7dbf60d07953abd1fe31))

## [2.4.1](https://github.com/vinicunca/pohon/compare/v2.4.0...v2.4.1) (2026-10-24)

### Bug Fixes

* typings ([e8eb226](https://github.com/vinicunca/pohon/commit/e8eb226c1ddacaf108368a2ef8d208e943fa942a))

## [2.4.0](https://github.com/vinicunca/pohon/compare/v2.3.1...v2.4.0) (2026-10-24)

### Features

* **CommandPalette:** add ignoreFilter prop ([648249a](https://github.com/vinicunca/pohon/commit/648249a5b57900d1f2ce56354faee23956900549))

### Bug Fixes

* **ai:** stop isToolStreaming on denied approvals ([6fb93f4](https://github.com/vinicunca/pohon/commit/6fb93f4768b0a60a2890c312bef5ee14ff1f3d7b))
* **Chart:** animate data changes ([ae84fba](https://github.com/vinicunca/pohon/commit/ae84fba3467688f8adba602071cbafcc363fb933))
* **ChatMessage:** show actions on focus and align them in RTL ([f858c45](https://github.com/vinicunca/pohon/commit/f858c4530c15d4897af1ce99f80f7c6f81996b15))
* **ChatMessages:** keep the user's scroll position while streamingOnly ([5349c8c](https://github.com/vinicunca/pohon/commit/5349c8c0f02c80735801b0283b5419f02917c0d3))
* **ChatReasoning:** don't auto-close after the user toggles it ([ac32e00](https://github.com/vinicunca/pohon/commit/ac32e003db27f13f75c694d4aec173ccda1f5a0e))
* **Checkbox/RadioGroup:** allow block content in label slot ([f503357](https://github.com/vinicunca/pohon/commit/f503357603cf7a729ea723f3cac6fa9d6086262c))
* **components:** add missing as title support ([1ab5387](https://github.com/vinicunca/pohon/commit/1ab5387ec29a9cce16ad1f84dc2fda3d5bc3467c))
* **defineShortcuts:** match key sequences case insensitively ([68e8b8c](https://github.com/vinicunca/pohon/commit/68e8b8c9273dc2f2be69f341aae30e8762abe036))
* **LocaleSelect:** show Tajikistan flag for the Tajik locale ([143e944](https://github.com/vinicunca/pohon/commit/143e94429bac30d0b26e5dfc86f76ca4220ee360))
* **module:** bundle the icons set in app config ([3751f09](https://github.com/vinicunca/pohon/commit/3751f095f3f24dd82de2ec798718b3a06687152c))
* **Select/SelectMenu:** keep rounded corners in FieldGroup inside a form ([34521dd](https://github.com/vinicunca/pohon/commit/34521dd9eb8458807719bb33d5271c0749cb34d5))
* **SelectMenu:** allow keyboard navigation with search input autofocus disabled ([cfdaa29](https://github.com/vinicunca/pohon/commit/cfdaa295e610e3bbf5811bee762fb4c3078a0d73))
* **Sidebar:** add missing button type to rail ([dc55e63](https://github.com/vinicunca/pohon/commit/dc55e630161c2b37e9e9cd4c195e6aea89a41067))
* **Table:** avoid re-rendering virtualized rows on every scroll ([e049ced](https://github.com/vinicunca/pohon/commit/e049ced8d0adacbc9fc90c52a83a6601ad99a811))
* vue-tsc ([c977b06](https://github.com/vinicunca/pohon/commit/c977b06e7972c47fc0a1cf556f461832a1a7af99))

### Performance Improvements

* **Button:** skip the link when there is no to or href ([fac8aa8](https://github.com/vinicunca/pohon/commit/fac8aa8f3f61c0fb67ef1254de7228f2b9873938))

## [2.3.1](https://github.com/vinicunca/pohon/compare/v2.2.0...v2.3.1) (2026-10-16)

### Features

* add color foreground ([087aaff](https://github.com/vinicunca/pohon/commit/087aaff1772ba34b5446ebfc4cb2b24e6e93aa63))
* **Chart:** new component ([e911c44](https://github.com/vinicunca/pohon/commit/e911c44e5f418b7e078e770da0d4bc8ac07499a6))
* use akar drawer ([638215a](https://github.com/vinicunca/pohon/commit/638215a4b5d99380097a87419bd3c72cdad39fc8))

### Bug Fixes

* **FileUpload:** make the dropzone prop reactive ([fc89ea7](https://github.com/vinicunca/pohon/commit/fc89ea74c090fbdb5a5b554324eae65995a9d175))

### Performance Improvements

* **components:** pick link props without a reactive proxy ([2d8b859](https://github.com/vinicunca/pohon/commit/2d8b8591734614b5822ec2f8d07d42fe5886b50d))

## [2.2.0](https://github.com/vinicunca/pohon/compare/v2.1.0...v2.2.0) (2026-10-14)

### Bug Fixes

* lock file ([9557941](https://github.com/vinicunca/pohon/commit/9557941949014b95007f80caf31e736614643fc2))

## [2.1.0](https://github.com/vinicunca/pohon/compare/v2.0.10...v2.1.0) (2026-10-13)

### Features

* **components:** allow controlling heading element via as prop ([586f270](https://github.com/vinicunca/pohon/commit/586f2700edbfd45d0d2bb09e421faa916bbebb3a))
* **FileUpload:** support custom file items in v-model ([2e8b9d9](https://github.com/vinicunca/pohon/commit/2e8b9d918da3b7c21d691854ce9f074d8a14008d))
* **ProsePrompt:** add prompt prop ([6448d0e](https://github.com/vinicunca/pohon/commit/6448d0e316debdb2df69c8f7f56b32ed885d3520))

### Bug Fixes

* **components:** localize hardcoded accessibility labels ([56975e3](https://github.com/vinicunca/pohon/commit/56975e39907acb09d21b9badc272c0dc1308e5cf))
* **ContentSearch/DashboardSearch:** handle undefined selection when an item is toggled off ([057a615](https://github.com/vinicunca/pohon/commit/057a615c4bee217c58730271073d07ab8f519306))
* **Listbox:** add accessible name to listbox ([6f99124](https://github.com/vinicunca/pohon/commit/6f9912446f994b495091180da2ca904874bd7b54))
* **SelectMenu:** keep controls outside the listbox ([e24d549](https://github.com/vinicunca/pohon/commit/e24d5491edf6f6d43fd6f247a216d97efebc3a08))

### Performance Improvements

* **components:** import primitives by name instead of from akar/namespaced ([cf1fd48](https://github.com/vinicunca/pohon/commit/cf1fd48d4af66690f28ea533cec0d0d9a8976924))

## [2.0.10](https://github.com/vinicunca/pohon/compare/v2.0.9...v2.0.10) (2026-10-12)

### Features

* add pohonColors ([5c78290](https://github.com/vinicunca/pohon/commit/5c782901b6c4b7d1425dd069e2d1f3c5ed042862))

## Unreleased

### Breaking changes

Pohon UI now shares its semantic UnoCSS color map through `pohon-ui/unocss`.
Import `pohonColors` and set `theme: { colors: pohonColors }` alongside your preset
in `uno.config.ts`. See the README for Nuxt and Vue setup examples.

The redundant `ring`, `divide`, `outline`, `stroke`, and `fill` color groups,
including `ring.offset`, have been removed. `border.bg`, `background.border`,
and `background.header` have also been removed. Update custom classes in `ui`
props, `app.config`, and application templates:

| Old class | Replacement |
| --- | --- |
| `ring-ring[-muted/-accented/-inverted]` | `ring-border[-muted/-accented/-inverted]` |
| `ring-ring-bg` | `ring-background` |
| `divide-divide[-muted/-accented/-inverted]` | `divide-border[-muted/-accented/-inverted]` |
| `outline-outline[-inverted]` | `outline-border[-inverted]` |
| `stroke-stroke[-inverted]` | `stroke-border[-inverted]` |
| `stroke-stroke-bg` | `stroke-background` |
| `fill-fill[-inverted]` | `fill-border[-inverted]` |
| `fill-fill-bg` | `fill-background` |
| `border-border-bg` | `border-background` |
| `bg-background-border` | `bg-border` |

Opacity modifiers such as `/25` and variants such as `focus-visible:` stay the
same. Ring offset colors can use `ring-offset-border`,
`ring-offset-border-accented`, or `ring-offset-background`. For the removed
`background.header` token, define your own color if you use `--ui-color-bg-header`.
Apply the same replacements to any other utility using these removed color groups.
The component colors still resolve to the same CSS variables.

## [2.0.9](https://github.com/vinicunca/pohon/compare/v2.0.8...v2.0.9) (2026-10-11)

### Bug Fixes

* colors for themes ([59357b2](https://github.com/vinicunca/pohon/commit/59357b2b95afd4683a0c3ee4987e13bf502d3e02))

## [2.0.8](https://github.com/vinicunca/pohon/compare/v2.0.7...v2.0.8) (2026-10-10)

## [2.0.7](https://github.com/vinicunca/pohon/compare/v2.0.6...v2.0.7) (2026-10-10)

### Bug Fixes

* restore class order reordered by unocss/order ([88c8e2c](https://github.com/vinicunca/pohon/commit/88c8e2cb92e208aa746232a024e3408396a7d4c1))

## [2.0.6](https://github.com/vinicunca/pohon/compare/v2.0.5...v2.0.6) (2026-10-09)

### Bug Fixes

* theme classes ([2705377](https://github.com/vinicunca/pohon/commit/27053779d801ff32e49e5540d7decfb3cb2f74bd))

## [2.0.5](https://github.com/vinicunca/pohon/compare/v2.0.4...v2.0.5) (2026-10-09)

### Features

* **CheckboxGroup:** add max prop ([4695051](https://github.com/vinicunca/pohon/commit/4695051a27476ef9f7fd87b621d62e70e4b7d2a1))
* **components:** add loop prop ([3d98455](https://github.com/vinicunca/pohon/commit/3d984559d535fa0bec8cd20e847e1be3b10e468c))
* **ContextMenu:** add open and pressOpenDelay props ([4da2c6d](https://github.com/vinicunca/pohon/commit/4da2c6da3377fbd1ee93f07bbff36e2d141cef9d))
* **InputMenu:** add default slot ([42fb3e8](https://github.com/vinicunca/pohon/commit/42fb3e8fdb146671d8638be0f8a4812ec0a5ef80))
* **module:** export prose components from @nuxt/ui/components/prose ([0d85fa4](https://github.com/vinicunca/pohon/commit/0d85fa439b534820977b3ac82b5bafd678986cd5))
* **Sidebar:** add breakpoint prop ([8df432e](https://github.com/vinicunca/pohon/commit/8df432edc734591837b19f8b1b4dbcc70ab45b49))

### Bug Fixes

* **ChatMessages/ChatPromptSubmit:** add accessible names to icon buttons ([f4b46f4](https://github.com/vinicunca/pohon/commit/f4b46f44ced5083238d63328b9a8550439fe5914))
* **Drawer:** emit after:leave and after:enter when the animation ends ([45a71f3](https://github.com/vinicunca/pohon/commit/45a71f3758c3944dc7552e72ac1a9d37abe924c9))
* **SelectMenu:** keep menu open when focus moves outside ([3feee5a](https://github.com/vinicunca/pohon/commit/3feee5a762a3a8d08e4d4d2c1fe8179533231040))
* **Tree:** pass disabled to tree item ([5d8dd78](https://github.com/vinicunca/pohon/commit/5d8dd78ebd0736e508864001515e3e9b5c00bfbf))

## [2.0.4](https://github.com/vinicunca/pohon/compare/v2.0.3...v2.0.4) (2026-10-02)

### Bug Fixes

* h3 lock file ([9e3e634](https://github.com/vinicunca/pohon/commit/9e3e634f269b10d70cc948eaab5ba1f4bd91d0aa))
* playground typings ([d46b8fe](https://github.com/vinicunca/pohon/commit/d46b8fe8e3459dc85552657833d9864aaa758881))
* remove form from playground ([5577285](https://github.com/vinicunca/pohon/commit/557728537ca0b44dbb9ac7781c2d439d3d402be9))
* snapshot testing ([baf1337](https://github.com/vinicunca/pohon/commit/baf13376ccbf70d1459b2b2a3250107ec8ac3b6a))

## [2.0.3](https://github.com/vinicunca/pohon/compare/v2.0.2...v2.0.3) (2026-10-02)

### Bug Fixes

* pnpm lock ([12aaba1](https://github.com/vinicunca/pohon/commit/12aaba1ddf23f020c93d947b8f6bbf5784b288f7))

## [2.0.2](https://github.com/vinicunca/pohon/compare/v2.0.1...v2.0.2) (2026-10-02)

### Bug Fixes

* **ChatPrompt:** add method="post" to prevent input leaking via GET before hydration ([e786d4b](https://github.com/vinicunca/pohon/commit/e786d4b8d4cc7ec9069be01b419a64b5ccef2895))
* **DashboardSidebar/Header:** use translated toggle label as menu dialog title ([68b614b](https://github.com/vinicunca/pohon/commit/68b614b569caf7c7beea676f0a01509e1ce6af64))
* **Form:** keep dirty state and validation in sync with input ([3e976b7](https://github.com/vinicunca/pohon/commit/3e976b773e2639ace42e6a61edbc31cf7cd90d0d))
* **Select/SelectMenu:** keep focus moved on selection ([12c833d](https://github.com/vinicunca/pohon/commit/12c833d4068aeb172ada4085d2a90f2ad38d2500))
* **utils:** prevent prototype pollution in set and setAtPath ([b7c29a3](https://github.com/vinicunca/pohon/commit/b7c29a3c106ed95f7a9bc21dc369fe0784a53104))

## [2.0.1](https://github.com/vinicunca/pohon/compare/v2.0.0-rc7.9...v2.0.1) (2026-09-30)

### Bug Fixes

* **App:** apply the dir prop to the provided locale ([32dbff2](https://github.com/vinicunca/pohon/commit/32dbff243f4a959e6afb526854cb2998a0591c35))
* **CheckboxGroup/RadioGroup:** lift a hovered table item above its neighbors ([70b2368](https://github.com/vinicunca/pohon/commit/70b2368705306cfcd2a8f6d20e7d45b416a75410))
* **ContentSearch/DashboardSearch:** use translated search label as dialog title ([fb66bdd](https://github.com/vinicunca/pohon/commit/fb66bdd49489efe51668e11d812562be613bb6d1))
* **EditorToolbar:** use tooltip text as aria-label on icon-only buttons ([13ee357](https://github.com/vinicunca/pohon/commit/13ee35786887a58a2f613f97901bc195b9b99d3a))
* **Form:** include nested forms in parent dirty state ([fd7f6ea](https://github.com/vinicunca/pohon/commit/fd7f6ea3130763a39b39a8c36c3de631d5ae2892))
* **Table:** keep footer separator above pinned columns ([aae07ea](https://github.com/vinicunca/pohon/commit/aae07ea8d847d35fdad22737631e5139dd386601))
* **theme:** drop double quotes from class strings ([8db9731](https://github.com/vinicunca/pohon/commit/8db9731537ace0824d25754011168be52776f40a))
* **useFilter:** keep labels and separators in place while sorting ([7b7233b](https://github.com/vinicunca/pohon/commit/7b7233ba6b04856846a4a5eff3c96062ba0ed6e9))
* **useOverlay:** resolve every pending promise when reopened ([0b7777b](https://github.com/vinicunca/pohon/commit/0b7777bc8ca7e0d1c8e08864da67d47209d9b324))

## [2.0.0-rc7.9](https://github.com/vinicunca/pohon/compare/v2.0.0-rc7.8...v2.0.0-rc7.9) (2026-09-22)

### Bug Fixes

* **components:** allow partial ui overrides on items ([80288fd](https://github.com/vinicunca/pohon/commit/80288fdb5936914d7beffa7bf76fbb1c98174d90))
* **Form:** clear only the targeted field inside a nested form ([e289733](https://github.com/vinicunca/pohon/commit/e2897331adf6b4e8c6c599d6d4bac61eb0af8d49))
* **InputDate/InputTime:** emit focus and blur when focus enters or leaves the field ([01a70e4](https://github.com/vinicunca/pohon/commit/01a70e4d6cde45a33474ccff23693a3c0c0371fc))
* **InputMenu:** prevent tags input from adding the search term on enter ([9432309](https://github.com/vinicunca/pohon/commit/94323091a75fb42702d6bb08a3b75f7e75a9ad72))
* **Link:** propagate click handler errors to Vue error handling ([9232976](https://github.com/vinicunca/pohon/commit/923297684e876063661bcd8b0f10335e07faa356))
* **SelectMenu/InputMenu:** ignore clear button when disabled ([de4068f](https://github.com/vinicunca/pohon/commit/de4068fd3c316907438370b3f8312db92ea4bdb5))
* **SelectMenu:** remove the inherited "Show popup" aria-label ([7aba573](https://github.com/vinicunca/pohon/commit/7aba573c98da2d21498f3d4feb5376a9cec9549d))
* **Table:** emit aria-sort on sortable th elements ([902805a](https://github.com/vinicunca/pohon/commit/902805a6d74398edff1f94a2b1ea8f5415837332))
* **Table:** inset row focus outline ([c69a52d](https://github.com/vinicunca/pohon/commit/c69a52de60332c4549f099e803d2316678c391cd))
* **test:** focus in and out ([2ebc4d5](https://github.com/vinicunca/pohon/commit/2ebc4d53c572821f8f5244ee13327a6e9914cd9b))
* **Toaster:** prevent onClick from being called twice ([b29e111](https://github.com/vinicunca/pohon/commit/b29e1116471f1a810e7f2f774967376050cfd556))
* **vue:** resolve explicit component imports to their Vue overrides ([15df259](https://github.com/vinicunca/pohon/commit/15df259a602b75c91f1f1db8f6d1452c8be007c3))

## [2.0.0-rc7.8](https://github.com/vinicunca/pohon/compare/v2.0.0-rc7.7...v2.0.0-rc7.8) (2026-09-09)

### Features

* **CheckboxGroup/RadioGroup:** support icon in items ([c348bae](https://github.com/vinicunca/pohon/commit/c348bae2632c1365b1503bce907b3fb12e232327))
* **ProgressGroup:** new component ([7f91721](https://github.com/vinicunca/pohon/commit/7f9172184925a585814ec50c2b5a50720b693456))
* **Splitter:** new component ([6a46779](https://github.com/vinicunca/pohon/commit/6a4677910bc99db3004d2f90e155de3d9f61ce54))

### Bug Fixes

* **ChatMessages:** add missing color to user and assistant props ([755fc76](https://github.com/vinicunca/pohon/commit/755fc760f560c24b0371787beb7af188adf7475b))
* **Checkbox/RadioGroup:** add flex-wrap on list and card variants ([e1a999a](https://github.com/vinicunca/pohon/commit/e1a999a3986d1b53461b0d5271300d9c9257ac1f))
* **components:** resolve theme props consistently in form controls ([76e7ce7](https://github.com/vinicunca/pohon/commit/76e7ce7eb505e06bf5f09e1161793963802afbe4))
* **Form:** omit method attribute on nested forms ([36a70d2](https://github.com/vinicunca/pohon/commit/36a70d249bfe35976084f328e4d147920065f349))
* **Icon:** render bundled icons during SSR in Vue ([9c6f29b](https://github.com/vinicunca/pohon/commit/9c6f29bcf1847b5d312df7e857669274985c626d))
* **InputNumber:** work uncontrolled with only a default value ([02eeed3](https://github.com/vinicunca/pohon/commit/02eeed3ce0913d5709264957c49ab3f64730ee9e))
* **Link:** restore prefetching with Nuxt 4.5 custom slot ([4fe91cb](https://github.com/vinicunca/pohon/commit/4fe91cb6fff601a0277a7bf1b1a7b4f9902a04d0))
* **NavigationMenu:** avoid duplicate accordion trigger on items without to ([066bceb](https://github.com/vinicunca/pohon/commit/066bcebf7312ef862d5fabe83fdd503aa561b907))
* **ProseCodeTree:** invoke default slot from render ([c04b527](https://github.com/vinicunca/pohon/commit/c04b52719eaa762f51d23d6ad380b0a5993acda9))
* **SelectMenu:** prevent search input focus on open with autofocus: false ([fc4326f](https://github.com/vinicunca/pohon/commit/fc4326f0a220de8fff7274e0bd60f91193f3117f))
* **Slider:** bind form aria attributes on thumbs instead of root ([2328e04](https://github.com/vinicunca/pohon/commit/2328e040a68538d0579c28542ed3432aaa55dd08))
* **Slider:** forward aria attributes to the thumb ([2a20064](https://github.com/vinicunca/pohon/commit/2a20064b603ead414f6463b2f1100039c9a00308))
* test snapshot ([6801a25](https://github.com/vinicunca/pohon/commit/6801a25c7ecd4b151f617b1e4d9b8c43f44fca43))

## [2.0.0-rc7.7](https://github.com/vinicunca/pohon/compare/v2.0.0-rc7.6...v2.0.0-rc7.7) (2026-08-13)

### Features

* remove plugin from vite ([8552e10](https://github.com/vinicunca/pohon/commit/8552e1048ff611d8010d94ae31679c44b18d7b30))

## [2.0.0-rc7.6](https://github.com/vinicunca/pohon/compare/v2.0.0-rc7.5...v2.0.0-rc7.6) (2026-08-12)

### Features

* **locale:** validate locales against CLDR in CLI and tests ([e145608](https://github.com/vinicunca/pohon/commit/e145608f7bbe57b3ac262dce984940cfde66993a))
* **prose:** configurable heading anchors and copy button ([b17f468](https://github.com/vinicunca/pohon/commit/b17f4687332e099e772a92fac15c31013dc1c944))

### Bug Fixes

* **AuthForm:** type submit payload with the schema output ([942d361](https://github.com/vinicunca/pohon/commit/942d361410e4726d5177a5c9a5ba8720df34991e))
* **CommandPalette:** always escape search highlight to prevent XSS ([0fbe800](https://github.com/vinicunca/pohon/commit/0fbe800e7b61243498046b7d7a6924c16465eae4))
* **ContentToc:** prevent list from collapsing ([cf6c7a5](https://github.com/vinicunca/pohon/commit/cf6c7a5986962e29b1f6b902cf08169dd0d2c206))
* **Editor:** ignore updates without document changes ([5a5649b](https://github.com/vinicunca/pohon/commit/5a5649b55135b1b0170c1922114363e84086f40b))
* **Modal:** emit transition events from overlay when scrollable ([9f867d2](https://github.com/vinicunca/pohon/commit/9f867d208b6af2b16c386d4e9fd365e2f90b7601))
* test suite and locales ([30e8acd](https://github.com/vinicunca/pohon/commit/30e8acdf8727e2edbbe0f3737cd53068c6c87ee9))
* **theme:** blank top-level base in applyUnstyled ([32de0c1](https://github.com/vinicunca/pohon/commit/32de0c1a1170d2673a8dae510786f5f2db8f13b6))

### Performance Improvements

* **Button/Select/SelectMenu/InputMenu:** narrow reactive dependencies ([da52521](https://github.com/vinicunca/pohon/commit/da5252124aa26ddd50dfdec01c5e84f4b202c721))
* **components:** memoize tv slot invocations with simple args ([3675ecd](https://github.com/vinicunca/pohon/commit/3675ecd16b2dac9d090d1275cca8f95ab0221677))

## [2.0.0-rc7.5](https://github.com/vinicunca/pohon/compare/v2.0.0-rc7.4...v2.0.0-rc7.5) (2026-07-31)

### Features

* upgrade unocss-variants ([d970887](https://github.com/vinicunca/pohon/commit/d9708878ef007b9b2ed01c2b05d7903cd80736b8))

## [2.0.0-rc7.4](https://github.com/vinicunca/pohon/compare/v2.0.0-rc7.3...v2.0.0-rc7.4) (2026-07-30)

### Features

* disable colors plugin ([6758bb8](https://github.com/vinicunca/pohon/commit/6758bb8160816bafad0a6de26d8e6993069aa401))

## [2.0.0-rc7.3](https://github.com/vinicunca/pohon/compare/v2.0.0-rc7.2...v2.0.0-rc7.3) (2026-07-16)

### Features

* **ChatPrompt:** add body slot and focus highlight ([1874ed4](https://github.com/vinicunca/pohon/commit/1874ed43a546c115bae152bd36d537756cf40dce))
* **ChatTool:** add actions prop for tool approval ([487ced7](https://github.com/vinicunca/pohon/commit/487ced77fdd759620347f2d0026f51aa41e6d10e))
* **ContentToc:** scroll list independently and center active link ([7fc7c25](https://github.com/vinicunca/pohon/commit/7fc7c25d52a392599c16644cc6220885e5a306ae))
* **Editor:** allow disabling starter kit for plain text ([8b512d4](https://github.com/vinicunca/pohon/commit/8b512d475d50f3e039a2fdbc8b8b1ef67bdfef2a))
* **Empty:** add loading and loadingIcon props ([72ea0dc](https://github.com/vinicunca/pohon/commit/72ea0dc568a3e4bd5d43adfa94da4d138a56c2ea))
* **Prompt:** add claude action ([1c676ba](https://github.com/vinicunca/pohon/commit/1c676ba9a10af38b92f504c6bd18e188b4c19bed))

### Bug Fixes

* **BlogPost/ChangelogVersion:** format date in UTC to prevent hydration mismatch ([5c76655](https://github.com/vinicunca/pohon/commit/5c76655a00b1113504ee8f34164b6c359ead2b0b))
* **Carousel:** prevent reset when plugin props use inline objects ([0937f6a](https://github.com/vinicunca/pohon/commit/0937f6a24197d657b15dbaab2a09101aa1c12cb1))
* **defineShortcuts:** add missing arrowdown to shiftable keys ([d590159](https://github.com/vinicunca/pohon/commit/d590159fa2001e009288772cad846d284a220c1b))
* **defineShortcuts:** defer standalone shortcuts that prefix a chain ([c571578](https://github.com/vinicunca/pohon/commit/c5715782cd6c347e79e758bd9a75bbc6f8feb962))
* **Editor:** prevent suggestion menu blinking on keystroke ([9545306](https://github.com/vinicunca/pohon/commit/95453065274a31f35c414fccd2104eef3796ebca))
* **inertia:** make useRoute().fullPath reactive across navigation ([e52e156](https://github.com/vinicunca/pohon/commit/e52e1566b38edbcdd49581615acc1ff0bf3ac6b1))
* **types:** type prose components in app config ([46a87eb](https://github.com/vinicunca/pohon/commit/46a87eb28fbdca4ddef73ddaf4dfa6fe106a8ab6))
* **useFileUpload:** keep dropzone type filter reactive to accept ([8e12070](https://github.com/vinicunca/pohon/commit/8e12070dcbca04ce66795e24f4c4062761458055))
* **useResizable:** share resize logic between mouse and touch ([1149533](https://github.com/vinicunca/pohon/commit/114953377bb3b1e5ef5cbf733b5e4b7fa0fe6e70))
* **useScrollspy:** unobserve previous headings on update ([e993910](https://github.com/vinicunca/pohon/commit/e9939104261811c249a85eafdb73cbde7276a564))
* **useToast:** dedupe duplicate ids and handle max of 0 ([d314334](https://github.com/vinicunca/pohon/commit/d314334c7217e24ee335d00ba29ee90f5b9cb289))

### Performance Improvements

* **vue:** skip rewriting unchanged templates ([9c1090c](https://github.com/vinicunca/pohon/commit/9c1090cdb0f741909d517378687e9231eb1435c2))

## [2.0.0-rc7.2](https://github.com/vinicunca/pohon/compare/v2.0.0-rc7.1...v2.0.0-rc7.2) (2026-07-08)

## [2.0.0-rc7.1](https://github.com/vinicunca/pohon/compare/v2.0.0-rc7.0...v2.0.0-rc7.1) (2026-07-08)

### Features

* **Drawer:** add close and closeIcon props ([ecf766f](https://github.com/vinicunca/pohon/commit/ecf766f74df0a2a43c92f450b3713058a407c628))
* **module:** pre-bundle used icons into @nuxt/icon client bundle ([a3b0285](https://github.com/vinicunca/pohon/commit/a3b0285ee73ef3b6cab406a20348e265b56a518c))
* **Table:** add getScrollElement virtualize option ([b9076a1](https://github.com/vinicunca/pohon/commit/b9076a10d203d4b3818627d1c95f76c24f2ee0ec))
* **unplugin:** pre-bundle used icons into the Vue/Vite build ([e2ec6ef](https://github.com/vinicunca/pohon/commit/e2ec6ef0333da5cc2b21af2697d844efcf07ae60))

### Bug Fixes

* **Button:** allow inline event handlers with non-void return types ([c4ac3de](https://github.com/vinicunca/pohon/commit/c4ac3ded147d79c79ae04c84ae769e183c7d7d21))
* **ChatMessages:** re-evaluate streaming indicator on each render ([be848bb](https://github.com/vinicunca/pohon/commit/be848bb320dc4abd220ea4fb69d902404427c5db))
* **components:** forward data-slot to component root ([6e58664](https://github.com/vinicunca/pohon/commit/6e5866447bdb966f8f9a908b6d643ff19767b174))
* **Link:** apply rel prop to internal links ([2aa891f](https://github.com/vinicunca/pohon/commit/2aa891fe0f3c60782fa80ce8e3e9b888921e23a1))
* **module:** avoid unhead v2-only hookOnce in colors plugin ([6da28a1](https://github.com/vinicunca/pohon/commit/6da28a12c557abcc40cf956c7e90be4f0f17eb2d))
* **useComponentProps:** let app config defaultVariants override withDefaults ([a2fe14d](https://github.com/vinicunca/pohon/commit/a2fe14de09bf013a61517c05152fe0a9017b6b9f))

## [2.0.0-rc7.0](https://github.com/vinicunca/pohon/compare/v2.0.0-rc7...v2.0.0-rc7.0) (2026-06-30)

### Features

* **Modal/Slideover:** add leave and enter events ([3927e51](https://github.com/vinicunca/pohon/commit/3927e5188c1b92103a6a77f20dd77aa3bb52b1cb))

### Bug Fixes

* **Separator:** forward fall-through attributes to root ([e4aade5](https://github.com/vinicunca/pohon/commit/e4aade56aedcd3abade10092e54accf6f7aee90c))

### Performance Improvements

* **components:** drop the redundant inner  in component extend ([09fcce1](https://github.com/vinicunca/pohon/commit/09fcce1cb064e004cf92296a3cdfbbe6178d7b82))
* **types:** decouple useComponentProps from the component-types barrel ([715ce04](https://github.com/vinicunca/pohon/commit/715ce0407383079b10cd8cecdd6fc69b5db20cdc))

## [2.0.0-rc7](https://github.com/vinicunca/pohon/compare/v2.0.0-rc6...v2.0.0-rc7) (2026-06-13)

### Features

* bring back theme definitions ([4e4e206](https://github.com/vinicunca/pohon/commit/4e4e2060a20aa7f714660d87c0a448e17f13f44f))

## [2.0.0-rc6](https://github.com/vinicunca/pohon/compare/v2.0.0-rc5...v2.0.0-rc6) (2026-06-09)

## [2.0.0-rc5](https://github.com/vinicunca/pohon/compare/v2.0.0-rc4...v2.0.0-rc5) (2026-06-08)

### Features

* **ContentSearch/DashboardSearch:** forward input config to command palette ([9d61343](https://github.com/vinicunca/pohon/commit/9d61343d80977781d1c8cb1007f144795f7cc3a0))
* **FileUpload:** expose removeFile in slots ([4c88cfd](https://github.com/vinicunca/pohon/commit/4c88cfd6943818f0fc343f24cb4f4c606bca4c55))
* **useTour:** new composable ([59943c8](https://github.com/vinicunca/pohon/commit/59943c8dd7cb591376bb2f4c6791a7522f4240bf))

### Bug Fixes

* **InputNumber/InputDate/InputTime/Calendar:** restore locale prop ([b04f27a](https://github.com/vinicunca/pohon/commit/b04f27ad5886fc87b2799804e7db76189e5f594c))

## [2.0.0-rc4](https://github.com/vinicunca/pohon/compare/v2.0.0-rc3...v2.0.0-rc4) (2026-06-01)

## [2.0.0-rc3](https://github.com/vinicunca/pohon/compare/v2.0.0-rc2...v2.0.0-rc3) (2026-06-01)

### Bug Fixes

* expose typings ([7c9eb57](https://github.com/vinicunca/pohon/commit/7c9eb577869bfb1d5582386c291a18042c57fcc0))

## [2.0.0-rc2](https://github.com/vinicunca/pohon/compare/v2.0.0...v2.0.0-rc2) (2026-05-25)

### ⚠ BREAKING CHANGES

* **InputMenu:** rename autocomplete prop to mode to free up HTML attribute

### Features

* **ContentSearch:** add async search support via useSearchCollection ([6c61b99](https://github.com/vinicunca/pohon/commit/6c61b999f0e7d4cb1fb52e9ae01901c8cf6025ab))

### Bug Fixes

* **ContentSearch:** preserve intermediate ancestors in breadcrumb prefix ([ead79ff](https://github.com/vinicunca/pohon/commit/ead79ff981b5b922134843f2da6eb8345089ac7f))
* **InputMenu/Select/SelectMenu:** respect trailing: false over default trailingIcon ([c6f8fa6](https://github.com/vinicunca/pohon/commit/c6f8fa6568615037d0af423dc8dd900751854a23))
* **InputMenu:** rename autocomplete prop to mode to free up HTML attribute ([bcff154](https://github.com/vinicunca/pohon/commit/bcff154fb2756ae7009c9a9cda46e6d47ebaff79))

## [2.0.0](https://github.com/vinicunca/pohon/compare/v2.0.0-rc1.2...v2.0.0) (2026-05-15)

### Bug Fixes

* remove cli in bin ([ad518bb](https://github.com/vinicunca/pohon/commit/ad518bb4c02bb118e61b5d6448df0db9a0df204a))

## [2.0.0-rc1.2](https://github.com/vinicunca/pohon/compare/v2.0.0-rc1.1...v2.0.0-rc1.2) (2026-05-15)

## [2.0.0-rc1.1](https://github.com/vinicunca/pohon/compare/v2.0.0-rc1.0...v2.0.0-rc1.1) (2026-05-15)

### Bug Fixes

* typings ([74a727b](https://github.com/vinicunca/pohon/commit/74a727bd767b1a6007bc6a97eb4403089937763d))

## [2.0.0-rc1.0](https://github.com/vinicunca/pohon/compare/v2.0.0-rc1...v2.0.0-rc1.0) (2026-05-15)

## 2.0.0-rc1 (2026-05-15)
