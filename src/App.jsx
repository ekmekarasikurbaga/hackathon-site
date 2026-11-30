import { useEffect } from 'react'
import {
  BrowserRouter,
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import Home from './pages/Home.jsx'
import EventDetail from './pages/EventDetail.jsx'
import MyEvents from './pages/MyEvents.jsx'
import ClubPage from './pages/ClubPage.jsx'
import AttendancePage from './pages/AttendancePage.jsx'
import { JoinedEventsProvider } from './context/JoinedEventsContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <JoinedEventsProvider>
          <div className="app-shell">
            <header className="site-header">
              <div className="container header-inner">
                <Link to="/" className="brand">
                  <span aria-hidden="true">🎓</span> KampüsEtkinlik
                </Link>
                <nav className="site-nav" aria-label="Ana menü">
                  <NavLink to="/" end>
                    Etkinlikler
                  </NavLink>
                  <NavLink to="/etkinliklerim">Etkinliklerim</NavLink>
                </nav>
              </div>
            </header>

            <main className="site-main container">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/etkinlik/:id" element={<EventDetail />} />
                <Route path="/etkinliklerim" element={<MyEvents />} />
                <Route path="/kulup/:clubName" element={<ClubPage />} />
                <Route path="/yoklama/:eventId" element={<AttendancePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            <footer className="site-footer">
              <div className="container">
                Kampüs Etkinlik — öğrenci toplulukları için bir demo uygulama.
              </div>
            </footer>
          </div>
        </JoinedEventsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
