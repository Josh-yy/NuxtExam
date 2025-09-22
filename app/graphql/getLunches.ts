export const GET_LAUNCHES = gql`
    query {
        launches {
            id
            mission_name
            launch_date_local
            rocket {
                rocket {
                id
                name
                description
                }
            }
            launch_site {
                site_name
            }
        }
    }
`