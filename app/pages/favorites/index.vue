<template class="fill-height fill-width">
  <v-container class="py-6">
    <v-row  class="mb-4">
      <v-col cols="12" class="d-flex justify-space-between align-center">
        <h2 class="text-h5 font-weight-bold">Favorite Rockets</h2>
        <v-btn
          @click="favorites.clearFavorites"
          color="red"
          variant="tonal"
          :disabled="paginatedFavorites.length === 0"
        >
          Clear Favorites
        </v-btn>
      </v-col>
    </v-row>
    <v-card elevation="2" rounded="lg">
      <v-table density="comfortable" hover>
        <thead>
          <tr>
            <th class="text-left text-subtitle-1 font-weight-bold">Rocket</th>
            <th class="text-left text-subtitle-1 font-weight-bold">Description</th>
            <th class="text-left text-subtitle-1 font-weight-bold">Mission Name</th>
            <th class="text-left text-subtitle-1 font-weight-bold">Launch Date</th>
            <th class="text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="isLoading">
            <td colspan="5">
              <v-skeleton-loader type="table-row@5"></v-skeleton-loader>
            </td>
          </tr>
          <tr
            v-for="rocket in paginatedFavorites"
            :key="rocket.id"
          >
            <td>
              <v-chip color="deep-purple" variant="flat" size="small">
                {{ rocket.rocket.rocket.name }}
              </v-chip>
            </td>
            <td class="text-truncate" style="max-width: 200px">
              {{ rocket.rocket.rocket.description }}
            </td>
            <td>{{ rocket.mission_name }}</td>
            <td>
              <v-chip color="green" variant="tonal" size="small">
                {{ new Date(rocket.launch_date_local).toLocaleDateString() }}
              </v-chip>
            </td>
            <td class="text-center">
              <v-btn
                icon
                variant="text"
                color="red"
                @click="useToggleFavorites(favorites, rocket)"
              >
                <img
                  src="~/assets/icons/delete.svg"
                  alt="Delete"
                  style="width: 24px; height: 24px;"
                />
              </v-btn>
            </td>
          </tr>

          <tr v-if="favorites.favorites.length > limit">
						<td colspan="5">
							<pagination
								v-model:page="page"
								v-model:limit="limit"
								:total-items="favorites.favorites.length"
							/>

						</td>
					</tr>

          <tr v-if="!isLoading && paginatedFavorites.length === 0">
            <td colspan="5" class="text-center text-grey">
              There's no favorite rocket at the moment.
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </v-container>
</template>

<script lang="ts" setup>
import { useFavorites } from '~/stores/useFavorites'
import { useToggleFavorites } from '~/composables/toggleFavorites'

const limit = ref(5)
const page = ref(1)
const favorites = useFavorites()
const isLoading = ref(true)

onMounted(() => {
  nextTick(() => {
    isLoading.value = false
  })
})

const paginatedFavorites = computed(() => {
	const start = (page.value - 1) * limit.value
	return favorites.favorites.slice(start, start + limit.value)
});

</script>

