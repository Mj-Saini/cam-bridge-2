import { Routes, Route } from "react-router-dom"
import Home from "../pages/Home"
import MainLayout from "../components/common/MainLayout"
import Blog from "../pages/Blogs"
import Configurator from "../pages/Configurator"
import Products from "../pages/Products"
import ProductList from "../pages/ProductList"
import ProductDetails from "../pages/ProductDetails"
import OtherPage from "../pages/OtherPage"

const AppRoutes = () => (
    <Routes>
        <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/blogs" element={<Blog />} />
            <Route path="/configurator" element={<Configurator />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products-list" element={<ProductList />} />
            <Route path="/products-details" element={<ProductDetails />} />
            <Route path="/all-components" element={<OtherPage />} />
        </Route>
    </Routes>
)

export default AppRoutes
