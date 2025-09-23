import { createVuetify } from 'vuetify'
import * as labs from 'vuetify/labs/components'
import 'vuetify/styles'
// Use this if you want only icons used by Vuetify components internally should be imported
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
import '@mdi/font/css/materialdesignicons.css' // Ensure you are using css-loader
export default defineNuxtPlugin((nuxtApp) => {
	const vuetify = createVuetify({
		components: { ...labs },
		// Refer to https://vuetifyjs.com/en/features/icon-fonts/
		icons: { 
			defaultSet: 'mdi', 
			aliases, 
			sets: { mdi }
		},

		ssr: true,
		theme: {
			defaultTheme: 'myTheme',
			themes: {
				myTheme: {
					dark: true,
					colors: {
						primary: '#e53935',
						secondary: '#FF9800',
						background: '#1b1b1b',
						surface: '#2c2c2c',
						error: '#f44336',
						info: '#2196f3',
						success: '#4caf50',
						warning: '#ffeb3b',
					},
					variables: {
						'border-color': '#cfcfcfff',
						'border-opacity': 0.12,
						'high-emphasis-opacity': 0.87,
						'medium-emphasis-opacity': 0.60,
						'disabled-opacity': 0.38,
						'idle-opacity': 0.04,
						'hover-opacity': 0.04,
						'focus-opacity': 0.12,
						'selected-opacity': 0.08,
						'activated-opacity': 0.12,
						'pressed-opacity': 0.12,
						'dragged-opacity': 0.08,
						'theme-kbd': '#212529',
						'theme-on-kbd': '#FFFFFF',
						'theme-code': '#F5F5F5',
						'theme-on-code': '#000000',
					}
				},
			},
		},	
	})

	nuxtApp.vueApp.use(vuetify)
})
