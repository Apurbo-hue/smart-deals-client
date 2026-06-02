import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import RootLayout from './Layouts/RootLayout'
import Home from './Components/Home/Home'
import AllProducts from './Components/AllProducts/AllProducts'
import MyProducts from './Components/MyProducts/MyProducts'
import Register from './Components/Register/Register'
import AuthProvider from './Contexts/AuthProvider'
import SignIn from './Components/SignIn/SignIn'
import PrivateRouter from './Contexts/PrivateRouter'
import MyBids from './Components/MyBids/MyBids'
import ProductsDetails from './Components/LatestProducts/ProductsDetails'
import CreateAProduct from './Components/CreateProducts/CreateAProduct'

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true, Component: Home
      },
      {
        path:"allProducts",Component:AllProducts
      },
      {
        path:"myProducts",element:<PrivateRouter><MyProducts></MyProducts></PrivateRouter>
      },
      {
        path: "createAProduct", element: <PrivateRouter><CreateAProduct></CreateAProduct></PrivateRouter>
      },
      {
        path:"myBids",element:<PrivateRouter><MyBids></MyBids></PrivateRouter>
      },
      {
        path:"register",Component:Register
      },
      {
        path:"signIn",Component:SignIn
      },
      {
        path: "productDetails/:id",
        loader:({params})=>fetch(`http://localhost:3000/products/${params.id}`)
        , element:<PrivateRouter><ProductsDetails></ProductsDetails></PrivateRouter>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
       <RouterProvider router={router}> </RouterProvider>
    </AuthProvider>
  </StrictMode>,
)
