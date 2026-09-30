import Header from '../../components/Header/Header'
import Sidebar from '../../components/Sidebar/Sidebar'

function Dashboard() {
    return (
        <>
            <Header />

            <div className="dashboard-layout">
                <Sidebar />

                <main className="dashboard-content">
                    <section className="dashboard-header">
                        <h1>Gestão do SCFV</h1>
                        <p>Bem-vindo ao sistema de gestão do SCFV.</p>
                    </section>

                    <section className="dashboard-main">
                        <h2>Visão geral</h2>
                    </section>
                </main>
            </div>
        </>
    )
}

export default Dashboard