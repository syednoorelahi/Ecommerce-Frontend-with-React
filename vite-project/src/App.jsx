import './App.css'
import Navbar from "./Components/Navbar/Navbar"
import Main_section from './Components/Main Section/Main_section'
import Footer from './Components/Footer/Footer'
import Home from './Components/Home/Home'
import Men from './Components/Men/Men'
import Women from './Components/Women/Women'
import Kid from './Components/Kid/Kid'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
function App() {
  const router = createBrowserRouter(
    [
      {
        path:"/",
        element:<><Navbar/> <Home/> </>
      },
      {
        path:"/men",
        element:<><Navbar/> <Men/> </>
      },
      {
        path:"/women",
        element:<><Navbar/> <Women/> </>
      },
      {
        path:"/kid",
        element:<><Navbar/> <Kid/> </>
      },
     
    ]
  )
  return (
    <>
     
   
    <RouterProvider router={router}/>
    </>
  )
}

export default App
