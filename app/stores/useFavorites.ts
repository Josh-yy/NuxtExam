export const useFavorites = defineStore('favorites', () => {
	const favorites = ref<Array<{ 
		id: string
		mission_name: string
		launch_date_local: string
		rocket: {
			rocket: {
				id: string
				name: string
				description: string
			}
		}
		launch_site: {
			site_name: string
		}
	}>>([])
	
	function addFavorite(rocket: any) {
		if (!favorites.value.find(i => i.id === rocket.id)) favorites.value.push(rocket)
	}

	function removeFavorite(id: string) {
		favorites.value = favorites.value.filter(i => i.id !== id)
	}

	function clearFavorites() {
		favorites.value = []
	}

	function isFavorite(id: string) {
		return !!favorites.value.find(i => i.id === id)
	}
	
	return { favorites, addFavorite, removeFavorite, clearFavorites, isFavorite }

}, {
  persist: true,
})

