<template>
  <div class="d-flex align-center justify-space-between px-6 py-3">
    <div>
      <v-select
        v-model="localLimit"
        :items="[5, 10, 20, 50]"
        label="Rows per page"
        variant="outlined"
        density="compact"
        hide-details
        style="width: 100px"
      />
    </div>

    <div>
      <v-pagination
        v-model="localPage"
        :length="totalPages"
        total-visible="7"
        rounded="circle"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch, ref } from "vue";

const props = defineProps<{
  totalItems: number
  page: number
  limit: number
}>();

const emit = defineEmits<{
  "update:page": [value: number]
  "update:limit": [value: number]
}>();

const localPage = ref(props.page);
const localLimit = ref(props.limit);

const totalPages = computed(() =>
  Math.ceil(props.totalItems / localLimit.value)
);

watch(localPage, (val) => emit("update:page", val));
watch(localLimit, (val) => emit("update:limit", val));
</script>
