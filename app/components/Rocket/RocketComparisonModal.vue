<template>
  <v-dialog
    :model-value="showComparisonModal"
    @update:model-value="$emit('update:showComparisonModal', $event)"
    max-width="60%"
  >
    <v-card>
      <v-card-title class="d-flex justify-space-between text-h6 align-center">
        Rocket Comparison
        <v-btn
          variant="tonal"
          icon
          @click="$emit('update:showComparisonModal', false)"
        >
          X
        </v-btn>
      </v-card-title>

      <v-card-text>
        <v-table v-if="rocketsToCompare.length > 0">
          <thead>
            <tr>
              <th class="sticky-col">Property</th>
              <th
                v-for="rocket in rocketsToCompare"
                :key="rocket.id"
                class="rocket-col"
              >
                <div class="d-flex justify-space-between align-center">
                  <span class="me-6">{{ rocket.name }}</span>
                  <v-btn
                    v-if="selectedRocketIds.length > 1"
                    size="x-small"
                    color="error"
                    variant="text"
                    @click="$emit('remove-rocket', rocket.id)"
                  >
                    Remove
                  </v-btn>
                </div>
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td class="sticky-col">First Flight</td>
              <td v-for="rocket in rocketsToCompare" :key="rocket.id">
                {{ formatDate(rocket?.first_flight) }}
              </td>
            </tr>

            <tr>
              <td class="sticky-col">
                <div class="d-flex align-center">
                  Height ({{ isHeightMeter ? 'm' : 'f' }})
                  <v-btn flat icon @click="toggleHeightUnit">
                    <img
                      src="~/assets/icons/toggle.svg"
                      alt="toggle"
                      style="width: 16px;"
                    />
                  </v-btn>
                </div>
              </td>
              <td v-for="rocket in rocketsToCompare" :key="rocket.id">
                {{ isHeightMeter ? rocket.height?.meters : rocket.height?.feet }}
              </td>

              <td
                v-if="selectedRocketIds.length < 4"
                class="border-none text-center"
                :rowspan="!showRocketChoices ? 1 : availableRockets.length + 1"
              >
                <div v-if="!showRocketChoices">
                  <v-btn
                    color="primary"
                    variant="outlined"
                    @click="showRocketChoices = true"
                  >
                    + Add Rocket
                  </v-btn>
                </div>

                <div v-else class="d-flex flex-column ga-2">
                  <v-btn
                    v-for="rocket in availableRockets"
                    :key="rocket.id"
                    color="primary"
                    variant="outlined"
                    class="rounded-0"
                    @click="addRocket(rocket.id)"
                  >
                    {{ rocket.name }}
                  </v-btn>
                  <v-btn
                    color="primary"
                    variant="outlined"
                    class="rounded-0"
                    @click="showRocketChoices = false"
                  >
                    Cancel
                  </v-btn>
                </div>
              </td>
            </tr>

            <tr>
              <td>
                <div class="d-flex align-center">
                  Diameter ({{ isDiameterMeter ? 'm' : 'f' }})
                  <v-btn flat icon @click="toggleDiameterUnit">
                    <img
                      src="~/assets/icons/toggle.svg"
                      alt="toggle"
                      style="width: 16px;"
                    />
                  </v-btn>
                </div>
              </td>
              <td v-for="rocket in rocketsToCompare" :key="rocket.id">
                {{ isDiameterMeter ? rocket.diameter?.meters : rocket.diameter?.feet }}
              </td>
            </tr>

            <tr>
              <td>
                <div class="d-flex align-center">
                  Mass ({{ isMassKg ? 'kg' : 'lb' }})
                  <v-btn flat icon @click="toggleMassUnit">
                    <img
                      src="~/assets/icons/toggle.svg"
                      alt="toggle"
                      style="width: 16px;"
                    />
                  </v-btn>
                </div>
              </td>
              <td v-for="rocket in rocketsToCompare" :key="rocket.id">
                {{ isMassKg ? rocket.mass?.kg : rocket.mass?.lb }}
              </td>
            </tr>

            <tr>
              <td class="sticky-col">Stages</td>
              <td v-for="rocket in rocketsToCompare" :key="rocket.id">
                {{ rocket.stages }}
              </td>
            </tr>
          </tbody>
        </v-table>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { formatDate } from '~/composables/formatDate'
import type { Rocket } from '~/types/spaceXApi.ts'

defineProps<{
  showComparisonModal: boolean
  rocketsToCompare: Rocket[]
  selectedRocketIds: string[]
  availableRockets: Rocket[]
}>()

const emit = defineEmits(['update:showComparisonModal', 'remove-rocket', 'add-rocket'])

const isHeightMeter = ref(true)
const isDiameterMeter = ref(true)
const isMassKg = ref(true)
const showRocketChoices = ref(false)

function toggleHeightUnit() {
  isHeightMeter.value = !isHeightMeter.value
}

function toggleDiameterUnit() {
  isDiameterMeter.value = !isDiameterMeter.value
}

function toggleMassUnit() {
  isMassKg.value = !isMassKg.value
}

function addRocket(id: string) {
  emit('add-rocket', id)
  showRocketChoices.value = false
}
</script>
