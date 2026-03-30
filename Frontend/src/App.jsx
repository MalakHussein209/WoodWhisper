import './App.css'
import NavBar from './Components/NavBar'
import Home from './Components/Home'
import Footer from './Components/Footer'
import NotFound from './Components/NotFound'
import About from './Components/About'
import Contact from './Components/Contact'
import Products from './Components/Products'
import ProductDetails from './Components/ProductDetails'
import SignUp from './Components/SignUp'
import ShoppingCart from './Components/ShoppingCart'
import Liked from './Components/Liked'
import ScrollTop from './Components/ScrollTop'
import { Routes,Route } from 'react-router-dom'
import { Offline, Online } from 'react-detect-offline';
import { CartProvider } from './Context/CartContext';
import { LikedProvider } from './Context/LikedContext';




function Layout({children}) {

  return (
      <>
    
      <NavBar />
      <Offline>
      <div className="d-flex justify-content-center align-items-center" style={{minHeight:'90vh'}}>
      <div className="card shadow text-center p-4" style={{ maxWidth: "400px" }}>
        <div className="card-body">
          <h5 className="card-title text-danger">Offline</h5>
          <p className="card-text">
            You're Offline. Please check the connection!
          </p>
        </div>
      </div>
    </div>
    </Offline>
    <Online>
      
      {children}
    </Online>
      <Footer />
    </>
  )
}

function App() {
  
  return (
    <CartProvider>
      <LikedProvider>
        <ScrollTop />

        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/About" element={<Layout><About /></Layout>} />
          <Route path='/Contact' element={<Layout><Contact /></Layout>}/>
          <Route path='/Products' element={<Layout> <Products /></Layout>}/>
          <Route path="/Products/:id" element={<Layout><ProductDetails /></Layout>} />
          <Route path="/ShoppingCart" element={<Layout><ShoppingCart /></Layout>} />
          <Route path="/Liked" element={<Layout><Liked /></Layout>} />
          <Route path="/SignUp" element={<Layout><SignUp /></Layout>} />
          <Route path="*" element={<Layout><NotFound /> </Layout>} />
        </Routes>
      </LikedProvider>
    </CartProvider>

    
  )
}


export default App