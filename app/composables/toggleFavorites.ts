export function useToggleFavorites(store: any, launch: { id: string }){
	if (store.isFavorite(launch.id)) {
		store.removeFavorite(launch.id)
	} else {
		store.addFavorite(launch)
	}
}