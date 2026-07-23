import { Route, Routes } from 'react-router'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import About from './components/About'
import Shop from './components/Shop'
import ProductPage from './pages/ProductPage'
import Layout from './components/Layout'

function App() {

  return (
    <div className='text-white bg-[#0d0d0d] w-full overflow-x-hidden'>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/home' element={<Layout><Home/></Layout>}/>
        <Route path='/about' element={<Layout><About/></Layout>}/>
        <Route path='/shop' element={<Layout><Shop/></Layout>}/>
        <Route path='/shop/:id' element={<Layout><ProductPage/></Layout>}/>
      </Routes>
    </div>
  )
}

export default App
