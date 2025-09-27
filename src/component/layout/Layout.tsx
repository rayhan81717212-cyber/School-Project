import React from 'react'
import "../../assets/custom.css"
import { useState } from 'react'
import Footer from './Footer'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'
function Layout() {
const [stateNavber, setStateNavber] = useState(false)
  return (
    <>
         {/* <!-- Layout wrapper --> */}
            <div className="layout-wrapper layout-content-navbar">
            <div className="layout-container">
                {/* <!-- Menu --> */}

                <Sidebar stateNavber={stateNavber} setStateNavber={setStateNavber}/>
                {/* <!-- / Menu --> */}

                {/* <!-- Layout container --> */}
                <div className="layout-page">
                {/* <!-- Navbar --> */}

                <Navbar stateNavber={stateNavber} setStateNavber={setStateNavber}/>

                {/* <!-- / Navbar --> */}

                {/* <!-- Content wrapper --> */}
                    <Outlet/>
                {/* <!-- Footer --> */}
                    <Footer/>
                    {/* <!-- / Footer --> */}
                {/* <!-- Content wrapper --> */}
                </div>
                {/* <!-- / Layout page --> */}
            </div>

            {/* <!-- Overlay --> */}
            <div onClick={()=>setStateNavber(false)} className= {`${ stateNavber ?"layout-overlay" : ""} layout-menu-toggle`}>
                
            </div>
            </div>
            {/* <!-- / Layout wrapper --> */}
    </>
  )
}

export default Layout