import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Root from './utils/Root.jsx'
import Login from './pages/Login.jsx'
import ProtectedRoutes from './utils/ProtectedRoutes.jsx'
import Layout from './pages/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Categories from './components/Categories.jsx'
import Fournisseurs from './components/Fournisseurs.jsx'
import Products from './components/Produits.jsx'
import Users from './components/Users.jsx'
import PersoProduit from './components/PersoProduit.jsx'
import Orders from './components/Orders.jsx'
import Profile from './components/Profile.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Root />} />

        <Route path='/admin-dashboard' element={<ProtectedRoutes requireRole={["admin"]}><Layout /></ProtectedRoutes>}>
          <Route index element={<Dashboard />} />
          <Route path='categories' element={<Categories />} />
          <Route path='autres' element={<Orders />} />
          <Route path='utilisateurs' element={<Users />} />
          <Route path='produits' element={<Products />} />
          <Route path='fournisseurs' element={<Fournisseurs />} />
          <Route path='profile' element={<Profile />} />
        </Route>

        <Route path='/personnel-dashboard' element={<ProtectedRoutes requireRole={["personnel"]}><Layout /></ProtectedRoutes>}>
          <Route index element={<PersoProduit />} />
          <Route path='produits' element={<PersoProduit />} />
          <Route path='autres' element={<Orders />} />
          <Route path='profile' element={<Profile />} />
        </Route>

        <Route path='/login' element={<Login />} />
        <Route path='/accesinterdit' element={<h1>Accès interdit</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

