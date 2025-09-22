export interface Launch {
    id: string
    mission_name: string
    launch_date_local?: string
    rocket: {
        rocket: {
        id: string
        name: string
        description?: string 
        }
    }
    launch_site?: {
        site_name?: string
    }
}


export interface Rocket {
    id: string
    name: string
    description?: string
    first_flight?: string
    height?: { 
        meters?: number
    }
    diameter?: { 
        meters?: number
    }
    mass?: { 
        kg?: number
    }
    stages?: number
}

