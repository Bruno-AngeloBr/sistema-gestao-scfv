import './Header.css'
import logoFundacao from '../../assets/fundacao-amigos.png'

function Header() {
    return (
        <header className="header">
            <img
                className="header-logo"
                src={logoFundacao}
                alt="Fundação Amigos de João Bidu"
            />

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