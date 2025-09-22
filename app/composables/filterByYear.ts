export function useFilterByYear(launches: any) {
  const currentYear = new Date().getFullYear()
  const defaultMinYear = 2002
  const defaultMaxYear = currentYear

  const minYear = ref<number | null>(null)
  const maxYear = ref<number | null>(null)

  function setMinYear(newYear: number | null) {
    minYear.value = newYear ?? defaultMinYear
  }

  function setMaxYear(newYear: number | null) {
    maxYear.value = newYear ?? defaultMaxYear
  }

  const filteredLaunches = computed(() => {
    const min = minYear.value ?? defaultMinYear
    const max = maxYear.value ?? defaultMaxYear

    if (min < 1000 && max < 1000 && min > currentYear && max > currentYear && min > max) return launches.value

    const arr = [...launches.value]
  
    return arr.filter((launch: any) => {
      const launchYear = new Date(launch.launch_date_local).getFullYear()
      return launchYear >= min && launchYear <= max
    })
  })

  return { minYear, maxYear, setMinYear, setMaxYear, filteredLaunches }
}
