import './Header.css'

function Header() {
    return (
        <header className="header">
            <div className="header-logo" aria-label="Identidade do SCFV">
                <span>S</span>
                <span>C</span>
                <span>F</span>
                <span>V</span>
            </div>

            <h1 className="header-title">
                FUNDAÇÃO AMIGOS DE JOÃO BIDÚ
            </h1>

            <div className="header-user">
                ES
            </div>
        </header>
    )
}

export default Header