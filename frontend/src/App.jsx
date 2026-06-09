import { Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import ChallengeDetail from './pages/ChallengeDetail'
import Achievements from './pages/Achievements'
import Stats from './pages/Stats'
import styles from './App.module.css'

export default function App() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <NavLink to='/' className={styles.logo}>Challenge Hub</NavLink>
        <nav className={styles.nav}>
          <NavLink to='/' end className={({ isActive }) => isActive ? styles.active : ''}>Dashboard</NavLink>
          <NavLink to='/achievements' className={({ isActive }) => isActive ? styles.active : ''}>Achievements</NavLink>
          <NavLink to='/stats' className={({ isActive }) => isActive ? styles.active : ''}>Stats</NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/challenges/:id' element={<ChallengeDetail />} />
          <Route path='/achievements' element={<Achievements />} />
          <Route path='/stats' element={<Stats />} />
        </Routes>
      </main>
    </div>
  )
}
