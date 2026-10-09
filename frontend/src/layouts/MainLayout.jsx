import { Outlet } from 'react-router-dom'
import './MainLayout.css'

import Header from '../components/Header/Header'
import Sidebar from '../components/Sidebar/Sidebar'

function MainLayout() {
    return (
        <>
            <Header />

            <div className="dashboard-layout">
                <Sidebar />

                <main className="dashboard-content">
                    <Outlet />
                </main>
            </div>
        </>
    )
}

export default MainLayout