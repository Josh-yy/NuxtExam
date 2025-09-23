<template>
  <div class="select-overlay">
    <div>
      <v-select
        :items="rockets"
        :model-value="currentRocket"
        item-title="name"
        item-value="name"
        label="Select Rocket"
        variant="outlined"
        @update:model-value="value => $emit('update:currentRocket', value)"
      />
    </div>

    <div class="comparison-container">
      <v-btn
        color="primary"
        @click="$emit('toggle-options')"
        height="56"
        width="56"
      >
        <v-icon>
          <img style="width: 24px;" src="~/assets/icons/comparison.svg" alt="">
        </v-icon>
      </v-btn>

      <v-expand-transition>
        <div class="comparison-dropdown" v-show="showOptions">
          <h4>Compare Rockets</h4>
          <div class="checkbox-list">
            <v-checkbox
              v-for="rocket in rockets"
              :key="rocket.id"
              :label="rocket.name"
              :value="rocket.id"
              :model-value="selectedRocketIds"
              @update:model-value="value => $emit('update:selectedRocketIds', value)"
              dense
              hide-details
              multiple
            />
          </div>
          <v-btn
            small
            color="primary"
            class="mt-2 w-100"
            @click="$emit('done')"
          >
            Done
          </v-btn>
        </div>
      </v-expand-transition>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  rockets: any[]
  currentRocket: string
  selectedRocketIds: string[]
  showOptions: boolean
}>()

defineEmits([
  'update:currentRocket',
  'update:selectedRocketIds',
  'toggle-options',
  'done'
])
</script>

<style>

.comparison-container{
  position: relative;
  z-index: 20;
}

.comparison-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  width: 220px;
  background-color: #2c2c2c;
  border-radius: 8px;
  padding: 0.5rem;
  box-shadow: 0 8px 16px rgba(0,0,0,0.3);
  z-index: 30;
}

.select-overlay {
    position: absolute;
    display: flex;
    gap: .5em;
    top: 2%;
    right:  2%;
    z-index: 10;
}

.checkbox-list {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
</style>