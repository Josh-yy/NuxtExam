export function useSortOrder(launches: any) {
    const order = ref<'ascending' | 'descending'>('descending');

    function setOrder(newOrder: 'ascending'|'descending'){
        order.value = newOrder;
    }

    const sortedLaunches = computed(() => {
        return [...launches.value].sort((a: any, b: any) => {
            const dateA = new Date(a.launch_date_local).getTime()
            const dateB = new Date(b.launch_date_local).getTime()

            return order.value === 'ascending' ? dateA - dateA : dateB - dateA
        })
    });


    return { order, setOrder, sortedLaunches }
}