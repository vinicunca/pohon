# Akar 2.0.27 follow-ups

Notes from upgrading Akar `2.0.26` → `2.0.27` (2026-11-16) during the nuxt/ui sync.
The upgrade needed no code changes: typecheck passes and the full suite passes (8615 tests, no snapshot changes).

Upstream nuxt/ui is still on reka-ui `2.11.0`, so none of the options below exist there yet. Porting them is Pohon-only work.

## Stepper

Akar commit `0210d75a`, "feat(Stepper): localize announcements and use step positions" (reka-ui#3116).

- `StepperRoot` builds the "Step X of Y" live announcement from the active item's position, not from `modelValue`.
- New prop `announce?: ((step: number, total: number) => string) | false`. A function customizes the text, and `false` removes the built-in live region.
- Pohon's Stepper already maps its 0-based `modelValue` to Akar's 1-based step (`rootStep` in `Stepper.vue`, ported from nuxt/ui `a11f0327`). Keep it: it matches Akar's 1-based `defaultValue`, `goToStep`, `nextStep`/`prevStep` and `isFirstStep`/`isLastStep`.

TODO:

- [ ] Forward `announce` from `PStepper` to `StepperRoot`.
- [ ] Default it to a translated string so the announcement follows the app locale (add a `stepper.announce` key to the locales, e.g. `Step {step} of {total}`).
- [ ] Tests: custom function, `false` removes the live region, locale default.
- [ ] Docs: `content/pohon/2.components/stepper.md` in `../docs`.

## Toaster

Akar commit `ed62bd23`, "feat(Toast): allow turning off the hover and window blur pauses" (reka-ui#3009).

- New `ToastProvider` props `disableHoverPause` and `disableWindowBlurPause` (both default `false`).
- `ToasterProps` extends `ToastProviderProps`, so both props are already in Pohon's types, but `providerProps` in `Toaster.vue` only forwards `duration`, `swipeThreshold` and `disableSwipe`. Today they are accepted and silently ignored.

TODO:

- [ ] Add both keys to `providerProps` in `Toaster.vue` (or omit them from `ToasterProps` until supported).
- [ ] Tests and docs (`toast.md` / `app.md` toaster section).

## InputMenu

Akar commit `76d95de6`, "feat(Combobox): add a clearValue factory for the value to reset to on clear" (reka-ui#2734).

- New `ComboboxRoot` prop `clearValue?: () => T | T[] | null | undefined`, used when `resetModelValueOnClear` is `true`. Default stays `null` (or `[]` when `multiple`).
- `InputMenuProps` picks `resetModelValueOnClear` from `ComboboxRootProps` but not `clearValue`.

TODO:

- [ ] Decide whether to expose `clearValue` on `PInputMenu` (add to the `Pick<>` and to `comboboxRootProps`).
- [ ] Check how it interacts with InputMenu's own `clear` button and `@clear` emit.

## InputNumber

Akar commit `3386ead5`, "feat(NumberField): add keepValueOnUnparsableInput" (reka-ui#3024).

- New `NumberFieldRoot` prop `keepValueOnUnparsableInput?: boolean`. Committing text like a lone `.` or `-` keeps the current value instead of clearing it. Empty input still clears.

TODO:

- [ ] Expose it on `PInputNumber` (props `Pick<>` + forwarded keys), tests, docs.

## Popover / Tooltip / menus

Akar commit `913bb4c4`, "feat(Popper): add an opt-in fallback to perpendicular sides on collisions" (reka-ui#3011).

- New `PopperContent` prop `fallbackAxisSideDirection?: 'none' | 'start' | 'end'` (default `'none'`). Only applies with `avoidCollisions` and `sideFlip`.
- Pohon's `content` props are typed from Akar's content props, so it likely already works as `:content="{ fallbackAxisSideDirection: 'start' }"`.

TODO:

- [ ] Verify it reaches Akar in Popover, Tooltip, DropdownMenu, ContextMenu, Select/SelectMenu/InputMenu content.
- [ ] Mention it in the docs if useful.

## ScrollArea

Akar commit `6eb3bbe4`, "feat(ScrollArea): add virtualizer" (reka-ui#2775).

- New `ScrollAreaVirtualizer` component (`options`, `overscan`, `estimateSize`, `horizontal`, exposes the TanStack `virtualizer`).
- Pohon's `ScrollArea.vue` already has its own `virtualize` prop built on `@tanstack/vue-virtual`.

TODO:

- [ ] Low priority: decide whether to switch Pohon's implementation to Akar's virtualizer, or keep ours.

## Other Akar 2.0.27 fixes

About 60 behavior fixes came in with no snapshot changes. They are worth knowing about when debugging:

- Dialog/Drawer: scroll lock is kept until the exit animation ends, focus handling for kept-mounted dialogs, `openComplete` now emitted on open and close.
- DismissableLayer: a layer closes when a trigger outside it opens another.
- `aria-controls` on overlay triggers only points at rendered content, and consumer `id`s on triggers are respected.
- Select: exit animation for item-aligned content, typeahead selects while closed, disabled root disables options.
- Toast: Escape closes only the focused toast, viewport hotkey matches as a key combination.
- Listbox/Combobox: highlight stays correct in virtualized lists.
- ToggleGroup: a disabled group is left out of its form.
- Tooltip, HoverCard, NavigationMenu triggers get `type="button"`.

Full list: `git log --oneline --no-merges v2.0.26..v2.0.27` in `../akar`.

## Akar 2.4.0 (2026-12-10)

Bumped from 2.0.27. Wired so far: `translations.dateFieldEmpty`, Pagination `aria-label`, Stepper `announce` (via locale `stepper.announcement`), Toaster `disableHoverPause`/`disableWindowBlurPause`. Akar 2.4.0 exposes more default labels (calendar, carousel, pin input, slider, ...) that upstream nuxt/ui has not wired; the Stepper `announce` and Toaster TODOs above are now done.
