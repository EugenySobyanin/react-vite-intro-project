import { useState } from 'react'
import logo from '/favicon.svg'

export default function Header() {
  const [now, setNow] = useState(new Date())

  setInterval(() => setNow(new Date()), 1000)
  
  return (
    <header>
        <img src={logo} alt={'Карррртинка!'}/>
        {/* <h3>Киносайт для лошков.</h3> */}
        <span>Время сейчас: {now.toLocaleTimeString()}</span>
      </header>
  )
}