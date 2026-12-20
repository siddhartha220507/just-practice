import { RouterProvider } from "react-router"
import { useState } from 'react'
import AppRoutes from "./appRoutes"
import { AuthProvider } from "./features/auth/auth.context"

function App() {

  return (
    <AuthProvider>
    <AppRoutes />
    </AuthProvider>
  )
}

export default App
