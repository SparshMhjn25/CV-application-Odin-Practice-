import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './styles/styles.css'
import './App.css'
import General_info from './components/general-info'
import Education from './components/education'
import Experience from './components/experience'
function App() {    
  return (
    <div>
      <General_info />
      <Education />
      <Experience />
    </div>
  )
}

export default App
