import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "./App.css";


function App() {
  const username = "Midory";

  return (
    <section>
      <h1>Ciao Mondo</h1>
      <h2 className='green-color'>Hello {username}</h2>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Mollitia, dignissimos molestiae inventore nulla tenetur consectetur laudantium libero recusandae, eos provident ratione, debitis reprehenderit vero aspernatur! Quae culpa molestias corrupti consequatur?</p>
    </section>
  )
}

export default App
