import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom'

// Sahifalarni import qilamiz
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Blog from './pages/Blog.jsx'
import ProductDetail from './pages/ProductDetails.jsx';


// 🟩 CartContext ni import qilamiz
import { CartProvider } from './context/CartContext'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/about',
        element: <About />
      },
      {
        path: '/contact',
        element: <Contact />
      },
      {
        path: '/blog',
        element: <Blog />
      },
      {
        path: '/product/:id',
        element: <ProductDetail />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 🟨 CartProvider bilan RouterProvider ni o'rab oldik */}
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </React.StrictMode>
)
