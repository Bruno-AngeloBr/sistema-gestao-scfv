
import './Dashboard.css'
import bannerCriancas from '../../assets/criancas-scfv.png'

function Dashboard() {
    return (
        <main className="dashboard-page">
            <section className="dashboard-welcome">
                <p className="dashboard-eyebrow">
                    FUNDAÇÃO AMIGOS DE JOÃO BIDU
                </p>

                <h1>
                    GESTÃO DO
                    <span className="dashboard-scfv" aria-label="SCFV">
                        <span>S</span>
                        <span>C</span>
                        <span>F</span>
                        <span>V</span>
                    </span>
                </h1>

                <p className="dashboard-description">
                    Sistema de gestão do Serviço de Convivência e
                    Fortalecimento de Vínculos.
                </p>
            </section>
            <img
                className="dashboard-banner"
                src={bannerCriancas}
                alt=""
            />
        </main>
    )
}

export default Dashboard
