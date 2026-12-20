import {BrowserRouter , Routes , Route} from 'react-router-dom'
import Register from './features/auth/pages/register.jsx'
import Login from './features/auth/pages/login.jsx'
import Home from './features/auth/pages/home.jsx'

function AppRoutes(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/" element={<Home />} />
            </Routes>
        </BrowserRouter>

    )
}

export default AppRoutes;