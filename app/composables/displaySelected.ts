export function useDisplaySelected(rockets: Ref<any[]>) {
  const currentRocket = ref<string | null>(null)

  watch(
    rockets,
    (newRockets) => {
      if (!currentRocket.value && newRockets?.length) {
        currentRocket.value = newRockets[0].name
      }
    },
    { immediate: true }
  )

  function setCurrentRocket(newRocketId: string | null) {
    currentRocket.value = newRocketId
  }

  const selectedRocket = computed(() => {
    return rockets.value.find((r: any) => r.name === currentRocket.value) ?? null
  })

  return { currentRocket, setCurrentRocket, selectedRocket }
}
