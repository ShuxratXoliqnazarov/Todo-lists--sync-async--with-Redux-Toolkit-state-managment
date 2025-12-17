import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { Store } from './store/store.js'
import ThemeProvider from './context/theme-provider.jsx'

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<Provider store={Store}>
			<ThemeProvider>
				<App />
			</ThemeProvider>
		</Provider>
	</StrictMode>
)
