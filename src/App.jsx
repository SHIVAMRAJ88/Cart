import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Components/Header/Header'

function App() {
  const [cart, setCart] = useState([]); 

  return (
    <>
      <Header cartCount={cart.length} />
      <main>
        
        <Outlet context={{ cart, setCart }} /> 
      </main>
    </>
  )
}

export default App