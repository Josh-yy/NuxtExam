<template>
	<v-app>
		<v-app-bar class="px-6 px-md-5 px-sm-2 position-static border-b-sm border-border-color" color="background" app  dark flat>
			<NuxtLink to="/" class="font-weight-bold text-h5 mx-3 text-white">Space X</NuxtLink>
			<v-spacer></v-spacer>

			<NuxtLink to="/" class="mx-3 text-white">Launches</NuxtLink>
			<NuxtLink to="/rockets" class="mx-3 text-white">Rockets</NuxtLink>
			<NuxtLink to="/favorites" class="mx-3 text-white">Favorite Rockets</NuxtLink>
		</v-app-bar>

		<v-main class="py-0">
			<slot />
		</v-main>

		<v-footer class="position-static h-10 flex-grow-0  d-flex align-end border-t-sm border-border-color" app color="background" dark>
			<v-col class="text-center">
				© {{ new Date().getFullYear() }} SpaceX — All Rights Reserved
			</v-col>
		</v-footer>
	</v-app>
</template>
<script>

export default {
	name: 'DefaultLayout',
}
</script>
