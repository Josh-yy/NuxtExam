<template>
	<v-container class="d-flex flex-column ga-4">
		<v-row>
			<v-col class="d-flex justify-space-between align-center" rounded="lg">
				<h2 class="text-h5 font-weight-bold">Launches</h2>

				<v-btn
				@click="showFilter = !showFilter"
				color="blue"
				variant="tonal"
				>
				{{ showFilter ? 'Hide Filter' : 'Filter' }}
				</v-btn>
			</v-col>
		</v-row>

		<v-expand-transition>
			<div v-if="showFilter" class="d-flex flex-wrap ga-4 mt-4">
				<v-number-input
				v-model="minYear"
				placeholder="Enter year"
				label="Starting Year"
				type="number"
				variant="outlined"
				clearable
				/>
				<v-number-input
				v-model="maxYear"
				placeholder="Enter year"
				label="Ending Year"
				type="number"
				variant="outlined"
				clearable
				/>
				<v-select
				:items="['ascending', 'descending']"
				v-model="order"
				label="Sort"
				variant="outlined"
				/>
			</div>
		</v-expand-transition>

		<v-card elevation="2" rounded="lg">
			<v-table hover>
				<thead>
					<tr>
						<th class="text-left text-subtitle-1 font-weight-bold">Mission Name</th>
						<th class="text-left text-subtitle-1 font-weight-bold">Rocket</th>
						<th class="text-left text-subtitle-1 font-weight-bold">Launch Site</th>
						<th class="text-left text-subtitle-1 font-weight-bold">Launch Date</th>
						<th class="text-center text-subtitle-1 font-weight-bold">Action</th>
					</tr>
				</thead>
				<tbody>
					<tr v-if="status === 'pending'">
						<td colspan="5">
						<v-skeleton-loader type="table-row@10"></v-skeleton-loader>
						</td>
					</tr>
					<tr
						v-if="paginatedLaunches.length > 0"
						v-for="launch in paginatedLaunches"
						:key="launch.id"
					>
						<td>{{ launch.mission_name }}</td>
						<td>
							<v-chip color="deep-purple" variant="flat" size="small">
								{{ launch.rocket.rocket.name }}
							</v-chip>
						</td>
						<td>{{ launch?.launch_site?.site_name ?? 'Not available' }}</td>
						<td>
							<v-chip color="green" variant="tonal" size="small">
								{{ new Date(launch.launch_date_local).toLocaleDateString() }}
							</v-chip>
						</td>
						<td class="d-flex justify-center align-center">
							<v-btn
							icon
							variant="text"
							color="red"	 
							@click="useToggleFavorites(favorites, launch)"
							>
								<span 
								v-if="favorites.isFavorite(launch.id)"
								class="d-flex justify-center align-center"
								>
									<img
										style="width: 24px; height: 24px;"
										src="~/assets/icons/heart-filled.svg"
										alt="filled-heart-icon"
									/>
								</span>
								<span 
								v-else
								class="d-flex justify-center align-center"
								>
									<img
										style="width: 24px; height: 24px;"
										src="~/assets/icons/heart.svg"
										alt="heart-icon"
									/>
								</span>
							</v-btn>
						</td>
					</tr>

					<tr v-if="status !== 'pending' && paginatedLaunches.length === 0">
						<td colspan="5" class="text-center">
							No launches found
						</td>
					</tr>
					
					<tr>
						<td colspan="5">
							<pagination
								v-model:page="page"
								v-model:limit="limit"
								:total-items="sortedLaunches.length"
							/>

						</td>
					</tr>

				</tbody>
			</v-table>
		</v-card>
	</v-container>
</template>

<script lang="ts" setup>
import pagination from '~/components/pagination.vue'
import { useFilterByYear } from '~/composables/filterByYear'
import { useSortOrder } from '~/composables/sortOrder'
import { GET_LAUNCHES } from '~/graphql/getLunches'
import { useFavorites } from '~/stores/useFavorites'
import { useToggleFavorites } from '~/composables/toggleFavorites'
import type { Launch } from '~/types/spaceXApi.ts'

const showFilter = ref(false)
const limit = ref(10)
const page = ref(1)

const { data, status } = useAsyncQuery<{
  launches: Launch[]
}>(GET_LAUNCHES)

const allLaunches = computed(() => data.value?.launches ?? [])
const { minYear, maxYear, setMinYear, setMaxYear, filteredLaunches } = useFilterByYear(allLaunches)
const { order, setOrder, sortedLaunches } = useSortOrder(filteredLaunches)
const favorites = useFavorites()

const paginatedLaunches = computed(() => {
	const start = (page.value - 1) * limit.value
	return sortedLaunches.value.slice(start, start + limit.value)
});
</script>
