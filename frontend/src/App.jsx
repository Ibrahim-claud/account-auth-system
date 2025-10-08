import { Outlet } from "react-router-dom"
import { Container } from "react-bootstrap"
import Headers from "./components/Headers"
import { ToastContainer } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css'

import Home from "./pages/Home"

function App() {

  return (
    <>
    <Headers/>
    <ToastContainer />

    <Container className="py-2">
      <Outlet />
    </Container>
    
    </>
  )
}

export default App
