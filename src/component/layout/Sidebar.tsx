import React from 'react'
import "../../assets/custom.css"
import { Link, NavLink } from 'react-router-dom'
import { useState } from "react";


function Sidebar({stateNavber, setStateNavber} :any) {
  const [open, setOpen] = useState(false);
  
  return (
    <>
        <aside id="layout-menu" className={`layout-menu ${stateNavber ? "activeMenu" : ""} menu-vertical menu bg-menu-theme`}>
          <div className="app-brand demo">
            <a href="index.html" className="app-brand-link">
              <span className="app-brand-text demo menu-text fw-bolder ms-2">Sneat</span>
            </a>

            <span onClick={()=>setStateNavber(false)} className="crossBtn menu-link text-large ms-auto d-block d-xl-none fs-1">
              &times;
            </span>
          </div>

          <div className="menu-inner-shadow"></div>

          <ul className="menu-inner py-1">
            {/* <!-- Dashboard --> */}
            <NavLink to={"/"} className="menu-item">
              <li  className="menu-link">
                <i className="menu-icon tf-icons bx bx-home-circle"></i>
                <div data-i18n="Analytics">Dashboard</div>
              </li>
            </NavLink>

            {/* <!-- Layouts --> */}
            {/* <NavLink to={''} className={`menu-item ${open ? "open" : ""}`}> */}
            <li className={`menu-item ${
                  ["/addStudent", "/studentList"].includes(window.location.pathname) ? "active" : ""
                } ${open ? "open" : ""}`}
              >
                <div
                  className="menu-link menu-toggle"
                  onClick={() => setOpen(!open)}
                >
                  <i className="menu-icon tf-icons bx bx-layout"></i>
                  <span>Student</span>
                </div>

                {/* Submenu */}
                {open && (
                  <ul className="menu-sub">
                    <NavLink to="/addStudent" className="menu-item">
                      <li className="menu-link">
                        Add Student
                      </li>
                    </NavLink>
                    <NavLink to="/studentList" className="menu-item">
                      <li className="menu-link">
                        Students List
                      </li>
                    </NavLink>
                  </ul>
                )}
              </li>
              <NavLink to={"teacher"} className="menu-item">
              <li  className="menu-link">
                <i className="menu-icon tf-icons bx bx-home-circle"></i>
                <div data-i18n="Analytics">Teacher</div>
              </li>
            </NavLink>  
            
          </ul>
        </aside>
    </>
  )
}

export default Sidebar