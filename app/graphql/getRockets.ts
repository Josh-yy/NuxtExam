export const GET_ROCKETS = gql`
	query getRockets{
        rockets {
        id
        name
        description
        first_flight
        height {
            feet
            meters
        }
        diameter {
            feet
            meters
        }
        mass {
            kg
            lb
        }
        stages
        }
    }
`
