<template v-if="selectedRocket" class="fill-height fill-width">
  <v-container class="poster-layout">
    <div class="title-container">
      <h1 class="rocket_name">{{ selectedRocket.name }}</h1>
    </div>

    <div class="select-overlay ">
      <v-select
        :items="rockets"
        v-model="currentRocket"
        item-title="name"
        item-value="name"
        variant="outlined"
      />
    </div>

    <v-row justify="center">
      <v-col cols="12" class="d-flex justify-center">
        <p class="w-50 text-center">
          {{ selectedRocket.description }}
        </p>
      </v-col>
    </v-row>


    <v-row class="text-center">
      <RocketInfo label="First Flight" :value="formatDate(selectedRocket.first_flight)" />
      <RocketInfo label="Height" :value="`${selectedRocket.height.feet} ft / ${selectedRocket.height.meters} m`" />
      <RocketInfo label="Diameter" :value="`${selectedRocket.diameter.feet} ft / ${selectedRocket.diameter.meters} m`" />
      <RocketInfo label="Mass" :value="`${selectedRocket.mass.kg} kg / ${selectedRocket.mass.lb} lb`" />
      <RocketInfo label="Stages" :value="selectedRocket.stages" />
    </v-row>
  </v-container>
</template>

<script lang="ts" setup>
import RocketInfo from '~/components/rocketInfo.vue'
import { GET_ROCKETS } from '~/graphql/getRockets'
import { useDisplaySelected } from '~/composables/displaySelected'
import { formatDate } from '~/composables/formatDate'
import type { Rocket } from '~/types/spaceXApi.ts'

const { data, status } = await useAsyncQuery<{
  rockets: Rocket[]
}>(GET_ROCKETS)

const rockets = computed(() => data.value?.rockets ?? [])

const { currentRocket, setCurrentRocket, selectedRocket } = useDisplaySelected(rockets)


</script>

<style>

.poster-layout {
  min-height: 80vh;
  position: relative;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  font-size: clamp(.9em, 1vw, 2vw);
}

.title-container {
  perspective: 1200px;
  text-align: center;
}

.rocket_name {
  font-size: clamp(3em, 13vw, 20vw);
  font-weight: 900;
  text-transform: uppercase;
  text-wrap: nowrap;
  color: #e53935;
  transform: rotateX(60deg) scaleY(1.5);
  transform-origin: bottom center;
  letter-spacing: 0.1em;
  text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.7);
}

.select-overlay {
  position: absolute;
  top: 2%;
  right:  2%;
}




</style>
