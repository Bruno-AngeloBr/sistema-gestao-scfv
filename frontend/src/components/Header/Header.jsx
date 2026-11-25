import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Header.css'
import logoFundacao from '../../assets/fundacao-amigos.png'

const perfis = {
    1: 'Coordenação',
    2: 'Psicólogo',
    3: 'Assistente Social',
    4: 'Educador',
    5: 'Cuidador',
}

function obterIniciais(nome) {
    if (!nome) return '?'

    const partes = nome.trim().split(/\s+/)

    if (partes.length === 1) {
        return partes[0].substring(0, 2).toUpperCase()
    }

    return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase()
}

function Header() {
    const navigate = useNavigate()
    const [menuAberto, setMenuAberto] = useState(false)

    const usuario = JSON.parse(
        sessionStorage.getItem('usuario') || 'null'
    )

    function sair() {
        sessionStorage.removeItem('token')
        sessionStorage.removeItem('usuario')

        navigate('/login', { replace: true })
    }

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

            <div className="header-user-container">
                <button
                    type="button"
                    className="header-user"
                    onClick={() => setMenuAberto(!menuAberto)}
                    aria-label="Abrir perfil do usuário"
                    aria-expanded={menuAberto}
                >
                    {obterIniciais(usuario?.nome)}
                </button>

                {menuAberto && (
                    <div className="header-user-menu">
                        <div className="header-user-info">
                            <strong>
                                {usuario?.nome || 'Usuário'}
                            </strong>

                            <span>
                                {perfis[Number(usuario?.perfil)] || 'Perfil não informado'}
                            </span>
                        </div>

                        <button
                            type="button"
                            className="header-logout"
                            onClick={sair}
                        >
                            Sair
                        </button>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header
