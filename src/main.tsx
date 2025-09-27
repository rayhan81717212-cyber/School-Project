import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './component/layout/Layout.tsx'
import Dashborad from './component/pages/Dashborad.tsx'
import Login from './component/Login.tsx'
import Page404 from './component/Page404.tsx'
import StudentList from './component/pages/Student/StudentList.tsx'
import AddStudent from './component/pages/Student/AddStudent.tsx'

const routerApp = createBrowserRouter([
  {path:"/", element:<Layout/>,
    children:[
      {index:true, element:<Dashborad/>},
      {path:"dashboard", element: <Dashborad/>},
      {path:"addStudent", element: <AddStudent/>},
      {path:"studentList", element: <StudentList/>},
      {path:"teacher", element: <h1>teacher</h1>},
    ]
  },
  {path:"login", element:<Login/>},
  {path:"*", element:<Page404/>},
  
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={routerApp}></RouterProvider>
  </StrictMode>,
)
