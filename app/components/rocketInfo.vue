<template>
  <v-col>
    <p class="label">{{ label }}</p>
    <p class="value">{{ value }}</p>
  </v-col>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  value: string | number
}>()
</script>

<style scoped>
.label {
  font-weight: 600;
  font-size: clamp(.8em, 1em, 5vh);
  margin-bottom: 0.25rem;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.value {
  font-size: clamp(.8em, 1em, 5vh);
  font-weight: 400;
}
</style>
