import { Outlet } from "react-router-dom"
import Footer from "../Componets/Footer"
import Header from "../Componets/Header"

const Layout = ({children}) => {
  return (
    <div>
        <Header/>
        <Outlet>{children}</Outlet>
        <Footer/>
    </div>
  )
}

export default Layout
