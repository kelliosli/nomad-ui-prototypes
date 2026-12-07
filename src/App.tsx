import { BrowserRouter, Route, Routes } from 'react-router'
import { Header } from './components/Header'
import { PageBackground } from './components/PageBackground'
import { I18nProvider } from './i18n/context'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { RoleChooser } from './pages/RoleChooser'
import { ScreensPage } from './pages/ScreensPage'
import { TournamentsPage } from './pages/TournamentsPage'

export function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <PageBackground />
        <div className="app">
          <Header />
          <Routes>
            <Route path="/" element={<RoleChooser />} />
            <Route path="/tournaments" element={<TournamentsPage />} />
            <Route path="/_screens" element={<ScreensPage />} />
            <Route path="*" element={<PlaceholderPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </I18nProvider>
  )
}
