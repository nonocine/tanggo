import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { initTextContents } from './lib/useTextContent'
import AdminProtected from './components/AdminProtected'
import OperatorProtected from './components/OperatorProtected'
import ParticipantGate from './components/ParticipantGate'
import Landing from './pages/Landing'
import Splash from './pages/Splash'
import SplashScreen from './components/SplashScreen'
import { hasSeenSplash, markSplashSeen } from './lib/splashSeen'
import TeamCreate from './pages/TeamCreate'
import TeamJoin from './pages/TeamJoin'
import Lobby from './pages/Lobby'
import Mission from './pages/Mission'
import DaySelect from './pages/DaySelect'
import LocationSelect from './pages/LocationSelect'
import LocationMission from './pages/LocationMission'
import Result from './pages/Result'
import Survey from './pages/Survey'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import OperatorLogin from './pages/operator/OperatorLogin'
import OperatorDashboard from './pages/operator/OperatorDashboard'

/** 앱 최초 진입(/)에만 붙는 게이트.
 *  세션당 1회, 해결해On나 로고 스플래시를 1.5초 보여준 뒤 Landing 으로 넘어간다.
 *  (장영실 테마의 영상 스플래시는 /splash 에 남아 있다 — THEME_SWITCH.md)
 *  /admin, /operator 등 다른 경로에는 게이트가 없다. */
function LandingEntry() {
  const [showSplash, setShowSplash] = useState(() => !hasSeenSplash())

  useEffect(() => {
    if (!showSplash) return
    const t = setTimeout(() => {
      markSplashSeen()
      setShowSplash(false)
    }, 1500)
    return () => clearTimeout(t)
  }, [showSplash])

  return showSplash ? <SplashScreen /> : <Landing />
}

function App() {
  useEffect(() => {
    initTextContents()
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingEntry />} />
        <Route path="/splash" element={<Splash />} />
        <Route path="/team-create" element={<TeamCreate />} />
        <Route path="/team-join" element={<TeamJoin />} />
        <Route
          path="/lobby"
          element={
            <ParticipantGate>
              <Lobby />
            </ParticipantGate>
          }
        />
        <Route
          path="/mission"
          element={
            <ParticipantGate>
              <Mission />
            </ParticipantGate>
          }
        />
        <Route
          path="/day-select"
          element={
            <ParticipantGate>
              <DaySelect />
            </ParticipantGate>
          }
        />
        <Route
          path="/location-select"
          element={
            <ParticipantGate>
              <LocationSelect />
            </ParticipantGate>
          }
        />
        <Route
          path="/location-mission/:locationGroup"
          element={
            <ParticipantGate>
              <LocationMission />
            </ParticipantGate>
          }
        />
        <Route
          path="/result"
          element={
            <ParticipantGate>
              <Result />
            </ParticipantGate>
          }
        />
        <Route
          path="/survey"
          element={
            <ParticipantGate>
              <Survey />
            </ParticipantGate>
          }
        />
        <Route path="/operator" element={<OperatorLogin />} />
        <Route
          path="/operator/dashboard"
          element={
            <OperatorProtected>
              <OperatorDashboard />
            </OperatorProtected>
          }
        />
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtected>
              <AdminDashboard />
            </AdminProtected>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
