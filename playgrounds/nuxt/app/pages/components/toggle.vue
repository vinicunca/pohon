<script setup lang="ts">
const bold = ref(true);
</script>

<template>
  <Navbar />

  <div class="flex flex-col gap-4">
    <div class="flex gap-2 items-center">
      <PToggle
        v-model="bold"
        icon="i-lucide-bold"
        aria-label="Toggle bold"
      />
      <PToggle
        icon="i-lucide-italic"
        aria-label="Toggle italic"
      />
      <PToggle
        icon="i-lucide-underline"
        aria-label="Toggle underline"
        disabled
      />
    </div>

    <div class="flex gap-2 items-center">
      <PToggle
        label="Bold"
        icon="i-lucide-bold"
        :default-value="true"
      />
      <PToggle
        label="Outline"
        variant="outline"
        active-variant="subtle"
        :default-value="true"
      />
      <PToggle
        label="Solid"
        active-color="neutral"
        active-variant="solid"
        :default-value="true"
      />
    </div>
  </div>
</template>
