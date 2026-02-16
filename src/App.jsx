import './App.css'
import Footer from './components/common/Footer'
// Import slick carousel styles
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import AppRoutes from './routes/AppRoutes'

function App() {

  return (
    <>
      <AppRoutes />
      <Footer/>
    </>
  )
}

export default App
