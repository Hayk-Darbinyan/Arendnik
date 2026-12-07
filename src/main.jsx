import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import App from './App.jsx'
import AuthPreview from './AuthPreview.jsx'
import LegalPage from './components/audience/LegalPage.jsx'
import './styles.css'

const isAuthPreview = window.location.pathname.replace(/\/$/, '') === '/auth-preview'
if (isAuthPreview) document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex, nofollow"/>')
createRoot(document.getElementById('root')).render(
	isAuthPreview ? <AuthPreview /> : (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<App />} />
				<Route path="/condominium" element={<App />} />
				<Route path="/community" element={<App />} />
				<Route path="/broker" element={<App />} />
				<Route path="/landlord" element={<App />} />
				<Route path="/platform/:audience" element={<App />} />
				<Route path="/hy/terms-a" element={<LegalPage type="terms" />} />
				<Route path="/hy/privacy-a" element={<LegalPage type="privacy" />} />
				<Route path="/en/terms-of-use" element={<LegalPage type="terms" lang="en" />} />
				<Route path="/en/privacy" element={<LegalPage type="privacy" lang="en" />} />
				<Route path="/ru/terms-r" element={<LegalPage type="terms" lang="ru" />} />
				<Route path="/ru/privacy-r" element={<LegalPage type="privacy" lang="ru" />} />
				<Route path="/en/account-delete" element={<LegalPage type="accountDelete" lang="en" />} />
				<Route path="/hy/account-delete" element={<LegalPage type="accountDelete" lang="hy" />} />
				<Route path="/ru/account-delete" element={<LegalPage type="accountDelete" lang="ru" />} />
				<Route path="*" element={<Navigate to="/" replace />} />
			</Routes>
		</BrowserRouter>
	)
)
