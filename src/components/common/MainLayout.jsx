
import { Outlet } from "react-router-dom"
import Header from "./Header"

const MainLayout = () => {
    return (
        <div className="relative">

            {/* Header overlay */}
            <div className="absolute top-0 left-0 w-full z-50">
                <Header />
            </div>

            {/* Page Content */}
            <main>
                <Outlet />
            </main>

        </div>
    )
}

export default MainLayout
