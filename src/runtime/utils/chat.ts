import type { ComputedRef, InjectionKey } from 'vue';

// What a submit from `PChatPrompt` would do right now, so `PChatPromptSubmit` submits instead of stopping or retrying:
// `queue` during a response with a queue, `send` after an error when the prompt holds a message and has no `error`
export const chatPromptSubmitInjectionKey: InjectionKey<ComputedRef<{ queue: boolean; send: boolean }>> = Symbol('pohon.chat-prompt-submit');
