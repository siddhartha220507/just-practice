import { RouterProvider } from "react-router"
import { useState } from 'react'
import AppRoutes from "./appRoutes"
import { AuthProvider } from "./features/auth/auth.context"
import { PostContextProvider } from "./posts/post.context"

function App() {

  return (
    <AuthProvider>
        <PostContextProvider>
                <AppRoutes />
        </PostContextProvider>
    </AuthProvider>
  )
}

export default App
